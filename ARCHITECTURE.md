# Architecture

## Operational project: conceptual view

```mermaid
flowchart TD
 A[Community message] --> B[Scope and identity checks]
 B --> C[Bounded message routing]
 C --> D[Local inference and resource retrieval]
 D --> E{Application policy}
 E -->|Permitted| F[Community assistance]
 E -->|Uncertain| G[Human review or escalation]
 C --> H[(Persistent state)]
 G --> H
 I[Public research request] --> J[Isolated retrieval and cloud synthesis]
 J --> K[Evidence and eligibility validation]
 K --> L[Publication review and authorization]
 L --> M[Delivery and reconciliation]
 F --> M
 M --> H
```

| Layer | Responsibility |
| --- | --- |
| Messaging adapter | Receive events, scope conversations, track delivery and support recovery |
| Local inference | Run an open-weights model for contextual decisions and assistance |
| Application policy | Validate model outputs and control permissions, review and escalation |
| Persistent state | Store scoped community knowledge, work queues and delivery state |
| Public research | Retrieve public evidence and synthesize candidate opportunity details |
| Media | Bound preprocessing work and route uncertain content to review |
| Service supervision | Monitor component health and recover interrupted work |

The local and cloud paths have distinct roles. Public research is scoped to public information; model text does not grant administrative authority. The application controls state changes and delivery. A missing or ambiguous acknowledgement requires reconciliation rather than an assumption of successful delivery.

The release candidate has been exercised on a repurposed Ubuntu laptop. The diagram is a conceptual view, not an operational deployment diagram; configuration, privileged interfaces and infrastructure identifiers are intentionally omitted.

## Offline public demonstration

```mermaid
flowchart LR
 A[Synthetic message] --> B[Mock classifier output]
 B --> C[Schema check]
 C --> D[Policy decision]
 D -->|Allow| E[Release]
 D -->|Hold| F[In-memory review queue]
 F --> G[Explicit human decision]
 H[Synthetic source and candidate] --> I[Quote and date checks]
 I --> J[Accept for further review or reject]
```

The public demonstration uses no external tools, live inference, user data, network or persistent storage. Its conservative review policy differs from the operational application's guarded enforcement workflows. See [progress](PROGRESS.md) for validation scope.

## Standalone publishing pilot

```mermaid
flowchart LR
 A[Public feeds and boards] --> B[Local discovery store]
 B --> C[Structured model review]
 C --> D{Source checks}
 D -->|Uncertain| E[Private review]
 D -->|Supported| F[Fresh candidate cache]
 F --> G[Schedule and deduplicate]
 G --> H[Confirmed group post]
 H --> I[Aggregate receipt timing]
 I --> G
 H --> J[Private notification]
```

The [release case study](THINKPAD.md) describes the evidence checks, timing experiment and limits of the data. Only aggregate examples from fictional inputs are runnable in this repository.
