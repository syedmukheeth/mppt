# Transit for TGSRTC — Telangana edition
## Proposal to the Government of Telangana and TGSRTC

> **Status:** proposal and forecast, December 2026. Prices are our **quotation**, not an approved procurement price. Advertising is a **forecast**, not secured revenue. No fare change is proposed. Every number below is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx, assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, which is reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.

**Presenting:** `npm run dev`, then open `http://localhost:5173/?edition=tg`. Exports: `EDITION=tg npm run export:pdf`.

## 1. Summary

- **Cost to TGSRTC:** quotation ₹7.06 Cr if Telangana is the first state (case A; range ₹5.81–8.35 Cr), or ₹3.82 Cr if the core is already built for another state (case B; range ₹3.18–4.41 Cr). Fixed licence ₹5.7 Cr a year (not per bus; ₹9.6 Cr if no other state shares the core).
- **Advertising (forecast):** ₹3.21 Cr gross in Year 5, base case (conservative ₹1 Cr, optimistic ₹9.68 Cr). Hyderabad is 76% of it. TGSRTC receives 25%: ₹0.8 Cr in Year 5.
- **Cash position for TGSRTC:** net-negative in every scenario and both cases. Base case A: −₹25.6 Cr over five years; about ₹4.4 Cr a year in Years 3–5.
- **What must justify it:** operational value TGSRTC can verify — trip-level Mahalakshmi records (break-even if claim accuracy improves by 0.102% of the ₹4,305 Cr budget estimate), faster boarding (estimate), and one integrated passenger app. A paid pilot with agreed measurements should precede any statewide commitment.

## 2. TGSRTC today (official, provisional)

