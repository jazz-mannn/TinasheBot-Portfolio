# How do you catch a missed opportunity?

**ThinkPad pilot · 30 December 2026**

A student competition was declined for group publication, yet its rules explicitly allowed university students from every country and year. A separate competition alert had already caught it. The discrepancy exposed a design problem. A decision about what belongs in a student group cannot reliably answer whether one particular student can apply.

## Review flow

| Stage | Decision | Safeguard |
| --- | --- | --- |
| Discovery | Collect public feeds, listing pages and company openings | Administrators can pause a host or one entry. Custom sources require public HTTPS addresses. |
| Prioritisation | Rules and a local Qwen model rank titles | A low model score cannot reject an opportunity. Each busy source retains an oldest-first slot. |
| Screening | A smaller cloud model screens batches before a larger model evaluates selected records | Group suitability and individual eligibility are separate outcomes. |
| Second check | Revisit declines and uncertain cases against source excerpts | New evidence can reopen review. A recovered lead can trigger a private alert without posting to the group. |
| Administrator review | Record an override with a reason, or restore the automatic decision | Version checks prevent a stale tab from overwriting a newer choice. Overrides only affect the review dashboard. |

## What the deployment showed

The source directory contained 220 entries across 128 hosts. The company view ranked employers by listing count, with five initially visible and up to twenty on expansion. Public indexes can lag employer sites, so the application page remains the place to verify availability.

In a dated snapshot, 1,320 of 1,384 queued URLs had a detail page. Another 49 were waiting and 15 needed a retry. A fetched page can still lack a deadline or evidence of geographic eligibility. Reporting those stages separately makes the remaining work visible.

Of 34 original declines reviewed again, three listings met the applicant criteria. Two described the same volunteer programme. This targeted check found two distinct opportunities, but cannot estimate accuracy across the whole feed.

## Verification and limits

The private Python suite passed 88 tests, including source preferences, URL validation, screening and reversible decisions. Phone-width checks exercised the source directory, company ranking and review controls. The public repository contains an offline demonstration with synthetic data. It does not contain the operational database, credentials or private dashboard routes.

The pilot remains constrained by inference quotas, source availability and incomplete eligibility rules. A passing test suite does not establish continuous delivery or guarantee that every suitable listing will be found.