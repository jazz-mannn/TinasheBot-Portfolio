# TinasheBot | Technical Portfolio

**31 December 2026 · Archive review on idle CPU**

[Archive performance](THINKPAD.md#archive-performance) shows how the worker measures completed decisions and keeps slow websites out of the publishing path.

[How the ThinkPad keeps up with new listings](THINKPAD.md#screening-performance) covers the separate source schedule, local overnight reviews and a timing comparison on 260 candidates.

[How shared links become monitored sources](THINKPAD.md#local-link-review) explains how the system distinguishes a one-off listing from a recurring source and checks newly added sites.

[How the dashboard explains repeat checks](THINKPAD.md#duplicate-checks) covers link matching, title similarity and a final check before publishing.

[How the pipeline handles quota limits](THINKPAD.md#automatic-ai-fallback) covers local inference, official-source checks, automated source discovery and the final decision before publishing.

The [dashboard design notes](THINKPAD.md#dashboard-design) explain how the interface distinguishes scheduled work from stopped services and handles delayed read receipts.

The [review dashboard case study](REVIEW.md) explains how the system handles missed opportunities, limited inference capacity and administrator overrides.

The [release case study](THINKPAD.md) follows one listing from source discovery to a scheduled post and explains how aggregate read timing informs future delivery. Run the offline example below to compare two fictional posting windows.

TinasheBot is an AI-assisted student community platform developed for Engineering Tech Hub in Zimbabwe. It combines local language-model inference, community resource retrieval, moderation, administrator handover and optional evidence-based public opportunity research. The project investigates how to operate these capabilities on affordable hardware while limiting privacy, reliability and model-output risks.

This repository is the public technical portfolio, not the operational bot. It contains an independently written, offline demonstration and a sanitized development record. The operational implementation remains private.

## Development progress

| Milestone | Recorded result | Evidence scope |
| --- | --- | --- |
| Initial community assistant | Message handling and announcement retrieval implemented | Private project history |
| Routing and safety hardening | 25 tests passed on an earlier baseline; 31 on the audited routing baseline | Historical offline regressions |
| Consolidated v3 release candidate | 75 tests passed, zero failed or skipped | 7 December offline release validation |
| Local deployment | Ubuntu service, local open-weights model and authenticated messaging connection exercised | 8 December pilot records |
| Research and integrated pilot | Controlled evidence-retrieval probe and five integrated pilot scenarios reported passing | 8 December operator record, not independent validation |
| Restart and durable delivery | Recovery and persisted delivery queue exercised | 8 December operator record |
| ThinkPad publishing pilot | Source checks, AI review, private alerts, delivery reconciliation and adaptive scheduling | [28 December release record](THINKPAD.md) |
| Discovery and review | Configurable sources, employer rankings and second checks · 88 private regression tests passed | [30 December evaluation](REVIEW.md) |
| Production acceptance | In progress | Long-run reliability, real-model evaluation and wider deployment remain open |

See the [development progress and evaluation record](PROGRESS.md) for what these results do and do not establish.

## Technical capabilities

- Local inference using Ollama and a Qwen open-weights model on a repurposed laptop.
- Context-aware technical assistance, selective replies and scoped announcement retrieval.
- Structured model outputs with application-controlled permissions, moderation and escalation.
- SQLite-backed community knowledge, message deduplication and delivery state.
- Separate public research workflow using a cloud language model and fetched source evidence.
- Media preprocessing, bounded queues, service health checks and restart recovery.
- Human review for uncertain decisions and unverified opportunities.

The private implementation uses JavaScript/Node.js, SQLite, Chromium, Linux/systemd, Ollama, OpenClaw, Groq and media-processing utilities. These are implementation technologies, not dependencies of the public demonstration.

## Try the public demonstration

Requirements: Node.js 22 or newer.

```sh
npm test
npm run demo
```

The readership example compares two groups of ten fictional recipients. Five read in each example. The earlier reads yield a higher score. An incomplete day has no score yet. See [the implementation](src/readership.js) and [boundary tests](test/readership.test.js).

The demonstration uses fictional messages and source text, a mock classifier, structured validation, conservative hold-for-review rules and synthetic opportunity evidence. It needs no network, provider credentials, model downloads or external packages. It does not connect to WhatsApp, perform live inference or reproduce the operational system's enforcement policy.

| Documentation | Contents |
| --- | --- |
| [PROGRESS.md](PROGRESS.md) | Dated milestones, reported test results, limitations and next steps |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System boundaries and public demonstration flow |
| [AI_SAFETY.md](AI_SAFETY.md) | Safety controls, evaluation methods and unresolved risks |
| [PRIVACY.md](PRIVACY.md) | Publication and data boundaries |
| [test/safety.test.js](test/safety.test.js) | Executable offline demonstration tests |

## Attribution

Tinashe Rashayi, undergraduate Electrical and Electronics Engineering student, University of Zimbabwe. The underlying project is collaborative, with Jonathan as co-maintainer. This portfolio documents the project and includes AI-assisted development and documentation. Reported results are project records rather than independent certifications. Operational source, credentials, user data and private infrastructure details are excluded.