| ID | Metric | Value | Period | Source |
|---|---|---|---|---|
| TG-01 | TGSRTC total buses | 10,221 buses | As on 31-10-2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-03 | Passengers transported per day (statewide) | 61,14,000 passengers/day | Up to Oct 2026 (FY 2026-27 YTD) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-06 | Occupancy ratio | 87.9 % | Up to Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-05 | Average daily earnings | 2,089.13 ₹ lakh/day | Up to Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-07 | Gross earnings per km (cumulative) | 60.29 ₹/km | Apr–Oct 2026 (vs ₹60.98 Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-08 | Cost per km (cumulative) | 67.86 ₹/km | Apr–Oct 2026 (vs ₹64.32 Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-09 | Profit/loss, cumulative | -575.3 ₹ crore | Apr–Oct 2026 (vs −₹249.55 Cr Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |
| TG-28 | Depots | 98 depots | As on Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) |

Press reports describe a FY 2025-26 surplus of ₹1,059 Cr and accumulated losses of about ₹5,000 Cr (The Hans India); neither has been reconciled with audited accounts, and neither is used in any calculation. **Requires confirmation from TGSRTC.**

## 3. Existing services and integration analysis

| Service | What already exists | What is missing or fragmented | What the platform adds | Integrate or replace | Data / API access required | Approval |
|---|---|---|---|---|---|---|
| MeeTicket (Oct 2026) | Dynamic-QR city tickets; ₹600 weekly pass; bus–Metro common pass ₹8,500/30 days | Not linked to live tracking or reservations | Single app view of tickets and passes with live bus location | Integrate | Ticket and pass issue/validation API | TGSRTC |
| MeeSeva MeTicket Mobile (Feb 2026) | OPRS (1,710 services, 13,000 seats/day); 5 monthly passes ₹1,400–₹5,000; T-24 (16,830 tickets/day) | Run inside MeeSeva; no live location | Unified booking + tracking | Integrate | Partner API | TGSRTC, ESD (MeeSeva), ITE&C |
| OPRS | Online reservations for long-distance services | Separate channel | Reservation view in one app | Integrate | Booking API | TGSRTC |
| Monthly passes | Five city categories, renewable digitally | — | No new pass proposed | Use existing | Pass validation API | TGSRTC |
| T-24 ticket | ₹150 adult from 1 Mar 2026 (₹120 women & seniors, ₹100 children); one report gives ₹130 | Tariff/scope reports conflict | Sold through existing channels | Use existing | Validation API | TGSRTC — **Requires confirmation from TGSRTC.** |
| QR / UPI ticketing (i-TIMS) | ₹505.95 Cr via UPI in 11 months; 64.17 lakh digital tickets in June 2026 | Paper ticket still printed; no trip-level app record | QR scan of app tickets on i-TIMS | Integrate | Device SDK / API | TGSRTC IT |
| Gamyam | Live tracking (express and above, airport buses at launch); rated 2.1/5 | Coverage of city ordinary buses unclear; reliability complaints | Live location for all buses from GPS feeds | Replace data source; keep or merge app (TGSRTC decides) | GPS / AIS-140 feed | TGSRTC |
| Mahalakshmi zero-fare tickets | 35 lakh+ women/day; conductor-issued zero-fare tickets | Claims rest on ticket counts | Optional digital zero-fare QR; trip-level ledger | Add (optional for passengers) | Eligibility check only | Transport Dept / TGSRTC |

**We do not claim to introduce** QR tickets, digital passes, a weekly pass, UPI payments or live tracking — TGSRTC already provides them. The incremental value is integration and an auditable trip-level record. No API access or approval is assumed.

## 4. Mahalakshmi — kept separate

| Item | Figure | Period | Classification | What it is — and is not |
|---|---|---|---|---|
| Passenger savings | ₹10,000 Cr cumulative | Dec 2023 – Mar 2026 | reported (TGSRTC) | Money women did not spend. **Not a TGSRTC loss.** |
| Zero-fare journeys | 290 crore tickets | Dec 2023 – Mar 2026 (~28 months) | reported (TGSRTC) | Volume; 320 crore to June 2026 per Hans India (newspaper) |
| Reimbursement entitlement | ₹4,305 Cr | BE 2026-27 | official | Budgeted, not necessarily paid |
| Monthly reimbursement | ₹358.79 Cr/month | 2025-26 | reported | Other reports ~₹250 Cr. **Requires confirmation from TGSRTC.** |
| Reimbursement actually received | “₹8,000 Cr assistance to RTC” (Chief Minister) | May 2026 | reported | **Requires confirmation from TGSRTC.** |
| Outstanding reimbursement | ~80% paid (management) vs ~₹2,700 Cr pending (unions) | 2026 | reported, conflicting | **Requires confirmation from TGSRTC.** |
| Financial impact on TGSRTC | FY 2025-26 surplus ₹1,059 Cr (press) · Apr–Oct 2026 loss ₹575.30 Cr (TGSRTC, provisional) | as stated | reported / provisional | The scheme’s effect cannot be separated from fuel, wages, fleet and fares with the available data |
| Operational cost of higher ridership | Cost per km ₹67.86 vs ₹64.32 a year earlier; occupancy 87.9% | Apr–Oct 2026 | official | Cause not attributed |

We never equate passenger savings with TGSRTC losses, never assume free tickets are unreimbursed, and do not call the scheme loss-making.

## 5. Advertising from first principles

```
riders/day          = passengers/day ÷ trips per rider (A-03)
eligible users      = riders × smartphone-and-data share (A-05..A-07)
daily active users  = eligible × peak adoption (A-08..A-10) × scenario multiplier (A-11) × ramp (A-12)
monthly active      = daily active ÷ 0.45 (A-13)
impressions/month   = DAU × [ticket-screen impressions × (1 − Mahalakshmi share) + journey-screen impressions] × 365/12
monetised           = impressions × (1 − 10% PSA reserve) × fill rate
revenue/month       = monetised ÷ 1,000 × eCPM × [consent + (1 − consent) × 0.6 contextual factor]
gross advertising   = display + sponsorships (from operating month 13)
TGSRTC share       = 25% of gross; operator pays 15% commission and 3% ad serving from its share
GST                = excluded (18% charged on top and passed through)
```

| Market | Riders/day | Eligible (base) | Peak DAU (base) | eCPM location / contextual | Year-5 monthly | Year-5 annual |
|---|---|---|---|---|---|---|
| Hyderabad | 12.5 lakh | 70% | 3.5 lakh | ₹100 / ₹60 | ₹12 L | ₹1.4 Cr |
| Other cities (tier-2) | 2.71 lakh | 55% | 44,700 | ₹60 / ₹36 | ₹1 L | ₹11 L |
| Towns & rural | 15.36 lakh | 40% | 1.2 lakh | ₹30 / ₹18 | ₹1 L | ₹15 L |

| Scenario | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year | Year-5 monthly |
|---|---|---|---|---|---|---|---|
| Conservative | ₹0 Cr | ₹0.05 Cr | ₹0.88 Cr | ₹0.97 Cr | ₹1 Cr | ₹2.9 Cr | ₹8 L |
| Base case | ₹0 Cr | ₹0.31 Cr | ₹2.38 Cr | ₹2.95 Cr | ₹3.21 Cr | ₹8.84 Cr | ₹27 L |
| Optimistic | ₹0 Cr | ₹1.21 Cr | ₹6.43 Cr | ₹8.66 Cr | ₹9.68 Cr | ₹25.99 Cr | ₹81 L |

Users, passengers, impressions and paying customers are kept separate: peak monthly app users in the base case are 11.5 lakh, against 61.14 lakh passenger trips a day.

## 6. Contract pricing from hours

Blended rate ₹991/hour = team monthly cost ÷ (21 people × 160 hours).

| Work package | Base hours | Complexity | Case A hours | Reuse (B) | Case B hours |
|---|---|---|---|---|---|
| Design: Discovery, requirements & solution design | 1,300 | 1 | 1,300 | 50% | 650 |
| Build: Passenger app (Android, iOS, PWA; Telugu, English, Urdu; GIGW accessibility) | 4,600 | 1 | 4,600 | 15% | 690 |
| Build: Ticketing, passes, dynamic QR & conductor validation (offline-capable) | 3,700 | 1 | 3,700 | 15% | 555 |
| Build: Mahalakshmi zero-fare digital ticket & eligibility rules | 1,300 | 1 | 1,300 | 60% | 780 |
| Integrate: i-TIMS ticket machines (QR scan, settlement) | 600 | 2 | 1,200 | 100% | 1,200 |
| Integrate: MeeSeva MeTicket / MeeTicket (tickets, passes, T-24) | 600 | 2 | 1,200 | 100% | 1,200 |
| Integrate: OPRS reservations | 400 | 1.5 | 600 | 100% | 600 |
| Integrate: Bus GPS / AIS-140 feeds (replaces Gamyam data source) | 500 | 1.5 | 750 | 100% | 750 |
| Integrate: Bus–Metro common pass (HMRL) | 400 | 1.5 | 600 | 100% | 600 |
| Integrate: Payment gateway (UPI, cards) | 300 | 1 | 300 | 100% | 300 |
| Integrate: Mahalakshmi smart card / identity verification | 250 | 1.4 | 350 | 100% | 350 |
| Build: Admin, MIS & finance reconciliation | 2,300 | 1 | 2,300 | 20% | 460 |
| Build: Ad server, ad-policy controls & DPDP consent | 1,100 | 1 | 1,100 | 10% | 110 |
| Assure: Security engineering, VAPT fixes, DPDP compliance | 1,100 | 1 | 1,100 | 30% | 330 |
| Assure: QA, performance & load testing | 2,600 | 1 | 2,600 | 50% | 1,300 |
| Deploy: DevOps, deployment & disaster recovery | 1,100 | 1 | 1,100 | 30% | 330 |
| Deploy: Documentation & training material | 600 | 1 | 600 | 50% | 300 |
| Manage: Project management & governance | 2,180 | 1 | 2,180 | 50% | 1,090 |
| Support: Pilot support & hypercare (3 months, half team) | 5,040 | 1 | 5,040 | 50% | 2,520 |

| Price point | Rule | Case A | Case B |
|---|---|---|---|
| Direct cost | labour + non-labour | ₹4.71 Cr | ₹2.54 Cr |
| Floor | 90% hours, 10% risk, 5% warranty, 15% margin | ₹5.81 Cr | ₹3.18 Cr |
| Minimum viable | 100% hours, 15% risk, 5% warranty, 15% margin | ₹6.5 Cr | ₹3.51 Cr |
| **Recommended quotation** | 100% hours, 15% risk, 5% warranty, 25% margin | **₹7.06 Cr** | **₹3.82 Cr** |
| Upper | 120% hours, 20% risk, 5% warranty, 25% margin | ₹8.35 Cr | ₹4.41 Cr |
| Annual licence | cost-based, +20%, ¼ shared core | ₹5.7 Cr | ₹5.7 Cr |

Excluded: GST; QR validator hardware (₹10.2 Cr if every bus needed one — depends on i-TIMS QR capability, **Requires confirmation from TGSRTC.**). This is a quotation, not an approved government procurement price.

## 7. Five-year cash flows (monthly model, annual totals)

**Case A, base**
| Line (₹ Cr) | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Advertising gross | — | ₹0.31 Cr | ₹2.38 Cr | ₹2.95 Cr | ₹3.21 Cr | ₹8.84 Cr |
| TGSRTC: 25% share | — | ₹0.08 Cr | ₹0.59 Cr | ₹0.74 Cr | ₹0.8 Cr | ₹2.21 Cr |
| TGSRTC: implementation | −₹4.24 Cr | −₹2.82 Cr | — | — | — | −₹7.06 Cr |
| TGSRTC: licence | — | −₹5.7 Cr | −₹5.99 Cr | −₹6.28 Cr | −₹6.6 Cr | −₹24.57 Cr |
| TGSRTC: paper saving | — | ₹0.27 Cr | ₹0.78 Cr | ₹1.28 Cr | ₹1.51 Cr | ₹3.84 Cr |
| **TGSRTC net** | −₹4.24 Cr | −₹8.17 Cr | −₹4.61 Cr | −₹4.27 Cr | −₹4.29 Cr | −₹25.58 Cr |
| Operator net | −₹0.47 Cr | ₹6.07 Cr | ₹3.83 Cr | ₹3.58 Cr | ₹3.65 Cr | ₹16.66 Cr |

Operator break-even month: 13. TGSRTC break-even: not within 60 months.

**Case B, base**
| Line (₹ Cr) | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Advertising gross | ₹0.02 Cr | ₹0.83 Cr | ₹2.52 Cr | ₹3.06 Cr | ₹3.21 Cr | ₹9.64 Cr |
| TGSRTC: 25% share | ₹0.01 Cr | ₹0.21 Cr | ₹0.63 Cr | ₹0.77 Cr | ₹0.8 Cr | ₹2.41 Cr |
| TGSRTC: implementation | −₹3.82 Cr | — | — | — | — | −₹3.82 Cr |
| TGSRTC: licence | −₹1.43 Cr | −₹5.77 Cr | −₹6.06 Cr | −₹6.36 Cr | −₹6.68 Cr | −₹26.3 Cr |
| TGSRTC: paper saving | ₹0.02 Cr | ₹0.4 Cr | ₹0.9 Cr | ₹1.39 Cr | ₹1.51 Cr | ₹4.22 Cr |
| **TGSRTC net** | −₹5.22 Cr | −₹5.17 Cr | −₹4.53 Cr | −₹4.21 Cr | −₹4.37 Cr | −₹23.49 Cr |
| Operator net | ₹2.14 Cr | ₹3.39 Cr | ₹3.77 Cr | ₹3.55 Cr | ₹3.73 Cr | ₹16.58 Cr |

Operator break-even month: 10. TGSRTC break-even: not within 60 months.

| Measure | Conservative | Base case | Optimistic |
|---|---|---|---|
| TGSRTC net, 5 years (A) | −₹29 Cr | −₹25.6 Cr | −₹19.3 Cr |
| TGSRTC net, 5 years (B) | −₹27.2 Cr | −₹23.5 Cr | −₹16.6 Cr |
| TGSRTC net cost a year, Years 3–5 (A) | ₹5.5 Cr | ₹4.4 Cr | ₹2.4 Cr |
| As share of Mahalaxmi BE | 0.127% | 0.102% | 0.056% |
| Operator net, 5 years (A) | ₹16.6 Cr | ₹16.7 Cr | ₹22.9 Cr |

## 8. Compliance and commercial feasibility

- **Procurement:** Telangana procurement rules apply; IT services are typically procured through the state e-procurement platform or Telangana Technology Services, with nomination only where rules permit. The prices here are a quotation.
- **Data privacy:** Digital Personal Data Protection Act 2023 and DPDP Rules 2025 (notified November 2025; most obligations after an 18-month transition, about May 2027 — confirm against the gazette). Consent for location-based ads; notices; breach reporting; data minimisation; no data sale; no Aadhaar storage.
- **Cybersecurity:** CERT-In empanelled audit before go-live and annually; CERT-In incident-reporting directions.
- **Advertising permissions:** requires TGSRTC approval of an ad policy. Prohibited: tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political, predatory lending. 10% of inventory free for government messages.
- **Fare-setting authority:** the state government directs stage-carriage fares (Motor Vehicles Act 1988, s.67). **No peak-hour or other fare change is proposed or modelled**; any such change would need policy and regulatory approval.
- **Payments:** TGSRTC’s existing gateway or an RBI-authorised payment aggregator.
- **Accessibility:** GIGW 3.0 (WCAG 2.1 AA) and the Rights of Persons with Disabilities Act 2016; Telugu, English and Urdu.
- **Integration permissions:** TGSRTC (i-TIMS, MeeTicket, OPRS, GPS), ESD/ITE&C (MeeSeva), HMRL (common pass). Not assumed.
- **Ownership:** TGSRTC owns all data; source-code escrow; exit and transition clause.

## 9. Mandatory financial audit — results

| # | Check | Result |
|---|---|---|
| 1 | Verify every source | 20 of 30 observed inputs read on the cited page; the rest are flagged partially verified / unverified in the register |
| 2 | Verify every input | 30 observed inputs and 40 assumptions registered with source/rationale; 14 assumptions marked “Requires confirmation from TGSRTC” |
| 3 | Recalculate every formula | Independent Python re-implementation: worst relative difference 2.8e-16 across 6 runs × 5 series × 60 months; workbook formulas recalculated and matched |
| 4 | Unit conversions | Lakh/crore constants checked; ₹ lakh → ₹ crore conversions in the register (e.g. ₹2,089.13 lakh = ₹20.89 Cr) |
| 5 | Monthly vs annual | Annual = sum of 12 months (workbook Checks sheet and Python check) |
| 6 | Lakh and crore | All money formatted by one helper (`format.ts`); Indian digit grouping |
| 7 | Scenario assumptions | Conservative ≤ base ≤ optimistic verified for advertising in both cases |
| 8 | Double counting | Hyderabad + rest = gross; 25% share exact; fees cancel between ledgers; no pass revenue attributed to the platform |
| 9 | No unsupported number on a slide | 388 numbers scanned on the Telangana slides; 0 not traceable to the register, an assumption or a model output |
| 10 | Model agrees with presentation | Slides, this document and the workbook all read the same model; workbook verified against it |

Validation detail:

- PASS — Independent pricing — case A recommended (₹7.06 Cr)
- PASS — Independent pricing — case B recommended (₹3.82 Cr)
- PASS — Independent licence (₹5.7 Cr)
- PASS — Independent monthly recalculation (6 runs × 5 series × 60 months) (worst relative difference 2.8e-16)
- PASS — Monthly totals equal annual totals
- PASS — Department share = 25% of gross ad revenue every month
- PASS — Milestones sum to price
- PASS — Scenario ordering conservative ≤ base ≤ optimistic (ads, case A) (2.90 / 8.84 / 25.99)
- PASS — Scenario ordering conservative ≤ base ≤ optimistic (ads, case B) (3.15 / 9.64 / 28.41)
- PASS — Daily app users < passengers (no whole-passenger-base counting) (optimistic peak DAU vs riders)
- PASS — Lakh/crore constants
- PASS — Zero-fare share between 0 and 1 (0.572 (TG-15 ÷ TG-03; different dates))
- PASS — Evidence rows not fully verified (flagged, not hidden) (TG-04, TG-10, TG-11, TG-13, TG-17, TG-18, TG-20, TG-27, TG-30, TG-29)

## 10. Slide-by-slide content

### Slide 1 — Transit for TGSRTC

**Presenter notes:** This is the Telangana edition. It is built for questioning by TGSRTC finance, operations, IT and procurement. Three rules: official figures are labelled official; press figures are labelled reported; anything we estimate is labelled an assumption and, where it matters, “Requires confirmation from TGSRTC”. Prices are our quotation, not an approved procurement price. Advertising is a forecast, not secured revenue.

### Slide 2 — On cash, the platform costs TGSRTC about ₹2.4–5.5 Cr a year net

**Presenter notes:** The honest headline: advertising and paper savings do not cover the licence. In the base case (case A) TGSRTC pays about ₹4.4 Cr a year more than it receives once the build is paid for. The platform is justified only if it produces operational value that TGSRTC can verify: more accurate Mahalakshmi claims (the break-even test is 0.1% of the ₹4,305 Cr budget estimate), conductor time, and one integrated passenger app. If those cannot be demonstrated in the pilot, TGSRTC should not proceed to statewide roll-out.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf); Proposal assumption (this model)

### Slide 3 — Nine questions TGSRTC will ask

**Presenter notes:** Each section opens with the question a TGSRTC department is likely to ask.

### Slide 4 — Section 01: TGSRTC today

Question: “What does TGSRTC operate today, and what do its own published figures show?”

### Slide 5 — TGSRTC: 10,221 buses, 61.14 lakh passengers a day

*All six figures are from TGSRTC’s own website (operational data up to October 2026; provisional, not audited).*

**Presenter notes:** These are TGSRTC’s published operational indicators (website, “The Corporation”, October 2026). They are provisional monthly figures, not audited accounts. Press reports describe a ₹1,059.2 Cr surplus for FY 2025-26 (The Hans India, Aug 2026); that has not been reconciled with audited accounts and is not used in any calculation. Daily earnings: ₹2,089.13 lakh = ₹20.89 Cr.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation)

