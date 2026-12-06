"""Local, dependency-free AIS Core prototype. No network or publication."""
from __future__ import annotations

import hashlib
import json
import sqlite3
import time
from contextlib import contextmanager
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Protocol

RIGHTS = frozenset({"owned", "public_domain", "explicit_permission"})
MAX_SOURCE_CHARS = 100_000


@dataclass(frozen=True)
class Source:
    ref: str
    rights: str
    text: str

    def validate(self) -> None:
        if not self.ref.strip() or self.rights not in RIGHTS:
            raise ValueError("An explicit permitted-use source declaration is required")
        if not self.text.strip() or len(self.text) > MAX_SOURCE_CHARS:
            raise ValueError("Source text is empty or exceeds the size limit")

    @property
    def sha256(self) -> str:
        return hashlib.sha256(self.text.encode("utf-8")).hexdigest()


@dataclass(frozen=True)
class Budget:
    max_cost_micros: int = 0
    max_items: int = 10

    def validate(self) -> None:
        if type(self.max_cost_micros) is not int or self.max_cost_micros < 0:
            raise ValueError("Invalid cost budget")
        if type(self.max_items) is not int or not 1 <= self.max_items <= 100:
            raise ValueError("Invalid item budget")


@dataclass(frozen=True)
class Candidate:
    question: str
    answer: str
    evidence: str


@dataclass(frozen=True)
class ModelResult:
    model: str
    cost_micros: int
    candidates: list[Candidate]
    usage: dict = field(default_factory=dict)


class ModelGateway(Protocol):
    def extract(self, source: Source, budget: Budget) -> ModelResult:
        """Trusted adapter; provider must independently enforce its actual limits."""
        ...


class FixtureGateway:
    """Deterministic testing adapter, not AI; only accepts the synthetic fixture."""
    fixture = "A series circuit has a single path for electric current."

    def extract(self, source: Source, budget: Budget) -> ModelResult:
        if source.text != self.fixture:
            raise ValueError("Fixture gateway accepts synthetic demo data only")
        return ModelResult("fixture-v1", 0, [
            Candidate("How many paths does a series circuit have?",
                      "One path.", source.text)
        ])


class StateError(RuntimeError):
    pass


class JobStore:
    def __init__(self, path: str | Path):
        self.path = str(path)
        if self.path == ":memory:":
            raise ValueError("Use a file-backed SQLite database")
        with self._db() as db:
            db.executescript("""
                CREATE TABLE IF NOT EXISTS jobs (
                  id TEXT PRIMARY KEY, source TEXT NOT NULL, budget TEXT NOT NULL,
                  status TEXT NOT NULL, output TEXT
                );
                CREATE TABLE IF NOT EXISTS events (
                  seq INTEGER PRIMARY KEY AUTOINCREMENT, job_id TEXT NOT NULL,
                  status TEXT NOT NULL, at INTEGER NOT NULL, detail TEXT NOT NULL
                );
            """)

    @contextmanager
    def _db(self):
        db = sqlite3.connect(self.path, timeout=5)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()

    @staticmethod
    def _event(db, job_id: str, status: str, detail: str = ""):
        db.execute("INSERT INTO events(job_id,status,at,detail) VALUES (?,?,?,?)",
                   (job_id, status, time.time_ns(), detail))

    def submit(self, source: Source, budget: Budget) -> str:
        source.validate()
        budget.validate()
        data = json.dumps(asdict(source), sort_keys=True, ensure_ascii=False)
        limits = json.dumps(asdict(budget), sort_keys=True)
        job_id = hashlib.sha256((data + "\n" + limits).encode()).hexdigest()
        with self._db() as db:
            cursor = db.execute(
                "INSERT OR IGNORE INTO jobs(id,source,budget,status) VALUES (?,?,?,'queued')",
                (job_id, data, limits))
            if cursor.rowcount:
                self._event(db, job_id, "queued")
        return job_id

    def get(self, job_id: str) -> dict:
        with self._db() as db:
            row = db.execute("SELECT * FROM jobs WHERE id=?", (job_id,)).fetchone()
        if row is None:
            raise KeyError("Unknown job")
        result = dict(row)
        for key in ("source", "budget", "output"):
            if result[key] is not None:
                result[key] = json.loads(result[key])
        return result

    def events(self, job_id: str) -> list[dict]:
        with self._db() as db:
            return [dict(row) for row in db.execute(
                "SELECT seq,status,at,detail FROM events WHERE job_id=? ORDER BY seq",
                (job_id,))]

    def _transition(self, job_id, expected, target, detail="", output=None):
        with self._db() as db:
            cursor = db.execute(
                "UPDATE jobs SET status=?, output=COALESCE(?,output) WHERE id=? AND status=?",
                (target, json.dumps(output, ensure_ascii=False) if output is not None else None,
                 job_id, expected))
            if cursor.rowcount != 1:
                raise StateError(f"Expected status: {expected}")
            self._event(db, job_id, target, detail)


class Runtime:
    def __init__(self, store: JobStore, gateway: ModelGateway):
        self.store = store
        self.gateway = gateway

    @staticmethod
    def _validate(source: Source, budget: Budget, result: ModelResult) -> dict:
        if not isinstance(result, ModelResult) or not result.model.strip():
            raise ValueError("Invalid model result")
        if type(result.cost_micros) is not int or not 0 <= result.cost_micros <= budget.max_cost_micros:
            raise ValueError("Reported cost exceeds budget")
        if not isinstance(result.candidates, list) or not 1 <= len(result.candidates) <= budget.max_items:
            raise ValueError("Candidate count outside budget")
        seen = set()
        for candidate in result.candidates:
            if not isinstance(candidate, Candidate):
                raise ValueError("Invalid candidate schema")
            if not all(isinstance(value, str) and value.strip() for value in
                       (candidate.question, candidate.answer, candidate.evidence)):
                raise ValueError("Candidate contains empty or invalid fields")
            if candidate.evidence not in source.text:
                raise ValueError("Evidence not present in source")
            key = " ".join(candidate.question.casefold().split())
            if key in seen:
                raise ValueError("Duplicate candidate")
            seen.add(key)
        return {
            "source_ref": source.ref, "source_sha256": source.sha256,
            "rights": source.rights, "model": result.model,
            "cost_micros": result.cost_micros,
            "usage": result.usage,
            "candidates": [asdict(candidate) for candidate in result.candidates],
            "review_required": True,
        }

    def run(self, job_id: str) -> dict:
        job = self.store.get(job_id)
        self.store._transition(job_id, "queued", "running")
        try:
            source, budget = Source(**job["source"]), Budget(**job["budget"])
            source.validate()
            budget.validate()
            output = self._validate(source, budget, self.gateway.extract(source, budget))
        except Exception as exc:
            self.store._transition(job_id, "running", "failed", type(exc).__name__)
            raise
        self.store._transition(job_id, "running", "review", output=output)
        return self.store.get(job_id)

    def review(self, job_id: str, reviewer: str, approved: bool) -> dict:
        if not isinstance(reviewer, str) or not reviewer.strip():
            raise ValueError("Reviewer label is required")
        if type(approved) is not bool:
            raise ValueError("Explicit Boolean approval is required")
        job = self.store.get(job_id)
        if job["status"] != "review":
            raise StateError("Only a reviewed candidate can be decided")
        output = dict(job["output"])
        output["review_required"] = False
        output["review"] = {"reviewer": reviewer, "approved": approved}
        self.store._transition(job_id, "review", "completed" if approved else "failed",
                               "approved" if approved else "rejected", output)
        return self.store.get(job_id)
