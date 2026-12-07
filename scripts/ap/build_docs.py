"""
Write the Andhra Pradesh Markdown deliverables from the model and slide content:
- docs/andhra-pradesh-transport-proposal.md        (exactly 10 slide sections with presenter explanations)
- docs/andhra-pradesh-financial-evidence-register.md (every important number, source, period, status)

Run: python scripts/ap/build_docs.py
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import content as C  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
J, F, AD, PS, CO, SS, B, INC = C.J, C.F, C.AD, C.PS, C.CO, C.SS, C.B, C.INC
inr, ind, cr, lk, pct = C.inr, C.ind, C.cr, C.lakh_count, C.pct
SC = C.SC
SCN = C.SCN


def tbl(header, rows):
    out = ["| " + " | ".join(header) + " |", "|" + "|".join("---" for _ in header) + "|"]
    for r in rows:
        out.append("| " + " | ".join(str(x).replace("|", "/") for x in r) + " |")
    return "\n".join(out)


def notes_block(n):
    nt = C.SLIDES[n - 1]["notes"]
    return (f"**What to explain.** {nt['explain']}\n\n**How to explain the numbers.** {nt['numbers']}\n\n"
            f"**Why it matters to Government.** {nt['matters']}\n\n**Transition.** {nt['transition']}\n")


# ============================================================================ proposal
P = []
P.append("# Transit: Andhra Pradesh Government and APSRTC proposal (10 slides)\n")
P.append(f"Prepared for the Government of Andhra Pradesh, the Transport Department and APSRTC. Generated {J['generated']} "
         "by `scripts/ap/build_docs.py` from `scripts/ap/model.py`. Deck: `exports/transit-andhra-pradesh.pptx` / `.pdf`. "
         "Workbook: `docs/andhra-pradesh-financial-model.xlsx`. Evidence: `docs/andhra-pradesh-financial-evidence-register.md`.\n")
P.append(f"> {C.STRATEGIC}\n")
P.append("**How to read the figures.** *Official* = published by APSRTC or the Government (via PRS for the Budget). "
         "*Provisional* = APSRTC operational statement, unaudited. *Reported* = attributed figure in news media. "
         "*Estimate* = our calculation from stated inputs. *Assumption / proposal* = needs pilot data or APSRTC approval. "
         "Anything not published says **Requires confirmation from APSRTC**. Rupee amounts use Indian grouping; "
         "1 lakh = 1,00,000 and 1 crore = 1,00,00,000. No per-bus fee appears anywhere.\n")

# Slide 1
P.append("## Slide 1: Introduction and Vision\n")
P.append(f"**On the slide.** {C.SLIDES[0]['headline']}. Prepared for the Government of Andhra Pradesh, the Transport Department "
         f"and APSRTC. Network: {ind(F['fleet_held'])} buses, {F['depots']} depots, {lk(F['pax_day_ytd'])} passengers a day. "
         f"Commercial model: one-time build {inr(B['price_ex_gst'])} excluding GST, no per-bus fee, 25% of gross advertising to "
         "APSRTC. Principle: Stree Shakti free travel continues unchanged.\n")
P.append("**What the platform is.** A passenger app (trip planning, live bus position, passes, alerts, Telugu and English) "
         "and an APSRTC operations dashboard (demand by stop and route, crowding estimates, advertising and revenue-share "
         "statements). It integrates with APSRTC's existing Unified Ticketing Solution (UTS) and ePOS machines, OPRS "
         "reservations and the online pass system. It does not issue fares, change fares or alter any concession.\n")
P.append(notes_block(1))

# Slide 2
P.append("## Slide 2: APSRTC Landscape\n")
P.append(f"**On the slide.** {C.SLIDES[1]['headline']}\n")
rows = [
    ["Buses held (RTC + hired)", f"{ind(F['fleet_held'])} ({ind(F['fleet_rtc'])} + {ind(F['fleet_hired'])})", "Sep 2026", "Official", "AP-01..03"],
    ["Schedules", ind(F["schedules"]), "Sep 2026", "Official", "AP-04"],
    ["Depots / bus stations / routes", f"{F['depots']} / {F['bus_stations']} / {ind(F['routes'])}", "Sep 2026", "Official", "AP-05..07"],
    ["Passengers per day", lk(F["pax_day_ytd"]), "Apr-Sep 2026", "Official", "AP-09"],
    ["Passengers per day", lk(F["pax_day_fy26"]), "FY 2025-26", "Official", "AP-10"],
    ["Passengers per day", lk(F["pax_day_fy25"]), "FY 2024-25", "Official", "AP-11"],
    ["Average daily earnings", f"₹{F['earn_day_ytd_lakh']:,.2f} lakh", "Apr-Sep 2026", "Official", "AP-13"],
    ["Average daily earnings", f"₹{F['earn_day_fy26_lakh']:,.2f} lakh", "FY 2025-26", "Official", "AP-12"],
    ["Annualised earnings (365 x daily)", cr(C.CUR["earnings_fy26_cr"]), "FY 2025-26", "Estimate", "from AP-12"],
    ["Occupancy ratio", f"{F['or_fy25']:.2f}% to {F['or_ytd']:.2f}%", "FY 2024-25 to Apr-Sep 2026", "Official", "AP-15, AP-17"],
    ["Gross earnings / cost per km", f"₹{F['gepk_jun26_ps'] / 100:.2f} / ₹{F['cpk_jun26_ps'] / 100:.2f}", "Apr-Jun 2026", "Official", "AP-20, AP-21"],
    ["Profit/loss", cr(F["pl_fy26_to_feb_cr"]), "Apr 2025-Feb 2026", "Provisional", "AP-22"],
    ["Profit/loss", cr(F["pl_fy27_to_jun_cr"]), "Apr-Jun 2026", "Provisional", "AP-23"],
    ["Employees", ind(F["employees"]), "Sep 2026", "Official", "AP-26"],
]
P.append(tbl(["Metric", "Value", "Period", "Class", "Evidence"], rows) + "\n")
P.append("Existing digital services: UTS ePOS ticketing with UPI/QR (master service agreement with ixigo-AbhiBus, March 2022), "
         f"OPRS at 111 bus stations with 3,585 services and 2,051 agents, {ind(F['tims'])} ticket machines, online passes since "
         "2015 at 135 centres, APSRTC Live Track app. The current digital share of ticket revenue is not published (85% cash "
         "was stated around 2022) and **requires confirmation from APSRTC**.\n")
P.append(notes_block(2))

# Slide 3
P.append("## Slide 3: Stree Shakti and Financial Sustainability\n")
P.append(f"**On the slide.** {C.SLIDES[2]['headline']}\n")
rows = [
    ["A. Value of free journeys (saving to women)", cr(SS["A_value_free_journeys_cr"], 0), "Launch to early Oct 2026", "Reported (CM)", "Not an APSRTC loss"],
    ["B. Fares women paid before the scheme", cr(SS["B_fares_previously_paid_cr"], 0), "Same period", "Estimate", SS["B_method"]],
    ["C. Reimbursement payable, run-rate", f"₹160 Cr/month = {cr(SS['C_entitlement_runrate_year_cr'], 0)}/yr", "Oct 2026", "Reported (Minister)", "Entitlement basis requires confirmation"],
    ["C. At that run-rate, launch to Aug 2026", cr(SS["C_entitlement_to_aug26_cr"], 0), "12.5 months", "Estimate", "160 x 12.5"],
    ["D. Released to APSRTC", cr(SS["D_released_to_aug26_cr"], 0), "To Aug 2026", "Reported (Minister)", "Exceeds C by ₹160 Cr; conflicts with ₹3,095 Cr first-year figure"],
    ["E. Outstanding reimbursement", "Not officially documented", "", "", "Unions sought ₹350 Cr/month for Stree Shakti and other concessions (Jul 2026)"],
    ["F. Additional operating cost", "Not published", "", "", "OR 67.80% to 84.83%; 180 more buses sought in Visakhapatnam"],
    ["Budget allocation", cr(SS["budget_be_2627_cr"], 0), "BE 2026-27", "Official (PRS)", f"{cr(SS['budget_gap_vs_runrate_cr'], 0)} below the reported run-rate"],
]
P.append(tbl(["Item", "Rs", "Period", "Class", "Note"], rows) + "\n")
P.append("Eligibility: women, girls and transgender persons domiciled in Andhra Pradesh with identity proof. Services: Palle "
         "Velugu, Ultra Palle Velugu, City Ordinary, Metro Express and Express (and eligible festival temple specials). At "
         "launch, Non-Stop, Super Luxury, AC, ghat-road, inter-state and contract services were excluded. 7,631 of 9,978 buses "
         "(about 76%) were reported eligible in August 2026. Women's share of passengers rose from 40% to 62%.\n")
P.append("**Our position.** The proposal does not reduce or condition free travel in any way. It adds a separate commercial "
         "income line, and, if APSRTC approves, gives APSRTC cleaner digital trip records to support its reimbursement claims.\n")
P.append(notes_block(3))

# Slide 4
P.append("## Slide 4: Marketing Strategy and Passenger Growth\n")
P.append(f"**On the slide.** {C.SLIDES[3]['headline']}\n")
br = {r["key"]: r for r in AD["base"]["rows"]}
rows = []
for c in J["cities"]:
    rows.append([c["name"], c["tier"], ind(c["population"]), f"{c['intensity']:.2f}", ind(c["journeys"]), ind(br[c["key"]]["mau"])])
rows.append(["Rest of Andhra Pradesh", "C", "", "", ind(J["rest_journeys"]), ind(br["rest"]["mau"])])
P.append(tbl(["City", "Tier", "Census 2011", "Intensity (assumed)", "Daily journeys (est.)", "Base monthly app users"], rows) + "\n")
P.append(f"Method: Visakhapatnam's reported 4.5 lakh daily passengers divided by its 2011 population gives "
         f"{J['city_anchor_journeys_per_resident']:.4f} journeys per resident per day. Other cities use that anchor times an "
         "assumed relative intensity. City-wise ETIM data from APSRTC must replace this.\n")
plan = [
    ["Visakhapatnam", "Port, steel and IT workers; Andhra University and GITAM students; tourists", "Campus ambassadors, bus-station QR, Telugu Instagram/YouTube, RWA WhatsApp", "Malls, education, beach tourism, airport route sponsorship"],
    ["Vijayawada", "Secretariat and HoD staff (existing Secretariat pass base), PNBS traders, students", "Employee pass desks, depot WhatsApp groups, college fests", "Retail, coaching, Kanaka Durga festival seasons"],
    ["Tirupati", "Pilgrims (Telugu, Tamil, Kannada, Hindi), SVU students, new e-bus riders", "Station kiosks, hotel tie-ups, multilingual UI", "Hospitality and travel, subject to TTD rules in Tirumala"],
    ["Guntur", "Coaching students, Amaravati commuters, market-yard traders", "Coaching-centre tie-ups, referral codes (approval needed)", "Education, agri inputs, retail"],
    ["Nellore, Kurnool, Rajahmundry, Kakinada, Anantapur, Kadapa", "District HQ commuters, JNTU and polytechnic students, pilgrims (Srisailam, Puttaparthi)", "Phase 2 depot-led QR drives and college MoUs", "Local merchants; Godavari Pushkaralu 2027 in Rajahmundry (dates to confirm)"],
]
P.append(tbl(["City", "Target audience", "Channels", "Advertising opportunity"], plan) + "\n")
P.append(f"Acquisition cost: ₹60 / ₹40 / ₹30 per monthly user (assumption, not supported by AP data). Base year-1 marketing "
         f"{inr(CO['base']['years'][0]['marketing'])}. Existing lever: RTC e-wallet 5% cash back. Retention: trip alerts, pass "
         "renewal reminders, disruption notices. Referral credits and new pass types need APSRTC approval. No adoption rate is "
         "presented as proven.\n")
P.append(notes_block(4))

# Slide 5
P.append("## Slide 5: Advertising Revenue Opportunity\n")
P.append(f"**On the slide.** In-app advertising adds {inr(AD['conservative']['gross_year'], 1)} to {inr(AD['optimistic']['gross_year'], 1)} a year gross: real, but modest.\n")
P.append("Formula: monthly advertising revenue = monetised impressions / 1,000 x effective CPM; monetised impressions = DAU x "
         "impressions per DAU x 30 x monetisable share x fill rate. Plus direct-sold sponsorship packages.\n")
for sc in SC:
    a = AD[sc]
    rows = []
    for r in a["rows"]:
        rows.append([r["name"], ind(r["mau"]), ind(r["dau"]), ind(r["monetized_month"]), f"₹{r['ecpm']:.0f}",
                     inr(r["programmatic_month"]), inr(r["sponsorship_month"]), inr(r["gross_month"]), inr(r["gross_year"])])
    rows.append(["**Total**", ind(a["mau"]), ind(a["dau"]), ind(a["monetized_month"]), "", "", inr(a["sponsorship_year"] / 12),
                 inr(a["gross_month"]), inr(a["gross_year"])])
    P.append(f"**{SCN[sc]} scenario.** Advertising expenses {inr(a['opex_year'])} a year (20% variable + ₹30 lakh fixed); "
             f"net proceeds {inr(a['net_year'])} a year ({inr(a['net_month'])} a month).\n")
    P.append(tbl(["City", "MAU", "DAU", "Monetised imps/month", "eCPM", "Programmatic/month", "Sponsorship/month",
                  "Gross/month", "Gross/year"], rows) + "\n")
P.append("Excluded categories: tobacco, alcohol, gambling and betting, real-money gaming, political, adult and unverified "
         "financial or crypto products. Brand-safety review before any campaign; TTD rules apply in Tirumala.\n")
P.append(notes_block(5))

# Slide 6
P.append("## Slide 6: Bus Passes, AbhiBus and Partnerships\n")
P.append(f"**On the slide.** {C.SLIDES[5]['headline']}\n")
rows = [["Monthly General Bus Ticket, City Ordinary (Visakhapatnam, Vijayawada)", "₹1,010", "w.e.f. 14.04.2022"],
        ["Monthly General Bus Ticket, Metro Express", "₹1,140", "w.e.f. 14.04.2022"],
        ["Greater Visakha / Krishnaveni pass", "₹1,010 + ₹100 per 2 km beyond suburban limits", "w.e.f. 14.04.2022"],
        ["General monthly route pass (city)", "₹400 (to 8 km) to ₹960 (to 20 km)", "Oct 2024 document"],
        ["Student city route pass, monthly", "₹120 (to 4 km) to ₹270 (to 22 km)", "w.e.f. 01.07.2022"],
        ["Student General Bus Ticket (city) / special", "₹300 / ₹350", "w.e.f. 01.07.2022"],
        ["Mofussil student route pass, monthly", "₹140 (to 5 km) to ₹735 (to 50 km)", "w.e.f. 01.07.2022"],
        ["NGO pass (Govt pays 2/3)", "₹340 Ordinary / ₹480 Metro Express", "w.e.f. 14.04.2022"],
        ["AP Secretariat pass (Govt 2/3)", "₹1,830", "Oct 2024 document"],
        ["Free route passes", "Students under 12; girl students to Class X", "Since 1984 / 2000"],
        ["Travel As You Like day ticket (VJA, VSP)", "₹100 a day", "Marketing schemes page"]]
P.append(tbl(["Existing pass (official)", "Price", "Tariff date"], rows) + "\n")
P.append("Current subscribers and current pass revenue: **not published, requires confirmation from APSRTC**.\n")
rows = []
for sc in SC:
    p = PS[sc]
    rows.append([SCN[sc], f"{p['new_subscribers']:.0f}", inr(p["app_pass_sales_year"]), inr(p["switcher_sales_year"]), inr(p["incremental_year"])])
P.append(tbl(["Scenario", "New monthly pass holders", "Pass sales via app / yr", "Switchers (not counted)", "Incremental to APSRTC / yr"], rows) + "\n")
P.append("Proposals requiring APSRTC approval (no price assumed, no revenue counted): a weekly city pass; an employer "
         "(corporate) pass modelled on the Secretariat pass; a student pass renewal flow in the app.\n")
P.append("**AbhiBus.** Already part of APSRTC's system: listed as a B2C booking portal for OPRS (with redBus, Paytm and "
         "Goibibo), and ixigo-AbhiBus signed a master service agreement in March 2022 to build APSRTC's Unified Ticketing "
         "Solution (ePOS, UPI/QR, online passes, parcel booking, tracking). Our company has **no** existing partnership, API "
         "access, exclusivity or commission with AbhiBus. Possible arrangements, all subject to negotiation and APSRTC approval: "
         "deep-links from our app to APSRTC OPRS booking; read-only UTS/ePOS data access for crowd insights; referral or "
         "affiliate terms. Valued at ₹0 in every scenario. APSRTC's 2025 agent tender sets ATB agent commission at 5% (non-AC) "
         "and 7% (AC) of basic fare (search snippet, partially verified); this is context only.\n")
P.append(notes_block(6))

# Slide 7
P.append("## Slide 7: Crowd Management and Operational Improvement\n")
P.append(f"**On the slide.** {C.SLIDES[6]['headline']}\n")
P.append("Capabilities: passenger demand analysis by stop, route and hour; crowded-stop identification; peak-hour profiles; "
         "route-level load estimates from tickets issued per trip; passenger notifications (delays, cancellations, extra "
         "services); service allocation advice; demand forecasting for festivals; monthly operational reports.\n")
P.append("Data requirements: ePOS/TIM ticket records (boarding stop, time, route, ticket type including zero-fare), bus "
         "GPS from ePOS or vehicle tracking, schedule and route master, app trip searches. Optional: automatic passenger "
         "counters for true occupancy. Integration dependencies: APSRTC approval, access through APSRTC's UTS vendor, a "
         "data-sharing agreement keeping data with APSRTC, and depot staff time to act on reports. No real-time crowd "
         "detection is claimed without counters.\n")
P.append(notes_block(7))

# Slide 8
P.append("## Slide 8: Current Revenue vs Additional Revenue\n")
P.append(f"**On the slide.** {C.SLIDES[7]['headline']}\n")
rows = [["Ticketing", f"₹{F['earn_day_fy26_lakh']:,.2f} lakh/day FY 2025-26 = {cr(C.CUR['earnings_fy26_cr'])} a year (official, annualised)", "₹0", "₹0", "₹0"],
        ["Bus passes", "Not published: requires confirmation", inr(INC["conservative"]["passes"]), inr(INC["base"]["passes"]), inr(INC["optimistic"]["passes"])],
        ["Advertising (APSRTC 25% of gross)", "Physical ad rights tendered; income not published", inr(INC["conservative"]["advertising_apsrtc"]),
         inr(INC["base"]["advertising_apsrtc"]), inr(INC["optimistic"]["advertising_apsrtc"])],
        ["Commercial operations", "Cargo ₹137 Cr FY 2023-24 (reported, unverified)", "₹0", "₹0", "₹0"],
        ["Digital distribution", "OPRS 111 stations, 2,051 agents, B2C portals; value not published", "₹0", "₹0", "₹0"],
        ["**Total a year**", "", inr(INC["conservative"]["total_apsrtc_year"]), inr(INC["base"]["total_apsrtc_year"]), inr(INC["optimistic"]["total_apsrtc_year"])],
        ["**Total a month**", "", inr(INC["conservative"]["total_apsrtc_month"]), inr(INC["base"]["total_apsrtc_month"]), inr(INC["optimistic"]["total_apsrtc_month"])]]
P.append(tbl(["Revenue category", "Current APSRTC position", "Incremental (cons.)", "Incremental (base)", "Incremental (opt.)"], rows) + "\n")
P.append(f"Gross advertising collected (before the share) is {inr(AD['conservative']['gross_year'])}, {inr(AD['base']['gross_year'])} and "
         f"{inr(AD['optimistic']['gross_year'])} a year. Illustrative sensitivity, not counted: every 1 paise per km of extra "
         f"earnings is worth {cr(J['epk_sensitivity']['per_paise_year_cr'])} a year.\n")
P.append(notes_block(8))

# Slide 9
P.append("## Slide 9: Revenue Sharing, Profitability and One-Time Investment\n")
P.append(f"**On the slide.** {C.SLIDES[8]['headline']}\n")
P.append("**Revenue-sharing basis.** *Gross basis* = the share is applied to gross advertising collections before any "
         "expense. *Net basis* = the share is applied to net proceeds after advertising expenses (floored at zero). We "
         "recommend 25% of gross: APSRTC's share cannot be reduced by our cost allocation and is auditable from ad-server "
         "logs and invoices.\n")
for sc in SC:
    a = AD[sc]
    rows = []
    for p in ("20", "25", "30"):
        g, n = a["shares"][p]["gross_basis"], a["shares"][p]["net_basis"]
        rows.append([f"{p}%", inr(a["gross_year"]), inr(a["opex_year"]), inr(a["net_year"]), inr(g["apsrtc"]), inr(g["company"]),
                     inr(n["apsrtc"]), inr(n["company"])])
    P.append(f"**{SCN[sc]}**\n")
    P.append(tbl(["Share", "Gross collections", "Ad expenses", "Net proceeds", "APSRTC (gross basis)", "Company (gross basis)",
                  "APSRTC (net basis)", "Company (net basis)"], rows) + "\n")
rows = [[x["role"], x["people"], ind(x["hours"]), f"₹{ind(x['rate'])}", inr(x["cost"])] for x in B["labour"]]
rows += [[x["item"], "", "", "", inr(x["cost"])] for x in B["lump"]]
rows += [["Direct cost", "", ind(B["hours"]), "", inr(B["direct"])],
         [f"Delivery-risk contingency {B['risk_rate'] * 100:.0f}%", "", "", "", inr(B["risk"])],
         [f"Commercial margin {B['margin_rate'] * 100:.0f}%", "", "", "", inr(B["margin"])],
         ["**Minimum viable contract price, excl. GST**", "", "", "", inr(B["price_ex_gst"])],
         [f"GST {B['gst_rate'] * 100:.0f}%", "", "", "", inr(B["gst"])],
         ["**APSRTC outlay incl. GST**", "", "", "", inr(B["price_inc_gst"])]]
P.append("**One-time development and implementation price** (rates and hours are our company's estimates):\n")
P.append(tbl(["Role / item", "People", "Hours", "Rate/hour", "Cost"], rows) + "\n")
P.append("APSRTC receives: Android and iOS passenger app, web operations dashboard, integrations with UTS/ePOS, OPRS and the "
         "pass system, ad server with brand-safety workflow, documentation, train-the-trainer in 27 districts, security audit, "
         "and three months of hypercare. All passenger and operational data belongs to APSRTC. No per-bus fee.\n")
rows = []
for sc in SC:
    y2 = CO[sc]["years"][1]
    rows.append([SCN[sc], inr(y2["hosting"]), inr(y2["maintenance"]), inr(y2["support"]), inr(y2["ad_opex"]), inr(y2["marketing"]), inr(y2["om_fee"])])
P.append("**Continuing costs, shown separately (year 2):**\n")
P.append(tbl(["Scenario", "Hosting", "Maintenance", "Support", "Ad operations", "Marketing", "Option B O&M fee to APSRTC"], rows) + "\n")
rows = []
for sc in SC:
    t = CO[sc]["total"]
    rows.append([SCN[sc], inr(t["revenue"]), inr(t["costs"]), inr(t["tax"]), inr(t["profit_after_tax"]), inr(t["om_fee"]),
                 inr(t["profit_after_tax_b"]), inr(t["apsrtc_3y_net"]), f"{t['apsrtc_breakeven_epk_paise']:.2f}"])
P.append("**Our company over three years** (revenue is not profit; profit is after engineering, marketing, infrastructure, "
         "gateway, support, sales, maintenance and 25.17% tax):\n")
P.append(tbl(["Scenario", "Revenue (A)", "Costs (A)", "Tax (A)", "Profit after tax (A)", "O&M fee (B)", "Profit after tax (B)",
              "APSRTC 3-yr net cash (B)", "APSRTC break-even EPK lift (paise/km)"], rows) + "\n")
P.append("Reading: Option A (company funds running costs from its 75% ad share) loses money in every scenario, so it is "
         "not offered. Option B (fixed annual O&M fee at cost plus margin, not per bus) roughly breaks even for our company "
         "in the base case. For APSRTC the platform is a net cost over three years unless operational improvements lift "
         "earnings per km by about one paise, which the pilot must measure.\n")
P.append(notes_block(9))

# Slide 10
P.append("## Slide 10: Government Partnership and Implementation Roadmap\n")
P.append(f"**On the slide.** {C.SLIDES[9]['headline']}\n")
rows = [["Months 0 to 1", "Agree", "MoU, data-sharing agreement, UTS/OPRS access via APSRTC and its vendor, nodal officer"],
        ["Months 1 to 6", "Build", "Apps, dashboard, integrations, Telugu UI, CERT-In empanelled security audit"],
        ["Months 7 to 9", "Pilot", "Visakhapatnam, Vijayawada, Tirupati; measure users, acquisition cost, fill, CPM, pass conversions, service changes"],
        ["Months 10 to 15", "Scale", "27 districts and 129 depots; Tier B and C cities; train-the-trainer"],
        ["Year 2 onward", "Operate", "Quarterly revenue-share statements; O&M under fixed annual fee"]]
P.append(tbl(["When", "Phase", "Scope"], rows) + "\n")
P.append("**Decisions requested:** approve the three-city pilot and data-sharing agreement; agree 25% of gross advertising "
         "collections as the share basis; nominate an APSRTC nodal officer and advertising policy owner; confirm the "
         "outstanding figures below.\n")
P.append("**Outstanding verification requirements (Requires confirmation from APSRTC):**\n")
P.extend(f"- {x}" for x in C.CONFIRM)
P.append("")
P.append(notes_block(10))
P.append(f"**Closing message.** {C.STRATEGIC}\n")
(ROOT / "docs" / "andhra-pradesh-transport-proposal.md").write_text("\n".join(P), encoding="utf-8")

# ============================================================================ evidence register
E = []
E.append("# Andhra Pradesh financial evidence register\n")
E.append(f"Generated {J['generated']} by `scripts/ap/build_docs.py` from `scripts/ap/model.py`. Every number in "
         "`exports/transit-andhra-pradesh.pptx`, `docs/andhra-pradesh-transport-proposal.md` and "
         "`docs/andhra-pradesh-financial-model.xlsx` is one of the rows below or is calculated from them. All data is "
         "Andhra Pradesh specific; no figure from another state is used.\n")
E.append("**Classification:** official = published by APSRTC or the Government of Andhra Pradesh (Budget via PRS) · "
         "provisional = APSRTC operational statement, unaudited · reported = attributed figure in news media · estimate = "
         "our calculation · assumption = proposal input requiring pilot data or approval.\n")
E.append("**Verification:** verified = read on the cited page during preparation (7 Dec 2026) · partially verified = "
         "secondary page, image-only document read visually, or conflicting reports · unverified = could not be read or "
         "low-reliability source. The APSRTC 'At a Glance' PDF is a scanned image and was read visually, cell by cell.\n")
E.append("> A news report is never presented as an official figure. Rows that say **Requires confirmation from APSRTC** "
         "must be confirmed before any figure built on them is used in a contract.\n")
E.append("## 1. Official facts and reported figures\n")
rows = []
for e in J["evidence"]:
    v = e["value"]
    vs = ind(v) if isinstance(v, (int, float)) and abs(v) >= 1000 and float(v).is_integer() else (f"{v:,}" if isinstance(v, (int, float)) else v)
    note = e["note"]
    if "Requires confirmation" not in note and e["classification"] in ("reported",) and "confirm" not in note.lower():
        note = (note + " " if note else "") + "Reported figure."
    rows.append([e["id"], e["metric"], vs, e["unit"], e["period"], f"[{e['source']}]({e['url']})", e["location"],
                 e["classification"], e["verification"], e["usage"] + (f". {note}" if note else "")])
E.append(tbl(["ID", "Metric", "Value", "Unit", "Period", "Source (publication date in title)", "Page / section", "Class",
              "Verification", "Usage and notes"], rows) + "\n")
E.append("## 2. Assumptions (proposal inputs)\n")
rows = [[a["id"], a["name"], a["conservative"], a["base"], a["optimistic"], a["unit"], a["rationale"], a["status"]] for a in J["assumptions"]]
E.append(tbl(["ID", "Assumption", "Conservative", "Base", "Optimistic", "Unit", "Rationale", "Status"], rows) + "\n")
E.append("## 3. Calculated estimates\n")
rows = [
    ["CE-01", "Annualised traffic earnings FY 2025-26", cr(C.CUR["earnings_fy26_cr"]), "AP-12 x 365 / 100", "estimate"],
    ["CE-02", "Passenger growth FY 2024-25 to Apr-Sep 2026", pct(C.CUR["pax_growth_fy25_to_ytd"], 1), "AP-09 / AP-11 - 1", "estimate"],
    ["CE-03", "Cost minus gross earnings per km, Apr-Jun 2026", f"{C.CUR['cost_gap_ps_jun26']:.0f} paise", "AP-21 - AP-20", "estimate"],
    ["CE-04", "Stree Shakti B: fares previously paid (illustrative)", cr(SS["B_fares_previously_paid_cr"]), SS["B_method"], "estimate"],
    ["CE-05", "Stree Shakti C: run-rate per year", cr(SS["C_entitlement_runrate_year_cr"]), "AP-38 x 12", "estimate"],
    ["CE-06", "Stree Shakti C: launch to Aug 2026", cr(SS["C_entitlement_to_aug26_cr"]), "AP-38 x 12.5", "estimate"],
    ["CE-07", "Run-rate minus BE 2026-27 allocation", cr(SS["budget_gap_vs_runrate_cr"]), "CE-05 - AP-42", "estimate"],
    ["CE-08", "City ridership anchor", f"{J['city_anchor_journeys_per_resident']:.4f} journeys/resident/day", "AP-67 / AP-75", "estimate"],
    ["CE-09", "Daily journeys, ten cities", ind(J["city_journeys_total"]), "Sum(pop x anchor x intensity)", "estimate"],
    ["CE-10", "Daily journeys, rest of AP", ind(J["rest_journeys"]), "AP-09 - CE-09", "estimate"],
    ["CE-11", "EPK sensitivity: value of 1 paise/km", cr(J["epk_sensitivity"]["per_paise_year_cr"]), "AP-18 x 1 lakh x 365 x 0.01", "estimate (not counted)"],
]
for sc in SC:
    a = AD[sc]
    rows.append([f"CE-ad-{sc[:4]}", f"Gross / net advertising a year ({sc})", f"{inr(a['gross_year'])} / {inr(a['net_year'])}",
                 "Sheet Advertising", "estimate"])
    rows.append([f"CE-ps-{sc[:4]}", f"Incremental pass revenue a year ({sc})", inr(PS[sc]["incremental_year"]), "Sheet Passes", "estimate"])
    rows.append([f"CE-co-{sc[:4]}", f"Company 3-yr profit after tax, Option A / B ({sc})",
                 f"{inr(CO[sc]['total']['profit_after_tax'])} / {inr(CO[sc]['total']['profit_after_tax_b'])}", "Sheet CompanyPL", "estimate"])
E.append(tbl(["ID", "Figure", "Value", "Method", "Class"], rows) + "\n")
E.append("## 4. Commercial proposals (require APSRTC approval)\n")
rows = [["CP-01", "Revenue share", "25% of gross advertising collections (20% and 30% shown for comparison)"],
        ["CP-02", "One-time development and implementation price", f"{inr(B['price_ex_gst'])} excl. GST; {inr(B['price_inc_gst'])} incl. GST"],
        ["CP-03", "Continuing costs", f"Option B fixed annual O&M fee at cost + {B['margin_rate'] * 100:.0f}% ({inr(CO['base']['years'][1]['om_fee'])} base year 2). No per-bus fee"],
        ["CP-04", "Direct-sold sponsorship package prices", "₹40,000 / ₹20,000 / ₹15,000 a month by city tier"],
        ["CP-05", "New pass categories", "Weekly city pass; employer pass. No price set; no revenue counted"],
        ["CP-06", "AbhiBus arrangements", "Deep-links, read-only data access, referral terms: subject to negotiation; valued at ₹0"],
        ["CP-07", "Data ownership", "All passenger and operational data belongs to APSRTC"]]
E.append(tbl(["ID", "Proposal", "Terms"], rows) + "\n")
E.append("## 5. Requires confirmation from APSRTC\n")
E.extend(f"{i + 1}. {x}" for i, x in enumerate(C.CONFIRM))
E.append("")
(ROOT / "docs" / "andhra-pradesh-financial-evidence-register.md").write_text("\n".join(E), encoding="utf-8")
print("docs written")