### Slide 6 — TGSRTC already sells QR tickets, passes and UPI fares digitally

**Presenter notes:** We do not claim to introduce QR tickets, digital passes, a weekly pass, UPI payments or live tracking. TGSRTC already has them. What is missing is integration: tickets, passes, reservations and live location are in three separate apps run by different bodies, and free-travel claims are not recorded trip by trip in one auditable ledger. Our proposal integrates through APIs, which TGSRTC (and ESD/ITE&C for MeeSeva) must approve. T-24 tariff: ₹150 adults, ₹120 women and seniors, ₹100 children from 1 March 2026 (Telangana Today); an earlier report gives ₹130, so this requires confirmation from TGSRTC. A cut in the common pass to ₹4,000 from 8 November 2026 is reported but unconfirmed.

**Sources:** [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Telangana Today, 3 Jul 2026 (UPI)](https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months); [TGSRTC Gamyam, App Store listing](https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191)

### Slide 7 — Section 02: What we add

Question: “What does the platform add that TGSRTC does not already have, and what access would it need?”

### Slide 8 — Four additions — each subject to TGSRTC approval

*Integration, not duplication. Nothing here assumes API access or approval has been given.*

**Presenter notes:** Whether existing i-TIMS machines can scan QR codes is unknown. If they cannot, one handheld validator per bus at ₹10,000 would cost about ₹10.2 Cr (outside every total in this deck). The digital zero-fare QR must remain optional: women must still be able to travel with the existing process.

