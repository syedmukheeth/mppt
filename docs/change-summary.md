# Change summary — revised revenue model (v2.0)

What changed from the v1 deck (commit `6bc49f5`) and why. All figures are base case unless stated and come from `src/content/model.ts`.

## Presentation
| Change | Why |
|---|---|
| Slide 1 title “Sree Shakthi” → **“Transit — Integrated Public Transport Platform”**; footer and page title renamed | Requested; the platform serves all passengers and all four states’ schemes |
| Q02 retitled “Government contracts & pricing”; Sree Shakthi-centric revenue replaced by implementation contract + fixed state licence + optional modules + 25% ad share | Per-bus SaaS removed; contract re-priced bottom-up |
| New slide: development cost build-up (minimum ₹6.57 Cr, recommended ₹7.15 Cr, premium ₹10.15 Cr) | v1 fee (₹4–6 Cr) was at or below cost |
| New slide: pricing-model comparison (per-bus SaaS removed) | Government procurement needs a defensible structure |
| Q03 rebuilt: city-tier economics (metro / tier-2 / rural), city-wise range chart, stricter prohibited list | v1 assumed 100% fill and identical CPM everywhere |
| Q05: one slide per state (AP, TG, TN, KA) + consolidated four-state table; TG added in full | Four-state analysis was requested; TG was a one-line benchmark |
| Q06: four revenue streams, passes slide, peak-hour pricing slide, computed 5-year projection, operator P&L, scenario table | Passes and peak pricing requested; v1 projection was hand-typed |
| Q07: Stree Shakti and equivalents impact table, AP scheme detail slide, ticket-time slide, government ledger | Scheme impact and time reduction requested; v1 misuse-saving assumption removed |
| Q08: cost basis donut and four-state running cost | Matches the new model |
| Q10: 36-month timeline, approvals incl. MV Act s.67 and DPDP Act, new risks slide | Realistic procurement; compliance |
| Exec summary and “challenge” slides added to the opening | Officials need the answer first |
| Unverified claims softened (“validated today in Kurnool” → “tested on Kurnool city routes”; “guarantee zero downtime” → “protect uptime”) | No unsupported claims |
| Six-metric KPI slides get a compact layout; footer label no longer wraps | Layout fixes found in visual QA |

## Financial model
| v1 | v2 |
|---|---|
| Dev contract ₹4–6 Cr (draft) | ₹6.57 Cr minimum / ₹7.15 Cr recommended, from a ₹5.72 Cr cost basis |
| AMC 18% + per-bus SaaS ₹200/bus/month + ₹0.05/ticket | **Removed**; fixed state licence (AP ₹3.7 Cr, TG ₹5.2 Cr, KA ₹8.3 Cr, TN ₹10.2 Cr a year) |
| Ads: 100% fill, ₹40/80/150 CPM, 4.2M users × 30% DAU | Official ridership → tiered adoption; 50/65/80% fill; tiered eCPM; sponsorships. Year 5: ₹17.8 Cr (₹5.1–49 Cr) |
| govAdShare 25% (draft) | **Unchanged** — 25% of gross ad revenue to the transport department |
| Misuse reduction 2–6%, fuel saving 2.5% (unsourced) | Removed from totals; break-even verification test instead |
| Hand-typed 5-year arrays | Computed by state, three scenarios; operator and government ledgers; programme view |
| — | Passes (weekly/monthly/annual), peak-pricing scenarios, ticket-time model, sensitivity analysis |

## New files
- `docs/revised-transport-department-proposal.md` — full proposal (generated)
- `docs/change-summary.md` — this file (generated)
- `docs/financial-model.xlsx` — live-formula model; scenario selector at Inputs!C3
- `docs/financial-model.json` — model inputs and outputs (generated)
- `scripts/dump-model.ts`, `scripts/build_financial_model.py`, `scripts/build-proposal-doc.ts`, `scripts/qa-slides.mjs`, `scripts/export-pptx.py`

## Key findings
- Advertising pays for the platform, not for free travel: Year-5 ads + new passes ≈ 0.27% of the ₹17,676 Cr four-state scheme cost.
- AP has no metro ad market; its net position stays negative through Year 5 (−₹1.1 Cr) — its case is verification of a ₹3,095 Cr scheme.
- Government five-year net: −₹78.4 Cr / −₹29.5 Cr / ₹73.2 Cr (cons / base / opt).
- Operator five-year operating profit: ₹43.9 Cr / ₹52.8 Cr / ₹82.5 Cr.
