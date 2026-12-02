# Telangana financial evidence register

Generated 2026-12-02 by `scripts/build-telangana.ts` from `src/content/telangana/evidence.ts` and `src/content/telangana/model.ts`. Every number in the Telangana edition of the deck, in `docs/telangana-proposal.md` and in `docs/telangana-financial-model.xlsx` comes from one of the rows below or is calculated from them.

**Classification:** official = published by TGSRTC or the Government of Telangana · audited = from audited accounts (none available) · provisional = official but unaudited operational data · reported = attributed figure in news media · estimate = our estimate from a stated method · assumption = proposal input requiring approval.

**Verification:** verified = read on the primary or cited page during preparation · partially verified = secondary page only, or conflicting reports · unverified = could not be read or measured.

> A news report is never presented as an official or audited figure. Rows marked **Requires confirmation from TGSRTC** must be confirmed before any figure built on them is used in a bid.

## 1. Observed inputs

| ID | Metric | Value | Unit | Period | Source | Source location | Classification | Verification | Usage |
|---|---|---|---|---|---|---|---|---|---|
| TG-01 | TGSRTC total buses | 10,221 | buses | As on 31-10-2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | “Number Of Total Buses (As on 31-10-2026)” table: RTC 6,633 + hired 3,588 | official | verified | Telemetry cost; per-bus metrics; baseline slide |
| TG-02 | Urban transport buses | 2,735 | buses | Not dated on page (Oct 2026 snapshot) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Fleet table: “Urban Transport 2,735 (26.76%)” | official | verified | Baseline slide |
| TG-03 | Passengers transported per day (statewide) | 61,14,000 | passengers/day | Up to Oct 2026 (FY 2026-27 YTD) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Operational Key Indicators: “No. of Passengers Transported / day 61.14 (in Lakhs)” | official | verified | Rider base for user model; Mahalakshmi share |
| TG-04 | Greater Hyderabad passengers per day | 25,00,000 | passengers/day | Oct 2026 | [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872) | “around 25 lakh passengers daily in Greater Hyderabad” (TGSRTC launch statement as reported) | reported | partially verified | Hyderabad vs rest-of-Telangana split — **Requires confirmation from TGSRTC (city-wise ridership)** |
| TG-05 | Average daily earnings | 2,089.13 | ₹ lakh/day | Up to Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Operational Key Indicators: “Avg. Daily Earnings 2089.13 (Rs. in Lakhs)” | official | verified | Baseline slide; context for scale of platform fees |
| TG-06 | Occupancy ratio | 87.9 | % | Up to Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Operational Key Indicators: “Occupancy Ratio 87.90” | official | verified | Baseline slide |
| TG-07 | Gross earnings per km (cumulative) | 60.29 | ₹/km | Apr–Oct 2026 (vs ₹60.98 Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Cumulative table: “Gross Earnings per km 6,029 Ps” (6,098 Ps in 2025) | official | verified | Mahalakshmi / finance slide |
| TG-08 | Cost per km (cumulative) | 67.86 | ₹/km | Apr–Oct 2026 (vs ₹64.32 Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Cumulative table: “Cost per km 6,786 Ps” (6,432 Ps in 2025) | official | verified | Mahalakshmi / finance slide |
| TG-09 | Profit/loss, cumulative | -575.3 | ₹ crore | Apr–Oct 2026 (vs −₹249.55 Cr Apr–Oct 2025) | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | Cumulative table: “Profit/Loss −575.30 Rs./Crores” | provisional | verified | Finance slide — **Monthly operational figure published by TGSRTC; not audited accounts** |
| TG-10 | Surplus FY 2025-26 | 1,059.2 | ₹ crore | FY 2025-26 | [The Hans India, 14 Aug 2026](https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291) | Article body: “Rs 1,059.2 crore in 2025-26” (newspaper’s statement) | reported | partially verified | Finance slide (context only) — **Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC** |
| TG-11 | Accumulated losses | 5,000 | ₹ crore (approx.) | Aug 2026 | [The Hans India, 14 Aug 2026](https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291) | “totalling nearly Rs 5,000 crore” (newspaper’s statement) | reported | partially verified | Finance slide (context only) — **Requires confirmation from TGSRTC** |
| TG-12 | Mahalaxmi (RTC) budget estimate | 4,305 | ₹ crore/year | BE 2026-27 | [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf) | Page 15, Table 10 “Overview of Budget 2026-27”, Six Guarantees row 4 | official | verified | Reimbursement entitlement (budgeted); offset ratio |
| TG-13 | Mahalakshmi allocation and monthly reimbursement | 358.79 | ₹ crore/month | FY 2025-26 (allocation ₹4,305.49 Cr) | [ETV Bharat, 23 Jul 2025](https://www.etvbharat.com/en/!state/mahalakshmi-scheme-crosses-200-crore-mark-in-free-bus-travel-enn25072302415) | “The monthly reimbursement stands at ₹358.79 crore” (article narrative) | reported | partially verified | Mahalakshmi slide — **Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC** |
| TG-14 | Zero-fare tickets issued since launch | 2,90,00,00,000 | tickets (290 crore) | Dec 2023 – Mar 2026 (~28 months) | [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/) | “over 290 crore free tickets have been issued” (TGSRTC announcement) | reported | verified | Mahalakshmi slide — **Hans India reports 320 crore up to June 2026 (newspaper figure)** |
| TG-15 | Women travelling free per day | 35,00,000 | passengers/day | Mar 2026 | [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/) | “more than 35 lakh women travel … free of cost” (TGSRTC announcement) | reported | verified | Zero-fare share of riders; ad-free ticket screens |
| TG-16 | Travel cost saved by women (cumulative) | 10,000 | ₹ crore | Dec 2023 – Mar 2026 | [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/) | “save a combined total of 10,000 crore rupees in travel costs” (TGSRTC announcement) | reported | verified | Mahalakshmi slide — passenger benefit, NOT a TGSRTC loss |
| TG-17 | Women’s share of TGSRTC passengers | 67 | % | Mar 2026 (from 40% before the scheme) | [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/) | “jumped from 40 per cent to over 67 per cent” (article reporting) | reported | partially verified | Mahalakshmi slide |
| TG-18 | Share of Mahalakshmi dues paid (management) | 80 | % (approx.) | 2026 | [Deccan Chronicle (Mahalakshmi dues, unions vs management)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263) | TGSRTC management told Deccan Chronicle “nearly 80 per cent” paid; unions allege ~₹2,700 Cr pending | reported | partially verified | Mahalakshmi slide — outstanding reimbursement — **Conflicting figures; requires confirmation from TGSRTC** |
| TG-19 | UPI collections | 505.95 | ₹ crore | 11 months to ~Jun 2026 (42.75 crore digital tickets) | [Telangana Today, 3 Jul 2026 (UPI)](https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months) | “Rs 505.95 crore through UPI transactions by issuing 42.75 crore digital tickets” | reported | verified | Existing services slide — digital payments already exist |
| TG-20 | Digital tickets issued | 64,17,000 | tickets (month, implied) | June 2026 (5.25 lakh in March 2025) | [Telangana Today, 3 Jul 2026 (UPI)](https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months) | “5.25 lakh tickets in March 2025 to 64.17 lakh tickets in June 2026” | reported | partially verified | Existing services slide — **Article implies monthly figures; requires confirmation** |
| TG-21 | City Ordinary monthly pass | 1,400 | ₹/month | Feb 2026 | [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/) | Five pass types renewable in MeeSeva MeTicket: Ordinary ₹1,400; Metro Express ₹1,600; Metro Deluxe ₹1,800; Green Metro Luxury AC ₹2,200; Pushpak AC ₹5,000 | reported | verified | Existing services slide; pass values |
| TG-22 | MeeTicket digital weekly pass | 600 | ₹/week | Oct 2026 | [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872) | “digital weekly bus pass priced at Rs 600” | reported | verified | Existing services slide (a weekly pass already exists) |
| TG-23 | T-24 ticket (adult) | 150 | ₹ | From 1 Mar 2026 (women & seniors ₹120, children ₹100) | [Telangana Today, 2 Mar 2026 (T-24)](https://telanganatoday.com/tgsrtc-restores-t-24-ticket-tariffs-from-march-1) | Restored tariffs, Metro Deluxe services | reported | verified | Existing services slide — **Siasat (Feb 2026) gives ₹130 and a wider scope; requires confirmation** |
| TG-24 | T-24 tickets per day | 16,830 | tickets/day | Feb 2026 | [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/) | “clocks an average of 16,830 tickets daily” | reported | verified | Existing services slide |
| TG-25 | Bus–Metro monthly common pass | 8,500 | ₹/30 days | From 2 Oct 2026 (TGSRTC share ₹1,500) | [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872) | Monthly Common Pass ₹8,500 (TGSRTC ₹1,500, HMRL ₹7,000); day pass ₹400 | reported | verified | Existing services slide — **A cut to ₹4,000 / ₹275 from 8 Nov 2026 is reported but unconfirmed** |
| TG-26 | OPRS services bookable in MeeSeva MeTicket | 1,710 | services | Feb 2026 (13,000 seats/day) | [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/) | “a total of 1,710 OPRS services” | reported | verified | Existing services slide |
| TG-27 | Gamyam App Store rating | 2.1 | out of 5 (154 ratings) | Listing viewed 2026 | [TGSRTC Gamyam, App Store listing](https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191) | App Store listing | reported | partially verified | Existing services slide (tracking gap) |
| TG-28 | Depots | 98 | depots | As on Oct 2026 | [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation) | “TGSRTC at a Glance”: Number of Depots 98 | official | verified | Training cost (₹ per depot) |
| TG-30 | Indian mobile banner eCPM, programmatic (lower bound of range) | 0.1 | US$ per 1,000 (range $0.10–1.50) | 2025 (Q4 2025 network data) | [Bidlogic mobile eCPM data, Jan 2026](https://bidlogic.io/2026/01/30/what-happened-to-mobile-app-ecpms-in-q4-2025/) | Network eCPM reports and app-monetisation guides; Indian banner eCPMs fell in 2025 | reported | partially verified | Context for eCPM assumptions A-20 to A-22 — **Not a TGSRTC or transit-specific rate; no transit-app rate data found** |
| TG-29 | Cash ticket issue time vs QR scan | 18 | seconds saved | Oct 2026 | AP value case (team), Oct 2026 (`docs/source/AP_TransitOS_Executive_Value_Case.pdf`) | Team value case: ~20 s cash ticket vs <2 s QR scan | estimate | unverified | Time-saving estimate — **Not measured on TGSRTC buses; to be measured in pilot** |

## 2. Proposal assumptions

| ID | Assumption | Conservative | Base | Optimistic | Unit | Rationale | Status |
|---|---|---|---|---|---|---|---|
| A-01 | Model horizon |  | 60 |  | months | Five years of monthly cash flow | Proposal assumption |
| A-02 | Days per month |  | 30.42 |  | days | Average month, so 12 months = 365 days exactly | Proposal assumption |
| A-03 | Trips per unique rider per day |  | 2 |  | trips | Outbound + return; converts passenger trips into people | **Requires confirmation from TGSRTC** |
| A-04 | Tier-2 city share of non-Hyderabad trips |  | 0.15 |  | ratio | Warangal, Karimnagar, Nizamabad, Khammam city services; no published split | **Requires confirmation from TGSRTC** |
| A-05 | Riders with a smartphone + data — Hyderabad | 0.6 | 0.7 | 0.8 | ratio | No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+ | **Requires confirmation from TGSRTC** |
| A-06 | Riders with a smartphone + data — tier-2 cities | 0.45 | 0.55 | 0.65 | ratio | As A-05; lower than Hyderabad | **Requires confirmation from TGSRTC** |
| A-07 | Riders with a smartphone + data — towns & rural | 0.3 | 0.4 | 0.5 | ratio | As A-05; lowest access | **Requires confirmation from TGSRTC** |
| A-08 | Peak adoption among eligible riders — Hyderabad |  | 0.4 |  | ratio | Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available | **Requires confirmation from TGSRTC** |
| A-09 | Peak adoption among eligible riders — tier-2 |  | 0.3 |  | ratio | As A-08 | **Requires confirmation from TGSRTC** |
| A-10 | Peak adoption among eligible riders — towns & rural |  | 0.2 |  | ratio | As A-08 | **Requires confirmation from TGSRTC** |
| A-11 | Scenario multiplier on adoption | 0.6 | 1 | 1.3 | x | Captures competition with MeeTicket/MeeSeva and integration success | **Requires confirmation from TGSRTC** |
| A-12 | Months from go-live to peak adoption |  | 36 |  | months | Linear ramp | Proposal assumption |
| A-13 | Daily ÷ monthly active users |  | 0.45 |  | ratio | Commuter apps are used on most working days | Proposal assumption |
| A-14 | Ticket-screen ad impressions per paying daily user | 1.5 | 2 | 2.5 | per day | Ticket opened at activation and inspection (team value case: 2 views/trip) | Proposal assumption |
| A-15 | Journey/tracking-screen impressions per daily user | 1 | 1.5 | 2 | per day | Arrival and trip-planning screens; shown to all users | Proposal assumption |
| A-16 | Inventory reserved free for government messages |  | 0.1 |  | ratio | Public-service policy | Proposal assumption |
| A-17 | Fill rate (sold ÷ sellable) | 0.5 | 0.65 | 0.8 | ratio | Mix of direct sales and programmatic backfill | Proposal assumption |
| A-18 | Users consenting to location-based ads (DPDP Act) | 0.4 | 0.55 | 0.7 | ratio | Non-consenting users see contextual ads only | **Requires confirmation from TGSRTC** |
| A-19 | Contextual-ad price as a share of location-based eCPM |  | 0.6 |  | ratio | No personal data used | Proposal assumption |
| A-20 | Effective CPM (location-based) — Hyderabad | 60 | 100 | 150 | ₹ per 1,000 | Programmatic Indian banner eCPM ~$0.10–1.50 (falling in 2025); premium for direct-sold metro transit inventory | **Requires confirmation from TGSRTC** |
| A-21 | Effective CPM (location-based) — tier-2 | 35 | 60 | 90 | ₹ per 1,000 | As A-20; fewer advertisers | **Requires confirmation from TGSRTC** |
| A-22 | Effective CPM (location-based) — towns & rural | 15 | 30 | 50 | ₹ per 1,000 | As A-20; mostly local retail | **Requires confirmation from TGSRTC** |
| A-23 | Brand sponsorships — Hyderabad, per year from 2nd operating year | 0.5 | 1 | 2 | ₹ crore | Route/stop/festival sponsorships; none secured | **Requires confirmation from TGSRTC** |
| A-24 | Brand sponsorships — rest of Telangana, per year from 2nd operating year | 0.25 | 0.5 | 1 | ₹ crore | As A-23 | **Requires confirmation from TGSRTC** |
| A-25 | Ad sales / agency commission |  | 0.15 |  | ratio | Standard agency commission | Proposal assumption |
| A-26 | Ad-serving technology cost |  | 0.03 |  | ratio | Ad server, verification, fraud filtering | Proposal assumption |
| A-27 | Transport department share of gross ad revenue |  | 0.25 |  | ratio | Baseline carried from the v1 proposal, unchanged | Proposal assumption |
| A-28 | Cloud, database, CDN, monitoring per MAU |  | 1.5 |  | ₹/MAU/month | MeitY-empanelled hosting | Proposal assumption |
| A-29 | Maps & location APIs per MAU |  | 0.3 |  | ₹/MAU/month |  | Proposal assumption |
| A-30 | SMS/OTP per MAU |  | 0.1 |  | ₹/MAU/month | DLT-registered SMS | Proposal assumption |
| A-31 | GPS telemetry ingestion per bus |  | 40 |  | ₹/bus/month | Operator cost, not a fee | Proposal assumption |
| A-32 | Telangana helpdesk & account manager |  | 0.6 |  | ₹ crore/year |  | Proposal assumption |
| A-33 | Shared maintenance team, upgrades, security, compliance, marketing (all states) |  | 4.27 |  | ₹ crore/year | Same as the four-state model | Proposal assumption |
| A-34 | Telangana share of the shared core |  | 0.25 |  | ratio | Four states share it; standalone Telangana would bear 100% (shown separately) | Proposal assumption |
| A-35 | Margin on cost-based licence |  | 0.2 |  | ratio | Proposal | Proposal assumption |
| A-36 | Licence escalation per year |  | 0.05 |  | ratio | Proposal | Proposal assumption |
| A-37 | Printing cost per paper ticket avoided |  | 0.04 |  | ₹ | Thermal roll cost estimate | **Requires confirmation from TGSRTC** |
| A-38 | Conductor time saved per zero-fare ticket shown as QR |  | 6 |  | seconds | Not measured | **Requires confirmation from TGSRTC** |
| A-39 | Implementation payment milestones |  | 0 |  | % at contract / core ready / go-live | 20% / 40% / 40% | Proposal assumption |
| A-40 | QR validator per bus, if i-TIMS machines cannot scan QR |  | 10,000 |  | ₹/bus | Outside all totals; disclosed only | **Requires confirmation from TGSRTC** |
| A-41 | Tier-2 city launch after Hyderabad go-live |  | 6 |  | months | Phased roll-out: Hyderabad first | Proposal assumption |
| A-42 | Towns & rural launch after Hyderabad go-live |  | 12 |  | months | Phased roll-out: wider TGSRTC network last | Proposal assumption |
| A-43 | Paying app users who buy a pass in the app | 0.05 | 0.08 | 0.12 | ratio | No TGSRTC data on digital pass penetration | **Requires confirmation from TGSRTC** |
| A-44 | Share of app pass sales that is new revenue (not migrated from counters, MeeSeva or MeeTicket) | 0.1 | 0.15 | 0.2 | ratio | Most app pass sales would otherwise happen through existing channels | **Requires confirmation from TGSRTC** |
| A-45 | Average pass value in tier-2 cities vs Hyderabad City Ordinary pass |  | 0.75 |  | x | No published tier-2 pass tariff found | **Requires confirmation from TGSRTC** |
| A-46 | Average pass value in towns & rural vs Hyderabad City Ordinary pass |  | 0.5 |  | x | No published district pass tariff found | **Requires confirmation from TGSRTC** |
| A-47 | Payment-gateway cost on incremental pass sales |  | 0.01 |  | ratio | UPI person-to-merchant has zero MDR; cards ~1–2% | Proposal assumption |
| A-48 | Proposed annual pass price as a multiple of the monthly pass |  | 10 |  | x | Two months free; a proposal requiring fare approval — not an approved fare | Proposal assumption |

## 3. Derived figures (formula, inputs)

| Figure | Value | Formula | Inputs |
|---|---|---|---|
| Hyderabad riders/day | 12,50,000 | TG-04 ÷ A-03 | TG-04, A-03 |
| Tier-2 riders/day | 2,71,050 | (TG-03 − TG-04) × A-04 ÷ A-03 | TG-03, TG-04, A-04, A-03 |
| Town & rural riders/day | 15,35,950 | (TG-03 − TG-04) × (1 − A-04) ÷ A-03 | TG-03, TG-04, A-04, A-03 |
| Zero-fare share of passengers | 57.2% | TG-15 ÷ TG-03 | TG-15 (Mar 2026), TG-03 (Oct 2026) — different dates |
| Blended labour rate | ₹991.07/hour | team monthly cost ₹33.3 lakh ÷ (21 × 160 h) | team table (assumption) |
| Case A hours | 31,920 | Σ WBS base hours × complexity | WBS (assumption) |
| Case B hours | 14,115 | Σ WBS hours × complexity × reuse share | WBS (assumption) |
| Licence, first year | ₹5.7 Cr | (A-32 + steady MAU × (A-28+A-29+A-30) × 12 + TG-01 × A-31 × 12 + A-33 × A-34) × (1 + A-35) | as listed |
| Standalone licence (no other state) | ₹9.6 Cr | as above with A-34 = 1 | as listed |
| Validator hardware if needed (outside totals) | ₹10.22 Cr | TG-01 × A-40 | TG-01, A-40 |
| Implied reimbursement per free journey | ₹33.7 | TG-12 ÷ (TG-15 × 365) | budgeted, not actual |

## 4. Requires confirmation from TGSRTC

- **TG-04 Greater Hyderabad passengers per day** — Requires confirmation from TGSRTC (city-wise ridership)
- **TG-10 Surplus FY 2025-26** — Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC
- **TG-11 Accumulated losses** — Requires confirmation from TGSRTC
- **TG-13 Mahalakshmi allocation and monthly reimbursement** — Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC
- **TG-17 Women’s share of TGSRTC passengers** — partially verified
- **TG-18 Share of Mahalakshmi dues paid (management)** — Conflicting figures; requires confirmation from TGSRTC
- **TG-20 Digital tickets issued** — Article implies monthly figures; requires confirmation
- **TG-23 T-24 ticket (adult)** — Siasat (Feb 2026) gives ₹130 and a wider scope; requires confirmation
- **TG-25 Bus–Metro monthly common pass** — A cut to ₹4,000 / ₹275 from 8 Nov 2026 is reported but unconfirmed
- **TG-27 Gamyam App Store rating** — partially verified
- **TG-30 Indian mobile banner eCPM, programmatic (lower bound of range)** — Not a TGSRTC or transit-specific rate; no transit-app rate data found
- **TG-29 Cash ticket issue time vs QR scan** — Not measured on TGSRTC buses; to be measured in pilot
- **A-03 Trips per unique rider per day** — Outbound + return; converts passenger trips into people
- **A-04 Tier-2 city share of non-Hyderabad trips** — Warangal, Karimnagar, Nizamabad, Khammam city services; no published split
- **A-05 Riders with a smartphone + data — Hyderabad** — No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+
- **A-06 Riders with a smartphone + data — tier-2 cities** — As A-05; lower than Hyderabad
- **A-07 Riders with a smartphone + data — towns & rural** — As A-05; lowest access
- **A-08 Peak adoption among eligible riders — Hyderabad** — Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available
- **A-09 Peak adoption among eligible riders — tier-2** — As A-08
- **A-10 Peak adoption among eligible riders — towns & rural** — As A-08
- **A-11 Scenario multiplier on adoption** — Captures competition with MeeTicket/MeeSeva and integration success
- **A-18 Users consenting to location-based ads (DPDP Act)** — Non-consenting users see contextual ads only
- **A-20 Effective CPM (location-based) — Hyderabad** — Programmatic Indian banner eCPM ~$0.10–1.50 (falling in 2025); premium for direct-sold metro transit inventory
- **A-21 Effective CPM (location-based) — tier-2** — As A-20; fewer advertisers
- **A-22 Effective CPM (location-based) — towns & rural** — As A-20; mostly local retail
- **A-23 Brand sponsorships — Hyderabad, per year from 2nd operating year** — Route/stop/festival sponsorships; none secured
- **A-24 Brand sponsorships — rest of Telangana, per year from 2nd operating year** — As A-23
- **A-37 Printing cost per paper ticket avoided** — Thermal roll cost estimate
- **A-38 Conductor time saved per zero-fare ticket shown as QR** — Not measured
- **A-40 QR validator per bus, if i-TIMS machines cannot scan QR** — Outside all totals; disclosed only
- **A-43 Paying app users who buy a pass in the app** — No TGSRTC data on digital pass penetration
- **A-44 Share of app pass sales that is new revenue (not migrated from counters, MeeSeva or MeeTicket)** — Most app pass sales would otherwise happen through existing channels
- **A-45 Average pass value in tier-2 cities vs Hyderabad City Ordinary pass** — No published tier-2 pass tariff found
- **A-46 Average pass value in towns & rural vs Hyderabad City Ordinary pass** — No published district pass tariff found
- **Mahalakshmi reimbursement actually received and outstanding** — reported figures conflict (≈80% paid per management; ~₹2,700 Cr pending per unions; ₹8,000 Cr “assistance” per the Chief Minister, May 2026).
- **Audited annual accounts** — none were available; FY 2025-26 surplus (₹1,059.2 Cr) is a press figure, while TGSRTC’s own page shows a provisional loss of ₹575.30 Cr for Apr–Oct 2026.
- **API and data access** to i-TIMS, MeeSeva MeTicket / MeeTicket, OPRS and bus GPS feeds — not assumed; every integration requires TGSRTC (and, for MeeSeva, ESD / ITE&C) approval.

## 5. Sources consulted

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
