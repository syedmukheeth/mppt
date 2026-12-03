# Integrated Digital Public Transport and Revenue Growth Platform for Telangana
## Proposal to TGSRTC and the Government of Telangana — presenter document for the 10-slide presentation

> Proposal and forecast, December 2026. **Central objective:** help TGSRTC earn additional commercial revenue while the Mahalakshmi free-travel scheme continues unchanged. The development price is a **quotation**, not an approved procurement price. Advertising and pass revenue are **forecasts**, not secured revenue. No fare change is proposed. Every figure is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx; assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.

**Presentation:** exactly 10 slides (title slide 1, partnership and roadmap slide 10). Files: `exports/transit-telangana.pptx` and `exports/transit-telangana.pdf`; web version `npm run dev` → `http://localhost:5173/?edition=tg`.

**Evidence categories used on every slide:** Verified fact (official TGSRTC / Government of Telangana or an attributed published source) · Estimate (model output) · Proposal (our offer) · Confirm with TGSRTC (data gap — *Requires confirmation from TGSRTC*).

## Slide 1 — Introduction & vision

**Title / main message:** Integrated Digital Public Transport and Revenue Growth Platform for Telangana

**On the slide:**
- Eyebrow: Proposal to TGSRTC & the Government of Telangana · December 2026
- Title: Integrated Digital Public Transport and Revenue Growth Platform for Telangana
- Objective: Objective: help TGSRTC earn additional commercial revenue — advertising, passes, partnerships — while Mahalakshmi free travel continues unchanged.
- Prepared for: TGSRTC & Transport Department
- TGSRTC scale (official): 10,221 buses · 61.14 lakh/day
- Status: Proposal — forecasts, not guaranteed receipts
- Evidence: 42 sourced inputs · 58 assumptions

**Presenter explanation:** Purpose: one integrated passenger platform (tickets, passes, live buses, reservations) that also opens new commercial income for TGSRTC — in-app advertising, net new pass sales, commercial partnerships and digital distribution — while the Mahalakshmi free-travel scheme continues exactly as today. Scale figures are TGSRTC’s own: 10,221 buses as on 31-10-2026 and 61.14 lakh passengers a day (operational data up to October 2026). Every figure is tagged: verified fact (official or attributed source), estimate, proposal, or “Requires confirmation from TGSRTC”. The full register is docs/telangana-financial-evidence-register.md and every calculation is a formula in docs/telangana-financial-model.xlsx. The development price is a quotation, not an approved procurement price; revenue figures are forecasts.

**Calculations:**
- Annualised TGSRTC earnings = ₹2,089.13 lakh/day × 365 ÷ 100 = ₹7,625.3 Cr (derived, not audited).

**Assumptions:**
- None on this slide (scale figures are official TGSRTC data).

**Sources:** see notes

**Practical example:**
- A commuter in Hyderabad sees the next bus, buys a ticket or pass and travels — the same app carries a sponsored banner that earns TGSRTC a share of the advertising.

**Questions officials may ask:**
- *Does this replace MeeTicket, MeeSeva MeTicket or Gamyam?* — No. It integrates them through approved APIs; nothing is replaced without TGSRTC’s decision.
- *Does Mahalakshmi change?* — No. Women continue to travel free; zero-fare tickets carry no advertising.

## Slide 2 — Telangana landscape & financial position

**Title / main message:** TGSRTC runs 10,221 buses for 61.14 lakh passengers a day — and costs exceed earnings

**On the slide:**
- Intro: Official TGSRTC figures confirm the brief’s ~10,200 buses and ~6 million daily passengers.
- Table — Indicator | Figure | Period | Source
-   [fact] Fleet & depots | 10,221 buses (6,633 own, 3,588 hired); 98 depots | 31-10-2026 | TGSRTC (official)
-   [fact] Passengers per day | 61.14 lakh statewide; about 25 lakh in Greater Hyderabad (reported) | Apr–Oct 2026 | TGSRTC; press
-   [fact] Earnings | ₹2,089.13 lakh a day ≈ ₹7,625 Cr a year (annualised) | Apr–Oct 2026 | TGSRTC (official)
-   [fact] Cost vs earnings per km | Cost ₹67.86/km vs earnings ₹60.29/km; occupancy 87.9% | Apr–Oct 2026 | TGSRTC (provisional)
-   [fact] Financial result | −₹575.3 Cr (Apr–Oct 2026); accumulated losses about ₹5,000 Cr (reported) | 2026 | TGSRTC; Hans India
-   [confirm] Revenue composition | Split of ticket fares, Mahalakshmi reimbursement, passes and non-ticket income not published | — | Requires confirmation from TGSRTC

**Presenter explanation:** Verification against the brief: the brief’s “approximately 10,200 buses” matches TGSRTC’s 10,221 buses as on 31-10-2026 (6,633 own and 3,588 hired); “approximately 6 million passengers daily” matches TGSRTC’s 61.14 lakh a day (operational data up to October 2026). Earnings: average daily earnings ₹2,089.13 lakh (= ₹20.89 Cr a day), annualised ₹7,625.3 Cr (× 365; a derived figure, not an audited annual total). Unit economics: cost per km ₹67.86 against gross earnings per km ₹60.29; provisional cumulative result −₹575.3 Cr for April–October 2026. Accumulated losses of about ₹5,000 Cr are reported in the press (Hans India, Aug 2026), not audited. A FY 2025-26 surplus of ₹1,059 Cr is also reported in the press and is not reconciled with audited accounts — Requires confirmation from TGSRTC. State budget context: Telangana’s Transport Department budget estimate for 2026-27 is ₹4,491 Cr (Budget in Brief); Mahalakshmi reimbursement ₹4,305 Cr. TGSRTC has not published the split of earnings between ticket fares, Mahalakshmi reimbursement, passes and non-ticket income; we do not assume one.

**Calculations:**
- Brief vs official: ~10,200 buses vs 10,221 (difference 21); ~6 million passengers vs 61.14 lakh (6.11 million).
- Earnings ₹60.29/km vs cost ₹67.86/km → gap ₹7.57/km (11.2% of cost).
- Annualised earnings ₹7,625.3 Cr = daily average × 365.

**Assumptions:**
- None — official and reported figures only; revenue composition is a data gap.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [The Hans India, 14 Aug 2026](https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf)

**Practical example:**
- On every kilometre run in April–October 2026, TGSRTC spent about ₹7.57 more than it earned (provisional).

**Questions officials may ask:**
- *Is TGSRTC profitable?* — TGSRTC’s own provisional data show −₹575.3 Cr for April–October 2026. A FY 2025-26 surplus of ₹1,059 Cr is reported in the press but is not reconciled with audited accounts — Requires confirmation from TGSRTC.
- *How much of earnings is Mahalakshmi reimbursement?* — Not published. Requires confirmation from TGSRTC. We do not assume a split.

## Slide 3 — Mahalakshmi & financial sustainability

**Title / main message:** Mahalakshmi is State-reimbursed: free journeys are not an unrecovered TGSRTC loss

**On the slide:**
- Table — Item | Figure | Status
-   [fact] Value of free journeys (women’s savings) | ₹10,000 Cr since Dec 2023; 290 crore zero-fare tickets; 35 lakh women a day | TGSRTC, Mar 2026 (reported)
-   [fact] Reimbursement payable by the State | ₹4,305 Cr budget estimate 2026-27 | Budget in Brief (official)
-   [confirm] Reimbursement received | Not published; ₹358.79 Cr a month reported for 2025-26 | Requires confirmation from TGSRTC
-   [confirm] Reimbursement outstanding | No official figure; unions allege about ₹2,700 Cr pending (Feb 2026) | Requires confirmation from TGSRTC
-   [confirm] Additional operating cost of extra ridership | Not published | Requires confirmation from TGSRTC
-   [confirm] Verified net impact on TGSRTC | Not separable from fuel, wages and fleet in the −₹575.3 Cr result | Requires confirmation from TGSRTC
- Footnote: New commercial revenue supplements reimbursement; it never replaces it.

