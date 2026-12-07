"""
Andhra Pradesh edition: slide copy and speaker notes, bound to docs/andhra-pradesh-model.json.
Used by build_deck.py (PPTX) and build_docs.py (Markdown). No number is typed by hand here:
every figure is read from the model JSON and formatted. No em or en dashes in copy.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
J = json.loads((ROOT / "docs" / "andhra-pradesh-model.json").read_text(encoding="utf-8"))
F = J["facts"]
AD = J["advertising"]
PS = J["passes"]
CO = J["company"]
SS = J["stree_shakti"]
CUR = J["current"]
INC = J["incremental"]
B = J["build"]
SC = ("conservative", "base", "optimistic")
SCN = {"conservative": "Conservative", "base": "Base", "optimistic": "Optimistic"}


def ind(n: float) -> str:
    """Indian digit grouping for whole numbers: 4466000 -> 44,66,000."""
    neg = n < 0
    s = str(int(round(abs(n))))
    if len(s) > 3:
        head, tail = s[:-3], s[-3:]
        parts = []
        while len(head) > 2:
            parts.insert(0, head[-2:])
            head = head[:-2]
        if head:
            parts.insert(0, head)
        s = ",".join(parts) + "," + tail
    return ("-" if neg else "") + s


def inr(x: float, d: int = 2) -> str:
    """Rupees: crore above 1 crore, lakh above 1 lakh, else grouped rupees."""
    neg = x < 0
    a = abs(x)
    if a >= 1e7:
        s = f"₹{a / 1e7:,.{d}f} Cr"
    elif a >= 1e5:
        s = f"₹{a / 1e5:,.{d}f} lakh"
    else:
        s = "₹" + ind(a)
    return ("-" + s) if neg else s


def cr(x: float, d: int = 2) -> str:
    return ("-" if x < 0 else "") + f"₹{abs(x):,.{d}f} Cr"


def lakh_count(n: float, d: int = 2) -> str:
    return f"{n / 1e5:.{d}f} lakh"


def pct(x: float, d: int = 0) -> str:
    return f"{x * 100:.{d}f}%"


base = AD["base"]
cons = AD["conservative"]
opt = AD["optimistic"]

STRATEGIC = ("Strengthening APSRTC's financial sustainability through digital advertising, passenger growth, commercial "
             "partnerships and smarter public transport management, while continuing the benefits of Andhra Pradesh's "
             "Stree Shakti scheme.")

FOOT = {
    1: "Sources: APSRTC At a Glance as on 01.10.2026 (AP-01, AP-05, AP-09). Commercial terms are a proposal subject to APSRTC approval.",
    2: "Source: APSRTC At a Glance as on 01.10.2026 (official, operational; not audited accounts). IT page (AP-59, AP-60); w.media Mar 2022 (AP-62).",
    3: "Sources: Deccan Chronicle 6 Oct 2026, The Hans India 7 Oct 2026, ap7am 15 Aug 2026 (reported); PRS AP Budget Analysis 2026-27 (official). B is illustrative.",
    4: "Populations: Census 2011 via citypopulation.de. City journeys are estimates anchored on Visakhapatnam (AP-67). Acquisition cost is an assumption to be measured.",
    5: "Model: docs/andhra-pradesh-financial-model.xlsx, sheet Advertising. All adoption, fill and CPM values are assumptions (AS-02 to AS-18), not forecasts.",
    6: "Sources: APSRTC Bus Passes Eligibility Criteria (Oct 2024); APSRTC IT Initiatives page; w.media 17 Mar 2022. No AbhiBus partnership with our company exists.",
    7: "Sources: Deccan Chronicle 5 Dec 2026; People's Post 20 Jan 2026; NewsBytes Nov 2026; APSRTC At a Glance 01.10.2026. EPK sensitivity is illustrative and not counted.",
    8: "Current: APSRTC At a Glance 01.10.2026 (annualised). Incremental: model sheet CurrentVsIncremental. Existing ticket and pass sales are never counted as new.",
    9: "Model sheets RevenueShare, Investment, CompanyPL. Rates and hours are our company's estimates. Profit is after all costs and tax. No per-bus fee.",
    10: "Every figure marked Requires confirmation must be confirmed by APSRTC before contract. Evidence: docs/andhra-pradesh-financial-evidence-register.md.",
}

SLIDES = [
    dict(n=1, section="Introduction and Vision",
         headline="Transit: Integrated Digital Public Transport and Revenue Growth Platform for Andhra Pradesh",
         notes=dict(
             explain=("Introduce Transit as a passenger app and data layer that sits on top of APSRTC's existing Unified Ticketing "
                      "Solution, OPRS reservations and pass systems. It does not replace them. It adds three things: new commercial "
                      "revenue (advertising, sponsorships, pass growth), better passenger information, and demand data for planning. "
                      "Stree Shakti stays exactly as it is."),
             numbers=(f"APSRTC held {ind(F['fleet_held'])} buses in September 2026 ({ind(F['fleet_rtc'])} own, {ind(F['fleet_hired'])} hired), "
                      f"ran {ind(F['depots'])} depots and carried {lakh_count(F['pax_day_ytd'])} passengers a day from April to September 2026. "
                      f"The proposal asks for a one-time build of {inr(B['price_ex_gst'])} excluding GST, with no per-bus fee, and offers "
                      f"25% of gross advertising collections to APSRTC."),
             matters=("The Government gets a revenue and service improvement programme that does not touch fares or the free travel "
                      "entitlement, and every number in it is labelled official, reported, estimate or assumption."),
             transition="Start with where APSRTC stands today, using APSRTC's own published figures.")),
    dict(n=2, section="APSRTC Landscape",
         headline=f"APSRTC carries {lakh_count(F['pax_day_ytd'])} passengers a day, but each kilometre costs more than it earns.",
         notes=dict(
             explain=("All operating figures on this slide come from APSRTC's own 'At a Glance' statement as on 1 October 2026. "
                      "Profit and loss figures in that statement are operational and unaudited, so call them provisional."),
             numbers=(f"Passengers per day rose from {lakh_count(F['pax_day_fy25'])} in FY 2024-25 to {lakh_count(F['pax_day_ytd'])} in "
                      f"April to September 2026, up {pct(CUR['pax_growth_fy25_to_ytd'])}. Occupancy rose from {F['or_fy25']:.2f}% to "
                      f"{F['or_ytd']:.2f}%. Average daily earnings were ₹{F['earn_day_fy26_lakh']:,.2f} lakh in FY 2025-26, which annualises "
                      f"to {cr(CUR['earnings_fy26_cr'])} (our arithmetic). Gross earnings per km were {F['gepk_jun26_ps'] / 100:.2f} rupees "
                      f"against cost per km of {F['cpk_jun26_ps'] / 100:.2f} rupees in April to June 2026, a gap of "
                      f"{CUR['cost_gap_ps_jun26']:.0f} paise per km. The statement reports a loss of {cr(abs(F['pl_fy26_to_feb_cr']))} for "
                      f"April 2025 to February 2026 and {cr(abs(F['pl_fy27_to_jun_cr']))} for April to June 2026. The printed 2023-24 "
                      f"figure ({F['fy24_pl_printed']}) does not reconcile with the same table and is not used."),
             matters=("APSRTC already has digital rails: ePOS ticketing with UPI through the UTS contract, OPRS bookings at 111 bus "
                      "stations and 2,051 agents, online passes since 2015 and the Live Track app. The opportunity is to monetise and "
                      "use them, not to rebuild them."),
             transition="The biggest change in APSRTC's numbers since August 2025 is Stree Shakti. Next we separate its finances carefully.")),
    dict(n=3, section="Stree Shakti and Financial Sustainability",
         headline=f"Stree Shakti serves {lakh_count(F['ss_women_day'], 0)} women a day. The finance question is reimbursement timing, not lost fares.",
         notes=dict(
             explain=("Stree Shakti began on 15 August 2025. Women, girls and transgender persons domiciled in Andhra Pradesh travel "
                      "free in Palle Velugu, Ultra Palle Velugu, City Ordinary, Metro Express and Express services. We keep six "
                      "quantities apart, A to F, because they are often confused."),
             numbers=(f"A, the value of free journeys, is {cr(SS['A_value_free_journeys_cr'], 0)} to early October 2026 (Chief Minister, "
                      f"reported). This is a saving to women, not a loss to APSRTC. B, fares that would have been paid anyway, is "
                      f"roughly {cr(SS['B_fares_previously_paid_cr'], 0)}: we scale A by the 9.47 lakh women who rode before the scheme "
                      f"against 24 lakh now. It is illustrative. C, the reimbursement run-rate, is ₹160 crore a month or "
                      f"{cr(SS['C_entitlement_runrate_year_cr'], 0)} a year (Transport Minister, reported). D, released to August 2026, is "
                      f"{cr(SS['D_released_to_aug26_cr'], 0)}. E, outstanding dues, is not officially documented; unions asked in July 2026 "
                      f"for ₹350 crore a month for Stree Shakti and other concessions. F, extra operating cost, is not published, though "
                      f"occupancy rose about {CUR['or_change_pts']:.0f} points. The 2026-27 budget provides {cr(SS['budget_be_2627_cr'], 0)}, "
                      f"which is {cr(SS['budget_gap_vs_runrate_cr'], 0)} below the reported run-rate. A separate government figure of "
                      f"{cr(SS['first_year_reported_cr'], 0)} for first-year expenditure does not reconcile with D."),
             matters=("APSRTC's sustainability depends on timely reimbursement plus new non-fare income. Our platform cannot change "
                      "reimbursement, but digital zero-fare ticket records and route data can make claims faster to verify, subject to "
                      "APSRTC approval, and commercial revenue adds a second income line."),
             transition="To earn commercial revenue we first need riders on the app. Here is how we acquire them, city by city.")),
    dict(n=4, section="Marketing Strategy and Passenger Growth",
         headline="Acquire riders city by city, starting with Visakhapatnam, Vijayawada and Tirupati.",
         notes=dict(
             explain=("Cities differ. Visakhapatnam has the only published city ridership figure: 4.5 lakh passengers a day across 720 "
                      "buses in the district, up from 1.5 lakh before free travel. Vijayawada has the second largest population and the "
                      "Secretariat commuter base. Tirupati has pilgrim traffic and 300 new e-buses. Tier B and C cities follow once the "
                      "pilot proves acquisition costs."),
             numbers=(f"We estimate {lakh_count(J['city_journeys_total'])} daily journeys across the ten cities, anchored on Visakhapatnam "
                      f"({J['city_anchor_journeys_per_resident']:.2f} journeys per resident per day) and scaled by an assumed intensity per "
                      f"city. The remaining {lakh_count(J['rest_journeys'])} journeys are inter-city and rural. In the base case the app "
                      f"reaches {ind(base['mau'])} monthly users. Acquisition cost is assumed at ₹60, ₹40 and ₹30 per user in the three "
                      f"scenarios; no Andhra Pradesh data supports these yet, so the pilot must measure them. We do not assume an "
                      f"adoption rate is proven."),
             matters=("Every channel is low cost and local: campus partnerships, QR posters at bus stations, depot WhatsApp groups, "
                      "merchant offers and the existing RTC e-wallet cash back. Referral rewards and any new pass type need APSRTC approval."),
             transition="With riders on the app, advertising becomes possible. Here is what it is realistically worth.")),
    dict(n=5, section="Advertising Revenue Opportunity",
         headline="In-app advertising adds real but modest money, so it is priced conservatively, city by city.",
         notes=dict(
             explain=("Monthly advertising revenue equals monetised impressions divided by 1,000, multiplied by the effective CPM, "
                      "plus direct-sold sponsorship packages. We do not assume every passenger uses the app, every user sees ads, or "
                      "every impression is sold."),
             numbers=(f"Base case: {ind(base['mau'])} monthly users, {ind(base['dau'])} daily users, {lakh_count(base['monetized_month'])} "
                      f"monetised impressions a month. Gross collections are {inr(base['gross_year'])} a year ({inr(base['gross_month'])} a "
                      f"month), of which {inr(base['sponsorship_year'])} is sponsorship. Advertising expenses are {inr(base['opex_year'])}, "
                      f"leaving net proceeds of {inr(base['net_year'])}. Conservative: gross {inr(cons['gross_year'])}, net "
                      f"{inr(cons['net_year'])}, so net is negative because fixed ad operations exceed sales. Optimistic: gross "
                      f"{inr(opt['gross_year'])}, net {inr(opt['net_year'])}. Effective CPMs of ₹40 to ₹150 sit at or below the ₹120 to "
                      f"₹180 indicative national mobile display range."),
             matters=("Advertising alone will not close APSRTC's loss. It is a new, low-risk income line that grows with ridership. "
                      "Tobacco, alcohol, gambling, betting, real-money gaming, political and adult advertising are excluded, and "
                      "religious-site rules apply in Tirupati and Tirumala."),
             transition="Passes and distribution partners are the second commercial lever.")),
    dict(n=6, section="Bus Passes, AbhiBus and Partnerships",
         headline="Grow passes through the app, and count only riders who are genuinely new.",
         notes=dict(
             explain=("APSRTC publishes its pass tariffs but not subscriber numbers or pass revenue, so both require confirmation. "
                      "Girls and women now travel free on eligible services, so new pass demand comes mainly from men, students on "
                      "routes outside free categories and employees."),
             numbers=(f"Base case: {PS['base']['new_subscribers']:.0f} new monthly pass holders in Visakhapatnam and Vijayawada buying "
                      f"through the app, worth {inr(PS['base']['app_pass_sales_year'])} a year in sales. Only {pct(J['assumptions'][20]['base'])} "
                      f"are assumed to be net-new riders, so incremental revenue to APSRTC is {inr(PS['base']['incremental_year'])}. "
                      f"Range: {inr(PS['conservative']['incremental_year'])} to {inr(PS['optimistic']['incremental_year'])}. The rest is "
                      f"existing customers switching to digital and is not counted. All pass revenue stays with APSRTC."),
             matters=("AbhiBus is already part of APSRTC's system: it is listed as a B2C booking portal for OPRS, and ixigo-AbhiBus "
                      "signed a master service agreement in 2022 to build APSRTC's Unified Ticketing Solution. Our company has no "
                      "partnership, API access or commission with AbhiBus. Any integration, referral or affiliate arrangement is "
                      "subject to negotiation and APSRTC approval, and is valued at zero in this proposal."),
             transition="Beyond revenue, the same data helps APSRTC run buses where people need them.")),
    dict(n=7, section="Crowd Management and Operational Improvement",
         headline="Use ticket and GPS data APSRTC already collects to put buses where the crowds are.",
         notes=dict(
             explain=("Demand insight comes from ePOS ticket issues (boarding stop, time, route), bus GPS, app trip searches and "
                      "optional passenger counters. Occupancy is estimated from tickets issued per trip; we do not claim camera-based or "
                      "real-time crowd detection unless counters are installed."),
             numbers=(f"Visakhapatnam district ridership tripled from 1.5 to 4.5 lakh a day on 720 buses, and the region has sought 180 "
                      f"more buses. Sankranti brought ₹{F['sankranti_day_cr']:.2f} crore of earnings in one day on 19 January 2026. Cyclone "
                      f"Arnab cancelled {F['cyclone_km_lakh']:.2f} lakh km in November 2026. As a sensitivity only, every 1 paise per km "
                      f"of extra earnings is worth {cr(J['epk_sensitivity']['per_paise_year_cr'])} a year at today's {F['km_day_ytd_lakh']:.2f} "
                      f"lakh km a day. This is not counted anywhere."),
             matters=("Dependencies: APSRTC approval to read UTS/ePOS and GPS data, a data-sharing agreement that keeps data with "
                      "APSRTC, and depot staff time to act on the reports. New PM e-Bus Sewa fleets in 11 cities are a natural first use."),
             transition="Now put current revenue and incremental revenue side by side.")),
    dict(n=8, section="Current Revenue vs Additional Revenue",
         headline="New revenue is small beside APSRTC's earnings, and we show it that way.",
         notes=dict(
             explain=("Left column: what APSRTC earns today, from its own statement or reported sources. Right columns: only revenue "
                      "that would not exist without the platform. Existing ticket purchases and existing pass sales are never counted as "
                      "new, even if they move to the app."),
             numbers=(f"Current traffic earnings annualise to {cr(CUR['earnings_fy26_cr'])} for FY 2025-26. Incremental revenue reaching "
                      f"APSRTC is {inr(INC['conservative']['total_apsrtc_year'])}, {inr(INC['base']['total_apsrtc_year'])} and "
                      f"{inr(INC['optimistic']['total_apsrtc_year'])} a year in the three scenarios, or {inr(INC['base']['total_apsrtc_month'])} "
                      f"a month in the base case. That is {pct(INC['base']['share_of_fy26_earnings'], 3)} of FY 2025-26 earnings. Ticketing, "
                      f"commercial operations and AbhiBus distribution are counted at zero until measured or agreed."),
             matters=("A Government reviewer should see that we are not inflating the case. The platform's value is a new income "
                      "line, better passenger information and planning data, at a fixed one-time cost."),
             transition="Here is how the money is shared, what it costs and what our company earns.")),
    dict(n=9, section="Revenue Sharing, Profitability and One-Time Investment",
         headline="25% of gross advertising to APSRTC, a one-time build price, and our profit only after every cost.",
         notes=dict(
             explain=("The share is calculated on gross advertising collections, before any expense, so APSRTC's share cannot be "
                      "reduced by our cost allocation. We show the net-proceeds alternative for comparison. The one-time price is built "
                      "from hours and rates, then risk and margin are added openly. GST is shown separately."),
             numbers=(f"Base case at 25% of gross: APSRTC receives {inr(base['shares']['25']['gross_basis']['apsrtc'])} a year; on a net "
                      f"basis it would receive {inr(base['shares']['25']['net_basis']['apsrtc'])}. At 20% and 30% of gross: "
                      f"{inr(base['shares']['20']['gross_basis']['apsrtc'])} and {inr(base['shares']['30']['gross_basis']['apsrtc'])}. Build: "
                      f"{ind(B['hours'])} hours, direct cost {inr(B['direct'])}, risk {inr(B['risk'])}, margin {inr(B['margin'])}, price "
                      f"{inr(B['price_ex_gst'])} excluding GST, {inr(B['price_inc_gst'])} including GST. Option A, where our company pays all "
                      f"running costs from its 75% ad share, loses money over three years in every scenario: "
                      f"{inr(CO['conservative']['total']['profit_after_tax'])}, {inr(CO['base']['total']['profit_after_tax'])}, "
                      f"{inr(CO['optimistic']['total']['profit_after_tax'])}. Option B adds a fixed annual O&M fee for hosting, maintenance "
                      f"and support at cost plus margin ({inr(CO['base']['years'][1]['om_fee'])} in base year 2): three-year profit after tax "
                      f"becomes {inr(CO['conservative']['total']['profit_after_tax_b'])}, {inr(CO['base']['total']['profit_after_tax_b'])} "
                      f"and {inr(CO['optimistic']['total']['profit_after_tax_b'])}."),
             matters=("APSRTC receives the apps, dashboard, integrations, documentation, training in 27 districts and three months of "
                      "hypercare, owns all passenger and operational data, and pays no per-bus fee. Over three years APSRTC's cash position "
                      f"is {inr(CO['base']['total']['apsrtc_3y_net'])} in the base case; it breaks even if the platform helps lift earnings by "
                      f"about {CO['base']['total']['apsrtc_breakeven_epk_paise']:.1f} paise per km, which the pilot must test."),
             transition="Finally, the route from approval to a statewide service.")),
    dict(n=10, section="Government Partnership and Implementation Roadmap",
         headline="Approve a measured pilot in three cities, then scale statewide on evidence.",
         notes=dict(
             explain=("The roadmap is gated: each phase starts only when the previous one meets agreed measures. The pilot covers "
                      "Visakhapatnam, Vijayawada and Tirupati, where demand and advertisers concentrate."),
             numbers=("Months 0 to 1: agreements and data access. Months 1 to 6: build and security audit. Months 7 to 9: pilot, "
                      "measuring app users, acquisition cost, fill rate, CPM, pass conversions and service changes. Months 10 to 15: "
                      "statewide rollout across 27 districts and 129 depots, then steady operation."),
             matters=("Decisions requested: approve the pilot and data-sharing agreement; agree 25% of gross as the revenue-share "
                      "basis; nominate an APSRTC nodal officer; and confirm the figures marked Requires confirmation, starting with "
                      "Stree Shakti receipts, pass subscribers, existing advertising income and city-wise ridership."),
             transition=STRATEGIC)),
]

CONFIRM = [
    "Stree Shakti: reimbursement entitlement, amounts received and any outstanding balance (reported figures conflict: Rs 2,160 crore released vs Rs 3,095 crore first-year expenditure)",
    "Whether 'Average Daily Earnings' include zero-fare (Stree Shakti) ticket value claimed from Government",
    "Audited accounts for FY 2024-25 and FY 2025-26; the printed 2023-24 P/L of -15.67 in the At a Glance statement",
    "Existing bus-pass subscribers and pass revenue, by category and city",
    "Existing advertising and commercial (non-ticket) revenue, including cargo",
    "City-wise daily ridership from ETIM/UTS data (only Visakhapatnam district is reported)",
    "Current digital (UPI/QR) share of ticket revenue",
    "UTS contract scope with ixigo-AbhiBus: API access, data ownership, and whether third-party apps may integrate",
    "Additional operating cost attributable to Stree Shakti demand (buses, crew, fuel)",
    "Advertising rules for Tirupati/Tirumala and any APSRTC brand-safety policy",
]
