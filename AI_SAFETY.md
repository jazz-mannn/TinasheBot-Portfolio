# Safety and evaluation

TinasheBot investigates application-level controls around language-model decisions. Valid structured output is necessary for predictable integration but does not establish that a classification or factual claim is correct.

| Risk | Implemented or demonstrated control | Residual limitation |
| --- | --- | --- |
| Invalid model output | Structured validation and conservative fallback | Valid output can still be inaccurate |
| Uncertain classification | Human review and escalation | Human error and review delays remain |
| Unverified links or unsupported media | Evidence checks and review routing | Source authenticity and media accuracy require separate evaluation |
| Fabricated dates or quotes | Supporting excerpts and matching dates | Literal matching does not establish entailment |
| Prompt injection and unauthorized actions | Application-controlled scope and authority | Adversarial real-model evaluation remains open |
| Duplicate or uncertain delivery | Persistent operational delivery state and reconciliation; single review transition in demo | External delivery is not atomically coupled to local state |
| Component failure | Bounded work, conservative fallback and recovery | Prolonged outages may cause gaps or delays |

## Evidence to date

- The private v3 release candidate recorded 75 passing offline regression tests on 7 December 2026.
- The 8 December deployment session reported five passing integrated pilot scenarios and a subsequent restart/recovery exercise.
- Review-only safety scenarios and media preprocessing were covered in release testing. Most model decisions in the offline tests used fixtures.
- The public demonstration tests deterministic validation, review and evidence handling with fictional examples only.

See [PROGRESS.md](PROGRESS.md) for the distinction between historical test runs, reported live observations and open acceptance criteria.

## Evaluation plan

1. Define a labelled synthetic or consented evaluation set with explicit annotation criteria.
2. Compare model decisions against human labels using confusion matrices, per-class precision, recall and F1, reporting class balance and sample size.
3. Record escalation frequency, false rejection, latency and memory usage on constrained hardware.
4. Evaluate factual support independently from exact excerpt matching, including conflicting sources and ambiguous eligibility.
5. Test prompt injection, outage recovery and privacy boundaries in isolation.
6. Compare candidate models under identical inputs and settings before making comparative performance claims.

No independent model benchmark, statistical confidence interval, real-world moderation accuracy or production service-level guarantee is asserted.
