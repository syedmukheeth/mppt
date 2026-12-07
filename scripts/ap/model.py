"""
Andhra Pradesh edition: single source of every input and every calculated figure.

Run:  python scripts/ap/model.py   -> writes docs/andhra-pradesh-model.json

Rules
- Every observed figure is an EVIDENCE row (AP-xx) with source, period, unit, page/section,
  classification and verification status.
- Every modelling input is an ASSUMPTION row (AS-xx) with conservative / base / optimistic values.
- Nothing downstream (workbook, deck, Markdown) types a number by hand: it reads the JSON this
  script writes. Full precision in the maths; rounding only for display.
- No per-bus fee exists anywhere in this model.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs" / "andhra-pradesh-model.json"

LAKH = 1e5
CRORE = 1e7
SCENARIOS = ("conservative", "base", "optimistic")

AT_A_GLANCE = ("APSRTC, 'At a Glance' as on 01.10.2026 (official PDF linked from apsrtc.ap.gov.in/profile.php)",
               "https://apsrtc.ap.gov.in/images/AT%20a%20GLANCE%20011026.pdf")
PRS = ("PRS Legislative Research, Andhra Pradesh Budget Analysis 2026-27",
       "https://prsindia.org/files/budget/budget_state/andhra-pradesh/2026/Budget_Analysis_2026-27-AP.pdf")
PASSES = ("APSRTC, 'Bus Passes Eligibility Criteria' (official PDF, file dated Oct 2024; tariffs w.e.f. 14.04.2022 / 01.07.2022)",
          "https://www.apsrtc.ap.gov.in/Tenders/BUS%20PASSES%20ELIGIBILITY%20CRITERIA%20OCT24.pdf")
IT_PAGE = ("APSRTC, 'IT Initiatives' web page (undated)", "https://apsrtc.ap.gov.in/itinitiatives.php")
MKT_PAGE = ("APSRTC, 'Marketing Schemes' web page (undated)", "https://apsrtc.ap.gov.in/marketing_schemes.php")
ADV_PAGE = ("APSRTC, 'Tenders: Advertisements' web page (undated)", "https://apsrtc.ap.gov.in/T_Advertisements.php")
HANS_SS = ("The Hans India, 7 Oct 2026, 'Stree Shakti crosses 100 cr free journeys, saves women Rs 3,550 cr'",
           "https://www.thehansindia.com/news/cities/amaravati/stree-shakti-crosses-100-cr-free-journeys-saves-women-rs-3550-cr-1129819")
DC_SS = ("Deccan Chronicle, 6 Oct 2026, 'AP's Stree Shakti scheme crosses 100 cr free bus trips'",
         "https://www.deccanchronicle.com/southern-states/andhra-pradesh/aps-stree-shakti-scheme-crosses-100-cr-free-bus-trips-1993573")
AP7AM = ("ap7am, 15 Aug 2026, 'Stree Shakti completes one year; 24 lakh women avail free bus travel daily' (government anniversary data)",
         "https://www.ap7am.com/en/133670/stree-shakti-completes-one-year-24-lakh-women-avail-free-bus-travel-daily")
JAGRAN = ("Daily Jagran / IANS, 15 Aug 2025 (launch-day statement, archived)",
          "https://www.thedailyjagran.com/india/stree-shakti-free-bus-travel-in-andhra-pradesh-check-eligibility-benefits-and-how-to-avail-service-10260571")
HINDU_UNIONS = ("The Hindu (Vijayawada edition via PressReader), 23 Jul 2026, unions' memorandum to Ministers' Committee",
                "https://www.pressreader.com/india/the-hindu-vijayawada-9wwg/20260723/281595247310831")
DC_VIZAG = ("Deccan Chronicle, 5 Dec 2026, 'Overcrowding in APSRTC buses exasperating North Andhra commuters'",
            "https://www.deccanchronicle.com/southern-states/andhra-pradesh/overcrowding-in-apsrtc-buses-exasperating-north-andhra-commuters-2011070")
WMEDIA = ("w.media, 17 Mar 2022, 'APSRTC partners with ixigo-AbhiBus to set up UTS on its cloud platform'",
          "https://w.media/andhra-pradesh-state-road-transport-corporation-partners-with-ixigo-abhibus-to-set-up-uts-on-its-cloud-platform/")
CITYPOP = ("Census of India 2011 via citypopulation.de (Andhra Pradesh cities table)",
           "https://citypopulation.de/en/india/cities/andhrapradesh/")
EBUS = ("All India Radio News, 25 Mar 2026 / Deccan Chronicle (PM e-Bus Sewa, AP)",
        "https://www.newsonair.gov.in/andhra-pradesh-initiates-steps-to-maximise-implementation-of-pm-e-bus-seva-scheme")
EBUS_TENDER = ("The Hans India, Oct 2026, 'RTC staff seeks cancellation of tenders for 1,450 electric buses'",
               "https://www.thehansindia.com/news/cities/vijayawada/rtc-staff-seeks-cancellation-of-tenders-for-1450-electric-buses-1132897")
TELUGU360 = ("Telugu360, 29 Jul 2025, 'Public good vs fiscal pressure: TGSRTC and APSRTC'",
             "https://www.telugu360.com/public-good-vs-fiscal-pressure-tgsrtc-and-apsrtc-walk-a-tightrope-in-reforming-public-transport/")
CARGO = ("franchisehurt.com, 2025, 'APSRTC Logistics Franchise' (low-reliability secondary page)",
         "https://franchisehurt.com/apsrtc-logistics-franchise-india-2025/")
E4M = ("exchange4media, 2026, 'Cheap reach, costly intent: India's mobile ad rates split across formats'",
       "https://www.exchange4media.com/digital-news/cheap-reach-costly-intent-indias-mobile-ad-rates-split-across-formats-160660.html")
SANKRANTI = ("People's Post News (Telugu), 20 Jan 2026, APSRTC single-day earnings on 19 Jan 2026",
             "https://peoplespostnews.com/aps-rtc-income/")
CYCLONE = ("NewsBytes, Nov 2026, 'Cyclone Arnab: APSRTC cancels 10.73L+ km, Rs 13.10 cr loss'",
           "https://www.newsbytesapp.com/news/business/cyclone-arnab-andhra-pradeshs-apsrtc-cancels-1073l-km-rs1310cr-loss/tldr")

EVIDENCE: list[dict] = []


def ev(id_, metric, value, unit, period, src, location, cls, verif, usage, note=""):
    EVIDENCE.append(dict(id=id_, metric=metric, value=value, unit=unit, period=period,
                         source=src[0], url=src[1], location=location, classification=cls,
                         verification=verif, usage=usage, note=note))
    return value


# ---------------------------------------------------------------------------------------------
# 1. Observed facts
# ---------------------------------------------------------------------------------------------
loc_g = "Table 'At a GLANCE', row {r}, column '{c}'"
F = {}
F["fleet_held"] = ev("AP-01", "Buses held (RTC 7,705 + hired 2,658)", 10363, "buses", "Sep 2026 (as on 30.09.2026)",
                     AT_A_GLANCE, loc_g.format(r="10 'No. of Held'", c="Sep-26"), "official", "verified",
                     "Landscape slide; fleet context")
F["fleet_rtc"] = ev("AP-02", "RTC-owned buses held", 7705, "buses", "As on 30.09.2026", AT_A_GLANCE,
                    "Row 10 label 'RTC-7705, HB-2658'", "official", "verified", "Landscape slide")
F["fleet_hired"] = ev("AP-03", "Hired buses held", 2658, "buses", "As on 30.09.2026", AT_A_GLANCE,
                      "Row 10 label 'RTC-7705, HB-2658'", "official", "verified", "Landscape slide")
F["schedules"] = ev("AP-04", "Schedules operated", 9760, "schedules", "Sep 2026", AT_A_GLANCE,
                    loc_g.format(r="9 'No. of Schedules'", c="Sep-26"), "official", "verified", "Landscape slide")
F["depots"] = ev("AP-05", "Depots", 129, "depots", "Sep 2026", AT_A_GLANCE, loc_g.format(r="1", c="Sep-26"),
                 "official", "verified", "Landscape slide; training plan")
F["bus_stations"] = ev("AP-06", "Bus stations", 423, "bus stations", "Sep 2026", AT_A_GLANCE,
                       loc_g.format(r="7", c="Sep-26"), "official", "verified", "Landscape slide; ad inventory context")
F["routes"] = ev("AP-07", "Total routes", 3433, "routes", "Sep 2026", AT_A_GLANCE, loc_g.format(r="15", c="Sep-26"),
                 "official", "verified", "Landscape slide; crowd management")
F["districts_zones"] = ev("AP-08", "Districts / zones", "27 / 4", "count", "Sep 2026", AT_A_GLANCE,
                          loc_g.format(r="2", c="Sep-26"), "official", "verified", "Rollout plan")
F["pax_day_ytd"] = ev("AP-09", "Passengers transported per day", 44.66 * LAKH, "passengers/day",
                      "Apr-Sep 2026 (FY 2026-27 to date)", AT_A_GLANCE, loc_g.format(r="23", c="Upto Sep-2026"),
                      "official", "verified", "Rider base for every funnel")
F["pax_day_fy26"] = ev("AP-10", "Passengers transported per day", 42.03 * LAKH, "passengers/day", "FY 2025-26",
                       AT_A_GLANCE, loc_g.format(r="23", c="2025-26"), "official", "verified", "Trend")
F["pax_day_fy25"] = ev("AP-11", "Passengers transported per day", 36.33 * LAKH, "passengers/day",
                       "FY 2024-25 (last full year before Stree Shakti)", AT_A_GLANCE, loc_g.format(r="23", c="2024-25"),
                       "official", "verified", "Stree Shakti demand effect")
F["earn_day_fy26_lakh"] = ev("AP-12", "Average daily earnings", 1794.98, "Rs lakh/day", "FY 2025-26", AT_A_GLANCE,
                             loc_g.format(r="17", c="2025-26"), "official", "verified",
                             "Current revenue baseline (annualised below)",
                             "Whether this includes Stree Shakti zero-fare ticket value claimed from Government requires confirmation from APSRTC")
F["earn_day_ytd_lakh"] = ev("AP-13", "Average daily earnings", 1944.83, "Rs lakh/day", "Apr-Sep 2026", AT_A_GLANCE,
                            loc_g.format(r="17", c="Upto Sep-2026"), "official", "verified", "Current revenue baseline")
F["earn_day_fy25_lakh"] = ev("AP-14", "Average daily earnings", 1540.20, "Rs lakh/day", "FY 2024-25", AT_A_GLANCE,
                             loc_g.format(r="17", c="2024-25"), "official", "verified", "Trend")
F["or_fy25"] = ev("AP-15", "Occupancy ratio", 67.80, "%", "FY 2024-25", AT_A_GLANCE, loc_g.format(r="19", c="2024-25"),
                  "official", "verified", "Stree Shakti demand effect")
F["or_fy26"] = ev("AP-16", "Occupancy ratio", 77.19, "%", "FY 2025-26", AT_A_GLANCE, loc_g.format(r="19", c="2025-26"),
                  "official", "verified", "Stree Shakti demand effect")
F["or_ytd"] = ev("AP-17", "Occupancy ratio", 84.83, "%", "Apr-Sep 2026", AT_A_GLANCE, loc_g.format(r="19", c="Upto Sep-2026"),
                 "official", "verified", "Crowd management case")
F["km_day_ytd_lakh"] = ev("AP-18", "Average daily operation", 37.79, "lakh km/day", "Apr-Sep 2026", AT_A_GLANCE,
                          loc_g.format(r="18", c="Upto Sep-2026"), "official", "verified", "Landscape slide")
F["epk_ytd"] = ev("AP-19", "Earnings per km (EPK)", 51.46, "Rs/km", "Apr-Sep 2026", AT_A_GLANCE,
                  loc_g.format(r="20", c="Upto Sep-2026"), "official", "verified", "Landscape slide")
F["gepk_jun26_ps"] = ev("AP-20", "Gross earnings per km", 5820, "paise/km", "Apr-Jun 2026", AT_A_GLANCE,
                        "Financial performance, row 34, column 'Upto June-2026'", "official", "verified", "Financial position")
F["cpk_jun26_ps"] = ev("AP-21", "Cost per km", 6207, "paise/km", "Apr-Jun 2026", AT_A_GLANCE,
                       "Financial performance, row 35, column 'Upto June-2026'", "official", "verified", "Financial position")
F["pl_fy26_to_feb_cr"] = ev("AP-22", "Profit/Loss", -1408.31, "Rs crore", "Apr 2025 - Feb 2026 (11 months)", AT_A_GLANCE,
                            "Financial performance, row 36, column 'Upto FEB-26'", "provisional", "verified",
                            "Financial position", "Operational statement, not audited accounts")
F["pl_fy27_to_jun_cr"] = ev("AP-23", "Profit/Loss", -134.89, "Rs crore", "Apr - Jun 2026 (3 months)", AT_A_GLANCE,
                            "Financial performance, row 36, column 'Upto June-2026'", "provisional", "verified",
                            "Financial position", "Operational statement, not audited accounts")
F["pl_fy25_to_feb_cr"] = ev("AP-24", "Profit/Loss", -1157.22, "Rs crore", "Apr 2024 - Feb 2025 (11 months)", AT_A_GLANCE,
                            "Financial performance, row 36, column 'Upto Feb-25'", "provisional", "verified", "Trend")
F["pl_ps_fy26"] = ev("AP-25", "Profit/Loss per km", -1079, "paise/km", "Apr 2025 - Feb 2026", AT_A_GLANCE,
                     "Financial performance, row 37, column 'Upto FEB-26'", "provisional", "verified", "Financial position")
F["employees"] = ev("AP-26", "Employees", 41834, "employees", "Sep 2026", AT_A_GLANCE, loc_g.format(r="31", c="Sep-26"),
                    "official", "verified", "Landscape slide; training")
F["urban_fleet"] = ev("AP-27", "Urban transport buses (Metro Express 286 + City Ordinary 671)", 957, "buses", "Sep 2026",
                      AT_A_GLANCE, loc_g.format(r="14", c="Sep-26"), "official", "verified", "City advertising context")
F["rural_fleet"] = ev("AP-28", "Rural transport buses (Palle Velugu + Ultra Palle Velugu)", 5009, "buses", "Sep 2026",
                      AT_A_GLANCE, loc_g.format(r="13", c="Sep-26"), "official", "verified", "Landscape slide")
F["ac_fleet"] = ev("AP-29", "A.C. buses", 464, "buses", "Sep 2026", AT_A_GLANCE, loc_g.format(r="11", c="Sep-26"),
                   "official", "verified", "Landscape slide")
F["fy24_pl_printed"] = ev("AP-30", "Profit/Loss as printed for 2023-24", -15.67, "Rs crore (as printed)", "FY 2023-24",
                          AT_A_GLANCE, "Financial performance, row 36, column '2023-24'", "provisional", "partially verified",
                          "Not used in any total",
                          "Inconsistent with the same table's -1,099 paise/km (implies ~Rs 1,568 crore) and with Telugu360's "
                          "reported FY24 loss of Rs 1,566 crore. Requires confirmation from APSRTC")

# Stree Shakti
F["ss_launch"] = ev("AP-31", "Stree Shakti launch date", "15 Aug 2025", "date", "-", HANS_SS, "Article body",
                    "reported", "verified", "Stree Shakti slide", "All five articles read agree on the date")
F["ss_categories"] = ev("AP-32", "Eligible bus categories", "Palle Velugu, Ultra Palle Velugu, City Ordinary, Metro Express, Express",
                        "categories", "Oct 2026", HANS_SS, "Quoting APSRTC Chairman K. Narayana Rao", "reported", "verified",
                        "Stree Shakti slide; pass model (who still pays)",
                        "Launch statement (Aug 2025) excluded Non-Stop, Super Luxury, AC, ghat-road, inter-state and contract services")
F["ss_eligibility"] = ev("AP-33", "Eligibility", "Women, girls and transgender persons domiciled in Andhra Pradesh, with ID", "rule",
                         "Aug 2026", AP7AM, "Government first-anniversary data", "reported", "verified", "Stree Shakti slide")
F["ss_women_day"] = ev("AP-34", "Women travelling free per day", 24 * LAKH, "women/day", "Oct 2026", DC_SS,
                       "Chief Minister's statement as reported", "reported", "verified", "Stree Shakti slide; pass model")
F["ss_women_day_pre"] = ev("AP-35", "Women travelling per day before the scheme", 9.47 * LAKH, "women/day", "Pre Aug 2025",
                           AP7AM, "Government anniversary data as reported", "reported", "partially verified",
                           "Separates induced trips from fares previously paid (item B)")
F["ss_journeys_cr"] = ev("AP-36", "Free journeys since launch", 100, "crore journeys", "15 Aug 2025 - 5 Oct 2026", DC_SS,
                         "'As of October 5 ... more than 100 crore free journeys'", "reported", "verified", "Stree Shakti slide")
F["ss_value_cr"] = ev("AP-37", "Value of free journeys (travel cost saved by women)", 3550, "Rs crore",
                      "15 Aug 2025 - early Oct 2026 (cumulative)", HANS_SS, "Chief Minister as reported", "reported", "verified",
                      "Item A. Passenger benefit, NOT an APSRTC loss")
F["ss_reimb_month_cr"] = ev("AP-38", "Government reimbursement to APSRTC per month", 160, "Rs crore/month", "Oct 2026", DC_SS,
                            "Transport Minister M. Ramprasad Reddy as reported", "reported", "verified",
                            "Item C (entitlement run-rate). Requires confirmation from APSRTC / Finance Dept")
F["ss_released_cr"] = ev("AP-39", "Reimbursement released to APSRTC to date", 2160, "Rs crore", "15 Aug 2025 - Aug 2026",
                         DC_SS, "Transport Minister: Government 'had so far paid' Rs 2,160 crore", "reported", "verified",
                         "Item D. Requires confirmation against APSRTC receipts")
F["ss_first_year_cr"] = ev("AP-40", "Stree Shakti first-year expenditure", 3095, "Rs crore", "15 Aug 2025 - 14 Aug 2026",
                           AP7AM, "Government anniversary data as reported", "reported", "partially verified",
                           "Conflicts with AP-39 (Rs 2,160 crore released); not reconciled in any source. Requires confirmation")
F["ss_launch_est_cr"] = ev("AP-41", "Launch estimate of annual cost", 1942, "Rs crore/year", "Aug 2025 (estimate)", JAGRAN,
                           "Chief Minister at launch (IANS)", "reported", "verified", "Context only")
F["ss_be_2627_cr"] = ev("AP-42", "Stree Shakti budget allocation", 1420, "Rs crore", "BE 2026-27", PRS,
                        "Page 3, 'Transport' row, budget provisions column", "official", "verified",
                        "Budget slide; gap vs reported Rs 160 crore/month run-rate",
                        "PRS summarises the State Budget; the departmental demand for grants was not read")
F["ss_union_ask_cr"] = ev("AP-43", "Monthly reimbursement unions asked for (Stree Shakti and other concessions)", 350,
                          "Rs crore/month", "Jul 2026", HINDU_UNIONS, "Unions' memorandum as reported", "reported",
                          "partially verified", "Item E context only: an ask, not an official outstanding figure")
F["ss_buses"] = ev("AP-44", "Buses in which Stree Shakti applies", 7631, "buses (of 9,978)", "Aug 2026", AP7AM,
                   "Government anniversary data as reported (~76%)", "reported", "partially verified", "Stree Shakti slide")
F["ss_women_share"] = ev("AP-45", "Women's share of APSRTC passengers", 62, "%", "Aug 2026 (from 40% before)", AP7AM,
                         "Government anniversary data as reported", "reported", "partially verified",
                         "Paying-rider share in pass model")
F["ss_or_scheme"] = ev("AP-46", "Occupancy on scheme buses", 93, "%", "Aug 2026 (85% in first month)", AP7AM,
                       "Government anniversary data as reported", "reported", "partially verified", "Crowd management case")

# Budget
F["budget_total_be_cr"] = ev("AP-47", "State total expenditure", 332205, "Rs crore", "BE 2026-27", PRS, "Page 2, Table 'Total Expenditure'",
                             "official", "verified", "Budget context")
F["transport_be_cr"] = ev("AP-48", "Transport sector expenditure (all heads incl. roads & bridges)", 8834, "Rs crore", "BE 2026-27",
                          PRS, "Page 3, sector table, 'Transport' row", "official", "verified",
                          "Budget slide. NOT available to APSRTC in full")
F["transport_re_cr"] = ev("AP-49", "Transport sector expenditure", 8507, "Rs crore", "RE 2025-26", PRS, "Page 3, 'Transport' row",
                          "official", "verified", "Budget slide")
F["transport_act_cr"] = ev("AP-50", "Transport sector expenditure", 7566, "Rs crore", "Actuals 2024-25", PRS, "Page 3, 'Transport' row",
                           "official", "verified", "Budget slide")

# Passes and digital
F["pass_gbt_ord"] = ev("AP-51", "Monthly General Bus Ticket, City Ordinary (Visakhapatnam, Vijayawada)", 1010, "Rs/month",
                       "Tariff w.e.f. 14.04.2022 (document Oct 2024)", PASSES, "Section 'Monthly General Bus Tickets', item I",
                       "official", "verified", "Pass model price")
F["pass_gbt_mexp"] = ev("AP-52", "Monthly General Bus Ticket, Metro Express", 1140, "Rs/month", "w.e.f. 14.04.2022", PASSES,
                        "Section 'Monthly General Bus Tickets', item II", "official", "verified", "Passes slide")
F["pass_student_city"] = ev("AP-53", "Student city route pass, monthly", "120 (to 4 km) - 270 (to 22 km)", "Rs/month",
                            "w.e.f. 01.07.2022", PASSES, "Section 'Student passes in cities'", "official", "verified", "Passes slide")
F["pass_sgbt_city"] = ev("AP-54", "Student General Bus Ticket (city), monthly", 300, "Rs/month", "w.e.f. 01.07.2022", PASSES,
                         "Section 'Student passes in cities', SGBT-city", "official", "verified", "Passes slide")
F["pass_route_general"] = ev("AP-55", "General monthly route pass (city)", "400 (to 8 km) - 960 (to 20 km)", "Rs/month",
                             "Document Oct 2024", PASSES, "Section 'Monthly General Bus Tickets', route passes (20 days' fare)",
                             "official", "verified", "Passes slide")
F["pass_secretariat"] = ev("AP-56", "AP Secretariat bus pass (Vijayawada-Guntur, CRDA)", 1830, "Rs/month (2/3 Govt, 1/3 employee)",
                           "Document Oct 2024", PASSES, "Section 'Bus passes to NGOs'", "official", "verified",
                           "Corporate/employee pass precedent")
F["pass_free_girls"] = ev("AP-57", "Free route passes: all students under 12; girl students to Class X (age <= 18)", "Free",
                          "rule", "Since 1984 / 2000", PASSES, "First two sections", "official", "verified", "Passes slide")
F["pass_centres"] = ev("AP-58", "Bus pass issue centres (PAAS); online passes since 02.06.2015", 135, "centres", "Undated page",
                       IT_PAGE, "Section 'Pass Automation & Accountal System'", "official", "partially verified",
                       "Existing digital pass service")
F["tims"] = ev("AP-59", "Ticket Issuing Machines in use", 15847, "machines (incl. 20% spares)", "Undated page", IT_PAGE,
               "Section 'Ticket Issuing Machines'", "official", "partially verified", "Integration dependency")
F["oprs"] = ev("AP-60", "OPRS coverage: bus stations / services / ATB agents", "111 / 3,585 / 2,051", "count", "Undated page",
               IT_PAGE, "Section 'OPRS'", "official", "partially verified", "Digital distribution baseline",
               "Booking channels listed: agents, counters, e-ticketing and B2C portals (AbhiBus, redBus, Paytm, Goibibo)")
F["cash_share_2022"] = ev("AP-61", "Share of ticket revenue in cash", 85, "%", "c. 2022 (UTS project text)", IT_PAGE,
                          "Section 'Projects in pipeline: UTS'", "official", "partially verified",
                          "Context only; the current digital share requires confirmation from APSRTC")
F["uts_abhibus"] = ev("AP-62", "APSRTC master service agreement with ixigo-AbhiBus for the Unified Ticketing Solution (UTS)",
                      "MSA, 2022", "agreement", "Mar 2022", WMEDIA, "Article body (ixigo announcement)", "reported", "verified",
                      "AbhiBus slide: AbhiBus is already APSRTC's UTS vendor; our platform must integrate, not replace",
                      "Scope reported: ePOS ticketing, UPI/QR, online passes, parcel booking, live tracking, command centre. "
                      "Contract value and current status require confirmation")
F["ttt"] = ev("AP-63", "'Travel As You Like' day ticket (Vijayawada, Visakhapatnam)", 100, "Rs/day", "Undated page", MKT_PAGE,
              "Scheme 1", "official", "partially verified", "Passes slide (day product exists)")
F["ewallet"] = ev("AP-64", "RTC e-wallet: 5% cash back; gateway 1.5% vs 2.5%", "5% / 1.5%", "rate", "Undated page", MKT_PAGE,
                  "Scheme 'e-wallet'", "official", "partially verified", "Digital adoption levers")
F["adv_rights"] = ev("AP-65", "Advertising rights already tendered", "Bus-station premises, unipoles, hoardings, TIM ticket reverse, small and big digital screens, CCTVs, cell towers",
                     "rights", "Undated notice", ADV_PAGE, "Notice S.No 1", "official", "partially verified",
                     "Current advertising column; revenue NOT published, requires confirmation from APSRTC")
F["cargo_fy24_cr"] = ev("AP-66", "Cargo/logistics earnings", 137, "Rs crore", "FY 2023-24", CARGO, "Page body",
                        "reported", "unverified", "Current commercial column (context only)",
                        "Low-reliability source. Requires confirmation from APSRTC")
F["vizag_pax_now"] = ev("AP-67", "Visakhapatnam district daily passengers (720 buses)", 4.5 * LAKH, "passengers/day",
                        "Dec 2026 (from 1.5 lakh before free travel)", DC_VIZAG, "Article narration", "reported",
                        "partially verified", "Anchor for city ridership intensity",
                        "Only city/district ridership figure found. Requires confirmation from APSRTC (city-wise ETIM data)")
F["vizag_extra_buses"] = ev("AP-68", "Additional buses sought for Visakhapatnam", 180, "buses", "Dec 2026 (50 inducted)",
                            DC_VIZAG, "RTC Regional Manager A. Appalaraju", "reported", "verified", "Crowd management case")
F["ebus_pm"] = ev("AP-69", "PM e-Bus Sewa buses sanctioned for AP cities (+300 Tirupati, CESL Tender-III)", 750, "buses",
                  "2026", EBUS, "Report body", "reported", "partially verified", "Rollout: new city fleets")
F["ebus_tender"] = ev("AP-70", "AC electric buses tendered on GCC rental", 1450, "buses", "Tender notice 13 Oct 2026", EBUS_TENDER,
                      "Report body; APSRTC home-page banner", "reported", "verified", "Rollout context; employee unions oppose")
F["fy24_loss_reported"] = ev("AP-71", "APSRTC loss FY 2023-24 (FY 2022-23: Rs 1,685 crore)", -1566, "Rs crore", "FY 2023-24",
                             TELUGU360, "Article body", "reported", "partially verified", "Trend (context only)")
F["sankranti_day_cr"] = ev("AP-72", "Single-day earnings during Sankranti", 27.68, "Rs crore", "19 Jan 2026", SANKRANTI,
                           "Article body (Telugu)", "reported", "partially verified", "Crowd management: festival peaks")
F["cyclone_km_lakh"] = ev("AP-73", "Kilometres cancelled, Cyclone Arnab (est. revenue loss Rs 13.10 crore)", 10.73, "lakh km",
                          "Nov 2026", CYCLONE, "Report summary", "reported", "partially verified",
                          "Crowd management: disruption notifications")
F["cpm_benchmark"] = ev("AP-74", "Indicative mobile display CPM, India (premium programmatic Rs 200-400)", "Rs 120-180",
                        "Rs per 1,000 impressions", "2026", E4M, "Article body (agency estimates)", "reported",
                        "partially verified", "Upper bound check on eCPM assumptions (AS-12..14)",
                        "No authoritative India in-app eCPM is published; eCPM stays an assumption to be replaced by pilot data")

CITIES = [
    # key, name, census 2011 population, row type, tier, ridership intensity vs Visakhapatnam (assumption)
    ("vsp", "Visakhapatnam", 1728128, "City", "A", 1.00),
    ("vja", "Vijayawada", 1476931, "Aggl", "A", 0.90),
    ("tpt", "Tirupati", 461900, "Aggl", "A", 1.00),
    ("gnt", "Guntur", 670073, "CityOG", "B", 0.60),
    ("nlr", "Nellore", 558548, "Aggl", "B", 0.50),
    ("knl", "Kurnool", 484327, "Aggl", "B", 0.50),
    ("rjy", "Rajahmundry", 476873, "Aggl", "B", 0.50),
    ("kkd", "Kakinada", 443028, "Aggl", "B", 0.50),
    ("atp", "Anantapur", 340613, "Aggl", "C", 0.45),
    ("kdp", "Kadapa", 344893, "CityOG", "C", 0.45),
]
for i, (k, n, p, t, tier, fac) in enumerate(CITIES):
    ev(f"AP-{75 + i}", f"{n} population ({t})", p, "people", "Census 2011 (1 Mar 2011)", CITYPOP,
       f"Agglomerations & Cities table, row '{n}', 2011 column", "official", "partially verified",
       "City weight in advertising model", "Census read on a secondary site; 2011 data is dated")

# ---------------------------------------------------------------------------------------------
# 2. Assumptions (conservative, base, optimistic). All require pilot data or APSRTC approval.
# ---------------------------------------------------------------------------------------------
ASSUMPTIONS: list[dict] = []


def asm(id_, name, c, b, o, unit, rationale, status="Assumption: replace with pilot data"):
    ASSUMPTIONS.append(dict(id=id_, name=name, conservative=c, base=b, optimistic=o, unit=unit,
                            rationale=rationale, status=status))
    return {"conservative": c, "base": b, "optimistic": o}


A = {}
A["journeys_per_rider"] = asm("AS-01", "Journeys per unique rider per day", 2.0, 2.0, 2.0, "journeys",
                              "Commuter return trip; converts journeys (AP-09) into unique riders")
A["adoption_city"] = asm("AS-02", "App monthly users as share of unique daily riders, cities", 0.04, 0.08, 0.15, "share",
                         "No AP app-adoption data is published. Scenario range only")
A["adoption_rest_factor"] = asm("AS-03", "Adoption outside the 10 cities, relative to city adoption", 0.5, 0.5, 0.5, "x",
                                "Rural and inter-city riders use apps less; Stree Shakti riders need no ticket")
A["dau_mau"] = asm("AS-04", "Daily active users / monthly active users", 0.20, 0.25, 0.30, "share",
                   "Utility apps used on commuting days only")
A["imps_per_dau"] = asm("AS-05", "Ad impressions served per daily active user per day", 4, 6, 8, "impressions",
                        "2-3 sessions (tracking, ticket/pass, alerts) x 2-3 ad slots")
A["monetizable"] = asm("AS-06", "Share of impressions that can carry an ad", 0.60, 0.70, 0.80, "share",
                       "Excludes ad-free accessibility mode, emergency alerts, users who decline personalised ads")
A["fill"] = asm("AS-07", "Fill rate (share of monetisable impressions actually sold)", 0.40, 0.55, 0.70, "share",
                "Regional Telugu inventory; excluded categories reduce demand")
A["ecpm_A"] = asm("AS-08", "Effective CPM, Tier A cities (Visakhapatnam, Vijayawada, Tirupati)", 70, 100, 150, "Rs/1,000",
                  "Below the Rs 120-180 indicative national mobile display range (AP-74) in conservative and base")
A["ecpm_B"] = asm("AS-09", "Effective CPM, Tier B cities (Guntur, Nellore, Kurnool, Rajahmundry, Kakinada)", 50, 75, 110,
                  "Rs/1,000", "Smaller local advertiser base")
A["ecpm_C"] = asm("AS-10", "Effective CPM, Tier C cities and rest of State", 40, 60, 90, "Rs/1,000",
                  "Lowest demand; mostly network-filled")
A["spons_A"] = asm("AS-11", "Direct-sold sponsorship packages per Tier A city", 1, 2, 4, "packages/month",
                   "Station-linked offers, route sponsorship, alert sponsorship. Sold by our sales team")
A["spons_B"] = asm("AS-12", "Direct-sold sponsorship packages per Tier B city", 0, 1, 2, "packages/month", "As above")
A["spons_C"] = asm("AS-13", "Direct-sold sponsorship packages per Tier C city", 0, 1, 1, "packages/month", "As above")
A["spons_fee_A"] = asm("AS-14", "Monthly fee per sponsorship package, Tier A", 40000, 40000, 40000, "Rs/month",
                       "Proposal price; to be market-tested")
A["spons_fee_B"] = asm("AS-15", "Monthly fee per sponsorship package, Tier B", 20000, 20000, 20000, "Rs/month", "As above")
A["spons_fee_C"] = asm("AS-16", "Monthly fee per sponsorship package, Tier C", 15000, 15000, 15000, "Rs/month", "As above")
A["ad_var_cost"] = asm("AS-17", "Variable advertising cost (sales commission, ad server, moderation)", 0.20, 0.20, 0.20,
                       "share of gross", "12% sales commission + 8% ad-tech and creative moderation")
A["ad_fixed_cost"] = asm("AS-18", "Fixed advertising operations cost", 3000000, 3000000, 3000000, "Rs/year",
                         "Ad sales lead + ad operations executive, travel, brand-safety review")
A["paying_share"] = asm("AS-19", "Share of riders who still pay fares (not Stree Shakti)", 0.38, 0.38, 0.38, "share",
                        "1 - women's share 62% (AP-45)")
A["pass_conv"] = asm("AS-20", "Paying app users who buy a NEW monthly pass via the app", 0.005, 0.01, 0.02, "share",
                     "Visakhapatnam and Vijayawada only, where official general city passes exist")
A["pass_netnew"] = asm("AS-21", "Share of new pass buyers who are net-new riders (not switchers from tickets)", 0.20, 0.30, 0.40,
                       "share", "Only net-new riders count as incremental APSRTC revenue")
A["ramp_y1"] = asm("AS-22", "Year-1 ramp (share of steady state)", 0.5, 0.5, 0.5, "x", "Launch in 3 cities, then statewide")
A["cac"] = asm("AS-23", "Marketing cost per acquired monthly user", 60, 40, 30, "Rs/user",
               "Unsupported by AP data; pilot to measure. Campus and station QR channels are cheapest")
A["churn"] = asm("AS-24", "Annual user churn to replace (years 2-3)", 0.40, 0.40, 0.40, "share", "Utility-app churn")
A["host_fixed"] = asm("AS-25", "Hosting fixed cost", 600000, 600000, 600000, "Rs/year", "Cloud, monitoring, backups, DR")
A["host_per_mau"] = asm("AS-26", "Hosting variable cost", 0.75, 0.75, 0.75, "Rs per MAU per month", "Compute, storage, maps, SMS/push")
A["maint_team"] = asm("AS-27", "Maintenance engineering (2 engineers)", 2400000, 2400000, 2400000, "Rs/year",
                      "Security patches, OS updates, UTS/OPRS interface changes")
A["support_team"] = asm("AS-28", "Customer support (2 Telugu/English agents)", 720000, 720000, 720000, "Rs/year", "In-app chat and email")
A["sponsor_gateway"] = asm("AS-29", "Gateway/collection cost on direct-sold ad receipts", 0.02, 0.02, 0.02, "share",
                           "Card/net-banking collection from advertisers")
A["corp_tax"] = asm("AS-30", "Corporate income tax on positive profit", 0.2517, 0.2517, 0.2517, "share",
                    "Section 115BAA effective rate incl. surcharge and cess", "Statutory rate; confirm with tax adviser")

BUILD = [
    # role, people, hours each, rate Rs/hour
    ("Solution architect", 1, 640, 3000),
    ("Project manager", 1, 1040, 2000),
    ("Backend engineers", 2, 1040, 1800),
    ("Mobile engineers (Android/iOS)", 2, 1040, 1800),
    ("Web dashboard engineer", 1, 880, 1500),
    ("Integration engineer (UTS/ePOS, OPRS, PAAS)", 1, 800, 2000),
    ("Data and analytics engineer", 1, 640, 2000),
    ("DevOps / cloud engineer", 1, 520, 1800),
    ("UX/UI designer", 1, 520, 1500),
    ("QA engineers", 2, 800, 1000),
    ("Technical writer (documentation)", 1, 240, 1000),
    ("Telugu localisation", 1, 200, 800),
]
BUILD_LUMP = [
    ("Security audit (CERT-In empanelled VAPT)", 600000),
    ("Infrastructure set-up (one-time)", 500000),
    ("Training: train-the-trainer in 27 districts @ Rs 25,000", 27 * 25000),
    ("Initial support: 3 months hypercare @ Rs 4 lakh", 3 * 400000),
]
RISK = 0.15
MARGIN = 0.20
GST = 0.18
SALES_COST = 800000  # bid preparation, demos, travel (company cost, not billed)


# ---------------------------------------------------------------------------------------------
# 3. Calculations
# ---------------------------------------------------------------------------------------------
def r(x):
    return round(x, 6)


anchor = F["vizag_pax_now"] / CITIES[0][2]  # journeys per resident per day in Visakhapatnam (AP-67 / AP-75)
tier_ecpm = {"A": "ecpm_A", "B": "ecpm_B", "C": "ecpm_C"}
tier_sp = {"A": ("spons_A", "spons_fee_A"), "B": ("spons_B", "spons_fee_B"), "C": ("spons_C", "spons_fee_C")}

cities_out = []
city_journeys_total = 0.0
for k, name, pop, rowtype, tier, fac in CITIES:
    j = pop * anchor * fac
    city_journeys_total += j
    cities_out.append(dict(key=k, name=name, population=pop, rowtype=rowtype, tier=tier, intensity=fac, journeys=j))
rest_journeys = F["pax_day_ytd"] - city_journeys_total


def funnel(journeys, adoption, s, ecpm):
    riders = journeys / A["journeys_per_rider"][s]
    mau = riders * adoption
    dau = mau * A["dau_mau"][s]
    imps_m = dau * A["imps_per_dau"][s] * 30
    monet = imps_m * A["monetizable"][s] * A["fill"][s]
    prog_m = monet / 1000 * ecpm
    return dict(riders=riders, mau=mau, dau=dau, imps_month=imps_m, monetized_month=monet, programmatic_month=prog_m)


ad = {}
for s in SCENARIOS:
    rows = []
    for c in cities_out:
        f = funnel(c["journeys"], A["adoption_city"][s], s, A[tier_ecpm[c["tier"]]][s])
        n, fee = tier_sp[c["tier"]]
        sp_m = A[n][s] * A[fee][s]
        gross_m = f["programmatic_month"] + sp_m
        rows.append(dict(key=c["key"], name=c["name"], tier=c["tier"], **f, ecpm=A[tier_ecpm[c["tier"]]][s],
                         sponsorship_month=sp_m, gross_month=gross_m, gross_year=gross_m * 12))
    f = funnel(rest_journeys, A["adoption_city"][s] * A["adoption_rest_factor"][s], s, A["ecpm_C"][s])
    rows.append(dict(key="rest", name="Rest of Andhra Pradesh (inter-city and rural)", tier="C", **f, ecpm=A["ecpm_C"][s],
                     sponsorship_month=0.0, gross_month=f["programmatic_month"], gross_year=f["programmatic_month"] * 12))
    gross_y = sum(x["gross_year"] for x in rows)
    spons_y = sum(x["sponsorship_month"] for x in rows) * 12
    opex_y = gross_y * A["ad_var_cost"][s] + A["ad_fixed_cost"][s]
    net_y = gross_y - opex_y
    mau = sum(x["mau"] for x in rows)
    shares = {}
    for p in (0.20, 0.25, 0.30):
        g_ap = gross_y * p
        n_ap = max(net_y, 0) * p
        shares[f"{int(p * 100)}"] = dict(
            gross_basis=dict(apsrtc=g_ap, company=gross_y - g_ap - opex_y),
            net_basis=dict(apsrtc=n_ap, company=net_y - n_ap))
    ad[s] = dict(rows=rows, gross_year=gross_y, gross_month=gross_y / 12, sponsorship_year=spons_y, opex_year=opex_y,
                 net_year=net_y, net_month=net_y / 12, mau=mau, dau=sum(x["dau"] for x in rows),
                 monetized_month=sum(x["monetized_month"] for x in rows), shares=shares)

passes = {}
for s in SCENARIOS:
    mau_pass_cities = sum(x["mau"] for x in ad[s]["rows"] if x["key"] in ("vsp", "vja"))
    subs = mau_pass_cities * A["paying_share"][s] * A["pass_conv"][s]
    gross_y = subs * F["pass_gbt_ord"] * 12
    incr_y = gross_y * A["pass_netnew"][s]
    passes[s] = dict(mau_pass_cities=mau_pass_cities, new_subscribers=subs, app_pass_sales_year=gross_y,
                     incremental_year=incr_y, switcher_sales_year=gross_y - incr_y)

labour = [dict(role=a, people=b, hours=b * c, rate=d, cost=b * c * d) for a, b, c, d in BUILD]
labour_total = sum(x["cost"] for x in labour)
lump_total = sum(v for _, v in BUILD_LUMP)
direct = labour_total + lump_total
risk = direct * RISK
cost_plus_risk = direct + risk
margin = cost_plus_risk * MARGIN
price_ex_gst = cost_plus_risk + margin
gst = price_ex_gst * GST
price_inc_gst = price_ex_gst + gst
build = dict(labour=labour, lump=[dict(item=a, cost=b) for a, b in BUILD_LUMP], labour_total=labour_total,
             lump_total=lump_total, direct=direct, risk_rate=RISK, risk=risk, margin_rate=MARGIN, margin=margin,
             price_ex_gst=price_ex_gst, gst_rate=GST, gst=gst, price_inc_gst=price_inc_gst,
             hours=sum(x["hours"] for x in labour), sales_cost=SALES_COST)

company = {}
for s in SCENARIOS:
    a = ad[s]
    ramp = [A["ramp_y1"][s], 1.0, 1.0]
    years = []
    for y, rf in enumerate(ramp, start=1):
        gross = a["gross_year"] * rf
        ad_opex = gross * A["ad_var_cost"][s] + A["ad_fixed_cost"][s]
        ap_share = gross * 0.25  # recommended structure: 25% of gross collections
        co_ad_rev = gross - ap_share
        mau = a["mau"] * rf
        if y == 1:
            mkt = mau * A["cac"][s]  # acquire the year-1 user base
        else:  # replace churned users, plus acquire growth from last year's level
            mkt = (a["mau"] * A["churn"][s] + max(a["mau"] - a["mau"] * ramp[y - 2], 0)) * A["cac"][s]
        host = A["host_fixed"][s] + mau * A["host_per_mau"][s] * 12
        maint = A["maint_team"][s] if y > 1 else 0.0  # year 1 covered by hypercare + warranty in the build price
        support = A["support_team"][s]
        gw = a["sponsorship_year"] * rf * A["sponsor_gateway"][s]
        one_time_rev = price_ex_gst if y == 1 else 0.0
        one_time_cost = (direct + SALES_COST) if y == 1 else 0.0
        revenue = one_time_rev + co_ad_rev
        costs = one_time_cost + ad_opex + mkt + host + maint + support + gw
        pbt = revenue - costs
        tax = max(pbt, 0) * A["corp_tax"][s]
        years.append(dict(year=y, ramp=rf, contract_revenue=one_time_rev, ad_revenue_company=co_ad_rev, apsrtc_ad_share=ap_share,
                          gross_ad=gross, revenue=revenue, build_cost=one_time_cost, ad_opex=ad_opex, marketing=mkt,
                          hosting=host, maintenance=maint, support=support, gateway=gw, costs=costs, profit_before_tax=pbt,
                          tax=tax, profit_after_tax=pbt - tax))
        # Option B (recommended): APSRTC pays a fixed annual operations & maintenance (O&M) fee at cost + margin.
        om_fee = (host + maint + support) * (1 + MARGIN)
        pbt_b = pbt + om_fee
        tax_b = max(pbt_b, 0) * A["corp_tax"][s]
        years[-1].update(om_fee=om_fee, profit_before_tax_b=pbt_b, tax_b=tax_b, profit_after_tax_b=pbt_b - tax_b)
    tot = {k: sum(y[k] for y in years) for k in years[0] if k not in ("year", "ramp")}
    ap_net = (tot["apsrtc_ad_share"] + passes[s]["incremental_year"] * (A["ramp_y1"][s] + 2)
              - price_inc_gst - tot["om_fee"])
    km_3y = F["km_day_ytd_lakh"] * LAKH * 365 * 3
    tot["apsrtc_3y_net"] = ap_net
    tot["apsrtc_breakeven_epk_paise"] = (-ap_net / km_3y * 100) if ap_net < 0 else 0.0
    # Running economics without the one-time contract (steady state, year 2)
    y2 = years[1]
    run_cost = y2["ad_opex"] + y2["marketing"] + y2["hosting"] + y2["maintenance"] + y2["support"] + y2["gateway"]
    company[s] = dict(years=years, total=tot, steady_running_cost=run_cost,
                      steady_operating_result=y2["ad_revenue_company"] - run_cost)

# Recurring platform costs shown separately (no per-bus fee): base scenario, steady state
recurring = {s: dict(hosting=company[s]["years"][1]["hosting"], maintenance=A["maint_team"][s], support=A["support_team"][s],
                     ad_operations=company[s]["years"][1]["ad_opex"], marketing=company[s]["years"][1]["marketing"])
             for s in SCENARIOS}

# Stree Shakti decomposition (items A-F)
months_launch_to_aug26 = 12.5  # 15 Aug 2025 to 31 Aug 2026
ss = dict(
    A_value_free_journeys_cr=F["ss_value_cr"],
    B_fares_previously_paid_cr=F["ss_value_cr"] * F["ss_women_day_pre"] / F["ss_women_day"],
    B_method="Value of free journeys (AP-37) x pre-scheme women riders (AP-35) / current women riders (AP-34). Illustrative: "
             "assumes equal average fare per trip; requires APSRTC trip data",
    C_entitlement_runrate_year_cr=F["ss_reimb_month_cr"] * 12,
    C_entitlement_to_aug26_cr=F["ss_reimb_month_cr"] * months_launch_to_aug26,
    D_released_to_aug26_cr=F["ss_released_cr"],
    D_vs_C_gap_cr=F["ss_reimb_month_cr"] * months_launch_to_aug26 - F["ss_released_cr"],
    E_outstanding="Not officially documented. Unions asked (Jul 2026) for Rs 350 crore/month for Stree Shakti and other concessions",
    F_additional_costs="Not published. Indicators: occupancy 67.80% (FY25) to 84.83% (FY27 YTD); 180 extra buses sought in Visakhapatnam",
    budget_be_2627_cr=F["ss_be_2627_cr"],
    budget_gap_vs_runrate_cr=F["ss_reimb_month_cr"] * 12 - F["ss_be_2627_cr"],
    first_year_reported_cr=F["ss_first_year_cr"],
    months_launch_to_aug26=months_launch_to_aug26,
)

current = dict(
    earnings_fy26_cr=F["earn_day_fy26_lakh"] * LAKH * 365 / CRORE,
    earnings_ytd_annualised_cr=F["earn_day_ytd_lakh"] * LAKH * 365 / CRORE,
    earnings_fy26_month_cr=F["earn_day_fy26_lakh"] * LAKH * 30 / CRORE,
    pl_fy26_to_feb_cr=F["pl_fy26_to_feb_cr"],
    cost_gap_ps_jun26=F["cpk_jun26_ps"] - F["gepk_jun26_ps"],
    pax_growth_fy25_to_ytd=F["pax_day_ytd"] / F["pax_day_fy25"] - 1,
    or_change_pts=F["or_ytd"] - F["or_fy25"],
)

incremental = {s: dict(ticketing=0.0, passes=passes[s]["incremental_year"], advertising_apsrtc=ad[s]["shares"]["25"]["gross_basis"]["apsrtc"],
                       advertising_gross=ad[s]["gross_year"], commercial=0.0, distribution=0.0)
               for s in SCENARIOS}
for s in SCENARIOS:
    incremental[s]["total_apsrtc_year"] = incremental[s]["passes"] + incremental[s]["advertising_apsrtc"]
    incremental[s]["total_apsrtc_month"] = incremental[s]["total_apsrtc_year"] / 12
    incremental[s]["share_of_fy26_earnings"] = incremental[s]["total_apsrtc_year"] / (current["earnings_fy26_cr"] * CRORE)

# Break-even: monthly users at which the company's 75% ad share covers steady running costs (base unit economics)
be = {}
for s in SCENARIOS:
    a = ad[s]
    rev_per_mau = a["gross_year"] / a["mau"]  # includes fixed sponsorship; conservative linearisation below uses programmatic only
    prog_per_mau = (a["gross_year"] - a["sponsorship_year"]) / a["mau"]
    var_per_mau = prog_per_mau * (0.75 - A["ad_var_cost"][s]) - A["host_per_mau"][s] * 12 - A["churn"][s] * A["cac"][s]
    fixed = (A["ad_fixed_cost"][s] + A["host_fixed"][s] + A["maint_team"][s] + A["support_team"][s]
             - a["sponsorship_year"] * (0.75 - A["ad_var_cost"][s] - A["sponsor_gateway"][s]))
    be[s] = dict(contribution_per_mau=var_per_mau, fixed=fixed,
                 breakeven_mau=(fixed / var_per_mau) if var_per_mau > 0 else None, modelled_mau=a["mau"])

model = dict(
    generated="2026-12-07",
    units="Rupees unless a key ends in _cr (Rs crore) or _lakh (Rs lakh)",
    facts=F, evidence=EVIDENCE, assumptions=ASSUMPTIONS,
    city_anchor_journeys_per_resident=anchor, city_journeys_total=city_journeys_total, rest_journeys=rest_journeys,
    cities=cities_out, advertising=ad, passes=passes, build=build, company=company, recurring=recurring,
    stree_shakti=ss, current=current, incremental=incremental, breakeven=be,
    epk_sensitivity=dict(km_year=F["km_day_ytd_lakh"] * LAKH * 365,
                         per_paise_year_cr=F["km_day_ytd_lakh"] * LAKH * 365 * 0.01 / CRORE,
                         note="Illustrative sensitivity only. Not counted in any total and not a forecast"),
    recommended_share=dict(rate=0.25, basis="gross advertising collections",
                           reason="Protects APSRTC from cost allocation disputes; auditable from ad-server and invoice records"),
)


def _round(o):
    if isinstance(o, float):
        return r(o)
    if isinstance(o, dict):
        return {k: _round(v) for k, v in o.items()}
    if isinstance(o, list):
        return [_round(v) for v in o]
    return o


if __name__ == "__main__":
    OUT.write_text(json.dumps(_round(model), indent=1, ensure_ascii=False), encoding="utf-8")
    for s in SCENARIOS:
        a = ad[s]
        print(f"{s:12s} MAU {a['mau']:>10,.0f} DAU {a['dau']:>8,.0f} gross/yr Rs {a['gross_year'] / LAKH:8.2f} L "
              f"net Rs {a['net_year'] / LAKH:8.2f} L  APSRTC25%gross {a['shares']['25']['gross_basis']['apsrtc'] / LAKH:6.2f} L "
              f"pass incr {passes[s]['incremental_year'] / LAKH:5.2f} L  3yr PAT {company[s]['total']['profit_after_tax'] / LAKH:8.2f} L "
              f"BE MAU {be[s]['breakeven_mau']}")
        t = company[s]["total"]
        print(f"   optB 3yr PAT {t['profit_after_tax_b'] / LAKH:8.2f} L  O&M 3yr {t['om_fee'] / LAKH:7.2f} L  "
              f"APSRTC 3y net {t['apsrtc_3y_net'] / LAKH:8.2f} L  BE EPK {t['apsrtc_breakeven_epk_paise']:.3f} paise")
    print("city journeys", round(city_journeys_total), "rest", round(rest_journeys), "anchor", anchor)
    print("build direct", direct, "price ex gst", price_ex_gst, "inc", price_inc_gst, "hours", build["hours"])
    print("SS", {k: v for k, v in ss.items() if isinstance(v, (int, float))})
    print("current", current)
    print("evidence rows", len(EVIDENCE), "assumptions", len(ASSUMPTIONS))
