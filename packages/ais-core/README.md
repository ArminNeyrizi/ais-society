# AIS Core — Agent Runtime prototype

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

## Limitations and next milestone

The fixture is not a real LLM. This local runtime does not implement external tools, authentication, multi-tenant isolation, network crawling, provider-enforced quotas, background workers, cancellation, distributed leases, or a hard execution timeout. Reviewer labels are not authenticated identities. Source declarations must be verified by the operator. A crashed worker may leave a job in running status; recovery policy is a future task.

Next: choose a legally accessible model provider or local open-weight model, implement a restricted adapter with actual usage and timeout controls, add an authorized source connector, and exercise the pipeline against a non-production Unipedia dataset with scientific review.