**Presenter explanation:** Mahalakshmi gives women free travel on TGSRTC ordinary and express buses since 9 December 2023. Keep four amounts separate: (1) the value of free journeys — ₹10,000 Cr saved by women (TGSRTC, March 2026) — is the passengers’ benefit, not money TGSRTC lost, because the State reimburses zero-fare tickets; (2) reimbursement payable — ₹4,305 Cr budget estimate 2026-27 (official); (3) reimbursement received and (4) outstanding — not published: the press reports ₹358.79 Cr a month for 2025-26 (other reports cite about ₹250 Cr), and RTC unions alleged about ₹2,700 Cr pending in February 2026 — an allegation, not an official figure. Additional operating expenditure (extra buses, trips, crew) caused by higher ridership is not published. TGSRTC’s provisional result for April–October 2026 is −₹575.3 Cr; the scheme’s effect cannot be separated from fuel, wages and fleet costs with public data, so we neither call the scheme loss-making nor count reimbursement as platform revenue. What the platform adds: a trip-level digital record of zero-fare journeys (optional zero-fare QR) that can support complete and timely claims, plus new commercial income — ₹7.42 Cr to TGSRTC in Year 5 (base), about 0.17% of the reimbursement budget. Mahalakshmi tickets carry no advertising. Requires confirmation from TGSRTC: amounts received and outstanding, the G.O. coverage, and audited accounts.

**Calculations:**
- Zero-fare share of trips used in the model = women travelling free per day ÷ all passengers = 35,00,000 ÷ 61,14,000 = 57.2% (different dates; indicative).
- Platform inflow to TGSRTC, Year 5 (base) = ₹7.42 Cr = 0.17% of the ₹4,305 Cr reimbursement budget.

**Assumptions:**
- No assumption on reimbursement received, outstanding or extra operating cost — all marked “Requires confirmation from TGSRTC”.

**Sources:** [All India Radio, 30 Mar 2026 (TGSRTC announcement)](https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf); [ETV Bharat, 23 Jul 2025](https://www.etvbharat.com/en/!state/mahalakshmi-scheme-crosses-200-crore-mark-in-free-bus-travel-enn25072302415); [Deccan Chronicle, 14 Feb 2026 (unions on pending dues)](https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263)

**Practical example:**
- A woman travelling free receives a zero-fare ticket; the State owes TGSRTC the reimbursement for that ticket. A trip-level digital record (optional zero-fare QR) supports a complete and timely claim. That ticket screen shows no advertising.

**Questions officials may ask:**
- *Is ₹10,000 Cr a TGSRTC loss?* — No. It is the value of free journeys to women (their saving). TGSRTC is reimbursed by the State for zero-fare tickets.
- *How much reimbursement is outstanding?* — No official figure is public. RTC unions alleged about ₹2,700 Cr pending (February 2026) — an allegation, not a verified figure. Requires confirmation from TGSRTC.
- *Will advertising pay for Mahalakshmi?* — No. Year-5 platform inflow (base ₹7.42 Cr) is a small fraction of the ₹4,305 Cr reimbursement; it supplements, never replaces, reimbursement.

## Slide 4 — Marketing & passenger growth

**Title / main message:** Hyderabad first, then Warangal, Karimnagar, Nizamabad and Khammam

**On the slide:**
- Intro: Growth targets are measured in the pilot — no acquisition figure is assumed.
- [proposal] Daily commuters: Office workers, students, women passengers, IT corridors. — 25 lakh Hyderabad trips/day
- [proposal] On the bus first: QR posters, conductors, depots, social media, colleges, employers. — 98 depots reached
- [proposal] Four more cities: Six months after Hyderabad. — Month 19 tier-2 launch
- [proposal] Marketing cost: Hyderabad ₹0.6 Cr in year one; company-funded. — ₹2.7 Cr 5-year total (base)
- [confirm] Acquisition: Downloads, active users, pass sales tracked from pilot. — Pilot baseline, not assumed

**Presenter explanation:** Target audience: daily commuters in Greater Hyderabad (about 25 lakh trips a day, reported), students (student monthly pass ₹600), office and IT-corridor employees, and women passengers who already travel free (zero-fare tickets carry no ads). Channels, in order of cost-effectiveness: QR posters and announcements on buses and at bus stations, conductors at ticket issue, 98 depots, social media in Telugu, English and Urdu, college and employer tie-ups, and referral offers. Phasing: Hyderabad at go-live (month 13 after contract), Warangal, Karimnagar, Nizamabad and Khammam from month 19 (populations from Census 2011: 7,53,438, 2,97,447, 3,11,152, 2,62,255), other towns from month 25. Marketing budget (proposal, paid by the company, not TGSRTC): Hyderabad ₹0.6 Cr in the first year then ₹0.3 Cr a year; each tier-2 city ₹0.1 Cr then ₹0.1 Cr; other towns ₹0.1 Cr a year; ₹2.7 Cr over five years (base). Opportunities: bus–Metro common pass users, OPRS reservation users, student pass renewals. We do not state acquisition numbers: adoption in the model is an assumption (A-08 to A-11) that the pilot must measure — Requires confirmation from TGSRTC.

**Calculations:**
- Marketing, five years (base) = ₹2.7 Cr: Hyderabad ₹1.5 Cr, four tier-2 cities ₹0.9 Cr, other towns ₹0.3 Cr.
- Launch months: Hyderabad 13, tier-2 cities 19, other towns 25 (month 1 = contract award).

**Assumptions:**
- **A-53** Marketing — Hyderabad, first 12 months after launch: 0.6 ₹ crore
- **A-54** Marketing — Hyderabad, per year thereafter: 0.3 ₹ crore/year
- **A-55** Marketing — each tier-2 city, first 12 months: 0.1 ₹ crore
- **A-56** Marketing — each tier-2 city, per year thereafter: 0.05 ₹ crore/year
- **A-57** Marketing — other towns, per year from launch: 0.1 ₹ crore/year
- **A-41** Tier-2 city launch after Hyderabad go-live: 6 months
- **A-42** Towns & rural launch after Hyderabad go-live: 12 months

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/); Proposal assumption (this model) (`src/content/telangana/model.ts`)

**Practical example:**
- A QR poster inside a Hyderabad city bus links to the app; the conductor mentions it at ticket issue; colleges and IT employers share it with students and staff.

**Questions officials may ask:**
- *How many users will you acquire?* — We do not claim a number. Adoption in the model is an assumption; the pilot will measure downloads, active users and pass sales.
- *Who pays for marketing?* — The company (₹2.7 Cr over five years, base); it is not charged to TGSRTC.

## Slide 5 — City-wise advertising

**Title / main message:** Advertising: ₹3.18 Cr a year by Year 5 (base) — Hyderabad 77%

**On the slide:**
- Intro: Monetised impressions ÷ 1,000 × eCPM; fill 65%, daily ÷ monthly users 0.45. No tobacco, alcohol or gambling ads.
- Table — City (Year 5, base) | Monthly users | Daily users | Impressions sold/mo | eCPM | Gross/mo | Gross/yr | Ad costs | Net/yr
-   [estimate] Hyderabad | 7.8 lakh | 3.5 lakh | 147 lakh | ₹100 | ₹0.204 Cr | ₹2.44 Cr | ₹0.44 Cr | ₹2 Cr
-   [estimate] Warangal | 46,100 | 20,700 | 9 lakh | ₹60 | ₹0.012 Cr | ₹0.15 Cr | ₹0.03 Cr | ₹0.12 Cr
-   [estimate] Karimnagar | 18,200 | 8,200 | 3 lakh | ₹60 | ₹0.01 Cr | ₹0.12 Cr | ₹0.02 Cr | ₹0.1 Cr
-   [estimate] Nizamabad | 19,000 | 8,600 | 4 lakh | ₹60 | ₹0.01 Cr | ₹0.12 Cr | ₹0.02 Cr | ₹0.1 Cr
-   [estimate] Khammam | 16,000 | 7,200 | 3 lakh | ₹60 | ₹0.01 Cr | ₹0.12 Cr | ₹0.02 Cr | ₹0.1 Cr
-   [estimate] Other towns & rural | 2.7 lakh | 1.2 lakh | 51 lakh | ₹30 | ₹0.019 Cr | ₹0.23 Cr | ₹0.04 Cr | ₹0.19 Cr
-   [estimate] All cities | 11.5 lakh | 5.2 lakh | 217 lakh | — | ₹0.265 Cr | ₹3.18 Cr | ₹0.57 Cr | ₹2.61 Cr
- Footnote: Range ₹0.25–9.56 Cr (conservative–optimistic). Users and eCPM require confirmation from TGSRTC.

