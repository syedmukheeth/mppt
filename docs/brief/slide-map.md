# Slide map: question to slide to layout to model

The deck is exactly 12 slides in the order `scripts/audit-telangana-12.ts` checks. All copy lives in `src/content/telangana/presentation12.ts`; every number is imported from `src/content/telangana/blueprintModel.ts`. Slide 2 lists Q1 to Q10 with the slides that answer each; that table is generated from every slide's `answers` field, so it cannot drift.

| # | Slide | Answers | Kind | Layout | Model inputs (`blueprintModel.ts`) |
|---|-------|---------|------|--------|------------------------------------|
| 1 | Cover | | `tg-cover` | `TgCover` in `TelanganaOpening.tsx` | `SOURCE_INPUTS.buses`, `pilotDurationDays` |
| 2 | The 10 questions | all | `tg-agenda` | `TgAgenda` in `TelanganaOpening.tsx` | none |
| 3 | Who it serves | Q1 | `tg-audiences` | `TgAudiences` in `TelanganaOpening.tsx` | none (product screens) |
| 4 | TGSRTC today | Q7 | `tg-financial-position` | `TgFinancialPosition` in `TelanganaFinancials.tsx` | `TGSRTC_FINANCE` revenue, expenditure, implied surplus; `reportedFy2526SurplusCr` |
| 5 | How a ticket earns | Q3 | `tg-ad-funnel` | `TgAdFunnel` in `TelanganaFinancials.tsx` | `DERIVED_OPERATIONS` sessions and impressions |
| 6 | What it earns a year | Q6, Q3 | `tg-revenue-projections` | `TgRevenueProjections` in `TelanganaFinancials.tsx` | `SCENARIO_LIST` (`annualCrExact`) |
| 7 | Other revenue sources | Q6, Q2 | `tg-revenue-channels` | `TgRevenueChannels` in `TelanganaFinancials.tsx` | none (benchmarks in notes) |
| 8 | What TGSRTC and the government gain | Q7, Q2 | `tg-gov-benefits` | `TgGovBenefits` in `TelanganaFinancials.tsx` | `TGSRTC_GAIN`, `TGSRTC_FINANCE.subsidySensitivity` |
| 9 | Cost and who pays | Q8, Q10 | `tg-csr-investment` | `TgCsrInvestment` in `TelanganaImplementation.tsx` | `INVESTMENT_TOTALS`, `pilotBreakdownLakh`, `statewideYear1BreakdownCr` |
| 10 | The 60 day pilot | Q10, Q9 | `tg-pilot-60` | `TgPilot60` in `TelanganaImplementation.tsx` | `pilotDurationDays`, `pilotTargetBuses`, `pilotDailyJourneys` |
| 11 | Statewide rollout and how it scales | Q5, Q4 | `tg-scale-monitoring` | `TgScaleMonitoring` in `TelanganaOperations.tsx` | `SOURCE_INPUTS.routes`, `depots` |
| 12 | The ask | | `tg-closing` | `TgClosing` in `TelanganaOpening.tsx` | `pilotDurationDays`, `pilotTargetBuses` |

## What each slide must show (acceptance criteria)

1. **Cover**: real, credited photograph, "Transit" on a forest panel, three facts (buses, 60 day pilot, target ₹0 upfront State capital subject to funding confirmation).
2. **The 10 questions**: the client's questions, one line each, and the slides that answer them. No figures.
3. **Q1**: four phone screens (children, students, adults, women with the Mahalakshmi zero fare pass), one benefit line each.
4. **Q7 baseline**: revenue and expenditure bars on one axis, the implied surplus as the gap. A pointer to slide 8, no combined figure.
5. **Q3**: funnel to scale from daily journeys to monthly ad views, the ticket ad slot, allowed and banned categories.
6. **Q6**: one chart at 25 paise, 50 paise and ₹1; the 25 paise column in brick as the figure to plan on.
7. **Q6 and Q2**: one table of six channels: who pays, how it is measured, status.
8. **Q7 and Q2**: range waterfall of ad share, paper savings and paid fare recovery (hatched); partnership terms; the Mahalakshmi sensitivity on the right, hatched and never added.
9. **Q8 and Q10**: stacked cost bars for the pilot and statewide year 1; running costs not in the Blueprint shown as "Requires confirmation"; target ₹0 State capital in brick; the CSR Schedule VII line.
10. **Q10 and Q9**: 60 day Gantt with approval gates; pilot scope in one line; verification matrix for eligibility, conductors, drivers, routes and timings.
11. **Q5 and Q4**: real Telangana map with the three rollout phases and routes and depots; four step scale flow and the light dashboard.
12. **The ask**: what happens after a yes, what TGSRTC provides, and the one decision on a forest panel.

Anything not confirmed by TGSRTC is hatched or labelled "Requires confirmation from TGSRTC".
