# When should a student group receive a post?

**ThinkPad pilot · 30 December 2026**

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

## Automatic AI fallback

A cloud model can run out of requests while the scraper still has work to do. The shared inference client checks the selected model’s budget on each request. If the budget is exhausted, capacity is reserved for other jobs, or the provider returns HTTP 429, it sends the task to Qwen on the ThinkPad. The next eligible request uses the cloud again once the cooldown and budget allow it.

The local runner uses llama.cpp with a JSON schema derived from the same fields and enumerated choices as the cloud request. The client validates the response before returning it. A lock limits concurrent fallback work, and a memory check protects the scraper. The dashboard distinguishes completed local calls from deferrals. Large prompts, contention and invalid output can still delay a job. Local and cloud model quality can differ.

### From a listing to a post

1. The source scout proposes organizers and inspects public listing pages. It checks crawler rules, looks for multiple relevant entries and asks a model to screen the evidence before adding a source.
2. Archive review tracks discovery separately from verification. Finding an organizer link is only the first step.
3. An editor drafts from the official page. A second assessment checks eligibility, dates, fees and claims. The publisher checks the evidence again before sending.
4. The dashboard previews the next eligible draft and its ranking rationale. A rejection excludes the URL and normalized headline. An atomic database check prevents a rejected draft from being reserved for delivery.

Tests exercise budget exhaustion, provider throttling, cloud recovery, invalid structured responses, source screening and rejection of stale previews. The public demo uses synthetic data.

## Duplicate checks

A delivery ledger only knows about the bot’s own sends. A group member can share the same resource independently, sometimes with a different title or a tracking link. The publisher now checks the group history available to its linked client before ranking drafts and again before sending.

The local index stores link and word fingerprints, website domains and timestamps. It does not store sender names or full chat messages. Group messages are excluded from the cloud ranking request. The private dashboard uses titles from public listings and bot deliveries.

| Dashboard view | What an operator can inspect |
| --- | --- |
| Blocked now | Current draft matches, including the reason and date |
| Already posted | Confirmed bot deliveries and recognized group shares |
| Other links | Websites and dates for links without a public title |

For example, a share with a campaign tracking parameter can match the same resource without that parameter. Identifiers that distinguish different applications remain part of the comparison. Title matches are approximate. A mention can cause a false positive, and a screenshot or substantially rewritten post may go undetected. The interface distinguishes likely matches from confirmed deliveries.

## Local link review

A page shared by a group member can reveal an event that the scraper has missed. It can also lead to a recurring source. The system handles those two decisions separately.

- **Identify the page.** The intake filter skips recognized private forms, sign-in routes, invite links and unsupported query parameters. Candidate public addresses are staged in a private runtime directory. The worker checks crawler rules before requesting page content and removes staged addresses after review.
- **Recognize repeat posts.** Local Qwen classification and title rules label the page. The dashboard distinguishes public titles from domain-only estimates. A host guess alone cannot block a new draft by title.
- **Evaluate the source.** The scout looks for recurring listings on the same site. A curated list of eligible indexes and a local model review control automatic enrollment. Existing sources and paused sites remain separate.
- **Verify coverage.** A targeted refresh can recheck selected indexes without waiting for the routine cache interval. Site restrictions and retry delays still apply.

A successful index refresh establishes that listings were retrieved. Each opportunity still needs an individual check for deadlines, location, study level and any team or membership requirements. Tests cover protected URL handling, generic titles, distinct application years and crawler restrictions.
## Screening performance

The ThinkPad monitors 25 additional sources, including Zimbabwean apprenticeship boards, university announcements, engineering societies and open hardware communities. A separate worker checks up to six pages per run with two concurrent requests and a 35% CPU ceiling. It defers work when available memory is low or system load is high.

| Observed on the ThinkPad | Result |
| --- | ---: |
| Prepare 260 candidates on the first pass | 22.89 seconds |
| Prepare the same queue with cached rules | 1.57 seconds |
| Local preliminary batch | 7 records in 121 seconds |

The cache saves repeated text preparation and rule checks. It does not speed up model inference by the same factor. Changing the listing, date or classifier invalidates the relevant results. A preliminary match still needs evidence before publication.

The archive worker uses local inference overnight to preserve cloud capacity. In one observation window, five more candidates received a first check while 16 entered the archive. The pending count grew by 11. Tracking both arrivals and completions makes that difference visible.

## Archive performance

Background workers fetch organizer pages two at a time and use idle CPU to rank excerpts. A separate worker prepares a draft or audit when cloud capacity runs out. The official checker reuses a response only when the prompt, evidence and requested fields match. Publishing still requires an independent audit and a fresh page check.

Between two snapshots about 14 hours apart, pending reviews fell from 323 to 261 while the archive grew from 366 to 381 candidates. In the last observed hour, five listings received a first decision and one arrived. The dashboard counts approvals and holds as decisions. Failed requests, preliminary rankings and removed listings do not count. These observations describe one run and cannot predict sustained throughput.
