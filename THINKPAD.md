# When should a student group receive a post?

**ThinkPad pilot · 28 December 2026**

A useful opportunity can disappear in a busy chat. Posting more often risks making that problem worse. The pilot asks whether a small number of carefully timed messages can reach students sooner.

## From public listing to WhatsApp

A repurposed Ubuntu laptop checks feeds and opportunity boards, including Zimbabwean sources. A local store keeps the source text so the reviewer and publisher can work at different times. This separation lets discovery continue during an AI outage.

A smaller Groq-hosted GPT-OSS model proposes search terms and drafts news and learning summaries. The larger model assesses opportunities for two audiences, the community and an individual student. A placement might suit the community while requiring an institutional letter the student may not have. The private alert can therefore have a different outcome from the group post.

The application checks source excerpts, dates and audience evidence. It chooses the destination and builds sections such as benefits, eligibility and required documents. Missing or conflicting evidence can hold a draft. Exact quotation checks help catch invented details, but a model can still misinterpret a genuine quotation.

## Posting policy

The publisher allows up to two posts a day with at least five hours between them. A close deadline can move an opportunity earlier. News and learning share the other window. One broader opportunity can follow four core opportunities, leaving room for school learners and postgraduate applicants.

The publisher reserves a slot before sending. When delivery is uncertain it checks the outgoing message before another attempt. This protects the group from duplicate posts after a timeout. A release test also caught an isolation bug where a mock delivery could write into a live recovery directory. Recovery files now follow the database location, and in-memory tests leave no recovery files.

## An experiment you can reproduce

Run `npm test` and `npm run demo` with Node.js 22 or newer. The [small offline model](src/readership.js) compares two fictional posts sent to ten people each.

| Example | 15 minutes | 1 hour | 4 hours | 24 hours | Score |
| --- | ---: | ---: | ---: | ---: | ---: |
| Earlier reads | 3 | 4 | 5 | 5 | 0.405 |
| Later reads | 1 | 2 | 5 | 5 | 0.265 |

Each column counts everyone who had read by that time. The score weights the 15-minute share at 25%, the one-hour share at 45% and the 24-hour share at 30%. The four-hour count helps the operator see the shape of the response. An unfinished interval remains unknown.

The private scheduler compares nearby times separately for weekdays and weekends. It samples less-tested windows, discounts small samples and keeps the selected plan stable for the day. Topic, urgency and audience changes can affect results. The pilot has yet to establish a causal improvement in readership. There is no click redirect or application tracking.

## Release checks

| Component | Observed check |
| --- | --- |
| Assistant | 75 offline Node.js tests passed with isolated media tools |
| Discovery | 70 Python tests passed |
| Publishing and analytics | 28 offline tests passed, including journal isolation and scheduling |
| AI worker | Four standalone checks passed for budgets, evidence, routing and caching |
| Operations | Five SQLite stores passed integrity checks. Dashboard and receipt views responded. The delivery ledger had no unresolved sends. |

These are maintainer observations at one release checkpoint. The public tests cover a smaller synthetic demonstration. Reliability over longer periods, false eligibility decisions and the effect of scheduling remain open evaluation questions.

## Dashboard design

The mobile and desktop dashboards share a collapsible health panel. The summary shows battery percentage, charging state and overall service health. Expanding it reveals resource usage and individual job states. The panel stays open while values refresh.

A scheduled job normally sits idle between runs. To avoid false alarms, the dashboard checks the schedule and the previous run result together. Missing telemetry appears as unknown. Operators can also see when a disconnected browser is displaying saved results.

### Reliable delivery

The publisher checks delivery history before recovering missed posts. It respects spacing and daily limits so downtime does not lead to a burst of messages. Uncertain deliveries are held back to reduce duplicates.

Read receipts can lag behind client startup. The automatic collector gives the client time to synchronize, revisits recent posts more frequently and preserves confirmed counts if a later sample drops. The interface labels the metric as confirmed reads and displays the last update time. A read receipt alone cannot establish whether someone opened a link.
