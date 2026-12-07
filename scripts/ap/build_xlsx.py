"""
Build docs/andhra-pradesh-financial-model.xlsx: formula-driven, with Inputs and Assumptions sheets.
Every calculated cell is an Excel formula that refers back to Inputs/Assumptions. After writing, the
workbook is recalculated in Microsoft Excel (COM) and every key result is checked against
docs/andhra-pradesh-model.json (produced by scripts/ap/model.py). Any mismatch fails the build.

Run: python scripts/ap/build_xlsx.py
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

sys.path.insert(0, str(Path(__file__).resolve().parent))
import model as M  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs" / "andhra-pradesh-financial-model.xlsx"
J = json.loads((ROOT / "docs" / "andhra-pradesh-model.json").read_text(encoding="utf-8"))

SC = M.SCENARIOS
SCOL = {"conservative": "C", "base": "D", "optimistic": "E"}
HEAD = PatternFill("solid", fgColor="14181D")
HFONT = Font(bold=True, color="F4B544")
INPUT_FILL = PatternFill("solid", fgColor="FFF4D6")
CALC_FILL = PatternFill("solid", fgColor="E8F5EF")
THIN = Border(bottom=Side(style="thin", color="CCCCCC"))
RS = '#,##0'
RS2 = '#,##0.00'
PCT = '0.0%'

wb = Workbook()


def sheet(name, widths):
    ws = wb.create_sheet(name)
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    return ws


def header(ws, row, values):
    for i, v in enumerate(values, start=1):
        c = ws.cell(row=row, column=i, value=v)
        c.fill, c.font = HEAD, HFONT
        c.alignment = Alignment(wrap_text=True, vertical="center")


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=14)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, color="666666")


def put(ws, ref, value, fmt=None, kind=None):
    c = ws[ref]
    c.value = value
    if fmt:
        c.number_format = fmt
    if kind == "in":
        c.fill = INPUT_FILL
    elif kind == "calc":
        c.fill = CALC_FILL
    return c


# --------------------------------------------------------------------------- README
ws = wb.active
ws.title = "README"
ws.column_dimensions["A"].width = 120
lines = [
    "Andhra Pradesh: APSRTC digital platform financial model (Transit proposal)",
    "Generated 2026-12-07 by scripts/ap/build_xlsx.py from scripts/ap/model.py. Do not edit numbers here: change model.py and rebuild.",
    "",
    "Colour key: yellow = input (official fact or assumption); green = formula. Every green cell is a live Excel formula.",
    "Units: rupees (Rs) unless the column says Rs lakh or Rs crore. 1 lakh = 1,00,000; 1 crore = 1,00,00,000.",
    "",
    "Sheets",
    "Inputs: official and reported facts (AP-xx), each with source, period and verification (full register: docs/andhra-pradesh-financial-evidence-register.md).",
    "Assumptions: AS-xx scenario inputs (conservative / base / optimistic). None is an official figure. All need pilot data or APSRTC approval.",
    "Cities: city weights. Ridership intensity is anchored on the only city figure found (Visakhapatnam, AP-67).",
    "Advertising: city-wise funnel for each scenario: riders > app users > impressions > monetised > revenue.",
    "RevenueShare: 20 / 25 / 30% shares on GROSS collections and on NET proceeds, side by side.",
    "Passes: incremental pass revenue. Only net-new riders count; switchers from tickets are shown but not counted.",
    "StreeShakti: items A to F, kept separate. Value of free journeys is NOT treated as APSRTC's loss.",
    "CurrentVsIncremental: verified current position next to incremental opportunity.",
    "Investment: one-time development price built from hours x rates + lump sums + risk + margin; GST shown separately.",
    "CompanyPL: our company's revenue, every cost, tax and profit for 3 years, Option A (we fund running costs) and Option B (fixed annual O&M fee).",
    "",
    "No per-bus fee exists anywhere in this model.",
]
for i, t in enumerate(lines, start=1):
    ws.cell(row=i, column=1, value=t)
ws["A1"].font = Font(bold=True, size=14)

# --------------------------------------------------------------------------- Inputs
wi = sheet("Inputs", [8, 62, 16, 22, 34, 14, 18, 60])
title(wi, "Inputs: official and reported facts", "Yellow values are inputs. Text facts appear in the evidence register only.")
header(wi, 4, ["ID", "Metric", "Value", "Unit", "Period", "Class", "Verification", "Source"])
FCELL = {}
# Each M.F entry was created by exactly one ev() call, in order, so evidence row i is fact key i.
fact_keys = list(M.F.keys())
row = 5
for idx, e in enumerate(M.EVIDENCE):
    wi.cell(row=row, column=1, value=e["id"])
    wi.cell(row=row, column=2, value=e["metric"])
    c = wi.cell(row=row, column=3, value=e["value"])
    if isinstance(e["value"], (int, float)):
        c.fill = INPUT_FILL
        c.number_format = RS2 if isinstance(e["value"], float) and e["value"] % 1 else RS
    wi.cell(row=row, column=4, value=e["unit"])
    wi.cell(row=row, column=5, value=e["period"])
    wi.cell(row=row, column=6, value=e["classification"])
    wi.cell(row=row, column=7, value=e["verification"])
    wi.cell(row=row, column=8, value=f"{e['source']} | {e['location']}")
    if idx < len(fact_keys):
        FCELL[fact_keys[idx]] = f"Inputs!$C${row}"
    row += 1
CITY_POP = {}
for i, cdef in enumerate(M.CITIES):
    CITY_POP[cdef[0]] = f"Inputs!$C${5 + len(fact_keys) + i}"

# --------------------------------------------------------------------------- Assumptions
wa = sheet("Assumptions", [8, 70, 14, 14, 14, 18, 70, 36])
title(wa, "Assumptions (scenario inputs)", "Not official figures. Replace with pilot data or APSRTC-approved values.")
header(wa, 4, ["ID", "Assumption", "Conservative", "Base", "Optimistic", "Unit", "Rationale", "Status"])
ACELL = {}
akeys = list(M.A.keys())
for i, a in enumerate(M.ASSUMPTIONS):
    r = 5 + i
    wa.cell(row=r, column=1, value=a["id"])
    wa.cell(row=r, column=2, value=a["name"])
    for s in SC:
        c = wa[f"{SCOL[s]}{r}"]
        c.value = a[s]
        c.fill = INPUT_FILL
        c.number_format = PCT if a["unit"] in ("share", "share of gross") else RS2
    wa.cell(row=r, column=6, value=a["unit"])
    wa.cell(row=r, column=7, value=a["rationale"])
    wa.cell(row=r, column=8, value=a["status"])
    ACELL[akeys[i]] = {s: f"Assumptions!${SCOL[s]}${r}" for s in SC}
r0 = 6 + len(M.ASSUMPTIONS)
wa.cell(row=r0, column=2, value="Commercial parameters").font = Font(bold=True)
PARAM = {}
for j, (k, v, lab) in enumerate([("risk", M.RISK, "Delivery-risk contingency on direct cost"),
                                  ("margin", M.MARGIN, "Commercial margin (also applied to O&M fee, Option B)"),
                                  ("gst", M.GST, "GST on the contract price (shown separately)"),
                                  ("sales", M.SALES_COST, "Sales and bid cost (company cost, not billed)"),
                                  ("months_ss", J["stree_shakti"]["months_launch_to_aug26"], "Months, 15 Aug 2025 to 31 Aug 2026")]):
    rr = r0 + 1 + j
    wa.cell(row=rr, column=2, value=lab)
    c = wa.cell(row=rr, column=4, value=v)
    c.fill = INPUT_FILL
    c.number_format = PCT if v < 1 else RS2
    PARAM[k] = f"Assumptions!$D${rr}"

# --------------------------------------------------------------------------- Cities
wc = sheet("Cities", [30, 8, 10, 16, 14, 18])
title(wc, "Cities: weights and ridership", "Daily journeys = population x anchor x relative intensity (intensity is an assumption).")
put(wc, "A3", "Anchor: Visakhapatnam journeys per resident per day (AP-67 / AP-75)")
put(wc, "D3", f"={FCELL['vizag_pax_now']}/{CITY_POP['vsp']}", "0.0000", "calc")
header(wc, 5, ["City", "Tier", "Census type", "Population 2011", "Intensity (x)", "Daily journeys (est.)"])
CJ = {}
for i, (k, name, pop, rt, tier, fac) in enumerate(M.CITIES):
    r = 6 + i
    wc.cell(row=r, column=1, value=name)
    wc.cell(row=r, column=2, value=tier)
    wc.cell(row=r, column=3, value=rt)
    put(wc, f"D{r}", f"={CITY_POP[k]}", RS, "calc")
    put(wc, f"E{r}", fac, "0.00", "in")
    put(wc, f"F{r}", f"=D{r}*$D$3*E{r}", RS, "calc")
    CJ[k] = f"Cities!$F${r}"
rt_ = 6 + len(M.CITIES)
wc.cell(row=rt_, column=1, value="Total, 10 cities")
put(wc, f"F{rt_}", f"=SUM(F6:F{rt_ - 1})", RS, "calc")
wc.cell(row=rt_ + 1, column=1, value="Rest of Andhra Pradesh = statewide (AP-09) minus 10 cities")
put(wc, f"F{rt_ + 1}", f"={FCELL['pax_day_ytd']}-F{rt_}", RS, "calc")
CJ["rest"] = f"Cities!$F${rt_ + 1}"
CJ_TOTAL = f"Cities!$F${rt_}"

# --------------------------------------------------------------------------- Advertising
wd = sheet("Advertising", [40, 6] + [14] * 18)
title(wd, "Advertising: city-wise funnel and revenue",
      "Monthly revenue = monetised impressions / 1,000 x effective CPM. Plus direct-sold sponsorship packages.")
cols = ["City", "Tier", "Daily journeys", "Unique riders", "Adoption", "MAU", "DAU/MAU", "DAU", "Imps/DAU/day",
        "Impressions/month", "Monetisable", "Fill rate", "Monetised imps/month", "eCPM (Rs)", "Programmatic Rs/month",
        "Packages", "Fee Rs/month", "Sponsorship Rs/month", "Gross Rs/month", "Gross Rs/year"]
AD = {}
r = 4
tier_ecpm = {"A": "ecpm_A", "B": "ecpm_B", "C": "ecpm_C"}
tier_sp = {"A": ("spons_A", "spons_fee_A"), "B": ("spons_B", "spons_fee_B"), "C": ("spons_C", "spons_fee_C")}
for s in SC:
    a = lambda k: ACELL[k][s]  # noqa: E731
    wd.cell(row=r, column=1, value=f"Scenario: {s.upper()}").font = Font(bold=True, size=12)
    r += 1
    header(wd, r, cols)
    r += 1
    first = r
    rows = [(k, name, tier) for k, name, _, _, tier, _ in M.CITIES] + [("rest", "Rest of Andhra Pradesh", "C")]
    rowref = {}
    for k, name, tier in rows:
        wd.cell(row=r, column=1, value=name)
        wd.cell(row=r, column=2, value=tier)
        put(wd, f"C{r}", f"={CJ[k]}", RS, "calc")
        put(wd, f"D{r}", f"=C{r}/{a('journeys_per_rider')}", RS, "calc")
        adopt = f"={a('adoption_city')}" if k != "rest" else f"={a('adoption_city')}*{a('adoption_rest_factor')}"
        put(wd, f"E{r}", adopt, PCT, "calc")
        put(wd, f"F{r}", f"=D{r}*E{r}", RS, "calc")
        put(wd, f"G{r}", f"={a('dau_mau')}", PCT, "calc")
        put(wd, f"H{r}", f"=F{r}*G{r}", RS, "calc")
        put(wd, f"I{r}", f"={a('imps_per_dau')}", RS, "calc")
        put(wd, f"J{r}", f"=H{r}*I{r}*30", RS, "calc")
        put(wd, f"K{r}", f"={a('monetizable')}", PCT, "calc")
        put(wd, f"L{r}", f"={a('fill')}", PCT, "calc")
        put(wd, f"M{r}", f"=J{r}*K{r}*L{r}", RS, "calc")
        put(wd, f"N{r}", f"={a(tier_ecpm[tier])}", RS, "calc")
        put(wd, f"O{r}", f"=M{r}/1000*N{r}", RS, "calc")
        if k == "rest":
            put(wd, f"P{r}", 0, RS, "in")
            put(wd, f"Q{r}", 0, RS, "in")
        else:
            n, fee = tier_sp[tier]
            put(wd, f"P{r}", f"={a(n)}", RS, "calc")
            put(wd, f"Q{r}", f"={a(fee)}", RS, "calc")
        put(wd, f"R{r}", f"=P{r}*Q{r}", RS, "calc")
        put(wd, f"S{r}", f"=O{r}+R{r}", RS, "calc")
        put(wd, f"T{r}", f"=S{r}*12", RS, "calc")
        rowref[k] = r
        r += 1
    last = r - 1
    wd.cell(row=r, column=1, value="Total").font = Font(bold=True)
    for col in "FHJMORST":
        put(wd, f"{col}{r}", f"=SUM({col}{first}:{col}{last})", RS, "calc")
    tot = r
    r += 1
    wd.cell(row=r, column=1, value="Advertising operating expenses Rs/year (variable % x gross + fixed)")
    put(wd, f"T{r}", f"=T{tot}*{a('ad_var_cost')}+{a('ad_fixed_cost')}", RS, "calc")
    opex = r
    r += 1
    wd.cell(row=r, column=1, value="Net advertising proceeds Rs/year")
    put(wd, f"T{r}", f"=T{tot}-T{opex}", RS, "calc")
    net = r
    r += 1
    wd.cell(row=r, column=1, value="Net advertising proceeds Rs/month")
    put(wd, f"T{r}", f"=T{net}/12", RS, "calc")
    AD[s] = dict(total=tot, opex=opex, net=net, rows=rowref, gross=f"Advertising!$T${tot}", opex_ref=f"Advertising!$T${opex}",
                 net_ref=f"Advertising!$T${net}", mau=f"Advertising!$F${tot}", spons=f"Advertising!$R${tot}")
    r += 3

# --------------------------------------------------------------------------- RevenueShare
wr = sheet("RevenueShare", [44, 16, 16, 16, 16, 16, 16])
title(wr, "Revenue share with APSRTC / Government",
      "Gross basis: share of gross collections before any cost. Net basis: share of proceeds after advertising expenses (floored at zero).")
r = 4
RSH = {}
for s in SC:
    wr.cell(row=r, column=1, value=f"Scenario: {s.upper()}").font = Font(bold=True)
    r += 1
    header(wr, r, ["Rs per year", "20% gross", "25% gross", "30% gross", "20% net", "25% net", "30% net"])
    r += 1
    labels = ["Gross advertising collections", "Advertising expenses", "Net distributable proceeds", "APSRTC / Government share",
              "Our company's share (after advertising expenses)"]
    base_r = r
    for i, lab in enumerate(labels):
        wr.cell(row=r + i, column=1, value=lab)
    for j, p in enumerate((0.20, 0.25, 0.30)):
        for basis, col in (("gross", get_column_letter(2 + j)), ("net", get_column_letter(5 + j))):
            put(wr, f"{col}{base_r}", f"={AD[s]['gross']}", RS, "calc")
            put(wr, f"{col}{base_r + 1}", f"={AD[s]['opex_ref']}", RS, "calc")
            put(wr, f"{col}{base_r + 2}", f"={col}{base_r}-{col}{base_r + 1}", RS, "calc")
            if basis == "gross":
                put(wr, f"{col}{base_r + 3}", f"={col}{base_r}*{p}", RS, "calc")
                put(wr, f"{col}{base_r + 4}", f"={col}{base_r}-{col}{base_r + 3}-{col}{base_r + 1}", RS, "calc")
            else:
                put(wr, f"{col}{base_r + 3}", f"=MAX({col}{base_r + 2},0)*{p}", RS, "calc")
                put(wr, f"{col}{base_r + 4}", f"={col}{base_r + 2}-{col}{base_r + 3}", RS, "calc")
            RSH[(s, int(p * 100), basis)] = (f"RevenueShare!${col}${base_r + 3}", f"RevenueShare!${col}${base_r + 4}")
    r += len(labels) + 2
wr.cell(row=r, column=1, value="Recommendation: 25% of GROSS collections. APSRTC's share cannot be reduced by our cost allocation, "
                               "and it is auditable from ad-server logs and invoices.").font = Font(bold=True)

# --------------------------------------------------------------------------- Passes
wp = sheet("Passes", [70, 16, 16, 16])
title(wp, "Bus passes: existing vs incremental", "Current subscribers and pass revenue are NOT published: Requires confirmation from APSRTC.")
header(wp, 4, ["Rs per year unless stated", "Conservative", "Base", "Optimistic"])
plabels = ["App MAU in Visakhapatnam + Vijayawada (official general city passes exist there)",
           "Share of riders who still pay fares (AS-19)", "Conversion to a new monthly pass (AS-20)",
           "New monthly pass subscribers via app", "Monthly GBT City Ordinary price (AP-51)",
           "Pass sales through the app per year (NOT all incremental)", "Net-new rider share (AS-21)",
           "Incremental pass revenue to APSRTC per year (counted)", "Switcher sales (existing customers going digital: NOT counted)"]
for i, lab in enumerate(plabels):
    wp.cell(row=5 + i, column=1, value=lab)
PS = {}
for j, s in enumerate(SC):
    col = get_column_letter(2 + j)
    rr = AD[s]["rows"]
    put(wp, f"{col}5", f"=Advertising!F{rr['vsp']}+Advertising!F{rr['vja']}", RS, "calc")
    put(wp, f"{col}6", f"={ACELL['paying_share'][s]}", PCT, "calc")
    put(wp, f"{col}7", f"={ACELL['pass_conv'][s]}", PCT, "calc")
    put(wp, f"{col}8", f"={col}5*{col}6*{col}7", RS2, "calc")
    put(wp, f"{col}9", f"={FCELL['pass_gbt_ord']}", RS, "calc")
    put(wp, f"{col}10", f"={col}8*{col}9*12", RS, "calc")
    put(wp, f"{col}11", f"={ACELL['pass_netnew'][s]}", PCT, "calc")
    put(wp, f"{col}12", f"={col}10*{col}11", RS, "calc")
    put(wp, f"{col}13", f"={col}10-{col}12", RS, "calc")
    PS[s] = f"Passes!${col}$12"

# --------------------------------------------------------------------------- Stree Shakti
wsx = sheet("StreeShakti", [80, 18, 60])
title(wsx, "Stree Shakti: items A to F kept separate", "Rs crore. Reported figures; official amounts require confirmation from APSRTC and the Finance Department.")
header(wsx, 4, ["Item", "Rs crore", "Basis"])
ss_rows = [
    ("A. Value of free journeys (travel cost saved by women, cumulative to Oct 2026)", f"={FCELL['ss_value_cr']}", "AP-37 (reported, CM)"),
    ("B. Fares that would otherwise have been paid (illustrative)", f"={FCELL['ss_value_cr']}*{FCELL['ss_women_day_pre']}/{FCELL['ss_women_day']}",
     "A x pre-scheme women riders / current women riders (AP-35, AP-34)"),
    ("C. Reimbursement payable, run-rate per year", f"={FCELL['ss_reimb_month_cr']}*12", "Rs 160 crore/month (AP-38) x 12"),
    ("C. Reimbursement payable at that run-rate, launch to Aug 2026", f"={FCELL['ss_reimb_month_cr']}*{PARAM['months_ss']}", "x 12.5 months"),
    ("D. Reimbursement actually released, to Aug 2026", f"={FCELL['ss_released_cr']}", "AP-39 (Transport Minister, reported)"),
    ("C minus D (negative = released exceeds the run-rate estimate)", "=B8-B9", "Does not reconcile with AP-40 (Rs 3,095 crore first year)"),
    ("E. Outstanding reimbursement", "Not officially documented", "Unions asked for Rs 350 crore/month incl. other concessions (AP-43)"),
    ("F. Additional operating cost from higher demand", "Not published", "OR 67.80% to 84.83%; 180 extra buses sought in Visakhapatnam"),
    ("Budget allocation BE 2026-27", f"={FCELL['ss_be_2627_cr']}", "AP-42 (PRS)"),
    ("Run-rate minus budget allocation (potential funding gap in 2026-27)", "=B7-B13", "Requires confirmation from Finance Department"),
]
for i, (lab, f, basis) in enumerate(ss_rows):
    rr = 5 + i
    wsx.cell(row=rr, column=1, value=lab)
    c = put(wsx, f"B{rr}", f, RS2, "calc" if str(f).startswith("=") else None)
    wsx.cell(row=rr, column=3, value=basis)

# --------------------------------------------------------------------------- Investment
wv = sheet("Investment", [54, 10, 12, 14, 16])
title(wv, "One-time development and implementation price", "Hours x rates are our company's estimates (proposal); risk and margin stated openly. No per-bus fee.")
header(wv, 4, ["Role / item", "People", "Hours", "Rate Rs/hr", "Cost Rs"])
r = 5
for role, ppl, hrs, rate in M.BUILD:
    wv.cell(row=r, column=1, value=role)
    put(wv, f"B{r}", ppl, RS, "in")
    put(wv, f"C{r}", ppl * hrs, RS, "in")
    put(wv, f"D{r}", rate, RS, "in")
    put(wv, f"E{r}", f"=C{r}*D{r}", RS, "calc")
    r += 1
lab_end = r - 1
wv.cell(row=r, column=1, value="Engineering and delivery labour")
put(wv, f"C{r}", f"=SUM(C5:C{lab_end})", RS, "calc")
put(wv, f"E{r}", f"=SUM(E5:E{lab_end})", RS, "calc")
lab_tot = r
r += 1
for item, cost in M.BUILD_LUMP:
    wv.cell(row=r, column=1, value=item)
    put(wv, f"E{r}", cost, RS, "in")
    r += 1
lump_end = r - 1
wv.cell(row=r, column=1, value="Direct cost")
put(wv, f"E{r}", f"=E{lab_tot}+SUM(E{lab_tot + 1}:E{lump_end})", RS, "calc")
direct_r = r
r += 1
wv.cell(row=r, column=1, value="Delivery-risk contingency")
put(wv, f"E{r}", f"=E{direct_r}*{PARAM['risk']}", RS, "calc")
r += 1
wv.cell(row=r, column=1, value="Commercial margin")
put(wv, f"E{r}", f"=(E{direct_r}+E{r - 1})*{PARAM['margin']}", RS, "calc")
r += 1
wv.cell(row=r, column=1, value="Minimum viable contract price (excl. GST)").font = Font(bold=True)
put(wv, f"E{r}", f"=E{direct_r}+E{r - 2}+E{r - 1}", RS, "calc")
price_r = r
r += 1
wv.cell(row=r, column=1, value="GST")
put(wv, f"E{r}", f"=E{price_r}*{PARAM['gst']}", RS, "calc")
r += 1
wv.cell(row=r, column=1, value="Contract price including GST (APSRTC outlay)").font = Font(bold=True)
put(wv, f"E{r}", f"=E{price_r}+E{r - 1}", RS, "calc")
INV = dict(direct=f"Investment!$E${direct_r}", price=f"Investment!$E${price_r}", price_inc=f"Investment!$E${r}",
           hours=f"Investment!$C${lab_tot}")

# --------------------------------------------------------------------------- Company P&L
wq = sheet("CompanyPL", [62, 15, 15, 15, 15])
title(wq, "Our company: revenue, costs, tax and profit (3 years)",
      "APSRTC share fixed at the recommended 25% of gross. Option A: company funds running costs. Option B: APSRTC pays a fixed annual O&M fee (cost + margin).")
r = 4
CP = {}
for s in SC:
    a = lambda k: ACELL[k][s]  # noqa: E731
    wq.cell(row=r, column=1, value=f"Scenario: {s.upper()}").font = Font(bold=True, size=12)
    r += 1
    header(wq, r, ["Rs", "Year 1", "Year 2", "Year 3", "3-year total"])
    r += 1
    names = ["Ramp (share of steady state)", "Gross advertising collections", "APSRTC share (25% of gross)",
             "One-time contract revenue (excl. GST)", "Company advertising revenue (75% of gross)", "Total revenue",
             "Build direct cost + sales cost", "Advertising operating expenses", "Marketing (user acquisition)",
             "Hosting and infrastructure", "Maintenance engineering", "Customer support", "Gateway cost on direct ad receipts",
             "Total costs", "Profit before tax (Option A)", "Tax (Option A)", "Profit after tax (Option A)",
             "O&M fee from APSRTC (Option B: hosting + maintenance + support, + margin)", "Profit before tax (Option B)",
             "Tax (Option B)", "Profit after tax (Option B)"]
    R = {n: r + i for i, n in enumerate(names)}
    for n, rr in R.items():
        wq.cell(row=rr, column=1, value=n)
    for y in (1, 2, 3):
        col = get_column_letter(1 + y)
        prev = get_column_letter(y)
        g = lambda n: f"{col}{R[n]}"  # noqa: E731
        put(wq, g("Ramp (share of steady state)"), f"={a('ramp_y1')}" if y == 1 else 1, PCT, "calc" if y == 1 else "in")
        put(wq, g("Gross advertising collections"), f"={AD[s]['gross']}*{g('Ramp (share of steady state)')}", RS, "calc")
        put(wq, g("APSRTC share (25% of gross)"), f"={g('Gross advertising collections')}*0.25", RS, "calc")
        put(wq, g("One-time contract revenue (excl. GST)"), f"={INV['price']}" if y == 1 else 0, RS, "calc" if y == 1 else "in")
        put(wq, g("Company advertising revenue (75% of gross)"),
            f"={g('Gross advertising collections')}-{g('APSRTC share (25% of gross)')}", RS, "calc")
        put(wq, g("Total revenue"), f"={g('One-time contract revenue (excl. GST)')}+{g('Company advertising revenue (75% of gross)')}", RS, "calc")
        put(wq, g("Build direct cost + sales cost"), f"={INV['direct']}+{PARAM['sales']}" if y == 1 else 0, RS, "calc" if y == 1 else "in")
        put(wq, g("Advertising operating expenses"), f"={g('Gross advertising collections')}*{a('ad_var_cost')}+{a('ad_fixed_cost')}", RS, "calc")
        mau = f"{AD[s]['mau']}"
        if y == 1:
            mk = f"={mau}*{g('Ramp (share of steady state)')}*{a('cac')}"
        else:
            mk = f"=({mau}*{a('churn')}+MAX({mau}-{mau}*{prev}{R['Ramp (share of steady state)']},0))*{a('cac')}"
        put(wq, g("Marketing (user acquisition)"), mk, RS, "calc")
        put(wq, g("Hosting and infrastructure"), f"={a('host_fixed')}+{mau}*{g('Ramp (share of steady state)')}*{a('host_per_mau')}*12", RS, "calc")
        put(wq, g("Maintenance engineering"), 0 if y == 1 else f"={a('maint_team')}", RS, "in" if y == 1 else "calc")
        put(wq, g("Customer support"), f"={a('support_team')}", RS, "calc")
        put(wq, g("Gateway cost on direct ad receipts"), f"={AD[s]['spons']}*12*{g('Ramp (share of steady state)')}*{a('sponsor_gateway')}", RS, "calc")
        put(wq, g("Total costs"), f"=SUM({col}{R['Build direct cost + sales cost']}:{col}{R['Gateway cost on direct ad receipts']})", RS, "calc")
        put(wq, g("Profit before tax (Option A)"), f"={g('Total revenue')}-{g('Total costs')}", RS, "calc")
        put(wq, g("Tax (Option A)"), f"=MAX({g('Profit before tax (Option A)')},0)*{a('corp_tax')}", RS, "calc")
        put(wq, g("Profit after tax (Option A)"), f"={g('Profit before tax (Option A)')}-{g('Tax (Option A)')}", RS, "calc")
        om = "O&M fee from APSRTC (Option B: hosting + maintenance + support, + margin)"
        put(wq, g(om), f"=({g('Hosting and infrastructure')}+{g('Maintenance engineering')}+{g('Customer support')})*(1+{PARAM['margin']})", RS, "calc")
        put(wq, g("Profit before tax (Option B)"), f"={g('Profit before tax (Option A)')}+{g(om)}", RS, "calc")
        put(wq, g("Tax (Option B)"), f"=MAX({g('Profit before tax (Option B)')},0)*{a('corp_tax')}", RS, "calc")
        put(wq, g("Profit after tax (Option B)"), f"={g('Profit before tax (Option B)')}-{g('Tax (Option B)')}", RS, "calc")
    for n, rr in R.items():
        if n.startswith("Ramp"):
            continue
        put(wq, f"E{rr}", f"=SUM(B{rr}:D{rr})", RS, "calc")
    CP[s] = {n: f"CompanyPL!$E${rr}" for n, rr in R.items()}
    r += len(names) + 2

# --------------------------------------------------------------------------- Current vs incremental
wx = sheet("CurrentVsIncremental", [34, 40, 18, 18, 18, 18])
title(wx, "Current APSRTC position vs additional opportunity",
      "Current = official or reported. Incremental = genuinely new revenue reaching APSRTC (base case unless stated). Existing sales are never counted as new.")
header(wx, 4, ["Revenue category", "Current APSRTC position", "Current Rs crore/yr", "Incremental Rs/yr (cons.)",
               "Incremental Rs/yr (base)", "Incremental Rs/yr (opt.)"])
rows = [
    ("Ticketing (all traffic earnings)", "Rs 1,794.98 lakh/day x 365, FY 2025-26 (AP-12)", f"={FCELL['earn_day_fy26_lakh']}*365/100", ["0", "0", "0"]),
    ("Bus passes", "Subscribers and revenue not published: Requires confirmation", "n/a", [f"={PS[s]}" for s in SC]),
    ("Advertising (APSRTC 25% of gross)", "Physical ad rights tendered (AP-65); revenue not published", "n/a",
     [f"={RSH[(s, 25, 'gross')][0]}" for s in SC]),
    ("Commercial operations", "Cargo Rs 137 crore FY24 (AP-66, unverified)", f"={FCELL['cargo_fy24_cr']}", ["0", "0", "0"]),
    ("Digital distribution (OPRS, AbhiBus)", "111 stations, 3,585 services, 2,051 agents (AP-60)", "n/a", ["0", "0", "0"]),
]
for i, (cat, pos, cur, inc) in enumerate(rows):
    rr = 5 + i
    wx.cell(row=rr, column=1, value=cat)
    wx.cell(row=rr, column=2, value=pos)
    put(wx, f"C{rr}", cur if cur.startswith("=") else cur, RS2, "calc" if cur.startswith("=") else None)
    for j, v in enumerate(inc):
        col = get_column_letter(4 + j)
        put(wx, f"{col}{rr}", v if v.startswith("=") else 0, RS, "calc" if v.startswith("=") else "in")
tr = 5 + len(rows)
wx.cell(row=tr, column=1, value="Total incremental to APSRTC per year").font = Font(bold=True)
for j in range(3):
    col = get_column_letter(4 + j)
    put(wx, f"{col}{tr}", f"=SUM({col}5:{col}{tr - 1})", RS, "calc")
wx.cell(row=tr + 1, column=1, value="Total incremental per month")
for j in range(3):
    col = get_column_letter(4 + j)
    put(wx, f"{col}{tr + 1}", f"={col}{tr}/12", RS, "calc")
wx.cell(row=tr + 2, column=1, value="As share of FY 2025-26 earnings")
for j in range(3):
    col = get_column_letter(4 + j)
    put(wx, f"{col}{tr + 2}", f"={col}{tr}/(C5*10000000)", "0.000%", "calc")
wx.cell(row=tr + 4, column=1, value="Illustrative sensitivity (NOT counted): every 1 paise/km EPK improvement, Rs/yr")
put(wx, f"D{tr + 4}", f"={FCELL['km_day_ytd_lakh']}*100000*365*0.01", RS, "calc")
INC = {s: f"CurrentVsIncremental!${get_column_letter(4 + j)}${tr}" for j, s in enumerate(SC)}

wb.save(OUT)
print("written", OUT)

# --------------------------------------------------------------------------- Recalculate in Excel and verify parity
import win32com.client  # noqa: E402

xl = win32com.client.DispatchEx("Excel.Application")
xl.Visible = False
xl.DisplayAlerts = False
TMP = OUT.with_name("_recalc_" + OUT.name)
try:
    book = xl.Workbooks.Open(str(OUT), 0, True)  # read-only: another process may hold a share lock
    xl.CalculateFull()
    book.SaveAs(str(TMP), 51)  # xlOpenXMLWorkbook, with cached values
    book.Close(False)
finally:
    xl.Quit()
import os  # noqa: E402

os.replace(TMP, OUT)

wbv = load_workbook(OUT, data_only=True)


def val(ref):
    sh, cell = ref.split("!")
    return wbv[sh][cell.replace("$", "")].value


checks = []


def chk(label, ref, expected, tol=0.5):
    got = val(ref)
    ok = got is not None and abs(float(got) - float(expected)) <= tol
    checks.append((ok, label, got, expected))


for s in SC:
    a = J["advertising"][s]
    chk(f"{s} gross ad/yr", AD[s]["gross"], a["gross_year"])
    chk(f"{s} ad opex", AD[s]["opex_ref"], a["opex_year"])
    chk(f"{s} net ad", AD[s]["net_ref"], a["net_year"])
    chk(f"{s} MAU", AD[s]["mau"], a["mau"])
    for p in ("20", "25", "30"):
        for basis in ("gross", "net"):
            chk(f"{s} {p}% {basis} APSRTC", RSH[(s, int(p), basis)][0], a["shares"][p][f"{basis}_basis"]["apsrtc"])
            chk(f"{s} {p}% {basis} company", RSH[(s, int(p), basis)][1], a["shares"][p][f"{basis}_basis"]["company"])
    chk(f"{s} pass incremental", PS[s], J["passes"][s]["incremental_year"])
    t = J["company"][s]["total"]
    chk(f"{s} PAT A", CP[s]["Profit after tax (Option A)"], t["profit_after_tax"])
    chk(f"{s} PAT B", CP[s]["Profit after tax (Option B)"], t["profit_after_tax_b"])
    chk(f"{s} marketing", CP[s]["Marketing (user acquisition)"], t["marketing"])
    chk(f"{s} incremental total", INC[s], J["incremental"][s]["total_apsrtc_year"])
chk("price ex GST", INV["price"], J["build"]["price_ex_gst"])
chk("price inc GST", INV["price_inc"], J["build"]["price_inc_gst"])
chk("hours", INV["hours"], J["build"]["hours"])
chk("SS B", "StreeShakti!$B$6", J["stree_shakti"]["B_fares_previously_paid_cr"], 0.01)
chk("SS C-D", "StreeShakti!$B$10", J["stree_shakti"]["D_vs_C_gap_cr"], 0.01)
chk("SS budget gap", "StreeShakti!$B$14", J["stree_shakti"]["budget_gap_vs_runrate_cr"], 0.01)

bad = [c for c in checks if not c[0]]
for ok, lab, got, exp in checks:
    if not ok:
        print("MISMATCH", lab, got, exp)
print(f"parity checks: {len(checks) - len(bad)}/{len(checks)} pass")
formulas = sum(1 for wsx_ in load_workbook(OUT).worksheets for row_ in wsx_.iter_rows() for c in row_
               if isinstance(c.value, str) and c.value.startswith("="))
print("formula cells:", formulas)
sys.exit(1 if bad else 0)
