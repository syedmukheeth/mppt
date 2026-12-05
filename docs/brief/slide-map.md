# Slide Map — Question → Slides → Content File

Use this map when ingesting the PDFs: every extracted fact should land in exactly one row.

| Q | Section title | Slides (kind) | Content file | Model inputs (`src/content/model.ts`) |
|---|---------------|---------------|--------------|------------------------------------|
| — | Opening | `cover`, `statement`, `agenda` | `src/content/sections/00-opening.ts` | `usage.*` (`registeredUsers`) |
| 01 | Target users | `divider`, `audiences`, `kpis` | `01-target-users.ts` | — |
| 02 | Government contracts & pricing | `divider`, `cards`, `table` ×2 | `02-government-revenue.ts` | `devContract`, `licenceFor()`, `stateImpl()` |
| 03 | Advertising revenue | `divider`, `cards`, `chart` | `03-ad-revenue.ts` | `ads.*` |
| 04 | Scalability | `divider`, `architecture`, `cards` | `04-scalability.ts` | `scale.*` |
| 05 | Four-state expansion | `divider`, `split`, `table` | `05-four-states.ts` | — (state table lives in the content file) |
| 06 | Revenue model | `divider`, `cards`, `chart` | `06-revenue-model.ts` | `projection.*` |
| 07 | Government benefits | `divider`, `kpis`, `chart` | `07-government-benefits.ts` | `govBenefits.*` |
| 08 | Development cost | `divider`, `chart`, `table` | `08-development-cost.ts` | `cost.*` |
| 09 | Data accuracy | `divider`, `process`, `table` | `09-data-accuracy.ts` | — |
| 10 | Implementation & funding | `divider`, `timeline`, `cards` | `10-implementation.ts` | `funding.*` (phases live in the content file) |
| — | Close | `summary`, `closing` | `src/content/sections/99-closing.ts` | derived totals |

## What each question must show (acceptance criteria)

1. **Target users** — one card per segment (children, students, adults, women) with 3–4
   features + the concrete benefit. Women's card leads with the Sree Shakthi free-travel flow.
2. **Government contracts & pricing** — implementation contract (cost build-up, minimum and
   recommended price), fixed annual state licence, optional modules; **no per-bus or per-ticket
   fees** (removed in v2.0).
3. **Ad revenue** — ad formats allowed (and banned categories), the impression math, and a
   conservative/base/optimistic annual figure.
4. **Scalability** — architecture diagram + capacity targets (users, concurrent sessions,
   buses, GPS events/sec, uptime, latency) + how multi-corporation tenancy works.
5. **Four states** — per-state benefit, shared-core vs state-specific split, policy/regulation
   differences table.
6. **Revenue model** — all streams in one view + 5-year stacked projection.
7. **Government benefits at 4.2M users** — savings from misuse reduction, operations, paper,
   plus revenue to government; all derived from stated assumptions.
8. **Development cost** — initial funding (build + pilot), annual run cost by category
   (servers, maintenance, security, salaries, upgrades), team composition.
9. **Data accuracy** — per data type: source, verification method, refresh cadence, accuracy
   target.
10. **Implementation** — phased timeline (build → pilot → state 1 → states 2–4), funding per
    phase, required approvals checklist.
