# Integrated Digital Public Transport Platform for Telangana
## Proposal to the Government of Telangana and TGSRTC — detailed notes for the 10-slide presentation

> Proposal and forecast, December 2026. Prices are a **quotation**, not an approved procurement price. Advertising and pass revenue are **forecasts**, not secured revenue. No fare change is proposed. Every figure is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx; assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.

**Presentation:** exactly 10 slides (title and closing included). Open `http://localhost:5173/?edition=tg` (`npm run dev`), or use `exports/transit-telangana.pptx` / `.pdf` (`EDITION=tg npm run export:pptx`, `EDITION=tg npm run export:pdf`).

## Slide 1 — Proposal

**Headline:** Integrated Digital Public Transport Platform for Telangana

**On the slide:**
- Eyebrow: Proposal to the Government of Telangana & TGSRTC · December 2026
- Title: Integrated Digital Public Transport Platform for Telangana
- Vision: Vision: one connected service for every TGSRTC passenger — tickets, passes, live buses and verified free travel — built on TGSRTC’s existing digital services.
- Prepared for: TGSRTC & Transport Department
- TGSRTC scale (official): 10,221 buses · 61.14 lakh/day
- Status: Proposal — forecasts, not approved prices
- Evidence: 30 sourced inputs · 48 assumptions

**Speaker notes:** Value proposition in one line: integrate what TGSRTC already runs (MeeTicket, MeeSeva MeTicket, OPRS, UPI on i-TIMS, Gamyam) into one passenger service, add a trip-level record of Mahalakshmi journeys, and fund part of it through advertising and new pass sales. Scale figures are TGSRTC’s own: 10,221 buses as on 31-10-2026 and 61.14 lakh passengers a day (operational data up to October 2026). Every figure in this deck is official (TGSRTC or Government of Telangana), reported (attributed press figure), or a labelled assumption; the full register is docs/telangana-financial-evidence-register.md. Prices are our quotation, not an approved procurement price. Advertising and pass revenue are forecasts.

**Sources:** see notes

## Slide 2 — Telangana transport landscape

**Headline:** TGSRTC carries 61.14 lakh passengers a day — its digital services are fragmented

**On the slide:**
- Table — Indicator | Figure | Date | Source
-   Operational scale | 10,221 buses (6,633 own, 3,588 hired); 98 depots | 31-10-2026 | TGSRTC (official)
-   Passenger demand | 61.14 lakh passengers/day; occupancy 87.9% | Apr–Oct 2026 | TGSRTC (official)
-   Existing digital services | MeeTicket QR tickets, ₹600 weekly pass; MeeSeva MeTicket (OPRS, monthly passes, T-24); UPI ₹505.95 Cr in 11 months | Feb–Oct 2026 | TGSRTC via press (reported)
-   Key challenge | Cost ₹67.86/km vs earnings ₹60.29/km; −₹575.3 Cr Apr–Oct 2026 | Apr–Oct 2026 | TGSRTC (official, provisional)
-   Digital opportunity | Tickets, passes, reservations and tracking sit in separate apps; free-travel claims are not recorded trip by trip | 2026 | Our assessment

**Speaker notes:** All operational figures are from TGSRTC’s website (“The Corporation”, operational data up to October 2026; provisional, not audited). Daily earnings average ₹2,089.13 lakh (= ₹20.89 Cr). Cost per km rose from ₹64.32 (Apr–Oct 2025) to ₹67.86; the cumulative result moved from −₹249.55 Cr to −₹575.3 Cr. Existing digital services: MeeTicket (launched Oct 2026 with the bus–Metro common pass: dynamic-QR tickets and a ₹600 weekly pass); MeeSeva MeTicket Mobile (Feb 2026: 1,710 OPRS services, five monthly passes ₹1,400–₹5,000, T-24 at 16,830 tickets a day); UPI on i-TIMS machines (₹505.95 Cr over 11 months, 64.17 lakh digital tickets in June 2026); Gamyam tracking (rated 2.1/5). These are reported in the press from TGSRTC statements. A FY 2025-26 surplus of ₹1,059 Cr is reported in the press but not reconciled with audited accounts — Requires confirmation from TGSRTC.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [Telangana Today, 3 Jul 2026 (UPI)](https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months)

## Slide 3 — Platform & passenger benefits

**Headline:** Five passenger benefits that connect TGSRTC’s existing apps

**On the slide:**
- Intro: Integrates MeeTicket, MeeSeva, OPRS and i-TIMS through approved APIs.
- QR ticketing: Ticket in seconds; validated on i-TIMS.
- Weekly, monthly, annual: Existing passes; annual proposed for approval.
- Live buses: All buses tracked; arrivals and alerts.
- Digital payments: UPI and cards via TGSRTC’s gateway.
- Accessibility: Telugu, English, Urdu; GIGW 3.0.