**Presenter explanation:** Method per city (base, Year 5 = month 49–60). Riders = passenger trips ÷ 2; Hyderabad 25 lakh trips a day (reported); 15% of the remaining trips are placed in the four tier-2 cities, split by Census 2011 population; the rest are other towns. Daily users = riders × smartphone access (Hyderabad 70%, tier-2 55%, towns 40%) × peak adoption (40%/30%/20%), reached 36 months after each city launches. Monthly users = daily ÷ 0.45. Impressions per daily user: 1.5 journey-screen views for everyone plus 2 ticket-screen views for fare-paying passengers only (Mahalakshmi zero-fare tickets show no ads; 57.2% of trips). 10% of inventory is reserved free for government messages; fill 65%. eCPM (₹ per 1,000, location-based): Hyderabad ₹100, tier-2 ₹60, towns ₹30 — assumptions; only 55% of users are assumed to consent to location-based ads under the DPDP Act, others see contextual ads at 60% of the price. Gross includes sponsored campaigns and local business partnerships from each city’s second year (Hyderabad ₹1 Cr, each tier-2 city ₹0.1 Cr, other towns ₹0.1 Cr a year; none secured; zero in the conservative case). Ad costs = agency commission 15% + ad serving 3%; Net = gross − ad costs. Marketing is a separate company cost (slide 4). Excluded categories: tobacco, alcohol including surrogate, betting and gambling, real-money gaming, political and predatory lending. GST on ad sales is passed through and excluded. TGSRTC already tenders physical advertising (screens, boards, LED at bus stations); that revenue is not disclosed and is not counted here.

**Calculations:**
- Monetised impressions = daily users × (ticket-screen views × share of fare-paying trips + journey-screen views) × 365/12 × (1 − 10% public-service reserve) × fill rate.
- Display revenue (₹) = monetised impressions ÷ 1,000 × eCPM × (consent share + (1 − consent share) × 0.6).
- Hyderabad, Year 5 (base): 3.5 lakh daily users → 147 lakh monetised impressions a month → display ₹1.44 Cr + sponsorship ₹1 Cr = ₹2.44 Cr.
- All cities Year 5: gross ₹3.18 Cr − ad costs ₹0.57 Cr = net ₹2.61 Cr; range ₹0.25–9.56 Cr.

