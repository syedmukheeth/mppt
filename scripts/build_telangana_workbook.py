"""
Build docs/telangana-financial-model.xlsx — the Telangana model as live formulas.

    npm run tg:build                                    # writes docs/telangana-model.json
    python scripts/build_telangana_workbook.py --verify # writes and recalculates the workbook

Selectors: Assumptions!C3 = scenario (1 cons / 2 base / 3 opt); Assumptions!C4 = case (1 = A, 2 = B).
Blue = input, black = formula. Every calculated cell is a formula; nothing calculated is typed in.
"""
import json
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter as col

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "docs" / "telangana-model.json").read_text(encoding="utf-8"))
OUT = ROOT / "docs" / "telangana-financial-model.xlsx"
N = 60
MC = [col(3 + i) for i in range(N)]  # month columns C..BJ
YC = [col(3 + i) for i in range(5)]

BLUE = Font(color="1F4E9E")
BOLD = Font(bold=True)
HEAD = Font(bold=True, color="FFFFFF")
HF = PatternFill("solid", fgColor="1F2937")
FILL = {
    "official": "DCFCE7", "provisional": "DCFCE7", "audited": "BBF7D0", "reported": "E0F2FE",
    "estimate": "F3F4F6", "assumption": "FEF3C7",
}
CR = '#,##0.000" Cr"'
NUM = "#,##0"
PCT = "0.0%"
wb = Workbook()
R = {}


def head(ws, row, labels, widths=None):
    for i, t in enumerate(labels):
        c = ws.cell(row=row, column=i + 1, value=t)
        c.font, c.fill = HEAD, HF
    for i, wdt in enumerate(widths or []):
        ws.column_dimensions[col(i + 1)].width = wdt


def name(ws, cell, key):
    c = "".join(ch for ch in cell if ch.isalpha())
    r = "".join(ch for ch in cell if ch.isdigit())
    R[key] = f"'{ws.title}'!${c}${r}"


# README ---------------------------------------------------------------------------------
ws = wb.active
ws.title = "README"
for i, t in enumerate([
    "Transit — Telangana edition: monthly financial model (forecast / proposal, not guaranteed receipts)",
    "",
    "Selectors: Assumptions!C3 scenario (1 conservative, 2 base, 3 optimistic); Assumptions!C4 case (1 = A Telangana first state, 2 = B core already built).",
    "Sheets: Evidence (observed inputs, register IDs TG-xx) · Assumptions (A-xx) · Pricing (hours-based) · Monthly (60 months) · Annual · Cash flow · Checks.",
    "Every calculated cell is a formula. Values come from src/content/telangana/*.ts via docs/telangana-model.json.",
    "Independent checks: scripts/validate_telangana.py re-implements the model in Python; the --verify flag recalculates this workbook; both are compared with model.ts.",
    "₹ crore unless stated. 1 crore = 100 lakh = 1,00,00,000. GST excluded (passed through).",
    "Advertising and passes are forecasts. Proposed prices are quotations, not approved procurement prices. Peak-hour fares are not modelled.",
]):
    ws.cell(row=i + 1, column=1, value=t)
ws["A1"].font = Font(bold=True, size=14)
ws.column_dimensions["A"].width = 150

# Evidence --------------------------------------------------------------------------------
ws = wb.create_sheet("Evidence")
head(ws, 1, ["ID", "Metric", "Value", "Unit", "Period", "Classification", "Verification", "Source", "Location", "Usage"], [8, 44, 16, 18, 28, 13, 16, 50, 60, 40])
for i, (k, e) in enumerate(D["evidence"].items(), start=2):
    ws.cell(row=i, column=1, value=e["id"])
    ws.cell(row=i, column=2, value=e["metric"])
    c = ws.cell(row=i, column=3, value=e["value"])
    c.font = BLUE
    c.fill = PatternFill("solid", fgColor=FILL[e["classification"]])
    name(ws, f"C{i}", k)
    for j, f in enumerate(["unit", "period", "classification", "verification"], start=4):
        ws.cell(row=i, column=j, value=e[f])
    ws.cell(row=i, column=8, value=e["source"]["doc"])
    ws.cell(row=i, column=9, value=e["location"])
    ws.cell(row=i, column=10, value=e["usage"] + (f" — {e['note']}" if e.get("note") else ""))

