"""Run one original educational source through the real local model. Never publish."""
import argparse
import json
import tempfile
from pathlib import Path
from ais_core import Budget, JobStore, Runtime, Source
from local_gateway import LocalModelGateway

SOURCES = {
    "en": "In a series electric circuit, the same electric current flows through every component.",
    "fa": "در یک مدار سری، جریان الکتریکی یکسانی از تمام اجزای مدار عبور می‌کند.",
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--language", choices=SOURCES, default="en")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as folder:
        store = JobStore(Path(folder) / "pilot.sqlite3")
        source = Source("ais:original:series-circuit:" + args.language,
                        "owned", SOURCES[args.language])
        job = store.submit(source, Budget(max_items=1))
        result = Runtime(store, LocalModelGateway()).run(job)
        assert result["status"] == "review"
        print(json.dumps({"id": job, "status": result["status"],
                          "output": result["output"], "events": store.events(job)},
                         ensure_ascii=False, indent=2))
        print("Human scientific review required. Nothing published.")


if __name__ == "__main__":
    main()