**Sources:** [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/)

### Slide 9 — Seven integrations need data access TGSRTC must grant

**Presenter notes:** Integration hours in the pricing assume these interfaces exist and are documented. If any system has no API, effort and cost rise; that is part of the 15–20% delivery-risk allowance, but a missing interface could exceed it. Data ownership: TGSRTC owns all passenger, trip and financial data; the operator processes it under a data processing agreement.

**Sources:** [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872)

### Slide 10 — Section 03: Mahalakshmi

Question: “What is the Mahalakshmi scheme’s financial position, stated without misrepresentation?”

### Slide 11 — Mahalakshmi: 290 crore free tickets, ₹4,305 Cr budgeted

*Passenger savings, free journeys and budgeted reimbursement are different things. None of them is a TGSRTC loss.*

**Presenter notes:** How to read this. Passenger savings (₹10,000 Cr) is what women did not have to pay; it is not money TGSRTC lost, because the state reimburses TGSRTC for zero-fare tickets. The budget estimate (₹4,305 Cr for 2026-27) is the reimbursement the state has provided for, not necessarily what has been paid. The per-journey figure is derived from the budget and the reported daily ridership (two different dates), so it is indicative only. Hans India reports 320 crore free journeys up to June 2026 (newspaper figure).

**Sources:** [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf)

