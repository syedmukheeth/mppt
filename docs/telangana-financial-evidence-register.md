# Telangana financial evidence register

Generated 2026-12-03 by `scripts/build-telangana.ts` from `src/content/telangana/evidence.ts` and `src/content/telangana/model.ts`. Every number in the Telangana edition of the deck, in `docs/telangana-proposal.md` and in `docs/telangana-financial-model.xlsx` comes from one of the rows below or is calculated from them.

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
| TG-18 | Mahalakshmi reimbursement pending, as alleged by RTC unions | 2,700 | ₹ crore (allegation) | Feb 2026 | [Deccan Chronicle, 14 Feb 2026 (unions on pending dues)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263) | “The unions also alleged that around Rs 2,700 crore in reimbursement towards the Mahalakshmi scheme was pending” (14 Feb 2026) | reported | verified | Mahalakshmi slide notes — an allegation, not an official figure — **Corrected 3 Dec 2026 (audit S1): the earlier “~80% paid (management)” figure is not in this article and has been removed. Official amounts received and outstanding require confirmation from TGSRTC** |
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
| TG-31 | Hyderabad urban agglomeration population | 76,77,018 | people | Census 2011 | [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/) | Agglomerations & Cities table, 2011-03-01 column (Aggl) | official | partially verified | Context; city weights — **Census figure read on a secondary site (citypopulation.de); 2011 data is dated** |
| TG-32 | Warangal urban agglomeration population | 7,53,438 | people | Census 2011 | [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/) | Agglomerations & Cities table (Aggl) | official | partially verified | Splits the tier-2 passenger pool between cities — **Census via secondary site; city ridership requires confirmation from TGSRTC** |
| TG-33 | Karimnagar urban agglomeration population | 2,97,447 | people | Census 2011 | [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/) | Agglomerations & Cities table (Aggl) | official | partially verified | Splits the tier-2 passenger pool between cities — **Census via secondary site** |
| TG-34 | Nizamabad city population | 3,11,152 | people | Census 2011 | [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/) | Agglomerations & Cities table (City) | official | partially verified | Splits the tier-2 passenger pool between cities — **Census via secondary site** |
| TG-35 | Khammam urban agglomeration population | 2,62,255 | people | Census 2011 | [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/) | Agglomerations & Cities table (Aggl) | official | partially verified | Splits the tier-2 passenger pool between cities — **Census via secondary site** |
| TG-36 | Student general monthly pass | 600 | ₹/month | From 9 Jun 2025 | [Siasat, Jun 2025 (student pass revision)](https://www.siasat.com/telangana-tgsrtc-hikes-bus-fare-by-20-percent-3230740/) | Student general monthly pass raised from ₹400 to ₹600 | reported | partially verified | Passes slide (existing concession pass) |
| TG-37 | TGSRTC advertising tenders (digital screens, backlit boards, LED at bus stations) | 0 | revenue not disclosed | Date unclear | [Telangana Today (TGSRTC ad tenders; date unclear)](https://telanganatoday.com/tsrtc-invites-bids-from-ads-contractors) | Tender notice report | reported | partially verified | Current-position column: existing advertising — **Existing advertising revenue is not published — requires confirmation from TGSRTC** |
| TG-38 | Commercial spaces at bus stands offered for lease | 694 | shops/spaces | 2026 | [Siasat (694 commercial spaces for lease)](https://www.siasat.com/tgsrtc-opens-694-commercial-spaces-at-bus-stops-for-lease-3495596/) | Report of planned tenders | reported | partially verified | Current-position column: existing commercial income |
| TG-39 | AbhiBus described as official TSRTC booking partner | 1 | statement (yes) | Page viewed 2026 | [AbhiBus TSRTC operator page (self-description)](https://www.abhibus.com/operator/923/TSRTC) | AbhiBus operator page (self-description) | reported | partially verified | AbhiBus opportunity — **Partner terms and commissions are not public — requires confirmation from TGSRTC and AbhiBus** |
| TG-40 | Andhra Pradesh: Stree Shakti allocation | 1,420 | ₹ crore | BE 2026-27 | [PRS, AP Budget Analysis 2026-27](https://prsindia.org/budgets/states/andhra-pradesh-budget-analysis-2026-27) | PRS budget analysis, transport | reported | partially verified | Budget comparison (supporting document only) |
| TG-41 | Karnataka: Shakti scheme allocation | 5,300 | ₹ crore | BE 2026-27 | [Business Standard, Karnataka Budget 2026-27](https://www.business-standard.com/economy/news/karnataka-budget-gsdp-capex-revenue-fiscal-deficit-social-media-ban-126030600745_1.html) | Budget coverage | reported | partially verified | Budget comparison (supporting document only) |
| TG-42 | Tamil Nadu: Transport Department allocation (incl. ₹7,675 Cr operating subsidy) | 13,561 | ₹ crore | Revised Budget 2026-27 | [Swarajya, TN revised Budget 2026-27](https://swarajyamag.com/news-brief/tamil-nadu-budget-earmarks-rs-13561-crore-for-transport-including-rs-500-crore-for-ev-depot-infrastructure-upgrade) | Budget coverage | reported | partially verified | Budget comparison (supporting document only) |
| TG-43 | Telangana: Transport Department (establishment ₹131 Cr + schemes ₹4,361 Cr) | 4,491 | ₹ crore | BE 2026-27 | [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf) | Page 18, Table 11, row 26 | official | verified | Budget comparison; context for Mahalaxmi line |
| TG-29 | Cash ticket issue time vs QR scan | 18 | seconds saved | Oct 2026 | AP value case (team), Oct 2026 (`docs/source/AP_TransitOS_Executive_Value_Case.pdf`) | Team value case: ~20 s cash ticket vs <2 s QR scan | estimate | unverified | Time-saving estimate — **Not measured on TGSRTC buses; to be measured in pilot** |

## 2. Proposal assumptions

| ID | Assumption | Conservative | Base | Optimistic | Unit | Rationale | Status |
|---|---|---|---|---|---|---|---|
| A-01 | Model horizon |  | 60 |  | months | Five years of monthly cash flow | Proposal assumption |
| A-02 | Days per month |  | 30.42 |  | days | Average month, so 12 months = 365 days exactly | Proposal assumption |
| A-03 | Trips per unique rider per day |  | 2 |  | trips | Outbound + return; converts passenger trips into people | **Requires confirmation from TGSRTC** |
| A-04 | Share of non-Hyderabad trips in Warangal, Karimnagar, Nizamabad and Khammam (split between them by Census 2011 population) |  | 0.15 |  | ratio | No published city-wise ridership | **Requires confirmation from TGSRTC** |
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
| A-20 | Effective CPM (location-based) — Hyderabad | 60 | 100 | 150 | ₹ per 1,000 | No published Indian transit-app eCPM benchmark was verified (audit S2); pure assumption | **Requires confirmation from TGSRTC** |
| A-21 | Effective CPM (location-based) — tier-2 | 35 | 60 | 90 | ₹ per 1,000 | As A-20; fewer advertisers | **Requires confirmation from TGSRTC** |
| A-22 | Effective CPM (location-based) — towns & rural | 15 | 30 | 50 | ₹ per 1,000 | As A-20; mostly local retail | **Requires confirmation from TGSRTC** |
| A-23 | Sponsored campaigns & local business partnerships — Hyderabad, per year from its 2nd operating year | 0 | 1 | 2 | ₹ crore | None secured; conservative case assumes none (audit A2) | **Requires confirmation from TGSRTC** |
| A-24 | Sponsored campaigns & local partnerships — each of Warangal, Karimnagar, Nizamabad, Khammam, per year | 0 | 0.1 | 0.2 | ₹ crore | None secured | **Requires confirmation from TGSRTC** |
| A-24b | Sponsored campaigns — other towns, per year | 0 | 0.1 | 0.2 | ₹ crore | None secured | **Requires confirmation from TGSRTC** |
| A-25 | Ad sales / agency commission |  | 0.15 |  | ratio | Standard agency commission | Proposal assumption |
| A-26 | Ad-serving technology cost |  | 0.03 |  | ratio | Ad server, verification, fraud filtering | Proposal assumption |
| A-27 | TGSRTC share of advertising (base case) |  | 0.25 |  | ratio | v1 baseline 25%; the proposal range is 20–30% (alternatives shown) | Proposal assumption |
| A-27b | Share basis: 1 = gross advertising collections, 0 = net after agreed deductions |  | 1 |  | flag | Base: gross (as in v1); net shown for comparison | Proposal assumption |
| A-28 | Cloud, database, CDN, monitoring per MAU |  | 1.5 |  | ₹/MAU/month | MeitY-empanelled hosting | Proposal assumption |
| A-29 | Maps & location APIs per MAU |  | 0.3 |  | ₹/MAU/month |  | Proposal assumption |
| A-30 | SMS/OTP per MAU |  | 0.1 |  | ₹/MAU/month | DLT-registered SMS | Proposal assumption |
| A-31 | GPS telemetry ingestion per bus |  | 40 |  | ₹/bus/month | Operator cost, not a fee | Proposal assumption |
| A-32 | Telangana helpdesk & account manager |  | 0.6 |  | ₹ crore/year |  | Proposal assumption |
| A-33 | Shared maintenance team, upgrades, security, compliance (all states; excludes our marketing) |  | 3.67 |  | ₹ crore/year | Audit L4: our marketing/BD removed from the O&M basis | Proposal assumption |
| A-34 | Telangana share of the shared core |  | 0.25 |  | ratio | Four states share it; standalone Telangana would bear 100% (shown separately) | Proposal assumption |
| A-35 | Margin on annual operations & maintenance (O&M) charge |  | 0 |  | ratio | O&M billed at actual cost; replaces the earlier ₹5.7 Cr licence (audit L1, L2) | Proposal assumption |
| A-36 | Our advertiser sales & business development cost (Telangana) |  | 0.15 |  | ₹ crore/year | Company cost, not charged to TGSRTC | Proposal assumption |
| A-37 | Printing cost per paper ticket avoided |  | 0.04 |  | ₹ | Thermal roll cost estimate | **Requires confirmation from TGSRTC** |
| A-38 | Conductor time saved per zero-fare ticket shown as QR |  | 6 |  | seconds | Not measured | **Requires confirmation from TGSRTC** |
| A-39 | Implementation payment milestones |  | 0 |  | % at contract / core ready / go-live | 20% / 40% / 40% | Proposal assumption |
| A-40 | QR validator per bus, if i-TIMS machines cannot scan QR |  | 10,000 |  | ₹/bus | Outside all totals; disclosed only | **Requires confirmation from TGSRTC** |
| A-41 | Tier-2 city launch after Hyderabad go-live |  | 6 |  | months | Phased roll-out: Hyderabad first | Proposal assumption |
| A-42 | Towns & rural launch after Hyderabad go-live |  | 12 |  | months | Phased roll-out: wider TGSRTC network last | Proposal assumption |
| A-43 | Paying app users who buy a pass in the app | 0.05 | 0.08 | 0.12 | ratio | No TGSRTC data on digital pass penetration | **Requires confirmation from TGSRTC** |
| A-44 | Share of app pass sales from genuinely new pass buyers (new riders or lapsed riders) | 0.1 | 0.15 | 0.2 | ratio | Most app pass sales would otherwise happen through counters, MeeSeva or MeeTicket | **Requires confirmation from TGSRTC** |
| A-51 | Share of app pass sales from existing single-ticket riders switching to a pass | 0.3 | 0.2 | 0.1 | ratio | Switchers can reduce fare revenue (audit P1) | **Requires confirmation from TGSRTC** |
| A-52 | Average revenue lost when a single-ticket rider switches to a pass (share of pass value) |  | 0.15 |  | ratio | No TGSRTC fare-spend data; to be confirmed | **Requires confirmation from TGSRTC** |
| A-45 | Average pass value in tier-2 cities vs Hyderabad City Ordinary pass |  | 0.75 |  | x | No published tier-2 pass tariff found | **Requires confirmation from TGSRTC** |
| A-46 | Average pass value in towns & rural vs Hyderabad City Ordinary pass |  | 0.5 |  | x | No published district pass tariff found | **Requires confirmation from TGSRTC** |
| A-47 | Payment-gateway cost on incremental pass sales |  | 0.01 |  | ratio | UPI person-to-merchant has zero MDR; cards ~1–2% | Proposal assumption |
| A-48 | Proposed annual pass price as a multiple of the monthly pass |  | 10 |  | x | Two months free; a proposal requiring fare approval — not an approved fare | Proposal assumption |
| A-53 | Marketing — Hyderabad, first 12 months after launch |  | 0.6 |  | ₹ crore | Proposal: digital, social, colleges, corporates, referrals | Proposal assumption |
| A-54 | Marketing — Hyderabad, per year thereafter |  | 0.3 |  | ₹ crore/year | Proposal | Proposal assumption |
| A-55 | Marketing — each tier-2 city, first 12 months |  | 0.1 |  | ₹ crore | Proposal | Proposal assumption |
| A-56 | Marketing — each tier-2 city, per year thereafter |  | 0.05 |  | ₹ crore/year | Proposal | Proposal assumption |
| A-57 | Marketing — other towns, per year from launch |  | 0.1 |  | ₹ crore/year | Proposal | Proposal assumption |
| A-58 | Corporate tax on company profit |  | 0.25 |  | ratio | Income-tax Act s.115BAA: 22% + 10% surcharge + 4% cess; confirm with tax adviser | Proposal assumption |

## 3. Derived figures (formula, inputs)

| Figure | Value | Formula | Inputs |
|---|---|---|---|
| Riders/day — Hyderabad | 12,50,000 | TG-04 ÷ A-03 | TG-04, A-03 |
| Riders/day — Warangal | 1,25,728.24 | (TG-03 − TG-04) × A-04 × Census weight 46.4% ÷ A-03 | TG-03, TG-04, A-04, TG-32–TG-35, A-03 |
| Riders/day — Karimnagar | 49,635.79 | (TG-03 − TG-04) × A-04 × Census weight 18.3% ÷ A-03 | TG-03, TG-04, A-04, TG-32–TG-35, A-03 |
| Riders/day — Nizamabad | 51,922.78 | (TG-03 − TG-04) × A-04 × Census weight 19.2% ÷ A-03 | TG-03, TG-04, A-04, TG-32–TG-35, A-03 |
| Riders/day — Khammam | 43,763.2 | (TG-03 − TG-04) × A-04 × Census weight 16.1% ÷ A-03 | TG-03, TG-04, A-04, TG-32–TG-35, A-03 |
| Riders/day — Other towns & rural | 15,35,950 | (TG-03 − TG-04) × (1 − A-04) ÷ A-03 | TG-03, TG-04, A-04, A-03 |
| Zero-fare share of passengers | 57.2% | TG-15 ÷ TG-03 | TG-15 (Mar 2026), TG-03 (Oct 2026) — different dates |
| TGSRTC earnings, annualised | ₹7,625.32 Cr | TG-05 × 365 ÷ 100 | TG-05 (Apr–Oct 2026 average); composition not published |
| Annual passenger journeys | 2,23,16,10,000 | TG-03 × 365 | assumes the Apr–Oct daily average holds all year |
| Blended labour rate | ₹991.07/hour | team monthly cost ₹33.3 lakh ÷ (21 × 160 h) | team table (assumption) |
| Case A hours | 31,920 | team capacity (21 × 8 months + half team × 3 months) distributed over the WBS | WBS (assumption) |
| Case B hours | 14,115 | Σ WBS hours × complexity × reuse share | WBS (assumption) |
| Telangana share of shared O&M core | ₹0.92 Cr/yr | A-33 × A-34 | as listed |
| Validator hardware if needed (outside totals) | ₹10.22 Cr | TG-01 × A-40 | TG-01, A-40 |
| Implied budgeted reimbursement per free journey | ₹33.7 | TG-12 ÷ (TG-15 × 365) | budgeted, not actual |

## 4. Requires confirmation from TGSRTC

- **TG-04 Greater Hyderabad passengers per day** — Requires confirmation from TGSRTC (city-wise ridership)
- **TG-10 Surplus FY 2025-26** — Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC
- **TG-11 Accumulated losses** — Requires confirmation from TGSRTC
- **TG-13 Mahalakshmi allocation and monthly reimbursement** — Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC
- **TG-17 Women’s share of TGSRTC passengers** — partially verified
- **TG-18 Mahalakshmi reimbursement pending, as alleged by RTC unions** — Corrected 3 Dec 2026 (audit S1): the earlier “~80% paid (management)” figure is not in this article and has been removed. Official amounts received and outstanding require confirmation from TGSRTC
- **TG-20 Digital tickets issued** — Article implies monthly figures; requires confirmation
- **TG-23 T-24 ticket (adult)** — Siasat (Feb 2026) gives ₹130 and a wider scope; requires confirmation
- **TG-25 Bus–Metro monthly common pass** — A cut to ₹4,000 / ₹275 from 8 Nov 2026 is reported but unconfirmed
- **TG-27 Gamyam App Store rating** — partially verified
- **TG-31 Hyderabad urban agglomeration population** — Census figure read on a secondary site (citypopulation.de); 2011 data is dated
- **TG-32 Warangal urban agglomeration population** — Census via secondary site; city ridership requires confirmation from TGSRTC
- **TG-33 Karimnagar urban agglomeration population** — Census via secondary site
- **TG-34 Nizamabad city population** — Census via secondary site
- **TG-35 Khammam urban agglomeration population** — Census via secondary site
- **TG-36 Student general monthly pass** — partially verified
- **TG-37 TGSRTC advertising tenders (digital screens, backlit boards, LED at bus stations)** — Existing advertising revenue is not published — requires confirmation from TGSRTC
- **TG-38 Commercial spaces at bus stands offered for lease** — partially verified
- **TG-39 AbhiBus described as official TSRTC booking partner** — Partner terms and commissions are not public — requires confirmation from TGSRTC and AbhiBus
- **TG-40 Andhra Pradesh: Stree Shakti allocation** — partially verified
- **TG-41 Karnataka: Shakti scheme allocation** — partially verified
- **TG-42 Tamil Nadu: Transport Department allocation (incl. ₹7,675 Cr operating subsidy)** — partially verified
- **TG-29 Cash ticket issue time vs QR scan** — Not measured on TGSRTC buses; to be measured in pilot
- **A-03 Trips per unique rider per day** — Outbound + return; converts passenger trips into people
- **A-04 Share of non-Hyderabad trips in Warangal, Karimnagar, Nizamabad and Khammam (split between them by Census 2011 population)** — No published city-wise ridership
- **A-05 Riders with a smartphone + data — Hyderabad** — No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+
- **A-06 Riders with a smartphone + data — tier-2 cities** — As A-05; lower than Hyderabad
- **A-07 Riders with a smartphone + data — towns & rural** — As A-05; lowest access
- **A-08 Peak adoption among eligible riders — Hyderabad** — Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available
- **A-09 Peak adoption among eligible riders — tier-2** — As A-08
- **A-10 Peak adoption among eligible riders — towns & rural** — As A-08
- **A-11 Scenario multiplier on adoption** — Captures competition with MeeTicket/MeeSeva and integration success
- **A-18 Users consenting to location-based ads (DPDP Act)** — Non-consenting users see contextual ads only
- **A-20 Effective CPM (location-based) — Hyderabad** — No published Indian transit-app eCPM benchmark was verified (audit S2); pure assumption
- **A-21 Effective CPM (location-based) — tier-2** — As A-20; fewer advertisers
- **A-22 Effective CPM (location-based) — towns & rural** — As A-20; mostly local retail
- **A-23 Sponsored campaigns & local business partnerships — Hyderabad, per year from its 2nd operating year** — None secured; conservative case assumes none (audit A2)
- **A-24 Sponsored campaigns & local partnerships — each of Warangal, Karimnagar, Nizamabad, Khammam, per year** — None secured
- **A-24b Sponsored campaigns — other towns, per year** — None secured
- **A-37 Printing cost per paper ticket avoided** — Thermal roll cost estimate
- **A-38 Conductor time saved per zero-fare ticket shown as QR** — Not measured
- **A-40 QR validator per bus, if i-TIMS machines cannot scan QR** — Outside all totals; disclosed only
- **A-43 Paying app users who buy a pass in the app** — No TGSRTC data on digital pass penetration
- **A-44 Share of app pass sales from genuinely new pass buyers (new riders or lapsed riders)** — Most app pass sales would otherwise happen through counters, MeeSeva or MeeTicket
- **A-51 Share of app pass sales from existing single-ticket riders switching to a pass** — Switchers can reduce fare revenue (audit P1)
- **A-52 Average revenue lost when a single-ticket rider switches to a pass (share of pass value)** — No TGSRTC fare-spend data; to be confirmed
- **A-45 Average pass value in tier-2 cities vs Hyderabad City Ordinary pass** — No published tier-2 pass tariff found
- **A-46 Average pass value in towns & rural vs Hyderabad City Ordinary pass** — No published district pass tariff found
- **Mahalakshmi reimbursement actually received and outstanding** — no official figure found. RTC unions alleged ~₹2,700 Cr pending (Feb 2026); a “₹8,000 Cr assistance” statement attributed to the Chief Minister (May 2026) was seen only in a search summary and is not verified.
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
- [Deccan Chronicle, 14 Feb 2026 (unions on pending dues)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263)
- [TGSRTC Gamyam, App Store listing](https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191)
- [Gamyam launch report (2023)](https://abhibus.com/blog/tsrtc-gamyam-app-launched-to-track-bus-services)
- [Daily Pioneer (common pass cut, Nov 2026)](https://dailypioneer.com/telangana/hyderabad-metro-rtc-monthly-pass-cut-to-4000-daily-pass-to-275-from-november-8)
- AP value case (team), Oct 2026 (`docs/source/AP_TransitOS_Executive_Value_Case.pdf`)
- [Motor Vehicles Act 1988, s.67](https://morth.gov.in/sites/default/files/MV-Act-1988-Chapter-5.pdf)
- [DPDP Rules 2025 (PIB, Nov 2025)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)
- [GIGW 3.0 accessibility guidelines](https://guidelines.india.gov.in/accessibility-guidelines-and-attributes/)
- [MoSPI CAMS 2022-23 (state tables not read)](https://www.mospi.gov.in/sites/default/files/publication_reports/CAMS%20Report_October_N.pdf)
- Proposal assumption (this model) (`src/content/telangana/model.ts`)
- [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/)
- [AbhiBus TSRTC operator page (self-description)](https://www.abhibus.com/operator/923/TSRTC)
- [Telangana Today (TGSRTC ad tenders; date unclear)](https://telanganatoday.com/tsrtc-invites-bids-from-ads-contractors)
- [Siasat (694 commercial spaces for lease)](https://www.siasat.com/tgsrtc-opens-694-commercial-spaces-at-bus-stops-for-lease-3495596/)
- [Siasat, Jun 2025 (student pass revision)](https://www.siasat.com/telangana-tgsrtc-hikes-bus-fare-by-20-percent-3230740/)
- [PRS, AP Budget Analysis 2026-27](https://prsindia.org/budgets/states/andhra-pradesh-budget-analysis-2026-27)
- [Business Standard, Karnataka Budget 2026-27](https://www.business-standard.com/economy/news/karnataka-budget-gsdp-capex-revenue-fiscal-deficit-social-media-ban-126030600745_1.html)
- [Swarajya, TN revised Budget 2026-27](https://swarajyamag.com/news-brief/tamil-nadu-budget-earmarks-rs-13561-crore-for-transport-including-rs-500-crore-for-ev-depot-infrastructure-upgrade)
- [Income-tax Act 1961, s.115BAA (22% + 10% surcharge + 4% cess)](https://incometaxindia.gov.in/Pages/acts/income-tax-act.aspx)
