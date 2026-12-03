# Architecture

## Private project: conceptual view

```mermaid
flowchart TD
 A[Community message] --> B[Routing and scope checks]
 B --> C[Local model: moderation or assistance]
 C --> D{Decision}
 D -->|Ordinary| E[Community assistance]
 D -->|Uncertain or flagged| F[Human review]
 G[Public opportunity search] --> H[Cloud research synthesis]
 H --> I[Evidence and date validation]
 I --> J[Candidate for community publication]
 B --> K[Persistent state]
 F --> K
```

This conceptual view omits deployment and administrative interfaces. The private implementation separates community interaction from public opportunity research.

## Offline demonstration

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

The demonstration uses no external tools, live inference, user data, network or persistent storage.