### Slide 12 — Reimbursement received and outstanding: requires confirmation from TGSRTC

**Presenter notes:** We do not describe Mahalakshmi as loss-making. The available evidence does not separate the scheme’s effect from fuel, wages, fleet expansion and fare changes. The platform’s relevance is narrower: a trip-level, tamper-evident record of zero-fare journeys can support full and timely reimbursement claims and reduce disputes. We do not claim a leakage rate; none is published.

**Sources:** [ETV Bharat, 23 Jul 2025](https://www.etvbharat.com/en/!state/mahalakshmi-scheme-crosses-200-crore-mark-in-free-bus-travel-enn25072302415); [Deccan Chronicle (Mahalakshmi dues, unions vs management)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263); [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [The Hans India, 14 Aug 2026](https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291)

### Slide 13 — Section 04: Advertising

Question: “How much advertising revenue is realistic when it is built from first principles?”

### Slide 14 — From passengers to rupees: five steps, each disclosed

*Monthly revenue = monetised impressions ÷ 1,000 × effective CPM. Passengers are not users, and users are not impressions.*

**Presenter notes:** All values shown are the base case. Contextual (non-personal) ads are priced at 60% of location-based eCPM. Taxes: advertising is sold plus 18% GST, which is passed through and excluded from revenue. Journey and arrival screens carry 1.5 impressions per user per day; paying passengers’ ticket screens add 2. eCPM assumptions are not observed TGSRTC rates — no transit-app rate data was found; programmatic Indian banner eCPMs are roughly $0.10–1.50 and fell in 2025.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [DPDP Rules 2025 (PIB, Nov 2025)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf); [Bidlogic mobile eCPM data, Jan 2026](https://bidlogic.io/2026/01/30/what-happened-to-mobile-app-ecpms-in-q4-2025/)

### Slide 15 — Hyderabad brings 76% of the ad forecast (Year 5, base)

**Presenter notes:** Net to the operator after TGSRTC’s 25%, 15% commission and 3% serving cost: ₹1.83 Cr in Year 5. TGSRTC’s 25% share: ₹0.8 Cr in Year 5.

**Sources:** [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation)

### Slide 16 — Year-5 advertising: ₹1–9.7 Cr — a forecast, not secured revenue

*Conservative to optimistic; the marker is the base case (case A).*

**Presenter notes:** What moves the range: smartphone eligibility, adoption, consent, fill rate and eCPM. Advertising does not pay for the licence in any scenario. The forecast excludes tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political and predatory-lending advertising.

**Sources:** Proposal assumption (this model)

### Slide 17 — Section 05: Contract price

Question: “How was the contract price calculated, and how certain is it?”

### Slide 18 — 31,920 hours if Telangana goes first; 14,115 if the core exists

*Hours by work area. Integrations are weighted ×1.4–2.0 for complexity. Blended rate ₹991/hour (21-person team, fully loaded).*

**Presenter notes:** Team rates are planning assumptions (₹1.0–3.0 lakh per person per month, fully loaded) and must be checked against the developer’s payroll. Case B assumes the passenger app, ticketing and MIS were already built for another state, so most build work is reused, but every Telangana integration is new. The full work breakdown (19 packages) is in docs/telangana-financial-model.xlsx, Pricing sheet.

**Sources:** Proposal assumption (this model)

### Slide 19 — Quotation range ₹5.81–8.35 Cr (case A) — not an approved price

**Presenter notes:** This is our quotation. It becomes a procurement price only after TGSRTC’s procurement process (tender or nomination as the rules allow). The licence includes maintenance, so there is no separate AMC and no per-bus fee. The 12-month warranty (defect liability) is inside the contract price.

**Sources:** Proposal assumption (this model)

### Slide 20 — Section 06: Five-year model

Question: “What are the five-year cash flows for TGSRTC and for the operator?”

### Slide 21 — TGSRTC pays −₹25.6 Cr net over five years (case A, base)

*Annual totals are sums of the monthly model. ₹ crore. Operational savings are not cash and are excluded.*

**Presenter notes:** Monthly totals are checked against annual totals automatically (Checks sheet). Operator break-even: month 13. TGSRTC does not break even within 60 months in any scenario on a cash basis (Conservative: −₹29 Cr; Base case: −₹25.6 Cr; Optimistic: −₹19.3 Cr). Case B (core already built): Conservative −₹27.2 Cr; Base case −₹23.5 Cr; Optimistic −₹16.6 Cr.

**Sources:** Proposal assumption (this model)

### Slide 22 — Every scenario leaves TGSRTC net-negative on cash — the value must be operational

**Presenter notes:** Reading the last row: if trip-level digital records improve the accuracy of Mahalakshmi claims, or reduce disputed amounts, by this share of the ₹4,305 Cr budget estimate, the platform pays for itself in cash. This is a break-even threshold, not a forecast saving. No pass revenue is credited to the platform, because TGSRTC already sells digital passes.

**Sources:** Proposal assumption (this model); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf)

### Slide 23 — Section 07: Compliance & approvals

Question: “Which approvals, laws and standards apply, and what is assumed?”

### Slide 24 — Procurement, data and security: nothing is assumed approved

**Presenter notes:** Dates for the DPDP Rules follow the November 2025 notification (18-month transition for most obligations); confirm against the gazette before contracting.

**Sources:** [DPDP Rules 2025 (PIB, Nov 2025)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)

### Slide 25 — Fares, advertising and payments need TGSRTC and government decisions

**Presenter notes:** Peak-hour fare increases cannot be introduced by TGSRTC or the operator without the necessary policy and regulatory approvals, and none are proposed or included in any figure.

**Sources:** [Motor Vehicles Act 1988, s.67](https://morth.gov.in/sites/default/files/MV-Act-1988-Chapter-5.pdf)

### Slide 26 — Section 08: Confirmations & risks

Question: “What must TGSRTC confirm before any figure is relied on, and what could go wrong?”

### Slide 27 — Six inputs require confirmation from TGSRTC

**Presenter notes:** The full list, with register IDs, is in docs/telangana-financial-evidence-register.md, section 4.

**Sources:** [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Deccan Chronicle (Mahalakshmi dues, unions vs management)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263); [MoSPI CAMS 2022-23 (state tables not read)](https://www.mospi.gov.in/sites/default/files/publication_reports/CAMS%20Report_October_N.pdf)

### Slide 28 — Six risks, each with a control

**Presenter notes:** Recommended safeguard: a paid pilot on a limited set of Hyderabad and district routes, with agreed measurements, before any statewide commitment.

**Sources:** Proposal assumption (this model)

### Slide 29 — Section 09: Implementation

Question: “What is the timeline from contract to statewide service, and where are the decision points?”

### Slide 30 — Pilot results decide statewide roll-out (case A)

**Presenter notes:** Month 1 is contract award. Pre-contract procurement time is not shown. In case B (core already built) go-live is month 10.

**Sources:** Proposal assumption (this model)

### Slide 31 — Three decisions to start a pilot

**Presenter notes:** Close on decisions TGSRTC can take now, none of which commits it to statewide spend.