# Assumptions -----------------------------------------------------------------------------
ws = wb.create_sheet("Assumptions")
ws["A1"] = "Assumptions (separate from calculations)"
ws["A1"].font = Font(bold=True, size=14)
ws["A3"], ws["A4"] = "Scenario (1 cons / 2 base / 3 opt)", "Case (1 = A first state / 2 = B core exists)"
ws["C3"], ws["C4"] = 2, 1
ws["C3"].font = ws["C4"].font = Font(bold=True, color="1F4E9E")
name(ws, "C3", "scn")
name(ws, "C4", "case")
head(ws, 6, ["ID", "Assumption", "Conservative", "Base", "Optimistic", "Selected", "Unit", "Rationale", "Status"], [8, 60, 13, 13, 13, 13, 18, 70, 30])
r = 7
for k, a in D["assumptions"].items():
    ws.cell(row=r, column=1, value=a["id"])
    ws.cell(row=r, column=2, value=a["label"])
    if isinstance(a["value"], list):
        for j, x in enumerate(a["value"]):
            c = ws.cell(row=r, column=3 + j, value=x)
            c.font, c.fill = BLUE, PatternFill("solid", fgColor=FILL["assumption"])
        ws.cell(row=r, column=6, value=f"=CHOOSE({R['scn']},C{r},D{r},E{r})")
    else:
        c = ws.cell(row=r, column=4, value=a["value"])
        c.font, c.fill = BLUE, PatternFill("solid", fgColor=FILL["assumption"])
        ws.cell(row=r, column=6, value=f"=D{r}")
    name(ws, f"F{r}", k)
    ws.cell(row=r, column=7, value=a["unit"])
    ws.cell(row=r, column=8, value=a["rationale"])
    ws.cell(row=r, column=9, value="Requires confirmation from TGSRTC" if a.get("confirm") else "Proposal assumption")
    r += 1
r += 1
ws.cell(row=r, column=1, value="Timing by case").font = BOLD
r += 1
for label, key, va, vb in [
    ("Go-live month", "goLive", D["goLive"]["A"], D["goLive"]["B"]),
    ("Milestone 1 month (20%)", "m1", 1, 1),
    ("Milestone 2 month (40%)", "m2", 9, 6),
    ("Milestone 3 month (40%)", "m3", 13, 10),
]:
    ws.cell(row=r, column=2, value=label)
    ws.cell(row=r, column=3, value=va).font = BLUE
    ws.cell(row=r, column=4, value=vb).font = BLUE
    ws.cell(row=r, column=6, value=f"=CHOOSE({R['case']},C{r},D{r})")
    name(ws, f"F{r}", key)
    r += 1

# Pricing ---------------------------------------------------------------------------------
ws = wb.create_sheet("Pricing")
ws["A1"] = "Contract pricing from estimated hours (quotation — not an approved procurement price)"
ws["A1"].font = Font(bold=True, size=14)
head(ws, 3, ["Role", "Count", "₹ lakh/month each", "₹ lakh/month"], [70, 12, 18, 18, 16, 16, 16, 16])
r = 4
for t in D["team"]:
    ws.cell(row=r, column=1, value=t["role"])
    ws.cell(row=r, column=2, value=t["count"]).font = BLUE
    ws.cell(row=r, column=3, value=t["monthlyLakh"]).font = BLUE
    ws.cell(row=r, column=4, value=f"=B{r}*C{r}")
    r += 1
t0, t1 = 4, r - 1
ws.cell(row=r, column=1, value="Team heads")
ws.cell(row=r, column=2, value=f"=SUM(B{t0}:B{t1})")
name(ws, f"B{r}", "heads")
r += 1
ws.cell(row=r, column=1, value="Team cost per month (₹ crore)")
ws.cell(row=r, column=4, value=f"=SUM(D{t0}:D{t1})/100")
name(ws, f"D{r}", "teamCr")
r += 1
ws.cell(row=r, column=1, value="Productive hours per person per month")
ws.cell(row=r, column=2, value=160).font = BLUE
name(ws, f"B{r}", "hpm")
r += 1
ws.cell(row=r, column=1, value="Blended rate (₹/hour) = team cost ÷ (heads × hours)").font = BOLD
ws.cell(row=r, column=4, value=f"={R['teamCr']}*10000000/({R['heads']}*{R['hpm']})")
name(ws, f"D{r}", "rate")
r += 2
head_row = r
for i, t in enumerate(["Work package", "Base hours", "Complexity", "Case A hours", "Reuse share (B)", "Case B hours"]):
    c = ws.cell(row=r, column=1 + i, value=t)
    c.font, c.fill = HEAD, HF
