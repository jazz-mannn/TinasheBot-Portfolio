# TinasheBot | Technical Portfolio

A standalone, offline demonstration of safety and reliability design for an AI-assisted student community platform.

**Project context:** TinasheBot is an ongoing engineering project maintained by Tinashe Rashayi and Jonathan for Engineering Tech Hub in Zimbabwe. Its private implementation combines a local language model for community assistance and moderation, a cloud research component for opportunity discovery, a persistent data store and a human review workflow. This portfolio is a newly written demonstration of selected design principles, not a release of the production bot or a claim of independently validated model performance.

## Research motivation

Student communities need relevant information, but language models can generate unsupported claims, misunderstand eligibility requirements and misclassify messages. Running local inference on limited hardware also introduces availability and latency constraints. TinasheBot explores how to combine local processing, evidence checks and human oversight to manage these risks.

## Demonstrated controls

- Structured model output validation and conservative handling of invalid responses.
- Review routing for uncertain decisions, unverified links and unsupported media.
- Evidence and deadline checks for proposed undergraduate opportunities.
- Human approval before a flagged demonstration item can be released.
- Synthetic fixtures and automated tests; no access to real conversations or accounts.

The included demonstration deliberately uses a mock classifier and fictional source text. It runs without a network connection, tokens, model downloads or third-party packages. It does not connect to WhatsApp, deploy a language model, or perform real moderation. The demonstration uses a more conservative hold-for-review policy than the private bot's severe-content removal and outage handling.

## Run locally

Requirements: Node.js 22 or newer.

```sh
npm test
npm run demo
```

See [architecture](ARCHITECTURE.md), [safety and evaluation](AI_SAFETY.md), and [privacy](PRIVACY.md). The [test suite](test/safety.test.js) shows the expected behavior. Tests concern the offline demonstration only.

## Attribution

Tinashe Rashayi, undergraduate Electrical and Electronics Engineering student, University of Zimbabwe. The underlying TinasheBot project is collaborative; Jonathan is a co-maintainer. This portfolio does not include the original repository's source files, history or operational configuration. It was prepared with AI assistance and should be reviewed by the project maintainers before public release.
