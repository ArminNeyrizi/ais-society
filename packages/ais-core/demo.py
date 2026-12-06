"""Synthetic, local-only demonstration; no publication."""
import json
import tempfile
from pathlib import Path
from ais_core import Budget, FixtureGateway, JobStore, Runtime, Source

with tempfile.TemporaryDirectory() as folder:
    store = JobStore(Path(folder) / "jobs.db")
    job = store.submit(Source("fixture:series-circuit", "owned", FixtureGateway.fixture), Budget())
    result = Runtime(store, FixtureGateway()).run(job)
    print(json.dumps({"id": job, "status": result["status"],
                      "output": result["output"], "events": store.events(job)},
                     ensure_ascii=False, indent=2))
    print("Human review is pending. No data has been published.")