r += 1
w0 = r
for x in D["wbs"]:
    ws.cell(row=r, column=1, value=f"{x['area']}: {x['item']}")
    ws.cell(row=r, column=2, value=x["baseHours"]).font = BLUE
    ws.cell(row=r, column=3, value=x["complexity"]).font = BLUE
    ws.cell(row=r, column=4, value=f"=B{r}*C{r}")
    ws.cell(row=r, column=5, value=x["reuseB"]).font = BLUE
    ws.cell(row=r, column=6, value=f"=D{r}*E{r}")
    r += 1
w1 = r - 1
ws.cell(row=r, column=1, value="Total hours").font = BOLD
ws.cell(row=r, column=4, value=f"=SUM(D{w0}:D{w1})")
ws.cell(row=r, column=6, value=f"=SUM(F{w0}:F{w1})")
name(ws, f"D{r}", "hoursA")
name(ws, f"F{r}", "hoursB")
r += 2
for i, t in enumerate(["Non-labour cost", "Case A ₹ Cr", "Case B ₹ Cr"]):
    c = ws.cell(row=r, column=1 + i, value=t)
    c.font, c.fill = HEAD, HF
r += 1
n0 = r
for xa, xb in zip(D["nonLabour"]["A"], D["nonLabour"]["B"]):
    ws.cell(row=r, column=1, value=xa["item"])
    if xa["item"].startswith("Depot training"):
        ws.cell(row=r, column=2, value=f"={R['depots']}*20000/10000000")
        ws.cell(row=r, column=3, value=f"={R['depots']}*20000/10000000")
    else:
        ws.cell(row=r, column=2, value=xa["cr"]).font = BLUE
        ws.cell(row=r, column=3, value=xb["cr"]).font = BLUE
    r += 1
n1 = r - 1
ws.cell(row=r, column=1, value="Total non-labour").font = BOLD
ws.cell(row=r, column=2, value=f"=SUM(B{n0}:B{n1})")
ws.cell(row=r, column=3, value=f"=SUM(C{n0}:C{n1})")
name(ws, f"B{r}", "nlA")
name(ws, f"C{r}", "nlB")
r += 2
for i, t in enumerate(["Price point", "Hours factor", "Risk", "Warranty", "Margin", "Case A price ₹ Cr", "Case B price ₹ Cr"]):
    c = ws.cell(row=r, column=1 + i, value=t)
    c.font, c.fill = HEAD, HF
r += 1
for key, pp in D["pricePoints"].items():
    ws.cell(row=r, column=1, value=key)
    for j, f in enumerate(["hoursFactor", "risk", "warranty", "margin"], start=2):
        ws.cell(row=r, column=j, value=pp[f]).font = BLUE
    for jc, hk, nk in [(6, "hoursA", "nlA"), (7, "hoursB", "nlB")]:
        ws.cell(row=r, column=jc, value=f"=ROUND(({R[hk]}*{R['rate']}/10000000*B{r}+{R[nk]})*(1+C{r}+D{r})*(1+E{r}),2)")
    name(ws, f"F{r}", f"priceA_{key}")
    name(ws, f"G{r}", f"priceB_{key}")
    r += 1
