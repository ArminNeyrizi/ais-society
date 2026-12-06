import tempfile
import unittest
from pathlib import Path
from ais_core import Budget, Candidate, FixtureGateway, JobStore, ModelResult, Runtime, Source, StateError


class BadGateway:
    def __init__(self, result):
        self.result = result

    def extract(self, source, budget):
        return self.result


class RuntimeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.store = JobStore(Path(self.temp.name) / "jobs.db")
        self.source = Source("fixture:series", "owned", FixtureGateway.fixture)
        self.runtime = Runtime(self.store, FixtureGateway())

    def submit(self):
        return self.store.submit(self.source, Budget())

    def test_idempotent_submission(self):
        job = self.submit()
        self.assertEqual(job, self.submit())
        self.assertEqual([e["status"] for e in self.store.events(job)], ["queued"])

    def test_review_gate_and_provenance(self):
        job = self.submit()
        result = self.runtime.run(job)
        self.assertEqual(result["status"], "review")
        self.assertEqual(result["output"]["source_sha256"], self.source.sha256)
        self.assertTrue(result["output"]["review_required"])
        with self.assertRaises(StateError):
            self.runtime.run(job)
        reviewed = self.runtime.review(job, "local-reviewer", True)
        self.assertEqual(reviewed["status"], "completed")
        self.assertEqual([e["status"] for e in self.store.events(job)],
                         ["queued", "running", "review", "completed"])

    def test_reject(self):
        job = self.submit()
        self.runtime.run(job)
        self.assertEqual(self.runtime.review(job, "local-reviewer", False)["status"], "failed")

    def test_no_early_approval(self):
        with self.assertRaises(StateError):
            self.runtime.review(self.submit(), "local-reviewer", True)

    def test_rights_required(self):
        with self.assertRaises(ValueError):
            self.store.submit(Source("fixture", "unknown", "example"), Budget())

    def test_fabricated_evidence_rejected(self):
        job = self.submit()
        bad = BadGateway(ModelResult("bad", 0, [Candidate("Q", "A", "not present")]))
        with self.assertRaises(ValueError):
            Runtime(self.store, bad).run(job)
        self.assertEqual(self.store.get(job)["status"], "failed")

    def test_budget_overrun_rejected(self):
        job = self.submit()
        bad = BadGateway(ModelResult("bad", 1, [Candidate("Q", "A", self.source.text)]))
        with self.assertRaises(ValueError):
            Runtime(self.store, bad).run(job)
        self.assertEqual(self.store.get(job)["status"], "failed")

    def test_duplicate_rejected(self):
        job = self.submit()
        candidate = Candidate("Q", "A", self.source.text)
        bad = BadGateway(ModelResult("bad", 0, [candidate, candidate]))
        with self.assertRaises(ValueError):
            Runtime(self.store, bad).run(job)

    def test_non_boolean_review_rejected(self):
        job = self.submit()
        self.runtime.run(job)
        with self.assertRaises(ValueError):
            self.runtime.review(job, "local-reviewer", "false")
        self.assertEqual(self.store.get(job)["status"], "review")


if __name__ == "__main__":
    unittest.main()
