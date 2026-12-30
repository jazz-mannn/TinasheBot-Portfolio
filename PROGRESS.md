# Development progress and evaluation record

**Reviewed 30 December 2026**

## Discovery and review dashboard

The [review evaluation](REVIEW.md) separates page retrieval from eligibility decisions. The operational suite passed 88 tests. The public example has its own smaller test suite.

## ThinkPad deployment

The [December release record](THINKPAD.md) covers the standalone discovery worker, publication controls and mobile readership view. The earlier assistant and the deployed discovery service have separate operating requirements.

## Development milestones

| Stage | Engineering work | Status |
| --- | --- | --- |
| December 28, 2026 | Hybrid opportunity review, private alerts, mobile dashboard and read-based timing | Deployed in a controlled pilot. Live click tracking is outside this release. |
| Initial prototype | Community messaging, persistent announcements and text retrieval | Implemented |
| Community workflow | Member lookup, explicit resource submission, moderation and administrator handover | Implemented; pilot acceptance continues |
| Integration and hardening | Separate group/private work, defensive URL handling, expiry, database migration, bounded work and regression coverage | Integrated in v3 release candidate |
| Release preparation, 7 Dec 2026 | Durable queues, acknowledged delivery, recovery, local inference and isolated public research | Offline regression suite passed |
| Server rebuild, 8 Dec 2026 | Ubuntu deployment, browser compatibility, authenticated messaging, local model and service supervision | Exercised in controlled pilot |
| Integrated pilot, 8 Dec 2026 | Local assistant, cloud research, messaging and post-restart availability | Five pilot scenarios reported passing |
| Recovery exercise, 8 Dec 2026 | Restart of services, persisted queue and delivery retry | Recovery observed; not a long-duration availability test |

## Recorded validation results

The private project release documentation records the following historical offline test runs:

| Source tree | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Earlier audited main baseline | 25 | 0 | 0 |
| Earlier audited routing baseline | 31 | 0 | 0 |
| Consolidated v3 release candidate | 75 | 0 | 0 |

These are separate test runs on different versions, not additive counts or comparable model benchmark scores. The release tests exercise routing, scoped knowledge, review decisions, recovery, media preprocessing and mocked model/provider responses. Real media decoding and an isolated browser workload were also exercised. Offline regression results are not a measure of language-model accuracy.

### Controlled deployment observations

The 8 December development session reported:

- Local Qwen inference through Ollama and an authenticated messaging connection on the repurposed Ubuntu laptop.
- A controlled research probe exercising public retrieval, cloud synthesis and evidence validation; current-news coverage was not established.
- Five of five integrated messaging pilot scenarios passed, including a post-reboot availability check.
- Service recovery and durable queue behavior exercised. Some jobs completed, including a retried job; other jobs remained queued at the end of the observed recovery interval.
- Earlier connectivity and browser-health failures were encountered during deployment and investigated. Passing subsequent checkpoints does not establish that intermittent failures are eliminated.

These are maintainer-reported development observations, not an independently reproduced benchmark. No raw operational logs, real messages or private identifiers are published here.

## Current scope

The original assistant remains in pilot acceptance. Automatic publishing was disabled in the early December assistant pilot. The 28 December standalone service runs scheduled publication with source checks, pinned delivery and private alerts. Model decisions can still be wrong, and offline tests cannot establish live-media accuracy.

## Next steps

- Establish a consented or synthetic, labelled evaluation dataset for moderation, privacy, technical assistance and unsupported media.
- Measure false-positive and false-negative rates, per-class precision and recall, escalation frequency and latency; report sample size and uncertainty.
- Test prompt injection, unverified opportunity claims, conflicting evidence and local/cloud outages with reproducible fixtures.
- Evaluate installed-model vision and media decisions against human labels, including harmless captions and ambiguous content.
- Validate long-duration connectivity, recovery, delivery reconciliation and resource usage on the actual deployment hardware.
- Resolve or document outstanding dependency risks before expanding automated enforcement or publication.
- Record future release and pilot results without exposing user messages or operational details.

## Evidence and reproducibility

The historical figures summarize the private project's release testing and maintainer deployment records. The public repository independently demonstrates a smaller set of deterministic controls using synthetic examples. Run `npm test` and `npm run demo` here to reproduce the public demonstration only. The operational system's tests and infrastructure are not distributed.