ws.cell(row=r, column=1, value="Direct cost (labour + non-labour), case A / B")
ws.cell(row=r, column=6, value=f"={R['hoursA']}*{R['rate']}/10000000+{R['nlA']}")
ws.cell(row=r, column=7, value=f"={R['hoursB']}*{R['rate']}/10000000+{R['nlB']}")
name(ws, f"F{r}", "directA")
name(ws, f"G{r}", "directB")
r += 1
ws.cell(row=r, column=1, value="Selected case: recommended price / direct cost").font = BOLD
ws.cell(row=r, column=6, value=f"=CHOOSE({R['case']},{R['priceA_recommended']},{R['priceB_recommended']})")
ws.cell(row=r, column=7, value=f"=CHOOSE({R['case']},{R['directA']},{R['directB']})")
name(ws, f"F{r}", "price")
name(ws, f"G{r}", "direct")
r += 2
ws.cell(row=r, column=1, value="Licence (fixed, cost-based, not per bus)").font = BOLD
r += 1
A = lambda k: R[k]  # noqa: E731
riders = {
    "hyd": f"({A('hydPassengers')}/{A('tripsPerRider')})",
    "tier2": f"(({A('passengers')}-{A('hydPassengers')})*{A('tier2Share')}/{A('tripsPerRider')})",
    "rural": f"(({A('passengers')}-{A('hydPassengers')})*(1-{A('tier2Share')})/{A('tripsPerRider')})",
}
# Licence uses BASE-case eligibility (column D of the assumptions sheet), independent of the scenario selector
asm_rows = {k: i for i, k in enumerate(D["assumptions"].keys(), start=7)}
baseElig = {t: f"'Assumptions'!$D${asm_rows[k]}" for t, k in [("hyd", "eligHyd"), ("tier2", "eligTier2"), ("rural", "eligRural")]}
caps = {"hyd": A("capHyd"), "tier2": A("capTier2"), "rural": A("capRural")}
for label, key, f in [
    ("Steady-state MAU (base eligibility × peak adoption ÷ DAU/MAU)", "steadyMau", "=(" + "+".join(f"{riders[t]}*{baseElig[t]}*{caps[t]}" for t in riders) + f")/{A('dauToMau')}"),
    ("Variable platform cost", "licVar", f"={{steadyMau}}*({A('cloud')}+{A('maps')}+{A('sms')})*12/10000000"),
    ("GPS telemetry cost", "licTel", f"={A('fleet')}*{A('telemetry')}*12/10000000"),
    ("Cost basis", "licCost", f"={A('support')}+{{licVar}}+{{licTel}}+{A('coreTeamCr')}*{A('coreShare')}"),
    ("Licence, first year", "licence", f"=ROUND({{licCost}}*(1+{A('licenceMargin')}),1)"),
]:
    ws.cell(row=r, column=1, value=label)
    ws.cell(row=r, column=6, value=f.replace("{steadyMau}", R.get("steadyMau", "")).replace("{licVar}", R.get("licVar", "")).replace("{licTel}", R.get("licTel", "")).replace("{licCost}", R.get("licCost", "")))
    name(ws, f"F{r}", key)
    r += 1

# Monthly ---------------------------------------------------------------------------------
ws = wb.create_sheet("Monthly")
ws["A1"] = "Monthly model (selected scenario and case) — ₹ crore unless stated"
ws["A1"].font = Font(bold=True, size=14)
head(ws, 3, ["Line", "Unit"] + [f"M{i+1}" for i in range(N)], [58, 12] + [11] * N)
ROW = {}
r = 4


def line(key, label, unit, fn, fmt=CR):
    global r
    ws.cell(row=r, column=1, value=label)
    ws.cell(row=r, column=2, value=unit)
    for j, c in enumerate(MC):
        cell = ws.cell(row=r, column=3 + j, value=fn(c, j))
        cell.number_format = fmt
    ROW[key] = r
    r += 1


def M(key, c):
    return f"{c}{ROW[key]}"


zero = f"({A('womenPerDay')}/{A('passengers')})"
line("m", "Month", "", lambda c, j: j + 1, NUM)
line("op", "Operating month (0 = before go-live)", "", lambda c, j: f"=IF({M('m',c)}>={A('goLive')},{M('m',c)}-{A('goLive')}+1,0)", NUM)
for t, off in [("hyd", None), ("tier2", "tier2Offset"), ("rural", "ruralOffset")]:
    launch = A('goLive') if off is None else f"({A('goLive')}+{A(off)})"
    line(f"ramp_{t}", f"Adoption ramp — {t} (phased launch)", "ratio", lambda c, j, launch=launch: f"=IF({M('op',c)}=0,0,MIN(1,MAX(0,{M('m',c)}-{launch}+1)/{A('rampMonths')}))", PCT)
