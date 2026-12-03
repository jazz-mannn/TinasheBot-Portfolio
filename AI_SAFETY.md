# Safety and evaluation

| Risk | Demonstrated mitigation | Residual limitation |
|---|---|---|
| Invalid model output | Validate verdict and resource fields | Correctly formatted output may still be wrong |
| Uncertain classification | Hold for human review | Review delays and human error remain |
| Unverified links or unsupported content | Route to review | Trust metadata is simulated |
| Fabricated dates or quotes | Require supporting evidence and matching date | Literal matching does not establish entailment or authenticity |
| Duplicate review decisions | Single transition from pending | In-memory state is not durable or concurrent-safe across processes |
| Prompt injection | Constrain actions and validate output | No real model is exercised |

## Next research steps

1. Construct a consented or synthetic labelled evaluation set.
2. Compare local model outputs against human labels using precision, recall and confusion matrices.
3. Measure escalation rate, false rejection rate, latency and memory usage on constrained hardware.
4. Evaluate factual support separately from verbatim evidence matching, including conflicting sources and ambiguous eligibility.
5. Test prompt injection and failure recovery in isolation and assess review workload and privacy implications.

The included unit tests demonstrate deterministic software behavior, not the reliability of a trained model. No benchmark results or live deployment outcomes are asserted.