**Assumptions:**
- **A-03** Trips per unique rider per day: 2 trips — *Requires confirmation from TGSRTC*
- **A-04** Share of non-Hyderabad trips in Warangal, Karimnagar, Nizamabad and Khammam (split between them by Census 2011 population): 0.15 ratio — *Requires confirmation from TGSRTC*
- **A-05** Riders with a smartphone + data — Hyderabad: 0.6 / 0.7 / 0.8 ratio — *Requires confirmation from TGSRTC*
- **A-06** Riders with a smartphone + data — tier-2 cities: 0.45 / 0.55 / 0.65 ratio — *Requires confirmation from TGSRTC*
- **A-07** Riders with a smartphone + data — towns & rural: 0.3 / 0.4 / 0.5 ratio — *Requires confirmation from TGSRTC*
- **A-08** Peak adoption among eligible riders — Hyderabad: 0.4 ratio — *Requires confirmation from TGSRTC*
- **A-09** Peak adoption among eligible riders — tier-2: 0.3 ratio — *Requires confirmation from TGSRTC*
- **A-10** Peak adoption among eligible riders — towns & rural: 0.2 ratio — *Requires confirmation from TGSRTC*
- **A-11** Scenario multiplier on adoption: 0.6 / 1 / 1.3 x — *Requires confirmation from TGSRTC*
- **A-13** Daily ÷ monthly active users: 0.45 ratio
- **A-14** Ticket-screen ad impressions per paying daily user: 1.5 / 2 / 2.5 per day
- **A-15** Journey/tracking-screen impressions per daily user: 1 / 1.5 / 2 per day
- **A-16** Inventory reserved free for government messages: 0.1 ratio
- **A-17** Fill rate (sold ÷ sellable): 0.5 / 0.65 / 0.8 ratio
- **A-18** Users consenting to location-based ads (DPDP Act): 0.4 / 0.55 / 0.7 ratio — *Requires confirmation from TGSRTC*
- **A-19** Contextual-ad price as a share of location-based eCPM: 0.6 ratio
- **A-20** Effective CPM (location-based) — Hyderabad: 60 / 100 / 150 ₹ per 1,000 — *Requires confirmation from TGSRTC*
- **A-21** Effective CPM (location-based) — tier-2: 35 / 60 / 90 ₹ per 1,000 — *Requires confirmation from TGSRTC*
- **A-22** Effective CPM (location-based) — towns & rural: 15 / 30 / 50 ₹ per 1,000 — *Requires confirmation from TGSRTC*
- **A-23** Sponsored campaigns & local business partnerships — Hyderabad, per year from its 2nd operating year: 0 / 1 / 2 ₹ crore — *Requires confirmation from TGSRTC*
- **A-24** Sponsored campaigns & local partnerships — each of Warangal, Karimnagar, Nizamabad, Khammam, per year: 0 / 0.1 / 0.2 ₹ crore — *Requires confirmation from TGSRTC*
- **A-24b** Sponsored campaigns — other towns, per year: 0 / 0.1 / 0.2 ₹ crore — *Requires confirmation from TGSRTC*
- **A-25** Ad sales / agency commission: 0.15 ratio
- **A-26** Ad-serving technology cost: 0.03 ratio

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [Census of India 2011 via citypopulation.de](https://citypopulation.de/en/india/cities/telangana/); Proposal assumption (this model) (`src/content/telangana/model.ts`)

**Practical example:**
- A Hyderabad bank buys 10 lakh monetised impressions at ₹100 eCPM: 10,00,000 ÷ 1,000 × ₹100 = ₹1,00,000 (before the consent adjustment).

**Questions officials may ask:**
- *Why is Hyderabad most of the revenue?* — It has the most riders (about 25 lakh trips a day, reported), the highest smartphone access and the highest assumed eCPM.
- *Which advertisers are excluded?* — Tobacco, alcohol (including surrogate), betting and gambling, real-money gaming, political and predatory lending.
- *Does TGSRTC already earn advertising revenue?* — Yes, from physical advertising tenders at bus stations; that revenue is not disclosed and is not counted here.

## Slide 6 — Passes, AbhiBus & partnerships

**Title / main message:** Only net new pass revenue counts: ₹6.62 Cr a year to TGSRTC by Year 5 (base)

**On the slide:**
- Intro: Existing pass buyers moving to the app are not new revenue.
- Table — Stream | Today | Year 5 (base forecast) | Status
-   [fact] Existing passes | City Ordinary ₹1,400/month; student ₹600; weekly ₹600 | Fares unchanged | Existing fares
-   [confirm] Pass subscribers | Not published | 39,300 app pass holders (12,200–89,900) | Requires confirmation from TGSRTC
-   [estimate] Net new pass revenue | — | ₹6.62 Cr of ₹55.5 Cr app sales | Forecast
-   [proposal] Annual pass (new) | — | 10 × monthly = ₹14,000 (City Ordinary) | Needs fare approval
-   [confirm] AbhiBus | Lists itself as TSRTC booking partner; terms not public | Scenarios only (workbook); not in totals | To negotiate
-   [confirm] Partnerships | 694 bus-stand spaces offered for lease | Employer passes, retail offers — not quantified | Opportunity

**Presenter explanation:** Existing pass categories (reported): City Ordinary ₹1,400 a month, Metro Express ₹1,600, Metro Deluxe ₹1,800, Green Metro Luxury AC ₹2,200, Pushpak AC ₹5,000; student general pass ₹600 a month; MeeTicket weekly pass ₹600; T-24 day ticket ₹150. Subscriber numbers and pass revenue are not published — Requires confirmation from TGSRTC. Forecast method: app pass holders = monthly app users × share not travelling free × 8% uptake (assumption). App pass sales in Year 5 (₹55.5 Cr) are mostly migration from counters, MeeSeva and MeeTicket and are not new revenue. Net new revenue = app sales × (15% genuinely new buyers − 20% single-ticket switchers × 15% revenue lost per switcher) − 0.5% payment-gateway cost = ₹6.62 Cr in Year 5 (range ₹0.96–23.07 Cr). All pass revenue belongs to TGSRTC. New products are proposals that need fare notification under the Motor Vehicles Act 1988, s.67: an annual pass at 10 × monthly, and employer-paid passes. AbhiBus: AbhiBus’s own page describes it as an official TSRTC booking partner; we found no public agreement, API or commission terms, so no partnership, API access or commission is claimed. The workbook (sheet 5) has three AbhiBus scenarios — referral, in-app booking via partner API, pass distribution — with all inputs set to zero until volumes and terms are known. Partnerships: TGSRTC has offered 694 commercial spaces at bus stands for lease (existing TGSRTC income, not counted).

**Calculations:**
- App pass holders (Year 5, base) = monthly users 11.5 lakh × 42.8% fare-paying × 8% uptake = 39,300.
- Net new pass revenue = app pass sales ₹55.47 Cr × (15% − 20% × 15%) − 0.5% gateway = ₹6.62 Cr.
- Proposed annual pass = 10 × ₹1,400 = ₹14,000 (needs fare approval).

**Assumptions:**
- **A-43** Paying app users who buy a pass in the app: 0.05 / 0.08 / 0.12 ratio — *Requires confirmation from TGSRTC*
- **A-44** Share of app pass sales from genuinely new pass buyers (new riders or lapsed riders): 0.1 / 0.15 / 0.2 ratio — *Requires confirmation from TGSRTC*
- **A-51** Share of app pass sales from existing single-ticket riders switching to a pass: 0.3 / 0.2 / 0.1 ratio — *Requires confirmation from TGSRTC*
- **A-52** Average revenue lost when a single-ticket rider switches to a pass (share of pass value): 0.15 ratio — *Requires confirmation from TGSRTC*
- **A-45** Average pass value in tier-2 cities vs Hyderabad City Ordinary pass: 0.75 x — *Requires confirmation from TGSRTC*
- **A-46** Average pass value in towns & rural vs Hyderabad City Ordinary pass: 0.5 x — *Requires confirmation from TGSRTC*
- **A-47** Payment-gateway cost on incremental pass sales: 0.005 ratio
- **A-48** Proposed annual pass price as a multiple of the monthly pass: 10 x

**Sources:** [Siasat, 24 Feb 2026 (MeeSeva MeTicket)](https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/); [The Hans India, 2 Oct 2026 (MeeTicket & common pass)](https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872); [Siasat, Jun 2025 (student pass revision)](https://www.siasat.com/telangana-tgsrtc-hikes-bus-fare-by-20-percent-3230740/); [AbhiBus TSRTC operator page (self-description)](https://www.abhibus.com/operator/923/TSRTC); [Siasat (694 commercial spaces for lease)](https://www.siasat.com/tgsrtc-opens-694-commercial-spaces-at-bus-stops-for-lease-3495596/)

**Practical example:**
- A daily commuter who already buys a City Ordinary pass at a counter and now buys it in the app adds no new revenue; a new commuter who starts using a pass does.

**Questions officials may ask:**
- *How many pass subscribers are there today?* — Not published — Requires confirmation from TGSRTC.
- *Is AbhiBus a confirmed partner?* — AbhiBus’s own page calls itself an official TSRTC booking partner, but we found no public agreement, API or commission terms. We claim none; the workbook has zero-input scenarios.

## Slide 7 — Crowd management & operations

**Title / main message:** Crowd estimates built from ticket, pass and GPS data — validated before use

**On the slide:**
- Intro: No real-time crowd figures are claimed until sensors are tested.
- 1. Data needed: Tickets and passes by trip, GPS, timetables.
- 2. How obtained: i-TIMS exports and APIs, with TGSRTC approval.
- 3. Integration: GPS feed; optional passenger counters on pilot buses.
- 4. Outputs: Route and hour load estimates; extra-bus alerts.
- 5. Safeguards: Aggregated data only; DPDP Act compliant.

**Presenter explanation:** Data needed: ticket and pass issue records by trip, stop and time from i-TIMS machines (including zero-fare tickets), GPS locations of all 10,221 buses, timetables and route master, and app trip searches (consented). How obtained: exports and documented APIs from TGSRTC IT and its vendors — none is assumed to exist yet (Requires confirmation from TGSRTC). Integration: GPS feeds already used for Gamyam; automatic passenger counters (door sensors or cameras) only on pilot buses, tested against manual counts before wider use. Outputs: estimated load by route, hour and day; alerts to depot managers when estimated load exceeds a threshold; passenger-facing “likely crowded” indications only after validation. Occupancy today is 87.9% (TGSRTC). Data protection: aggregated and anonymised data, DPDP Act 2023 and Rules 2025, Indian MeitY-empanelled cloud. We do not claim real-time crowd information until sensors are installed and validated.

**Calculations:**
- No revenue or cost from crowd management is counted. Optional automatic passenger counters for pilot buses are outside all totals.

**Assumptions:**
- Data access and i-TIMS export capability — Requires confirmation from TGSRTC.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [DPDP Rules 2025 (PIB, Nov 2025)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)

**Practical example:**
- If ticket data show a route regularly exceeds its seated capacity between 8 and 10 am, the depot manager receives an alert to consider an extra trip.

**Questions officials may ask:**
- *Will passengers see live crowding?* — Only after sensors are installed and validated against manual counts; until then outputs are estimates for depot planning.
- *Is personal data used?* — No. Data are aggregated and anonymised under the DPDP Act 2023 and Rules 2025.

## Slide 8 — Current vs additional revenue

**Title / main message:** New revenue to TGSRTC: ₹7.42 Cr a year by Year 5 — 0.1% of current earnings

**On the slide:**
- Intro: Before platform charges; TGSRTC’s net position is on slide 9.
- Table — Stream | Current (TGSRTC) | Add. Y5 cons. | Add. Y5 base | Add. Y5 opt. | Base / month
-   [fact] All earnings | ₹7,625 Cr a year (annualised) | — | — | — | —
-   [confirm] Ticketing | Not published separately | ₹0 | ₹0 | ₹0 | No fare change
-   [estimate] Passes (net new) | Not published | ₹0.96 Cr | ₹6.62 Cr | ₹23.07 Cr | ₹0.552 Cr
-   [estimate] Advertising (25% of gross) | Physical ad tenders; not disclosed | ₹0.06 Cr | ₹0.79 Cr | ₹2.39 Cr | ₹0.066 Cr
-   [confirm] Partnerships & digital distribution | Not disclosed | Not quantified | Not quantified | Not quantified | —
-   [estimate] Total additional to TGSRTC | Excludes Mahalakshmi reimbursement | ₹1.02 Cr | ₹7.42 Cr | ₹25.46 Cr | ₹0.618 Cr
- Footnote: Mahalakshmi reimbursement (₹4,305 Cr budget) is a State payment, not platform revenue.

**Presenter explanation:** Current: TGSRTC’s average daily earnings of ₹2,089.13 lakh annualise to ₹7,625.3 Cr; TGSRTC does not publish how much of this is ticket fares, Mahalakshmi reimbursement, passes or non-ticket income (Requires confirmation from TGSRTC). Additional (Year 5, forecast): ticketing — nothing counted, no fare change is proposed; passes — net new pass revenue after switching losses and gateway cost (slide 6); advertising — TGSRTC’s 25% of gross digital advertising collections (slide 5 and 9); partnerships (bus-stand spaces, employer passes, retail offers) and digital distribution (AbhiBus, OPRS) — not quantified because no terms or volumes are public. Total additional to TGSRTC in Year 5: ₹1.02 Cr / ₹7.42 Cr / ₹25.46 Cr (conservative / base / optimistic); five-year base total ₹18.13 Cr. This is new money before what TGSRTC pays for the platform (one-time fee and O&M at cost), shown on slide 9. Reimbursement is kept separate and is never counted as platform revenue.

**Calculations:**
- Total additional to TGSRTC, Year 5 = advertising share + net new passes: Conservative ₹0.06 Cr + ₹0.96 Cr = ₹1.02 Cr; Base case ₹0.79 Cr + ₹6.62 Cr = ₹7.42 Cr; Optimistic ₹2.39 Cr + ₹23.07 Cr = ₹25.46 Cr.
- Share of current earnings (base) = ₹7.42 Cr ÷ ₹7,625 Cr = 0.097%.

**Assumptions:**
- As slides 5 and 6.

**Sources:** [TGSRTC website, “The Corporation” (Oct 2026)](https://www.tgsrtc.telangana.gov.in/about-the-corporation); [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf); Proposal assumption (this model) (`src/content/telangana/model.ts`)

**Practical example:**
- In the base case TGSRTC would receive about ₹0.618 Cr a month of new money by Year 5, before paying O&M at cost.

**Questions officials may ask:**
- *Why is ticketing ₹0?* — No fare change is proposed and app tickets mostly replace existing sales; we do not count them as new.
- *Why not count Mahalakshmi reimbursement?* — It is a State payment for free journeys, not revenue created by the platform.

## Slide 9 — Revenue sharing & one-time investment

**Title / main message:** Recommended: 25% of gross advertising to TGSRTC; one-time fee ₹7.06 Cr, no per-bus fee

**On the slide:**
- Table — Year 5 (base) unless stated | 20% | 25% (recommended) | 30%
-   [estimate] Advertising gross → minus 18% deductions → net distributable | ₹3.18 → 2.61 Cr | ₹3.18 → 2.61 Cr | ₹3.18 → 2.61 Cr
-   [proposal] TGSRTC share — on gross collections | ₹0.64 Cr | ₹0.79 Cr | ₹0.95 Cr
-   [proposal] TGSRTC share — on net (after deductions) | ₹0.52 Cr | ₹0.65 Cr | ₹0.78 Cr
-   [estimate] Company advertising share (gross basis) | ₹1.97 Cr | ₹1.81 Cr | ₹1.65 Cr
-   [estimate] Company profit after tax, 5 years (gross basis) | ₹3.03 Cr | ₹2.72 Cr | ₹2.41 Cr
-   [estimate] TGSRTC net after fees, 5 years (gross basis) | −₹3.3 Cr | −₹2.88 Cr | −₹2.47 Cr
-   [proposal] One-time development fee (minimum viable) | ₹7.06 Cr (₹6.5 Cr) | ₹7.06 Cr (₹6.5 Cr) | ₹7.06 Cr (₹6.5 Cr)
-   [proposal] O&M charged to TGSRTC at cost | ₹4.53 Cr a year | ₹4.53 Cr a year | ₹4.53 Cr a year
- Footnote: Payback (base): company month 13; TGSRTC not within five years. Pass revenue stays 100% with TGSRTC.

**Presenter explanation:** Definitions. Gross advertising collections = all digital ad and sponsorship billings (excluding GST). Agreed deductions = agency commission 15% + ad-serving technology 3%. Net distributable = gross − deductions. On a gross basis TGSRTC receives its share of gross and the company bears the deductions; on a net basis both share net. Gross basis pays TGSRTC more at every rate and is recommended (25%, the original baseline). Year-5 base: gross ₹3.18 Cr, deductions ₹0.57 Cr, net distributable ₹2.61 Cr; TGSRTC 25% of gross ₹0.79 Cr; company ₹1.81 Cr. Pass revenue to TGSRTC ₹6.62 Cr (not shared). Company costs in Year 5: infrastructure (cloud, maps, SMS, GPS telemetry) ₹3.01 Cr, customer support ₹0.6 Cr, maintenance, upgrades, security and compliance ₹0.92 Cr — all three recovered from TGSRTC at cost as the O&M charge (₹4.53 Cr, no margin); marketing ₹0.6 Cr; advertiser sales and business development ₹0.15 Cr; payment-gateway cost on passes 0.5% is borne by TGSRTC. Company profit before tax over five years ₹3.8 Cr, after tax (s.115BAA, 25.168%) ₹2.72 Cr. One-time investment: 31,920 hours (19-package work breakdown) × ₹991/hour blended team cost = ₹3.16 Cr + non-labour ₹1.55 Cr = direct cost ₹4.71 Cr; minimum viable price ₹6.5 Cr (+15% delivery risk, +5% warranty, +15% margin); recommended ₹7.06 Cr (25% margin); range ₹5.81–8.35 Cr. Paid 20% at contract, 40% at core readiness, 40% at go-live. The per-bus SaaS fee is removed entirely. Continuing O&M is billed at actual cost (Telangana’s 25% share of a ₹3.67 Cr shared maintenance team = ₹0.92 Cr a year, plus usage-based infrastructure); hosting is not unlimited — it scales with users. Excludes GST and QR validators (up to ₹10.2 Cr if i-TIMS machines cannot scan QR — Requires confirmation from TGSRTC). TGSRTC five-year net (base, 25% gross): −₹2.88 Cr; conservative −₹15.58 Cr, optimistic ₹37.79 Cr (payback month 34). Payback for TGSRTC is therefore not claimed in the base case.

**Calculations:**
- 20%: gross basis TGSRTC ₹0.64 Cr / company ₹1.97 Cr; net basis TGSRTC ₹0.52 Cr / company ₹2.09 Cr (Year 5, base).
- 25%: gross basis TGSRTC ₹0.79 Cr / company ₹1.81 Cr; net basis TGSRTC ₹0.65 Cr / company ₹1.95 Cr (Year 5, base).
- 30%: gross basis TGSRTC ₹0.95 Cr / company ₹1.65 Cr; net basis TGSRTC ₹0.78 Cr / company ₹1.82 Cr (Year 5, base).
- One-time price: 31,920 h × ₹991/h = ₹3.16 Cr + non-labour ₹1.55 Cr = direct ₹4.71 Cr; minimum = direct × 1.20 × 1.15 = ₹6.5 Cr; recommended = direct × 1.20 × 1.25 = ₹7.06 Cr.
- O&M at cost, Year 5 = infrastructure ₹3.01 Cr + support ₹0.6 Cr + maintenance/security ₹0.92 Cr = ₹4.53 Cr.
- Company profit before tax, 5 years = ₹3.8 Cr; after tax ₹2.72 Cr. TGSRTC net, 5 years = −₹2.88 Cr (base).

**Assumptions:**
- **A-27** TGSRTC share of advertising (base case): 0.25 ratio
- **A-27b** Share basis: 1 = gross advertising collections, 0 = net after agreed deductions: 1 flag
- **A-25** Ad sales / agency commission: 0.15 ratio
- **A-26** Ad-serving technology cost: 0.03 ratio
- **A-35** Margin on annual operations & maintenance (O&M) charge: 0 ratio
- **A-33** Shared maintenance team, upgrades, security, compliance (all states; excludes our marketing): 3.666 ₹ crore/year
- **A-34** Telangana share of the shared core: 0.25 ratio
- **A-32** Telangana helpdesk & account manager: 0.6 ₹ crore/year
- **A-28** Cloud, database, CDN, monitoring per MAU: 1.5 ₹/MAU/month
- **A-29** Maps & location APIs per MAU: 0.3 ₹/MAU/month
- **A-30** SMS/OTP per MAU: 0.1 ₹/MAU/month
- **A-31** GPS telemetry ingestion per bus: 40 ₹/bus/month
- **A-36** Our advertiser sales & business development cost (Telangana): 0.15 ₹ crore/year
- **A-58** Corporate tax on company profit: 0.2517 ratio

**Sources:** Proposal assumption (this model) (`src/content/telangana/model.ts`); [Income-tax Act 1961, s.115BAA (22% + 10% surcharge + 4% cess)](https://incometaxindia.gov.in/Pages/acts/income-tax-act.aspx)

**Practical example:**
- If Year-5 gross advertising is ₹3.18 Cr, TGSRTC receives 25% = ₹0.79 Cr before any deduction; the company pays the 18% agency and ad-serving costs from its 75%.

**Questions officials may ask:**
- *Why gross rather than net?* — On gross, TGSRTC’s share cannot be reduced by the company’s selling costs; it pays TGSRTC more at every rate.
- *When does TGSRTC recover its outlay?* — Not within five years in the base case (TGSRTC net −₹2.88 Cr); in the optimistic case from month 34. We do not claim payback in the base case.
- *Is there a per-bus fee?* — No. The per-bus SaaS fee is removed entirely. O&M is billed at actual cost.

## Slide 10 — Partnership & roadmap

**Title / main message:** Start with a Hyderabad pilot; scale statewide on evidence

**On the slide:**
- 1. [proposal] Hyderabad pilot (months 1–18): Build, integrate, launch; go/no-go at month 12.
- 2. [proposal] Four cities (month 19): Warangal, Karimnagar, Nizamabad, Khammam.
- 3. [proposal] Wider integration (month 25): OPRS, MeeSeva, Metro common pass, other towns.
- 4. [proposal] Statewide operation: All 98 depots; annual performance review.
- 5. [confirm] Approvals & data sharing: API access, revenue-share terms, reimbursement data.

**Presenter explanation:** Roadmap (month 1 = contract award). Phase 1 — Hyderabad pilot: discovery and API confirmation, core build, integrations with i-TIMS, MeeTicket, MeeSeva MeTicket, OPRS, GPS feeds and the payment gateway; pilot on selected Hyderabad routes measuring boarding time, adoption, pass sales and zero-fare records; TGSRTC go/no-go at month 12; Hyderabad go-live month 13. Phase 2 — Warangal, Karimnagar, Nizamabad and Khammam from month 19. Phase 3 — wider TGSRTC integration from month 25: other towns and district services, OPRS reservations, the bus–Metro common pass with HMRL, and AbhiBus distribution if terms are agreed. Phase 4 — statewide operation across all 98 depots with an annual review of the revenue share and O&M cost. Approvals and data sharing requested: (1) documented API and data access from TGSRTC IT, MeeSeva (ESD/ITE&C) and HMRL; (2) agreement on the 25% gross advertising share and the ad-content policy; (3) confirmation of open inputs — Hyderabad ridership, pass subscribers and revenue, smartphone access, i-TIMS QR capability, Mahalakshmi reimbursement received and outstanding, audited accounts; (4) fare approval for any new pass product. Expected outcome (base forecast, Year 5): ₹3.18 Cr advertising, of which ₹0.79 Cr to TGSRTC, plus ₹6.62 Cr net new pass revenue; ranges and the TGSRTC net position are on slides 8 and 9.

**Calculations:**
- Hyderabad go-live month 13; tier-2 cities month 19; other towns month 25; adoption ramps over 36 months in each area.

**Assumptions:**
- **A-41** Tier-2 city launch after Hyderabad go-live: 6 months
- **A-42** Towns & rural launch after Hyderabad go-live: 12 months
- **A-12** Months from go-live to peak adoption: 36 months

**Sources:** see notes

**Practical example:**
- Go/no-go at month 12: TGSRTC reviews pilot boarding time, adoption, pass sales and zero-fare records before Hyderabad-wide launch.

**Questions officials may ask:**
- *What do you need from TGSRTC?* — API and data access (TGSRTC IT, MeeSeva/ESD, HMRL), agreement on the 25% gross share, confirmation of open inputs, and fare approval for any new pass.
- *Can TGSRTC stop after the pilot?* — Yes — the go/no-go decision at month 12 is TGSRTC’s.

---

# Supporting material (not presentation slides)

## A. State budget comparison (context only; figures are not comparable line items)

| State | Line | FY | Stage | ₹ crore | Status | Source |
|---|---|---|---|---|---|---|
| Telangana | Transport Department (establishment + schemes) | 2026-27 | Budget estimate (BE) | 4,491 | Official, verified | [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf) |
| Telangana | Mahalaxmi (RTC) reimbursement | 2026-27 | Budget estimate (BE) | 4,305 | Official, verified | [Telangana Budget in Brief 2026-27](https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf) |
| Andhra Pradesh | Stree Shakti free travel | 2026-27 | Budget estimate (BE) | 1,420 | Reported, partially verified | [PRS, AP Budget Analysis 2026-27](https://prsindia.org/budgets/states/andhra-pradesh-budget-analysis-2026-27) |
| Karnataka | Shakti free travel | 2026-27 | Budget estimate (BE) | 5,300 | Reported, partially verified | [Business Standard, Karnataka Budget 2026-27](https://www.business-standard.com/economy/news/karnataka-budget-gsdp-capex-revenue-fiscal-deficit-social-media-ban-126030600745_1.html) |
| Tamil Nadu | Transport Department (incl. ₹7,675 Cr operating subsidy) | 2026-27 | Revised estimate (RE) | 13,561 | Reported, partially verified | [Swarajya, TN revised Budget 2026-27](https://swarajyamag.com/news-brief/tamil-nadu-budget-earmarks-rs-13561-crore-for-transport-including-rs-500-crore-for-ev-depot-infrastructure-upgrade) |

BE = budget estimate (planned); RE = revised estimate (mid-year revision); actuals are not yet published for 2026-27. Lines differ in scope (department totals vs a single scheme), so the table is context only and is not used in any calculation. Other-state figures appear only in this supporting document, not on the slides.

## B. City-wise advertising — all scenarios, Year 5

**Conservative**
| City | Riders/day | Monthly users | Daily users | DAU/MAU | Impressions sold/mo | Fill | eCPM | Gross/mo | Gross/yr | Ad costs (18%) | Net/yr |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Hyderabad | 12.5 lakh | 4 lakh | 1.8 lakh | 0.45 | 40.4 lakh | 50% | ₹60 | ₹0.018 Cr | ₹0.221 Cr | ₹0.04 Cr | ₹0.181 Cr |
| Warangal | 1.3 lakh | 22,600 | 10,200 | 0.45 | 2.3 lakh | 50% | ₹35 | ₹0.001 Cr | ₹0.007 Cr | ₹0.001 Cr | ₹0.006 Cr |
| Karimnagar | 49,600 | 8,900 | 4,000 | 0.45 | 0.9 lakh | 50% | ₹35 | ₹0 Cr | ₹0.003 Cr | ₹0.001 Cr | ₹0.002 Cr |
| Nizamabad | 51,900 | 9,300 | 4,200 | 0.45 | 0.9 lakh | 50% | ₹35 | ₹0 Cr | ₹0.003 Cr | ₹0.001 Cr | ₹0.002 Cr |
| Khammam | 43,800 | 7,900 | 3,500 | 0.45 | 0.8 lakh | 50% | ₹35 | ₹0 Cr | ₹0.002 Cr | ₹0 Cr | ₹0.002 Cr |
| Other towns & rural | 15.4 lakh | 1.2 lakh | 55,300 | 0.45 | 12.4 lakh | 50% | ₹15 | ₹0.001 Cr | ₹0.014 Cr | ₹0.003 Cr | ₹0.012 Cr |
| **All** |  | 5.7 lakh | 2.6 lakh |  | 57.8 lakh |  |  | ₹0.021 Cr | ₹0.251 Cr | ₹0.045 Cr | ₹0.206 Cr |

**Base case**
| City | Riders/day | Monthly users | Daily users | DAU/MAU | Impressions sold/mo | Fill | eCPM | Gross/mo | Gross/yr | Ad costs (18%) | Net/yr |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Hyderabad | 12.5 lakh | 7.8 lakh | 3.5 lakh | 0.45 | 146.7 lakh | 65% | ₹100 | ₹0.204 Cr | ₹2.443 Cr | ₹0.44 Cr | ₹2.003 Cr |
| Warangal | 1.3 lakh | 46,100 | 20,700 | 0.45 | 8.7 lakh | 65% | ₹60 | ₹0.012 Cr | ₹0.15 Cr | ₹0.027 Cr | ₹0.123 Cr |
| Karimnagar | 49,600 | 18,200 | 8,200 | 0.45 | 3.4 lakh | 65% | ₹60 | ₹0.01 Cr | ₹0.12 Cr | ₹0.022 Cr | ₹0.098 Cr |
| Nizamabad | 51,900 | 19,000 | 8,600 | 0.45 | 3.6 lakh | 65% | ₹60 | ₹0.01 Cr | ₹0.12 Cr | ₹0.022 Cr | ₹0.099 Cr |
| Khammam | 43,800 | 16,000 | 7,200 | 0.45 | 3 lakh | 65% | ₹60 | ₹0.01 Cr | ₹0.117 Cr | ₹0.021 Cr | ₹0.096 Cr |
| Other towns & rural | 15.4 lakh | 2.7 lakh | 1.2 lakh | 0.45 | 51.5 lakh | 65% | ₹30 | ₹0.019 Cr | ₹0.229 Cr | ₹0.041 Cr | ₹0.188 Cr |
| **All** |  | 11.5 lakh | 5.2 lakh |  | 216.9 lakh |  |  | ₹0.265 Cr | ₹3.179 Cr | ₹0.572 Cr | ₹2.607 Cr |

**Optimistic**
| City | Riders/day | Monthly users | Daily users | DAU/MAU | Impressions sold/mo | Fill | eCPM | Gross/mo | Gross/yr | Ad costs (18%) | Net/yr |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Hyderabad | 12.5 lakh | 11.6 lakh | 5.2 lakh | 0.45 | 349.5 lakh | 80% | ₹150 | ₹0.628 Cr | ₹7.536 Cr | ₹1.356 Cr | ₹6.179 Cr |
| Warangal | 1.3 lakh | 70,800 | 31,900 | 0.45 | 21.4 lakh | 80% | ₹90 | ₹0.033 Cr | ₹0.397 Cr | ₹0.071 Cr | ₹0.325 Cr |
| Karimnagar | 49,600 | 28,000 | 12,600 | 0.45 | 8.5 lakh | 80% | ₹90 | ₹0.023 Cr | ₹0.278 Cr | ₹0.05 Cr | ₹0.228 Cr |
| Nizamabad | 51,900 | 29,200 | 13,200 | 0.45 | 8.8 lakh | 80% | ₹90 | ₹0.023 Cr | ₹0.281 Cr | ₹0.051 Cr | ₹0.231 Cr |
| Khammam | 43,800 | 24,700 | 11,100 | 0.45 | 7.5 lakh | 80% | ₹90 | ₹0.022 Cr | ₹0.268 Cr | ₹0.048 Cr | ₹0.22 Cr |
| Other towns & rural | 15.4 lakh | 4.4 lakh | 2 lakh | 0.45 | 134.2 lakh | 80% | ₹50 | ₹0.067 Cr | ₹0.8 Cr | ₹0.144 Cr | ₹0.656 Cr |
| **All** |  | 17.5 lakh | 7.9 lakh |  | 529.9 lakh |  |  | ₹0.797 Cr | ₹9.56 Cr | ₹1.721 Cr | ₹7.839 Cr |

## C. Revenue sharing — 20%, 25%, 30% on gross and net (base)

Gross basis: TGSRTC receives its share of gross collections; the company bears agency commission (15%) and ad serving (3%). Net basis: both share gross minus those deductions.

| TGSRTC share | Basis | TGSRTC Y5 | Company Y5 | TGSRTC 5-yr | Company 5-yr | Company PBT 5-yr | Company PAT 5-yr | TGSRTC net 5-yr |
|---|---|---|---|---|---|---|---|---|
| 20% | gross | ₹0.636 Cr | ₹1.971 Cr | ₹1.666 Cr | ₹5.164 Cr | ₹4.21 Cr | ₹3.03 Cr | −₹3.3 Cr |
| 20% | net | ₹0.521 Cr | ₹2.085 Cr | ₹1.366 Cr | ₹5.463 Cr | ₹4.51 Cr | ₹3.26 Cr | −₹3.6 Cr |
| 25% | gross | ₹0.795 Cr | ₹1.812 Cr | ₹2.082 Cr | ₹4.747 Cr | ₹3.8 Cr | ₹2.72 Cr | −₹2.88 Cr |
| 25% | net | ₹0.652 Cr | ₹1.955 Cr | ₹1.707 Cr | ₹5.122 Cr | ₹4.17 Cr | ₹3 Cr | −₹3.26 Cr |
| 30% | gross | ₹0.954 Cr | ₹1.653 Cr | ₹2.499 Cr | ₹4.331 Cr | ₹3.38 Cr | ₹2.41 Cr | −₹2.47 Cr |
| 30% | net | ₹0.782 Cr | ₹1.825 Cr | ₹2.049 Cr | ₹4.781 Cr | ₹3.83 Cr | ₹2.75 Cr | −₹2.92 Cr |

## D. Company revenue, costs and profit (base, 25% of gross)

| ₹ crore | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | 5-year |
|---|---|---|---|---|---|---|
| Implementation fee | ₹4.24 Cr | ₹2.82 Cr | ₹0 Cr | ₹0 Cr | ₹0 Cr | ₹7.06 Cr |
| O&M charge to TGSRTC (at cost) | ₹0 Cr | ₹2.34 Cr | ₹3.11 Cr | ₹3.98 Cr | ₹4.53 Cr | ₹13.96 Cr |
| Company advertising share | ₹0 Cr | ₹0.15 Cr | ₹1.14 Cr | ₹1.64 Cr | ₹1.81 Cr | ₹4.75 Cr |
| **Company revenue** | ₹4.24 Cr | ₹5.31 Cr | ₹4.25 Cr | ₹5.62 Cr | ₹6.34 Cr | ₹25.77 Cr |
| Build (engineering) cost | ₹4.71 Cr | ₹0 Cr | ₹0 Cr | ₹0 Cr | ₹0 Cr | ₹4.71 Cr |
| Infrastructure (cloud, maps, SMS, telemetry) | ₹0 Cr | ₹0.82 Cr | ₹1.59 Cr | ₹2.47 Cr | ₹3.01 Cr | ₹7.89 Cr |
| Customer support | ₹0 Cr | ₹0.6 Cr | ₹0.6 Cr | ₹0.6 Cr | ₹0.6 Cr | ₹2.4 Cr |
| Maintenance, upgrades, security, compliance | ₹0 Cr | ₹0.92 Cr | ₹0.92 Cr | ₹0.92 Cr | ₹0.92 Cr | ₹3.67 Cr |
| Marketing | ₹0 Cr | ₹0.8 Cr | ₹0.7 Cr | ₹0.6 Cr | ₹0.6 Cr | ₹2.7 Cr |
| Advertiser sales & BD | ₹0 Cr | ₹0.15 Cr | ₹0.15 Cr | ₹0.15 Cr | ₹0.15 Cr | ₹0.6 Cr |
| **Profit before tax** | −₹0.47 Cr | ₹2.03 Cr | ₹0.29 Cr | ₹0.89 Cr | ₹1.06 Cr | ₹3.8 Cr |
| **Profit after tax** (25.168% on positive years) | −₹0.47 Cr | ₹1.52 Cr | ₹0.22 Cr | ₹0.67 Cr | ₹0.79 Cr | ₹2.72 Cr |

Agency commission and ad serving are deducted inside the company advertising share. Payment-gateway cost on passes (0.5%) is borne by TGSRTC. Company break-even month: 13.

## E. Three- and five-year projections

| Scenario | Advertising gross 3-yr / 5-yr | TGSRTC ad share 3-yr / 5-yr | Net new passes 3-yr / 5-yr | TGSRTC net 3-yr / 5-yr | Company PBT 3-yr / 5-yr | TGSRTC payback |
|---|---|---|---|---|---|---|
| Conservative | ₹0.16 Cr / ₹0.62 Cr | ₹0.04 Cr / ₹0.16 Cr | ₹0.6 Cr / ₹2.33 Cr | −₹11.17 Cr / −₹15.58 Cr | ₹0.64 Cr / −₹0.6 Cr | not within 60 months |
| Base case | ₹2.27 Cr / ₹8.33 Cr | ₹0.57 Cr / ₹2.08 Cr | ₹4.08 Cr / ₹16.05 Cr | −₹7.86 Cr / −₹2.88 Cr | ₹1.85 Cr / ₹3.8 Cr | not within 60 months |
| Optimistic | ₹6.55 Cr / ₹24.46 Cr | ₹1.64 Cr / ₹6.11 Cr | ₹14.09 Cr / ₹55.74 Cr | ₹2.5 Cr / ₹37.79 Cr | ₹4.28 Cr / ₹12.99 Cr | month 34 |

## F. One-time development price (hours-based)

Blended rate = team monthly cost ÷ (21 people × 160 h) = ₹991/hour.

| Work package | Hours |
|---|---|
| Design: Discovery, requirements & solution design | 1,300 |
| Build: Passenger app (Android, iOS, PWA; Telugu, English, Urdu; GIGW accessibility) | 4,600 |
| Build: Ticketing, passes, dynamic QR & conductor validation (offline-capable) | 3,700 |
| Build: Mahalakshmi zero-fare digital ticket & eligibility rules | 1,300 |
| Integrate: i-TIMS ticket machines (QR scan, settlement) | 1,200 |
| Integrate: MeeSeva MeTicket / MeeTicket (tickets, passes, T-24) | 1,200 |
| Integrate: OPRS reservations | 600 |
| Integrate: Bus GPS / AIS-140 feeds (replaces Gamyam data source) | 750 |
| Integrate: Bus–Metro common pass (HMRL) | 600 |
| Integrate: Payment gateway (UPI, cards) | 300 |
| Integrate: Mahalakshmi smart card / identity verification | 350 |
| Build: Admin, MIS & finance reconciliation | 2,300 |
| Build: Ad server, ad-policy controls & DPDP consent | 1,100 |
| Assure: Security engineering, VAPT fixes, DPDP compliance | 1,100 |
| Assure: QA, performance & load testing | 2,600 |
| Deploy: DevOps, deployment & disaster recovery | 1,100 |
| Deploy: Documentation & training material | 600 |
| Manage: Project management & governance | 2,180 |
| Support: Pilot support & hypercare (3 months, half team) | 5,040 |
| **Total** | **31,920** |

| Price point | ₹ crore (excl. GST) |
|---|---|
| Direct cost (labour + non-labour) | ₹4.71 Cr |
| Floor (90% hours, 10% risk, 5% warranty, 15% margin) | ₹5.81 Cr |
| Minimum viable (15% risk, 5% warranty, 15% margin) | ₹6.5 Cr |
| Recommended (15% risk, 5% warranty, 25% margin) | ₹7.06 Cr |
| Upper (120% hours, 20% risk, 25% margin) | ₹8.35 Cr |

Continuing costs are separate from the one-time price: O&M billed at actual cost — Telangana’s 25% share of the shared maintenance team (₹0.92 Cr a year) plus usage-based infrastructure and support (₹4.53 Cr in Year 5, base). Hosting is not unlimited; it scales with users. Excluded: GST; QR validator hardware (up to ₹10.2 Cr, only if i-TIMS machines cannot scan QR — Requires confirmation from TGSRTC). No per-bus fee in any form.

## G. Items requiring confirmation from TGSRTC

- **A-03** Trips per unique rider per day — 2 trips. Outbound + return; converts passenger trips into people
- **A-04** Share of non-Hyderabad trips in Warangal, Karimnagar, Nizamabad and Khammam (split between them by Census 2011 population) — 0.15 ratio. No published city-wise ridership
- **A-05** Riders with a smartphone + data — Hyderabad — 0.6 / 0.7 / 0.8 ratio. No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+
- **A-06** Riders with a smartphone + data — tier-2 cities — 0.45 / 0.55 / 0.65 ratio. As A-05; lower than Hyderabad
- **A-07** Riders with a smartphone + data — towns & rural — 0.3 / 0.4 / 0.5 ratio. As A-05; lowest access
- **A-08** Peak adoption among eligible riders — Hyderabad — 0.4 ratio. Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available
- **A-09** Peak adoption among eligible riders — tier-2 — 0.3 ratio. As A-08
- **A-10** Peak adoption among eligible riders — towns & rural — 0.2 ratio. As A-08
- **A-11** Scenario multiplier on adoption — 0.6 / 1 / 1.3 x. Captures competition with MeeTicket/MeeSeva and integration success
- **A-18** Users consenting to location-based ads (DPDP Act) — 0.4 / 0.55 / 0.7 ratio. Non-consenting users see contextual ads only
- **A-20** Effective CPM (location-based) — Hyderabad — 60 / 100 / 150 ₹ per 1,000. No published Indian transit-app eCPM benchmark was verified (audit S2); pure assumption
- **A-21** Effective CPM (location-based) — tier-2 — 35 / 60 / 90 ₹ per 1,000. As A-20; fewer advertisers
- **A-22** Effective CPM (location-based) — towns & rural — 15 / 30 / 50 ₹ per 1,000. As A-20; mostly local retail
- **A-23** Sponsored campaigns & local business partnerships — Hyderabad, per year from its 2nd operating year — 0 / 1 / 2 ₹ crore. None secured; conservative case assumes none (audit A2)
- **A-24** Sponsored campaigns & local partnerships — each of Warangal, Karimnagar, Nizamabad, Khammam, per year — 0 / 0.1 / 0.2 ₹ crore. None secured
- **A-24b** Sponsored campaigns — other towns, per year — 0 / 0.1 / 0.2 ₹ crore. None secured
- **A-37** Printing cost per paper ticket avoided — 0.04 ₹. Thermal roll cost estimate
- **A-38** Conductor time saved per zero-fare ticket shown as QR — 6 seconds. Not measured
- **A-40** QR validator per bus, if i-TIMS machines cannot scan QR — 10000 ₹/bus. Outside all totals; disclosed only
- **A-43** Paying app users who buy a pass in the app — 0.05 / 0.08 / 0.12 ratio. No TGSRTC data on digital pass penetration
- **A-44** Share of app pass sales from genuinely new pass buyers (new riders or lapsed riders) — 0.1 / 0.15 / 0.2 ratio. Most app pass sales would otherwise happen through counters, MeeSeva or MeeTicket
- **A-51** Share of app pass sales from existing single-ticket riders switching to a pass — 0.3 / 0.2 / 0.1 ratio. Switchers can reduce fare revenue (audit P1)
- **A-52** Average revenue lost when a single-ticket rider switches to a pass (share of pass value) — 0.15 ratio. No TGSRTC fare-spend data; to be confirmed
- **A-45** Average pass value in tier-2 cities vs Hyderabad City Ordinary pass — 0.75 x. No published tier-2 pass tariff found
- **A-46** Average pass value in towns & rural vs Hyderabad City Ordinary pass — 0.5 x. No published district pass tariff found
- **TG-04** Greater Hyderabad passengers per day — partially verified; Requires confirmation from TGSRTC (city-wise ridership)
- **TG-10** Surplus FY 2025-26 — partially verified; Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC
- **TG-11** Accumulated losses — partially verified; Requires confirmation from TGSRTC
- **TG-13** Mahalakshmi allocation and monthly reimbursement — partially verified; Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC
- **TG-17** Women’s share of TGSRTC passengers — partially verified
- **TG-20** Digital tickets issued — partially verified; Article implies monthly figures; requires confirmation
- **TG-27** Gamyam App Store rating — partially verified
- **TG-31** Hyderabad urban agglomeration population — partially verified; Census figure read on a secondary site (citypopulation.de); 2011 data is dated
- **TG-32** Warangal urban agglomeration population — partially verified; Census via secondary site; city ridership requires confirmation from TGSRTC
- **TG-33** Karimnagar urban agglomeration population — partially verified; Census via secondary site
- **TG-34** Nizamabad city population — partially verified; Census via secondary site
- **TG-35** Khammam urban agglomeration population — partially verified; Census via secondary site
- **TG-36** Student general monthly pass — partially verified
- **TG-37** TGSRTC advertising tenders (digital screens, backlit boards, LED at bus stations) — partially verified; Existing advertising revenue is not published — requires confirmation from TGSRTC
- **TG-38** Commercial spaces at bus stands offered for lease — partially verified
- **TG-39** AbhiBus described as official TSRTC booking partner — partially verified; Partner terms and commissions are not public — requires confirmation from TGSRTC and AbhiBus
- **TG-40** Andhra Pradesh: Stree Shakti allocation — partially verified
- **TG-41** Karnataka: Shakti scheme allocation — partially verified
- **TG-42** Tamil Nadu: Transport Department allocation (incl. ₹7,675 Cr operating subsidy) — partially verified
- **TG-29** Cash ticket issue time vs QR scan — unverified; Not measured on TGSRTC buses; to be measured in pilot
- Revenue composition (ticket fares, Mahalakshmi reimbursement, passes, non-ticket income); pass subscribers and pass revenue; existing advertising revenue; Mahalakshmi reimbursement received and outstanding; additional operating cost of extra ridership; audited accounts; API availability; i-TIMS QR capability; GPS coverage; AbhiBus terms.

## H. Sources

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

## I. Validation results

| Check | Result |
|---|---|
| Slide count | 10 (title slide 1, partnership and roadmap slide 10) |
| Text limits | max 45 explanatory words and 5 main points on any slide (limits 45 / 5) |
| Number traceability | 423 numbers scanned on the slides; 0 not traceable |
| Independent recalculation | worst relative difference 4.4e-16 (3 scenarios × 14 series + 6 cities × 60 months) |
| Audit failures | none |

- PASS — Independent pricing — recommended one-time price (₹7.06 Cr)
- PASS — Independent pricing — minimum viable price (₹6.5 Cr)
- PASS — Independent monthly recalculation (3 scenarios × 14 series + 6 cities × 60 months) (worst relative difference 4.4e-16)
- PASS — City advertising sums to total every month
- PASS — Display + sponsorship = advertising gross
- PASS — TGSRTC share = 25% of gross advertising every month (base terms)
- PASS — TGSRTC share + company share + deductions = gross
- PASS — Monthly totals equal annual totals
- PASS — Milestones sum to price
- PASS — Build cost equals direct cost
- PASS — Scenario ordering conservative ≤ base ≤ optimistic (advertising) (0.62 / 8.33 / 24.46 ₹ Cr over 5 years)
- PASS — Daily app users < riders (no whole-passenger-base counting) (optimistic peak DAU vs riders)
- PASS — Existing pass sales not counted as new (net < 25% of app pass sales) (net ₹16.05 Cr of ₹134.43 Cr sales)
- PASS — Company + TGSRTC = value created − costs (fees cancel)
- PASS — Revenue-share alternatives (20/25/30%, gross/net) reproduce
- PASS — Gross basis pays TGSRTC more than net basis at every rate
- PASS — Lakh/crore constants
- PASS — Zero-fare share between 0 and 1 (0.572 (TG-15 ÷ TG-03; different dates))
- PASS — Annualised earnings = TG-05 × 365 ÷ 100 (₹7625.3 Cr)
- PASS — Evidence rows not fully verified (flagged, not hidden) (TG-04, TG-10, TG-11, TG-13, TG-17, TG-20, TG-27, TG-31, TG-32, TG-33, TG-34, TG-35, TG-36, TG-37, TG-38, TG-39, TG-40, TG-41, TG-42, TG-29)