for t, eg, cp, ec in [("hyd", "eligHyd", "capHyd", "ecpmHyd"), ("tier2", "eligTier2", "capTier2", "ecpmTier2"), ("rural", "eligRural", "capRural", "ecpmRural")]:
    line(f"dau_{t}", f"Daily active users — {t}", "users", lambda c, j, t=t, eg=eg, cp=cp: f"={riders[t]}*{A(eg)}*{A(cp)}*{A('adoptMult')}*{M('ramp_'+t,c)}", NUM)
    line(f"mau_{t}", f"Monthly active users — {t}", "users", lambda c, j, t=t: f"={M('dau_'+t,c)}/{A('dauToMau')}", NUM)
    line(f"sold_{t}", f"Sold impressions — {t}", "impressions", lambda c, j, t=t: f"={M('dau_'+t,c)}*({A('ticketImp')}*(1-{zero})+{A('otherImp')})*{A('daysPerMonth')}*(1-{A('psaReserve')})*{A('fill')}", NUM)
    line(f"disp_{t}", f"Display ad revenue — {t}", "₹ Cr", lambda c, j, t=t, ec=ec: f"={M('sold_'+t,c)}/1000*{A(ec)}*({A('consent')}+(1-{A('consent')})*{A('contextual')})/10000000")
    pf = "1" if t == "hyd" else A("tier2PassFactor") if t == "tier2" else A("ruralPassFactor")
    line(f"pass_{t}", f"App pass sales (gross, TGSRTC fare revenue) — {t}", "₹ Cr", lambda c, j, t=t, pf=pf: f"={M('mau_'+t,c)}*(1-{zero})*{A('passUptake')}*{A('passOrdinary')}*{pf}/10000000")
line("spH", "Sponsorship — Hyderabad", "₹ Cr", lambda c, j: f"=IF({M('op',c)}>=13,{A('sponsorHyd')}/12,0)")
line("spR", "Sponsorship — rest of Telangana", "₹ Cr", lambda c, j: f"=IF({M('op',c)}>=13+{A('tier2Offset')},{A('sponsorRest')}/12,0)")
line("passGross", "App pass sales — total (mostly migrated from existing channels)", "₹ Cr", lambda c, j: f"={M('pass_hyd',c)}+{M('pass_tier2',c)}+{M('pass_rural',c)}")
line("passIncr", "  Incremental pass revenue to TGSRTC", "₹ Cr", lambda c, j: f"={M('passGross',c)}*{A('passIncremental')}")
line("passPg", "  Payment-gateway cost on incremental passes", "₹ Cr", lambda c, j: f"={M('passIncr',c)}*{A('pgRate')}")
line("adHyd", "Advertising — Hyderabad", "₹ Cr", lambda c, j: f"={M('disp_hyd',c)}+{M('spH',c)}")
line("adRest", "Advertising — rest of Telangana", "₹ Cr", lambda c, j: f"={M('disp_tier2',c)}+{M('disp_rural',c)}+{M('spR',c)}")
line("adGross", "Advertising — gross (forecast)", "₹ Cr", lambda c, j: f"={M('adHyd',c)}+{M('adRest',c)}")
line("dept", "  25% to TGSRTC / transport department", "₹ Cr", lambda c, j: f"={M('adGross',c)}*{A('deptShare')}")
line("comm", "  Agency / sales commission", "₹ Cr", lambda c, j: f"={M('adGross',c)}*{A('commission')}")
line("serve", "  Ad-serving cost", "₹ Cr", lambda c, j: f"={M('adGross',c)}*{A('adServing')}")
line("mau", "Monthly active users — total", "users", lambda c, j: f"={M('mau_hyd',c)}+{M('mau_tier2',c)}+{M('mau_rural',c)}", NUM)
line("dau", "Daily active users — total", "users", lambda c, j: f"={M('dau_hyd',c)}+{M('dau_tier2',c)}+{M('dau_rural',c)}", NUM)
line("impl", "Implementation fee (milestones)", "₹ Cr", lambda c, j: f"={R['price']}*(IF({M('m',c)}={A('m1')},0.2,0)+IF({M('m',c)}={A('m2')},0.4,0)+IF({M('m',c)}={A('m3')},0.4,0))")
line("lic", "Licence fee", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{R['licence']}/12*(1+{A('licenceEsc')})^INT(({M('op',c)}-1)/12))")
line("build", "Operator build / onboarding cost", "₹ Cr", lambda c, j: f"=IF({M('m',c)}<{A('goLive')},{R['direct']}/({A('goLive')}-1),0)")
line("cloud", "Cloud, DB, CDN", "₹ Cr", lambda c, j: f"={M('mau',c)}*{A('cloud')}/10000000")
line("maps", "Maps", "₹ Cr", lambda c, j: f"={M('mau',c)}*{A('maps')}/10000000")
line("sms", "SMS / OTP", "₹ Cr", lambda c, j: f"={M('mau',c)}*{A('sms')}/10000000")
line("tel", "GPS telemetry", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('fleet')}*{A('telemetry')}/10000000)")
line("sup", "Helpdesk & account manager", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('support')}/12)")
line("core", "Share of shared core", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('coreTeamCr')}*{A('coreShare')}/12)")
line("trips", "Digital trips per day", "trips", lambda c, j: f"={M('dau',c)}*{A('tripsPerRider')}", NUM)
line("paper", "Paper ticket saving (TGSRTC)", "₹ Cr", lambda c, j: f"={M('trips',c)}*{A('daysPerMonth')}*{A('paperInr')}/10000000")
line("hours", "Conductor hours freed per day", "hours", lambda c, j: f"=({M('trips',c)}*(1-{zero})*{A('cashSec')}+{M('trips',c)}*{zero}*{A('zeroFareSec')})/3600", NUM)
line("opRev", "Operator revenue", "₹ Cr", lambda c, j: f"={M('impl',c)}+{M('lic',c)}+{M('adGross',c)}-{M('dept',c)}")
line("opCost", "Operator cost", "₹ Cr", lambda c, j: "=" + "+".join(M(k, c) for k in ["build", "cloud", "maps", "sms", "tel", "sup", "core", "comm", "serve"]))
line("opNet", "Operator net cash flow", "₹ Cr", lambda c, j: f"={M('opRev',c)}-{M('opCost',c)}")
line("opCum", "Operator cumulative", "₹ Cr", lambda c, j: f"={M('opNet',c)}" if j == 0 else f"={MC[j-1]}{r}+{M('opNet',c)}")
line("govNet", "TGSRTC net cash flow", "₹ Cr", lambda c, j: f"={M('dept',c)}+{M('passIncr',c)}-{M('passPg',c)}+{M('paper',c)}-{M('impl',c)}-{M('lic',c)}")
line("govCum", "TGSRTC cumulative", "₹ Cr", lambda c, j: f"={M('govNet',c)}" if j == 0 else f"={MC[j-1]}{r}+{M('govNet',c)}")
last = MC[-1]
line("opStay", "Operator: cumulative stays ≥ 0 from here (1/0)", "", lambda c, j: f"=IF(MIN({c}{ROW['opCum']}:{last}{ROW['opCum']})>=0,1,0)", NUM)
line("govStay", "TGSRTC: cumulative stays ≥ 0 from here (1/0)", "", lambda c, j: f"=IF(MIN({c}{ROW['govCum']}:{last}{ROW['govCum']})>=0,1,0)", NUM)

