# AIS Core — Agent Runtime and local Model Gateway

> To ensure that artificial general intelligence benefits all people of Iran.

The first reusable engineering primitive is a small, auditable knowledge-processing runtime. This is a local prototype, not a deployed service or a trained AI model.

## Run

Requires Python 3.11+ (standard library only).

```sh
cd packages/ais-core
python -m unittest -v
python demo.py
```

The demo uses a synthetic educational passage and a deterministic fixture adapter. It makes no external API calls, processes no private information and publishes nothing to Unipedia.

## Architecture

Source envelope → SQLite Job Store → ModelGateway → validation → human review → completed.

- Explicit permitted-use declaration and immutable source hash.
- Stable job identity and transactional status transitions with an append-only event trail.
- Gateway receives an explicit budget. Returned cost and candidate count are checked before accepting outputs.
- Candidate evidence must appear verbatim in the supplied source. This is a provenance check, not scientific verification.
- Explicit human approval is mandatory. A completed job is eligible for downstream publication, not automatically published.

## Real-model pilot (v0.2)

The optional CPU adapter uses the pinned public Qwen2.5-0.5B-Instruct revision documented in local_gateway.py. On Python 3.11+ in an isolated virtual environment:

```sh
python -m pip install --index-url https://download.pytorch.org/whl/cpu torch==2.8.0
python -m pip install -r requirements-local.txt
python prepare_model.py
python pilot.py --language en
python pilot.py --language fa
```

Preparation downloads public safetensors weights; inference uses cached files only, no API key or external model provider. The worker has a 180-second default subprocess deadline and input/output token limits. It generates one question; the answer and evidence are quoted from the authorized source. Token counts and elapsed time are recorded. Provider API charge is zero; compute, network and storage still have costs. Model quality and relevance require human review. CI uses original short English and Persian passages, not real user or Unipedia records.

## Limitations and next milestone

The fixture is not a real LLM. This local runtime does not implement external tools, authentication, multi-tenant isolation, network crawling, provider-enforced quotas, background workers, cancellation, distributed leases, or service-wide execution deadlines. The local adapter has its own subprocess timeout. Reviewer labels are not authenticated identities. Source declarations must be verified by the operator. A crashed worker may leave a job in running status; recovery policy is a future task.

Next: verify actual inference, compare more models, add an authorized source connector, and exercise the pipeline against a non-production Unipedia dataset with scientific review.
