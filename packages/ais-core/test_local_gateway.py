import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from ais_core import Budget, JobStore, Runtime, Source
from local_gateway import LocalModelGateway, GatewayError, MODEL


class LocalGatewayTests(unittest.TestCase):
    def setUp(self):
        self.source = Source("fixture:series", "owned", "A series circuit has a single path.")
        self.budget = Budget(max_items=1)

    def fake(self, **overrides):
        payload = {"model": MODEL, "input_tokens": 70, "output_tokens": 12,
                   "question": "How many paths does a series circuit have?"}
        payload.update(overrides)
        def run(*args, **kwargs):
            self.assertEqual(kwargs["timeout"], 180)
            self.assertEqual(kwargs["env"]["HF_HUB_OFFLINE"], "1")
            self.assertNotIn("HF_TOKEN", kwargs["env"])
            return subprocess.CompletedProcess(args, 0, json.dumps(payload), "")
        return run

    def test_extract_and_review(self):
        with patch.dict(os.environ, {"HF_TOKEN": "fixture-only"}):
            gateway = LocalModelGateway(runner=self.fake())
            with tempfile.TemporaryDirectory() as folder:
                store = JobStore(Path(folder) / "jobs.db")
                job = store.submit(self.source, self.budget)
                result = Runtime(store, gateway).run(job)
                self.assertEqual(result["status"], "review")
                self.assertEqual(result["output"]["candidates"][0]["answer"], self.source.text)
                self.assertEqual(result["output"]["usage"]["output_tokens"], 12)
                self.assertTrue(result["output"]["review_required"])

    def test_usage_rejected(self):
        with self.assertRaises(GatewayError):
            LocalModelGateway(runner=self.fake(output_tokens=97)).extract(self.source, self.budget)

    def test_wrong_model_rejected(self):
        with self.assertRaises(GatewayError):
            LocalModelGateway(runner=self.fake(model="wrong")).extract(self.source, self.budget)

    def test_bad_question_rejected(self):
        with self.assertRaises(GatewayError):
            LocalModelGateway(runner=self.fake(question="Answer, not a question.")).extract(self.source, self.budget)

    def test_timeout(self):
        def run(*args, **kwargs):
            raise subprocess.TimeoutExpired("worker", 180)
        with self.assertRaises(GatewayError):
            LocalModelGateway(runner=run).extract(self.source, self.budget)

    def test_large_source_rejected(self):
        source = Source("fixture:large", "owned", "A" * 1201)
        with self.assertRaises(GatewayError):
            LocalModelGateway(runner=self.fake()).extract(source, self.budget)

    def test_worker_failure(self):
        def run(*args, **kwargs):
            return subprocess.CompletedProcess(args, 1, "", "private fixture data")
        with self.assertRaisesRegex(GatewayError, "Local worker failed"):
            LocalModelGateway(runner=run).extract(self.source, self.budget)


if __name__ == "__main__":
    unittest.main()