# Annual ----------------------------------------------------------------------------------
wa = wb.create_sheet("Annual")
wa["A1"] = "Annual roll-up (sum of monthly) — selected scenario and case"
wa["A1"].font = Font(bold=True, size=14)
head(wa, 3, ["Line", ""] + [f"Year {i+1}" for i in range(5)] + ["3-year", "5-year"], [50, 4] + [14] * 7)
AR = {}
r = 4
for key, label in [
    ("adHyd", "Advertising — Hyderabad"), ("adRest", "Advertising — rest of Telangana"), ("adGross", "Advertising — gross"),
    ("spH", "Sponsorship — Hyderabad"), ("spR", "Sponsorship — rest"), ("passGross", "App pass sales (gross)"), ("passIncr", "Incremental pass revenue (TGSRTC)"), ("passPg", "Pass payment-gateway cost"),
    ("cloud", "Cloud"), ("maps", "Maps"), ("sms", "SMS"), ("tel", "Telemetry"), ("sup", "Helpdesk"), ("core", "Shared core"),
    ("dept", "25% to TGSRTC"), ("comm", "Commission"), ("serve", "Ad serving"), ("impl", "Implementation fees"), ("lic", "Licence fees"),
    ("build", "Build cost"), ("opRev", "Operator revenue"), ("opCost", "Operator cost"), ("opNet", "Operator net"),
    ("paper", "Paper saving"), ("govNet", "TGSRTC net"),
]:
    wa.cell(row=r, column=1, value=label)
    for y, c in enumerate(YC):
        a0, a1 = MC[y * 12], MC[y * 12 + 11]
        x = wa.cell(row=r, column=3 + y, value=f"=SUM('Monthly'!{a0}{ROW[key]}:{a1}{ROW[key]})")
        x.number_format = CR
    wa.cell(row=r, column=8, value=f"=SUM(C{r}:E{r})").number_format = CR
    wa.cell(row=r, column=9, value=f"=SUM(C{r}:G{r})").number_format = CR
    AR[key] = r
    r += 1