**Speaker notes:** How it complements TGSRTC services: MeeTicket already issues dynamic-QR city tickets and the ₹600 weekly pass; MeeSeva MeTicket already handles OPRS bookings, five monthly passes and T-24; i-TIMS machines already take UPI. We do not duplicate these. The platform brings them into one passenger app through APIs that TGSRTC (and ESD/ITE&C for MeeSeva, HMRL for the common pass) must approve — no API access is assumed. New elements: live location for all buses from GPS feeds (replacing Gamyam’s data source), QR validation of app tickets on i-TIMS (if the machines can scan QR; otherwise handhelds costing up to ₹10.2 Cr would be needed, outside all totals), an optional digital zero-fare QR for Mahalakshmi passengers with a trip-level record, and an annual pass proposal that needs fare approval. Ticket time: a cash ticket takes about 20 seconds versus about 2 seconds to scan a QR (team estimate, not measured on TGSRTC buses). Accessibility follows GIGW 3.0 (WCAG 2.1 AA) and the RPwD Act 2016.

**Sources:** [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [GIGW 3.0 accessibility guidelines](https://guidelines.india.gov.in/accessibility-guidelines-and-attributes/)

## Slide 4 — Advertising revenue

**Headline:** Advertising: ₹1–9.6 Cr a year by Year 5 (forecast)

**On the slide:**
- Intro: In-app banners, sponsored placements, brand partnerships. Hyderabad is 77% (base). No tobacco, alcohol or gambling.
- Table — Year 5 (forecast) | Conservative | Base | Optimistic
-   Peak monthly app users | 5.7 lakh | 11.5 lakh | 17.5 lakh
-   Ad impressions sold / month | 58 lakh | 217 lakh | 530 lakh
-   Fill rate · Hyderabad eCPM | 50% · ₹60 | 65% · ₹100 | 80% · ₹150
-   Hyderabad (display + sponsorship) | ₹0.72 Cr | ₹2.44 Cr | ₹7.54 Cr
-   Tier-2 cities, towns & sponsorship | ₹0.28 Cr | ₹0.74 Cr | ₹2.02 Cr
-   Total per month · per year | ₹8 L · ₹1 Cr | ₹26 L · ₹3.18 Cr | ₹80 L · ₹9.56 Cr
- Footnote: Revenue = impressions sold ÷ 1,000 × eCPM. Users, adoption and eCPM are assumptions: requires confirmation from tgsrtc.

**Speaker notes:** Method (base-case values; full formulas in the workbook). Riders = 61.14 lakh trips ÷ 2. Eligible = riders with a smartphone and data: Hyderabad 70%, tier-2 55%, towns 40% (no state data could be read — Requires confirmation from TGSRTC). Active = eligible × peak adoption 40%/30%/20%, reached 36 months after each area launches (assumption — Requires confirmation from TGSRTC). Impressions: journey screens 1.5 a day for all users; ticket screens 2 a day only for paying passengers — Mahalakshmi zero-fare tickets carry no ads. 10% of inventory is reserved free for government messages; fill 65%. Only 55% of users are assumed to consent to location-based ads under the DPDP Act; others see contextual ads at 60% of the price. eCPM: Hyderabad ₹100, tier-2 ₹60, towns ₹30 per 1,000 — assumptions; programmatic Indian banner eCPMs are roughly $0.10–1.50 (reported). Sponsorships (none secured): Hyderabad ₹1 Cr and rest ₹0.5 Cr a year. Advertising is sold plus 18% GST (passed through, excluded). TGSRTC receives 25% of gross: ₹0.79 Cr in Year 5 (base). Excluded categories: tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political, predatory lending.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Bidlogic mobile eCPM data, Jan 2026](https://bidlogic.io/2026/01/30/what-happened-to-mobile-app-ecpms-in-q4-2025/); Proposal assumption (this model) (`src/content/telangana/model.ts`)

## Slide 5 — Additional revenue

**Headline:** New pass sales could add ₹8.3 Cr a year to TGSRTC fare revenue

**On the slide:**
- Intro: Pass revenue belongs to TGSRTC; only genuinely new sales are counted. No approved fare is changed.
- Table — Opportunity | Pricing basis | Year-5 revenue | Status
-   Weekly pass | Existing ₹600 (MeeTicket) | In pass total | Existing fare
-   Monthly passes | Existing ₹1,400–₹5,000, five categories | In pass total | Existing fares
-   Annual pass | Proposed 10 × monthly = ₹14,000 (City Ordinary) | In pass total | Needs fare approval
-   New pass revenue (TGSRTC) | 8% of paying users buy in-app; 15% is new | ₹8.32 Cr (₹1.8–25.1 Cr) | Requires confirmation from TGSRTC
-   Sponsorships | Hyderabad ₹1 Cr, other cities ₹0.5 Cr a year | ₹1.5 Cr (in ads) | None secured
-   Commercial partnerships | Employer passes, bus–Metro pass, retail offers | Not quantified | To negotiate

**Speaker notes:** Pricing methodology: existing fares are the anchor and are not changed — the ₹600 MeeTicket weekly pass and five monthly passes (City Ordinary ₹1,400, Metro Express ₹1,600, Metro Deluxe ₹1,800, Green Metro Luxury AC ₹2,200, Pushpak AC ₹5,000; reported, Feb 2026). The annual pass is a proposal: 10 × the monthly price (two months free), requiring a fare notification by the state (Motor Vehicles Act 1988, s.67). Revenue: app pass holders = monthly app users × share not travelling free × 8% uptake (assumption); average pass value = City Ordinary ₹1,400 in Hyderabad, ×0.75 in tier-2 cities and ×0.5 in towns (assumptions). Year-5 app pass sales are ₹55.5 Cr, but most would otherwise be bought at counters, MeeSeva or MeeTicket, so only 15% (₹8.32 Cr) is counted as new revenue to TGSRTC, less a 0.5% payment-gateway cost. None of this is platform revenue. Commercial partnerships (employer-paid passes, bus–Metro integration with HMRL, retail offers) are opportunities only and carry no figure. No peak-hour fare change is proposed.

**Sources:** [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); Proposal assumption (this model) (`src/content/telangana/model.ts`)

## Slide 6 — Mahalakshmi scheme

**Headline:** Mahalakshmi: women’s savings are not TGSRTC losses — the state reimburses

**On the slide:**
- Intro: Free bus travel for women since December 2023; the state reimburses TGSRTC for zero-fare tickets.
- 35 lakh+ — women travel free each day (TGSRTC, March 2026)
- ₹10,000 Cr — saved by women since launch (Passenger benefit, not a loss)
- ₹4,305 Cr — reimbursement budget, 2026-27 (Budget in Brief, p.15 (official))
- −₹575.3 Cr — TGSRTC result, Apr–Oct 2026 (Provisional; scheme effect not separable)
- ₹9.07 Cr — platform inflow to TGSRTC, Year 5 (25% ad share + new passes (base))

**Speaker notes:** Mahalakshmi gives women in Telangana free travel on TGSRTC ordinary and express buses since 9 December 2023. TGSRTC reported (March 2026) more than 290 crore zero-fare tickets in about 28 months, more than 35 lakh women a day, and ₹10,000 Cr saved by women — that saving is the passengers’ benefit, not money TGSRTC lost, because the state reimburses TGSRTC for zero-fare tickets. Reimbursement: ₹4,305 Cr budget estimate for 2026-27 (Budget in Brief, page 15, Table 10; official); ₹358.79 Cr a month reported for 2025-26. Reimbursement actually received and outstanding: reports conflict (about 80% paid per TGSRTC management; about ₹2,700 Cr pending per unions; “₹8,000 Cr assistance” per the Chief Minister, May 2026) — Requires confirmation from TGSRTC. Documented financial position: TGSRTC’s own provisional figures show −₹575.3 Cr for April–October 2026 (−₹249.55 Cr a year earlier); the press reports a FY 2025-26 surplus of ₹1,059 Cr. The scheme’s effect cannot be separated from fuel, wages and fleet with the available data, so we do not call it loss-making. Contribution of new commercial revenue: in Year 5 (base) TGSRTC would receive ₹0.79 Cr from its 25% advertising share and ₹8.32 Cr of new pass revenue — about 0.21% of the reimbursement budget. It supports sustainability at the margin; it does not replace reimbursement. A trip-level digital record of zero-fare journeys can support full and timely claims.

**Sources:** [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf); [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation)

## Slide 7 — Consolidated financial model

**Headline:** TGSRTC net −₹6.1 Cr over five years (base forecast)

**On the slide:**
- Table — ₹ crore (forecast) | Cons. Y5 | Base Y5 | Opt. Y5 | Base / month | Base 5-yr
-   Advertising (display) | ₹0.25 Cr | ₹1.68 Cr | ₹6.56 Cr | ₹0.14 Cr | ₹4.13 Cr
-   Other revenue: sponsorships | ₹0.75 Cr | ₹1.5 Cr | ₹3 Cr | ₹0.13 Cr | ₹4.25 Cr
-   → 25% of advertising to TGSRTC (baseline) | ₹0.25 Cr | ₹0.79 Cr | ₹2.39 Cr | ₹0.07 Cr | ₹2.09 Cr
-   Pass revenue, new, net of gateway (to TGSRTC) | ₹1.74 Cr | ₹8.28 Cr | ₹24.94 Cr | ₹0.69 Cr | ₹20.06 Cr
-   Paper-ticket saving (to TGSRTC) | ₹0.72 Cr | ₹1.45 Cr | ₹2.21 Cr | ₹0.12 Cr | ₹3.42 Cr
-   Implementation fee (one-time, case A) | — | — | — | — | ₹7.06 Cr
-   Annual licence (fixed, not per bus) | ₹6.6 Cr | ₹6.6 Cr | ₹6.6 Cr | ₹0.55 Cr | ₹24.57 Cr
-   Infrastructure costs | −₹1.75 Cr | −₹3.01 Cr | −₹4.32 Cr | −₹0.25 Cr | −₹7.89 Cr
-   Maintenance & operating costs | −₹1.85 Cr | −₹2.24 Cr | −₹3.39 Cr | −₹0.19 Cr | −₹8.17 Cr
-   Operator surplus / (deficit) | ₹3.76 Cr | ₹3.73 Cr | ₹6.06 Cr | ₹0.31 Cr | ₹17.14 Cr
-   TGSRTC net position | −₹3.88 Cr | ₹3.93 Cr | ₹22.94 Cr | ₹0.33 Cr | −₹6.05 Cr

**Speaker notes:** Year 5 = the fifth year after contract award. All figures are forecasts, not guaranteed revenue. Operator five-year surplus (base): ₹17.1 Cr. How to read the table. Operator surplus = implementation fee + licence + 75% of advertising − build cost − infrastructure − maintenance & operating costs (including 15% ad commission and 3% ad serving). TGSRTC net = 25% of advertising + new pass revenue − payment-gateway cost + paper saving − implementation fee − licence. Fees appear on both sides and cancel in a combined view, so nothing is double-counted. The 25% is the baseline carried unchanged from the original proposal: 25% of gross advertising revenue (display + sponsorship) goes to the transport department. Infrastructure = cloud, database, CDN, maps, SMS and GPS telemetry (₹1.5, ₹0.3, ₹0.1 per monthly user per month; ₹40 per bus per month). Maintenance & operating = helpdesk ₹0.6 Cr a year, Telangana’s 25% share of the shared maintenance, security and compliance team, and ad sales costs. The one-time build cost of ₹4.71 Cr falls in Year 1 and is included in the operator’s five-year total. Operator break-even: month 13. TGSRTC turns cumulatively positive from month — (not within 60 months) in the base case; conservative five-year TGSRTC net is −₹25 Cr, optimistic ₹39.9 Cr. Case B (core already built for another state): base five-year TGSRTC net −₹1.8 Cr. Every value is a formula in docs/telangana-financial-model.xlsx and is re-computed independently by scripts/validate_telangana.py.

**Sources:** Proposal assumption (this model) (`src/content/telangana/model.ts`); [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf)

## Slide 8 — Development contract

**Headline:** Recommended implementation fee ₹7.06 Cr; minimum ₹6.5 Cr

**On the slide:**
- Intro: Deliverables: passenger app, QR validation, Mahalakshmi digital record, MIS, seven integrations, training for 98 depots, 12-month warranty. No per-bus fee.
- Table — Item | How it is calculated | ₹ Cr (excl. GST)
-   Development cost | 31,920 hours × ₹991/hour + ₹1.55 Cr non-labour | ₹4.71 Cr
-   Minimum price | Cost + 15% delivery risk + 5% warranty + 15% margin | ₹6.5 Cr
-   Recommended implementation fee | Same with 25% margin; range ₹5.81–8.35 Cr | ₹7.06 Cr
-   If the core is already built elsewhere | 14,115 hours; Telangana integrations in full | ₹3.82 Cr
-   Annual licence | Hosting, security, helpdesk, maintenance, upgrades + 20% | ₹5.7 Cr / year
-   Optional support beyond licence | Rate card ₹1,239/hour (blended rate + 25%) | On request

**Speaker notes:** Development cost is calculated, not chosen: a 19-package work breakdown (design, build, seven integrations weighted ×1.4–2.0 for complexity, security and DPDP compliance, QA and load testing, DevOps, documentation, project management, and three months of pilot support) totals 31,920 hours if Telangana is the first state. The blended rate of ₹991/hour is the 21-person team’s fully loaded monthly cost divided by 160 productive hours per person; team rates are planning assumptions to be checked against the developer’s payroll. Non-labour (₹1.55 Cr): cloud for build and pilot, CERT-In empanelled audit, payment/SMS/maps set-up, 300 pilot validators, training for 98 depots at ₹20,000 each, PMO and legal. Price points: floor ₹5.81 Cr (90% of hours, 10% risk), minimum ₹6.5 Cr, recommended ₹7.06 Cr, upper ₹8.35 Cr (120% of hours, 20% risk). Milestones: 20% on contract, 40% at core readiness, 40% at go-live. The licence (₹5.7 Cr a year, 5% annual escalation) is cost-based and replaces any AMC; ₹9.6 Cr if no other state shares the core. The per-bus SaaS model has been removed completely. Optional support (extra depots, on-site staff, new features) is billed at the rate card. Excludes GST and QR validator hardware (up to ₹10.2 Cr if i-TIMS machines cannot scan QR — Requires confirmation from TGSRTC). This is a quotation, not an approved procurement price.

**Sources:** Proposal assumption (this model) (`src/content/telangana/model.ts`)

## Slide 9 — Implementation & scalability

**Headline:** Pilot first, then Hyderabad, other cities, statewide

**On the slide:**
- Months 0–12: 1. Build & initial pilot — Integrations; pilot on selected routes (₹7.06 Cr)
- Months 12–18: 2. Hyderabad roll-out — City services, ~25 lakh trips/day (₹5.7 Cr/yr)
- Months 18–24: 3. Other Telangana cities — Warangal, Karimnagar, Nizamabad, Khammam
- Months 24–36: 4. Wider TGSRTC integration — District services, OPRS, HMRL pass
- Milestone, month 12: Go / no-go
- Milestone, month 19: Cities live
- Milestone, month 25: Statewide

**Speaker notes:** Month 1 is contract award (procurement time before it is not shown). Phase 1 (months 1–12): discovery and API confirmation, core build, integrations with i-TIMS, MeeSeva MeTicket, MeeTicket, OPRS, GPS feeds, HMRL and the payment gateway, then a pilot on selected routes measuring boarding time, adoption and claim records; TGSRTC decides go/no-go at month 12. Phase 2: Hyderabad from month 13. Phase 3: tier-2 cities from month 19. Phase 4: district and rural services from month 25. Adoption is assumed to ramp over 36 months in each area. Technical requirements: documented APIs and data access (not assumed), i-TIMS QR capability (Requires confirmation from TGSRTC), MeitY-empanelled Indian cloud, CERT-In audit, DPDP Act compliance, DLT-registered SMS. Scalability: sized for 10,221 buses and 61.14 lakh daily trips; auto-scaling cloud with load testing before each phase; Telangana runs as one tenant with depots, routes and passes configured in admin, not code.

**Sources:** Proposal assumption (this model) (`src/content/telangana/model.ts`); [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation)

## Slide 10 — Partnership & next steps

**Headline:** Pilot first, scale on evidence

**On the slide:**
- Closing statement: Pilot first, scale on evidence
- Revenue potential: ₹3.2 Cr ads and ₹8.3 Cr new passes a year by Year 5 (base forecast).
- Passengers & operations: One app for tickets, passes, live buses; faster boarding.
- Financial sustainability: TGSRTC net −₹6.1 Cr over five years (base); fixed licence, no per-bus fee.
- Next steps: Confirm open inputs; approve a paid pilot; name data owners.

**Speaker notes:** Closing statement: we propose a measured partnership — a paid pilot with agreed measurements before any statewide commitment. Summary (base case, forecasts): advertising ₹3.18 Cr gross in Year 5 (range ₹1–9.6 Cr); new pass revenue to TGSRTC ₹8.32 Cr (range ₹1.8–25.1 Cr); TGSRTC five-year net −₹6.1 Cr (conservative −₹25 Cr, optimistic ₹39.9 Cr). Operational improvement: about 3,100 conductor-hours a day could be freed by Year 5 if digital tickets replace cash tickets (estimate, to be measured in the pilot). Requested partnership: (1) confirm the open inputs — Hyderabad ridership, smartphone access, Mahalakshmi reimbursement status, audited accounts, i-TIMS QR capability, API availability; (2) approve a paid discovery phase and pilot; (3) nominate owners for data access at TGSRTC IT, MeeSeva (ESD/ITE&C) and HMRL.

**Sources:** see notes

---

# Supporting material (not presentation slides)

## A. Advertising calculation

```
riders/day        = passengers/day (TG-03) ÷ trips per rider (A-03); Hyderabad from TG-04
eligible          = riders × smartphone-and-data share (A-05..A-07)
DAU               = eligible × peak adoption (A-08..A-10) × scenario multiplier (A-11) × ramp
                    ramp = min(1, months since that area launched ÷ 36); Hyderabad launches month 13, tier-2 +6, towns +12 (A-41, A-42)
MAU               = DAU ÷ 0.45 (A-13)
impressions/month = DAU × [ticket impressions (A-14) × (1 − Mahalakshmi share) + journey impressions (A-15)] × 365/12
sold impressions  = impressions × (1 − 10% PSA reserve, A-16) × fill rate (A-17)
revenue           = sold ÷ 1,000 × eCPM (A-20..A-22) × [consent (A-18) + (1 − consent) × 0.6 (A-19)]
gross advertising = display + sponsorships (A-23, A-24)
TGSRTC share      = 25% of gross (A-27) — baseline unchanged; operator pays 15% commission (A-25) and 3% serving (A-26)
```

| Market (base) | Riders/day | Eligible | Peak DAU | eCPM loc./contextual | Year-5 / month | Year-5 / year |
|---|---|---|---|---|---|---|
| Hyderabad | 12.5 lakh | 70% | 3.5 lakh | ₹100 / ₹60 | ₹12 L | ₹1.4 Cr |
| Other cities (tier-2) | 2.71 lakh | 55% | 44,700 | ₹60 / ₹36 | ₹1 L | ₹11 L |
| Towns & rural | 15.36 lakh | 40% | 1.2 lakh | ₹30 / ₹18 | ₹1 L | ₹13 L |

## B. Pass revenue calculation

```
app pass sales    = MAU × (1 − Mahalakshmi share) × uptake (A-43) × pass value
pass value        = City Ordinary monthly pass ₹1,400 (TG-21) × 1 (Hyderabad), × 0.75 (tier-2, A-45), × 0.5 (towns, A-46)
new revenue       = app pass sales × incremental share (A-44) — the rest would be sold through counters, MeeSeva or MeeTicket
TGSRTC receives   = new revenue × (1 − 0.5% gateway cost, A-47)
annual pass       = proposal only: 10 × monthly (A-48), requires fare approval (MV Act 1988 s.67)
```

| Scenario | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Conservative | ₹0 Cr | ₹0.27 Cr | ₹0.82 Cr | ₹1.42 Cr | ₹1.75 Cr | ₹4.26 Cr |
| Base case | ₹0 Cr | ₹1.24 Cr | ₹3.88 Cr | ₹6.72 Cr | ₹8.32 Cr | ₹20.16 Cr |
| Optimistic | ₹0 Cr | ₹3.69 Cr | ₹11.61 Cr | ₹20.19 Cr | ₹25.07 Cr | ₹60.56 Cr |

## C. Consolidated cash flow (case A, annual totals of the monthly model)

**Conservative**
| ₹ crore | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Advertising (gross) | — | ₹0.04 Cr | ₹0.75 Cr | ₹0.96 Cr | ₹1 Cr | ₹2.75 Cr |
| 25% to TGSRTC | — | ₹0.01 Cr | ₹0.19 Cr | ₹0.24 Cr | ₹0.25 Cr | ₹0.69 Cr |
| New pass revenue to TGSRTC | — | ₹0.27 Cr | ₹0.82 Cr | ₹1.42 Cr | ₹1.75 Cr | ₹4.26 Cr |
| Implementation fee | ₹4.24 Cr | ₹2.82 Cr | — | — | — | ₹7.06 Cr |
| Licence | — | ₹5.7 Cr | ₹5.99 Cr | ₹6.28 Cr | ₹6.6 Cr | ₹24.57 Cr |
| Operator surplus / (deficit) | −₹0.47 Cr | ₹6.22 Cr | ₹3.7 Cr | ₹3.68 Cr | ₹3.76 Cr | ₹16.88 Cr |
| TGSRTC net | −₹4.24 Cr | −₹8.15 Cr | −₹4.66 Cr | −₹4.06 Cr | −₹3.88 Cr | −₹24.99 Cr |

Operator break-even month: 13 · TGSRTC cumulative positive from month: not within 60

**Base case**
| ₹ crore | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Advertising (gross) | — | ₹0.27 Cr | ₹2.06 Cr | ₹2.88 Cr | ₹3.18 Cr | ₹8.38 Cr |
| 25% to TGSRTC | — | ₹0.07 Cr | ₹0.51 Cr | ₹0.72 Cr | ₹0.79 Cr | ₹2.09 Cr |
| New pass revenue to TGSRTC | — | ₹1.24 Cr | ₹3.88 Cr | ₹6.72 Cr | ₹8.32 Cr | ₹20.16 Cr |
| Implementation fee | ₹4.24 Cr | ₹2.82 Cr | — | — | — | ₹7.06 Cr |
| Licence | — | ₹5.7 Cr | ₹5.99 Cr | ₹6.28 Cr | ₹6.6 Cr | ₹24.57 Cr |
| Operator surplus / (deficit) | −₹0.47 Cr | ₹6.19 Cr | ₹3.9 Cr | ₹3.79 Cr | ₹3.73 Cr | ₹17.14 Cr |
| TGSRTC net | −₹4.24 Cr | −₹7.03 Cr | −₹0.97 Cr | ₹2.26 Cr | ₹3.93 Cr | −₹6.05 Cr |

Operator break-even month: 13 · TGSRTC cumulative positive from month: not within 60

**Optimistic**
| ₹ crore | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Advertising (gross) | — | ₹1.02 Cr | ₹5.63 Cr | ₹8.35 Cr | ₹9.56 Cr | ₹24.56 Cr |
| 25% to TGSRTC | — | ₹0.26 Cr | ₹1.41 Cr | ₹2.09 Cr | ₹2.39 Cr | ₹6.14 Cr |
| New pass revenue to TGSRTC | — | ₹3.69 Cr | ₹11.61 Cr | ₹20.19 Cr | ₹25.07 Cr | ₹60.56 Cr |
| Implementation fee | ₹4.24 Cr | ₹2.82 Cr | — | — | — | ₹7.06 Cr |
| Licence | — | ₹5.7 Cr | ₹5.99 Cr | ₹6.28 Cr | ₹6.6 Cr | ₹24.57 Cr |
| Operator surplus / (deficit) | −₹0.47 Cr | ₹6.46 Cr | ₹5.38 Cr | ₹5.9 Cr | ₹6.06 Cr | ₹23.32 Cr |
| TGSRTC net | −₹4.24 Cr | −₹4.31 Cr | ₹7.93 Cr | ₹17.61 Cr | ₹22.94 Cr | ₹39.93 Cr |

Operator break-even month: 13 · TGSRTC cumulative positive from month: 37

Case B (core already built for another state), base: TGSRTC five-year net −₹1.85 Cr; operator ₹17.05 Cr.

## D. Contract price calculation

Blended rate = team monthly cost ÷ (21 people × 160 h) = ₹991/hour.

| Work package | Case A hours | Case B hours |
|---|---|---|
| Design: Discovery, requirements & solution design | 1,300 | 650 |
| Build: Passenger app (Android, iOS, PWA; Telugu, English, Urdu; GIGW accessibility) | 4,600 | 690 |
| Build: Ticketing, passes, dynamic QR & conductor validation (offline-capable) | 3,700 | 555 |
| Build: Mahalakshmi zero-fare digital ticket & eligibility rules | 1,300 | 780 |
| Integrate: i-TIMS ticket machines (QR scan, settlement) | 1,200 | 1,200 |
| Integrate: MeeSeva MeTicket / MeeTicket (tickets, passes, T-24) | 1,200 | 1,200 |
| Integrate: OPRS reservations | 600 | 600 |
| Integrate: Bus GPS / AIS-140 feeds (replaces Gamyam data source) | 750 | 750 |
| Integrate: Bus–Metro common pass (HMRL) | 600 | 600 |
| Integrate: Payment gateway (UPI, cards) | 300 | 300 |
| Integrate: Mahalakshmi smart card / identity verification | 350 | 350 |
| Build: Admin, MIS & finance reconciliation | 2,300 | 460 |
| Build: Ad server, ad-policy controls & DPDP consent | 1,100 | 110 |
| Assure: Security engineering, VAPT fixes, DPDP compliance | 1,100 | 330 |
| Assure: QA, performance & load testing | 2,600 | 1,300 |
| Deploy: DevOps, deployment & disaster recovery | 1,100 | 330 |
| Deploy: Documentation & training material | 600 | 300 |
| Manage: Project management & governance | 2,180 | 1,090 |
| Support: Pilot support & hypercare (3 months, half team) | 5,040 | 2,520 |
| **Total** | **31,920** | **14,115** |

| Price point | Case A | Case B |
|---|---|---|
| Direct cost (labour + non-labour) | ₹4.71 Cr | ₹2.54 Cr |
| Floor (90% hours, 10% risk, 5% warranty, 15% margin) | ₹5.81 Cr | ₹3.18 Cr |
| Minimum (15% risk, 5% warranty, 15% margin) | ₹6.5 Cr | ₹3.51 Cr |
| Recommended (15% risk, 5% warranty, 25% margin) | ₹7.06 Cr | ₹3.82 Cr |
| Upper (120% hours, 20% risk, 25% margin) | ₹8.35 Cr | ₹4.41 Cr |
| Annual licence (fixed, ¼ shared core, +20%) | ₹5.7 Cr | ₹5.7 Cr |
| Annual licence if Telangana alone | ₹9.6 Cr | ₹9.6 Cr |

Excluded: GST; QR validator hardware (up to ₹10.2 Cr, only if i-TIMS machines cannot scan QR — requires confirmation from TGSRTC). No per-bus fee in any form.

## E. Assumptions requiring confirmation from TGSRTC

- **A-03** Trips per unique rider per day — 2 trips. Outbound + return; converts passenger trips into people
- **A-04** Tier-2 city share of non-Hyderabad trips — 0.15 ratio. Warangal, Karimnagar, Nizamabad, Khammam city services; no published split
- **A-05** Riders with a smartphone + data — Hyderabad — 0.6 / 0.7 / 0.8 ratio. No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+
- **A-06** Riders with a smartphone + data — tier-2 cities — 0.45 / 0.55 / 0.65 ratio. As A-05; lower than Hyderabad
- **A-07** Riders with a smartphone + data — towns & rural — 0.3 / 0.4 / 0.5 ratio. As A-05; lowest access
- **A-08** Peak adoption among eligible riders — Hyderabad — 0.4 ratio. Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available
- **A-09** Peak adoption among eligible riders — tier-2 — 0.3 ratio. As A-08
- **A-10** Peak adoption among eligible riders — towns & rural — 0.2 ratio. As A-08
- **A-11** Scenario multiplier on adoption — 0.6 / 1 / 1.3 x. Captures competition with MeeTicket/MeeSeva and integration success
- **A-18** Users consenting to location-based ads (DPDP Act) — 0.4 / 0.55 / 0.7 ratio. Non-consenting users see contextual ads only
- **A-20** Effective CPM (location-based) — Hyderabad — 60 / 100 / 150 ₹ per 1,000. Programmatic Indian banner eCPM ~$0.10–1.50 (falling in 2025); premium for direct-sold metro transit inventory
- **A-21** Effective CPM (location-based) — tier-2 — 35 / 60 / 90 ₹ per 1,000. As A-20; fewer advertisers
- **A-22** Effective CPM (location-based) — towns & rural — 15 / 30 / 50 ₹ per 1,000. As A-20; mostly local retail
- **A-23** Brand sponsorships — Hyderabad, per year from 2nd operating year — 0.5 / 1 / 2 ₹ crore. Route/stop/festival sponsorships; none secured
- **A-24** Brand sponsorships — rest of Telangana, per year from 2nd operating year — 0.25 / 0.5 / 1 ₹ crore. As A-23
- **A-37** Printing cost per paper ticket avoided — 0.04 ₹. Thermal roll cost estimate
- **A-38** Conductor time saved per zero-fare ticket shown as QR — 6 seconds. Not measured
- **A-40** QR validator per bus, if i-TIMS machines cannot scan QR — 10000 ₹/bus. Outside all totals; disclosed only
- **A-43** Paying app users who buy a pass in the app — 0.05 / 0.08 / 0.12 ratio. No TGSRTC data on digital pass penetration
- **A-44** Share of app pass sales that is new revenue (not migrated from counters, MeeSeva or MeeTicket) — 0.1 / 0.15 / 0.2 ratio. Most app pass sales would otherwise happen through existing channels
- **A-45** Average pass value in tier-2 cities vs Hyderabad City Ordinary pass — 0.75 x. No published tier-2 pass tariff found
- **A-46** Average pass value in towns & rural vs Hyderabad City Ordinary pass — 0.5 x. No published district pass tariff found
- **TG-04** Greater Hyderabad passengers per day — partially verified; Requires confirmation from TGSRTC (city-wise ridership)
- **TG-10** Surplus FY 2025-26 — partially verified; Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC
- **TG-11** Accumulated losses — partially verified; Requires confirmation from TGSRTC
- **TG-13** Mahalakshmi allocation and monthly reimbursement — partially verified; Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC
- **TG-17** Women’s share of TGSRTC passengers — partially verified
- **TG-18** Share of Mahalakshmi dues paid (management) — partially verified; Conflicting figures; requires confirmation from TGSRTC
- **TG-20** Digital tickets issued — partially verified; Article implies monthly figures; requires confirmation
- **TG-27** Gamyam App Store rating — partially verified
- **TG-30** Indian mobile banner eCPM, programmatic (lower bound of range) — partially verified; Not a TGSRTC or transit-specific rate; no transit-app rate data found
- **TG-29** Cash ticket issue time vs QR scan — unverified; Not measured on TGSRTC buses; to be measured in pilot

## F. Sources

- [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation)
- [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf)
- [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/)
- [ETV Bharat, 23 Jul 2025](https://www.etvbharat.com/en/!state/mahalakshmi-scheme-crosses-200-crore-mark-in-free-bus-travel-enn25072302415)
- [The Hans India, 14 Aug 2026](https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291)
- [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872)
- [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/)
- [Telangana Today, 3 Jul 2026 (UPI)](https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months)
- [Telangana Today, 2 Mar 2026 (T-24)](https://telanganatoday.com/tgsrtc-restores-t-24-ticket-tariffs-from-march-1)
- [Deccan Chronicle (Mahalakshmi dues, unions vs management)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263)
- [TGSRTC Gamyam, App Store listing](https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191)
- [Gamyam launch report (2023)](https://abhibus.com/blog/tsrtc-gamyam-app-launched-to-track-bus-services)
- [Daily Pioneer (common pass cut, Nov 2026)](https://dailypioneer.com/telangana/hyderabad-metro-rtc-monthly-pass-cut-to-4000-daily-pass-to-275-from-november-8)
- AP value case (team), Oct 2026 (`docs/source/AP_TransitOS_Executive_Value_Case.pdf`)
- [Motor Vehicles Act 1988, s.67](https://morth.gov.in/sites/default/files/MV-Act-1988-Chapter-5.pdf)
- [DPDP Rules 2025 (PIB, Nov 2025)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)
- [GIGW 3.0 accessibility guidelines](https://guidelines.india.gov.in/accessibility-guidelines-and-attributes/)
- [Bidlogic mobile eCPM data, Jan 2026](https://bidlogic.io/2026/01/30/what-happened-to-mobile-app-ecpms-in-q4-2025/)
- [MoSPI CAMS 2022-23 (state tables not read)](https://www.mospi.gov.in/sites/default/files/publication_reports/CAMS%20Report_October_N.pdf)
- Proposal assumption (this model) (`src/content/telangana/model.ts`)

## G. Validation results

| Check | Result |
|---|---|
| Slide count | 10 (title slide 1, closing slide 10) |
| Text limits | max 43 explanatory words and 5 main points on any slide (limits 45 / 5) |
| Number traceability | 373 numbers scanned on the slides; 0 not traceable |
| Independent recalculation | worst relative difference 3.3e-16 (6 runs × 5 series × 60 months) |
| Audit failures | none |

- PASS — Independent pricing — case A recommended (₹7.06 Cr)
- PASS — Independent pricing — case B recommended (₹3.82 Cr)
- PASS — Independent licence (₹5.7 Cr)
- PASS — Independent monthly recalculation (6 runs × 5 series × 60 months) (worst relative difference 3.3e-16)
- PASS — Monthly totals equal annual totals
- PASS — Department share = 25% of gross ad revenue every month
- PASS — Milestones sum to price
- PASS — Scenario ordering conservative ≤ base ≤ optimistic (ads, case A) (2.75 / 8.38 / 24.56)
- PASS — Scenario ordering conservative ≤ base ≤ optimistic (ads, case B) (3.00 / 9.18 / 26.98)
- PASS — Daily app users < passengers (no whole-passenger-base counting) (optimistic peak DAU vs riders)
- PASS — Lakh/crore constants
- PASS — Zero-fare share between 0 and 1 (0.572 (TG-15 ÷ TG-03; different dates))
- PASS — Evidence rows not fully verified (flagged, not hidden) (TG-04, TG-10, TG-11, TG-13, TG-17, TG-18, TG-20, TG-27, TG-30, TG-29)