wa.cell(row=r, column=1, value="Average monthly active users")
for y, c in enumerate(YC):
    a0, a1 = MC[y * 12], MC[y * 12 + 11]
    wa.cell(row=r, column=3 + y, value=f"=AVERAGE('Monthly'!{a0}{ROW['mau']}:{a1}{ROW['mau']})").number_format = NUM
AR["mauAvg"] = r
r += 1
wa.cell(row=r, column=1, value="Operator gross margin (revenue − direct ad, platform & build cost) ÷ revenue")
for y, c in enumerate(YC):
    wa.cell(row=r, column=3 + y, value=f"=IF({c}{AR['opRev']}=0,0,{c}{AR['opNet']}/{c}{AR['opRev']})").number_format = PCT
r += 1

# Cash flow & break-even ------------------------------------------------------------------
wc = wb.create_sheet("Cash flow")
wc["A1"] = "Cash flow and break-even (selected scenario and case)"
wc["A1"].font = Font(bold=True, size=14)
wc["A3"] = "Operator break-even month (cumulative stays ≥ 0)"
wc["C3"] = f"=IFERROR(MATCH(1,'Monthly'!C{ROW['opStay']}:{last}{ROW['opStay']},0),\"Not within 60 months\")"
wc["A4"] = "TGSRTC break-even month (cumulative stays ≥ 0)"
wc["C4"] = f"=IFERROR(MATCH(1,'Monthly'!C{ROW['govStay']}:{last}{ROW['govStay']},0),\"Not within 60 months\")"
wc["A5"] = "Operator cumulative at month 60"
wc["C5"] = f"='Monthly'!{last}{ROW['opCum']}"
wc["A6"] = "TGSRTC cumulative at month 60"
wc["C6"] = f"='Monthly'!{last}{ROW['govCum']}"
wc["A7"] = "TGSRTC average annual net cost ÷ Mahalaxmi BE 2026-27 (verification break-even)"
wc["C7"] = f"=-'Annual'!I{AR['govNet']}/5/{A('mahalaxmiBE')}"
wc["C7"].number_format = "0.000%"
wc.column_dimensions["A"].width = 80
wc.column_dimensions["C"].width = 22

# Checks ----------------------------------------------------------------------------------
wk = wb.create_sheet("Checks")
wk["A1"] = "Automatic checks (TRUE = pass)"
wk["A1"].font = Font(bold=True, size=14)
checks = [
    ("Monthly advertising sums to 5-year total", f"=ABS(SUM('Monthly'!C{ROW['adGross']}:{last}{ROW['adGross']})-'Annual'!I{AR['adGross']})<0.000001"),
    ("Monthly operator net sums to 5-year total", f"=ABS(SUM('Monthly'!C{ROW['opNet']}:{last}{ROW['opNet']})-'Annual'!I{AR['opNet']})<0.000001"),
    ("Monthly TGSRTC net sums to 5-year total", f"=ABS(SUM('Monthly'!C{ROW['govNet']}:{last}{ROW['govNet']})-'Annual'!I{AR['govNet']})<0.000001"),
    ("Hyderabad + rest = gross advertising (no double count)", f"=ABS('Annual'!I{AR['adHyd']}+'Annual'!I{AR['adRest']}-'Annual'!I{AR['adGross']})<0.000001"),
    ("Department share is exactly 25% of gross advertising", f"=ABS('Annual'!I{AR['dept']}-0.25*'Annual'!I{AR['adGross']})<0.000001"),
    ("Implementation milestones sum to the contract price", f"=ABS('Annual'!I{AR['impl']}-{R['price']})<0.000001"),
    ("Build cost charged equals direct cost", f"=ABS('Annual'!I{AR['build']}-{R['direct']})<0.000001"),
    ("Fees cancel: operator net + TGSRTC net = ad net of costs + passes + paper − platform costs", f"=ABS('Annual'!I{AR['opNet']}+'Annual'!I{AR['govNet']}-('Annual'!I{AR['adGross']}+'Annual'!I{AR['passIncr']}-'Annual'!I{AR['passPg']}+'Annual'!I{AR['paper']}-'Annual'!I{AR['opCost']}))<0.000001"),
    ("12 months × average days = 365", f"=ABS(12*{A('daysPerMonth')}-365)<0.000001"),
    ("1 crore = 100 lakh = 10,000,000 rupees (unit constant)", "=10000000=100*100000"),
    ("App users never exceed riders (Hyderabad, month 60)", f"='Monthly'!{last}{ROW['dau_hyd']}<={riders['hyd']}"),
    ("Pass revenue goes to TGSRTC, never to the operator; only the incremental share is counted", f"=ABS('Annual'!I{AR['passIncr']}-SUMPRODUCT('Monthly'!C{ROW['passGross']}:{last}{ROW['passGross']}*{A('passIncremental')}))<0.000001"),
]
for i, (label, f) in enumerate(checks, start=3):
    wk.cell(row=i, column=1, value=label)
    wk.cell(row=i, column=2, value=f)
wk.column_dimensions["A"].width = 100
CHECK_ROWS = (3, 3 + len(checks) - 1)

# Scenario summary (static, from model.ts) -------------------------------------------------
wsum = wb.create_sheet("Scenario summary")
wsum["A1"] = "All scenarios and cases — values exported from src/content/telangana/model.ts (static)"
wsum["A1"].font = Font(bold=True, size=14)
head(wsum, 3, ["Case", "Scenario", "Line"] + [f"Year {i+1}" for i in range(5)] + ["5-year"], [8, 14, 40] + [14] * 6)
r = 4
for case in ["A", "B"]:
    for scn in ["cons", "base", "opt"]:
        res = D["results"][case][scn]
        for key, label in [("adGross", "Advertising gross"), ("adHyd", "Advertising Hyderabad"), ("opNet", "Operator net"), ("govNet", "TGSRTC net")]:
            yrs = [sum(res[key][y * 12:(y + 1) * 12]) for y in range(5)]
            wsum.cell(row=r, column=1, value=case)
            wsum.cell(row=r, column=2, value=scn)
            wsum.cell(row=r, column=3, value=label)
            for y, x in enumerate(yrs):
                wsum.cell(row=r, column=4 + y, value=x).number_format = CR
            wsum.cell(row=r, column=9, value=sum(yrs)).number_format = CR
            r += 1

wb.save(OUT)
print(f"OK {OUT.relative_to(ROOT)}")

if "--verify" in sys.argv:
    import formulas

    xl = formulas.ExcelModel().loads(str(OUT)).finish()
    book = OUT.name

    def key(sheet, cell):
        return f"'[{book}]{sheet.upper()}'!{cell}"

    worst = 0.0
    fails = []
    for ci, case in [(1, "A"), (2, "B")]:
        for si, scn in [(1, "cons"), (2, "base"), (3, "opt")]:
            sol = xl.calculate(inputs={key("Assumptions", "C3"): si, key("Assumptions", "C4"): ci})

            def val(sheet, cell):
                x = sol[key(sheet, cell)].value
                return x[0][0] if hasattr(x, "__getitem__") else x

            res = D["results"][case][scn]
            for k in ["adGross", "adHyd", "opNet", "govNet", "mauTotal"]:
                rk = "mau" if k == "mauTotal" else k
                for j, c in enumerate(MC):
                    a_, b_ = float(val("Monthly", f"{c}{ROW[rk]}")), res[k][j]
                    worst = max(worst, abs(a_ - b_) / max(1.0, abs(b_)))
            for i in range(CHECK_ROWS[0], CHECK_ROWS[1] + 1):
                if val("Checks", f"B{i}") is not True and str(val("Checks", f"B{i}")).upper() != "TRUE":
                    fails.append((case, scn, i))
    print(f"  workbook vs model.ts: 6 runs × 5 series × 60 months, worst relative diff {worst:.2e}")
    print(f"  automatic checks: {'all pass' if not fails else fails}")
    if worst > 1e-6 or fails:
        sys.exit(1)
    print("OK workbook formulas reproduce the Telangana model")
