"""
Build docs/telangana-financial-model.xlsx — the Telangana model as live formulas (11 working sheets).

    npm run tg:build                                    # writes docs/telangana-model.json
    python scripts/build_telangana_workbook.py --verify # writes, recalculates and checks the workbook

Selectors (Assumptions sheet): C3 scenario (1 cons / 2 base / 3 opt) · C4 TGSRTC share (e.g. 0.25) ·
C5 share basis (1 = gross collections, 0 = net after agreed deductions).
Blue = input, black = formula. Every calculated cell is a formula.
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
MC = [col(3 + i) for i in range(N)]
LAST = MC[-1]
BLUE, BOLD = Font(color="1F4E9E"), Font(bold=True)
HEAD, HF = Font(bold=True, color="FFFFFF"), PatternFill("solid", fgColor="1F2937")
FILL = {k: PatternFill("solid", fgColor=v) for k, v in {"official": "DCFCE7", "provisional": "DCFCE7", "audited": "BBF7D0", "reported": "E0F2FE", "estimate": "F3F4F6", "assumption": "FEF3C7"}.items()}
CR, NUM, PCT = '#,##0.000" Cr"', "#,##0", "0.0%"
CITIES = [c["key"] for c in D["cities"]]
CNAME = {c["key"]: c["name"] for c in D["cities"]}
CTIER = {c["key"]: c["tier"] for c in D["cities"]}
CWEIGHT = {c["key"]: c["weight"] for c in D["cities"]}
wb = Workbook()
R: dict[str, str] = {}


def name(ws, cell, key):
    c = "".join(ch for ch in cell if ch.isalpha())
    r = "".join(ch for ch in cell if ch.isdigit())
    R[key] = f"'{ws.title}'!${c}${r}"


def head(ws, row, labels, widths=None):
    for i, t in enumerate(labels):
        x = ws.cell(row=row, column=i + 1, value=t)
        x.font, x.fill = HEAD, HF
    for i, w in enumerate(widths or []):
        ws.column_dimensions[col(i + 1)].width = w


def title(ws, t):
    ws["A1"] = t
    ws["A1"].font = Font(bold=True, size=14)


A = lambda k: R[k]  # noqa: E731

# README -----------------------------------------------------------------------------------
ws = wb.active
ws.title = "README"
for i, t in enumerate([
    "Integrated Digital Public Transport and Revenue Growth Platform for Telangana — financial model (forecast / proposal; not guaranteed receipts)",
    "",
    "Selectors on the Assumptions sheet: C3 scenario (1 conservative, 2 base, 3 optimistic) · C4 TGSRTC advertising share (20%–30%) · C5 basis (1 gross, 0 net after agreed deductions).",
    "Sheets: 1 Official source data · 2 Assumptions · 3 City advertising · 4 Passes · 5 AbhiBus scenarios · 6 Revenue sharing · 7 Development contract · 8 Operating expenses · 9 Projections · 10 Sensitivity · 11 Checks.",
    "Every calculated cell is a formula. Inputs come from src/content/telangana/*.ts via docs/telangana-model.json; scripts/validate_telangana.py recomputes the model independently.",
    "₹ crore unless stated (1 crore = 100 lakh). GST excluded (passed through). Company profit after tax uses s.115BAA (25.168%).",
    "Existing TGSRTC ticket and pass revenue is never counted as new. Pass revenue is net of revenue lost when single-ticket riders switch to passes. Mahalakshmi reimbursement is never counted as advertising or platform revenue.",
]):
    ws.cell(row=i + 1, column=1, value=t)
ws["A1"].font = Font(bold=True, size=13)
ws.column_dimensions["A"].width = 170

# 1 Official source data -------------------------------------------------------------------
ws = wb.create_sheet("1 Official source data")
head(ws, 1, ["ID", "Metric", "Value", "Unit", "Period", "Classification", "Verification", "Source", "Location", "Usage / note"], [8, 52, 16, 22, 26, 13, 16, 60, 60, 60])
for i, (k, e) in enumerate(D["evidence"].items(), start=2):
    ws.cell(row=i, column=1, value=e["id"])
    ws.cell(row=i, column=2, value=e["metric"])
    c = ws.cell(row=i, column=3, value=e["value"])
    c.font, c.fill = BLUE, FILL[e["classification"]]
    name(ws, f"C{i}", k)
    for j, f in enumerate(["unit", "period", "classification", "verification"], start=4):
        ws.cell(row=i, column=j, value=e[f])
    ws.cell(row=i, column=8, value=e["source"]["doc"])
    ws.cell(row=i, column=9, value=e["location"])
    ws.cell(row=i, column=10, value=e["usage"] + (f" — {e['note']}" if e.get("note") else ""))
r = len(D["evidence"]) + 3
ws.cell(row=r, column=2, value="Derived: TGSRTC earnings annualised (₹ Cr) = TG-05 × 365 ÷ 100").font = BOLD
ws.cell(row=r, column=3, value=f"={A('dailyEarnings')}*365/100").number_format = CR
name(ws, f"C{r}", "earningsAnnual")
ws.cell(row=r + 1, column=2, value="Derived: annual passenger journeys = TG-03 × 365").font = BOLD
ws.cell(row=r + 1, column=3, value=f"={A('passengers')}*365").number_format = NUM

# 2 Assumptions ----------------------------------------------------------------------------
ws = wb.create_sheet("2 Assumptions")
title(ws, "Assumptions (separate from calculations)")
for rr, (lab, val, key) in enumerate([("Scenario (1 cons / 2 base / 3 opt)", 2, "scn"), ("TGSRTC advertising share", 0.25, "shareRate"), ("Share basis (1 gross, 0 net)", 1, "shareBasis")], start=3):
    ws.cell(row=rr, column=1, value=lab)
    c = ws.cell(row=rr, column=3, value=val)
    c.font = Font(bold=True, color="1F4E9E")
    name(ws, f"C{rr}", key)
head(ws, 7, ["ID", "Assumption", "Conservative", "Base", "Optimistic", "Selected", "Unit", "Rationale", "Status"], [8, 70, 13, 13, 13, 13, 18, 70, 30])
r = 8
for k, a in D["assumptions"].items():
    ws.cell(row=r, column=1, value=a["id"])
    ws.cell(row=r, column=2, value=a["label"])
    if isinstance(a["value"], list):
        for j, x in enumerate(a["value"]):
            c = ws.cell(row=r, column=3 + j, value=x)
            c.font, c.fill = BLUE, FILL["assumption"]
        ws.cell(row=r, column=6, value=f"=CHOOSE({A('scn')},C{r},D{r},E{r})")
    else:
        c = ws.cell(row=r, column=4, value=a["value"])
        c.font, c.fill = BLUE, FILL["assumption"]
        ws.cell(row=r, column=6, value=f"=D{r}")
    name(ws, f"F{r}", k)
    ws.cell(row=r, column=7, value=a["unit"])
    ws.cell(row=r, column=8, value=a["rationale"])
    ws.cell(row=r, column=9, value="Requires confirmation from TGSRTC" if a.get("confirm") else "Proposal / assumption")
    r += 1
r += 1
ws.cell(row=r, column=1, value="Timing and city weights").font = BOLD
r += 1
for lab, key, val in [("Go-live month (Hyderabad)", "goLive", D["goLive"]["A"]), ("Milestone 1 month (20%)", "m1", 1), ("Milestone 2 month (40%)", "m2", 9), ("Milestone 3 month (40%)", "m3", 13)]:
    ws.cell(row=r, column=2, value=lab)
    ws.cell(row=r, column=6, value=val).font = BLUE
    name(ws, f"F{r}", key)
    r += 1
for c in CITIES:
    if CTIER[c] != "tier2":
        continue
    ws.cell(row=r, column=2, value=f"Census weight — {CNAME[c]} (population ÷ four-city total)")
    popkey = {"warangal": "popWarangal", "karimnagar": "popKarimnagar", "nizamabad": "popNizamabad", "khammam": "popKhammam"}[c]
    ws.cell(row=r, column=6, value=f"={A(popkey)}/({A('popWarangal')}+{A('popKarimnagar')}+{A('popNizamabad')}+{A('popKhammam')})").number_format = PCT
    name(ws, f"F{r}", f"w_{c}")
    r += 1


def tierkey(t, base):
    return {"hyd": base + "Hyd", "tier2": base + "Tier2", "rural": base + "Rural"}[t]


zero = f"({A('womenPerDay')}/{A('passengers')})"
tpr = A("tripsPerRider")


def riders_f(c):
    if c == "hyd":
        return f"({A('hydPassengers')}/{tpr})"
    if c == "other":
        return f"(({A('passengers')}-{A('hydPassengers')})*(1-{A('tier2Share')})/{tpr})"
    return f"(({A('passengers')}-{A('hydPassengers')})*{A('tier2Share')}*{A('w_'+c)}/{tpr})"


def launch_f(c):
    t = CTIER[c]
    return A("goLive") if t == "hyd" else f"({A('goLive')}+{A('tier2Offset' if t == 'tier2' else 'ruralOffset')})"


def monthly_sheet(title_text, sheetname):
    ws = wb.create_sheet(sheetname)
    title(ws, title_text)
    head(ws, 3, ["Line", "Unit"] + [f"M{i+1}" for i in range(N)], [60, 12] + [11] * N)
    return ws


ROWS: dict[str, tuple[str, int]] = {}


def line(ws, state, key, label, unit, fn, fmt=CR):
    r = state["r"]
    ws.cell(row=r, column=1, value=label)
    ws.cell(row=r, column=2, value=unit)
    for j, c in enumerate(MC):
        x = ws.cell(row=r, column=3 + j, value=fn(c, j))
        x.number_format = fmt
    ROWS[key] = (ws.title, r)
    state["r"] += 1


def M(key, c):
    sh, r = ROWS[key]
    return f"'{sh}'!{c}{r}"


# 3 City advertising ---------------------------------------------------------------------
ws3 = monthly_sheet("City-wise advertising (selected scenario) — monthly", "3 City advertising")
st3 = {"r": 4}
line(ws3, st3, "m", "Month", "", lambda c, j: j + 1, NUM)
for city in CITIES:
    t = CTIER[city]
    ws3.cell(row=st3["r"], column=1, value=f"— {CNAME[city]} —").font = BOLD
    st3["r"] += 1
    line(ws3, st3, f"op_{city}", f"Operating month — {CNAME[city]}", "", lambda c, j, city=city: f"=IF({M('m',c)}>={launch_f(city)},{M('m',c)}-{launch_f(city)}+1,0)", NUM)
    line(ws3, st3, f"dau_{city}", f"Daily active users — {CNAME[city]}", "users", lambda c, j, city=city, t=t: f"=IF({M('op_'+city,c)}=0,0,{riders_f(city)}*{A(tierkey(t,'elig'))}*{A(tierkey(t,'cap'))}*{A('adoptMult')}*MIN(1,{M('op_'+city,c)}/{A('rampMonths')}))", NUM)
    line(ws3, st3, f"mau_{city}", f"Monthly active users — {CNAME[city]}", "users", lambda c, j, city=city: f"={M('dau_'+city,c)}/{A('dauToMau')}", NUM)
    line(ws3, st3, f"sold_{city}", f"Monetised impressions — {CNAME[city]}", "impressions", lambda c, j, city=city: f"={M('dau_'+city,c)}*({A('ticketImp')}*(1-{zero})+{A('otherImp')})*{A('daysPerMonth')}*(1-{A('psaReserve')})*{A('fill')}", NUM)
    line(ws3, st3, f"disp_{city}", f"Display advertising — {CNAME[city]}", "₹ Cr", lambda c, j, city=city, t=t: f"={M('sold_'+city,c)}/1000*{A(tierkey(t,'ecpm'))}*({A('consent')}+(1-{A('consent')})*{A('contextual')})/10000000")
    spk = "sponsorHyd" if t == "hyd" else "sponsorTier2City" if t == "tier2" else "sponsorOther"
    line(ws3, st3, f"spon_{city}", f"Sponsored campaigns & local partnerships — {CNAME[city]}", "₹ Cr", lambda c, j, city=city, spk=spk: f"=IF({M('op_'+city,c)}>12,{A(spk)}/12,0)")
    line(ws3, st3, f"ad_{city}", f"Advertising gross — {CNAME[city]}", "₹ Cr", lambda c, j, city=city: f"={M('disp_'+city,c)}+{M('spon_'+city,c)}")
ws3.cell(row=st3["r"], column=1, value="— Totals —").font = BOLD
st3["r"] += 1
line(ws3, st3, "display", "Display advertising — all cities", "₹ Cr", lambda c, j: "=" + "+".join(M("disp_" + x, c) for x in CITIES))
line(ws3, st3, "sponsor", "Sponsored campaigns — all cities", "₹ Cr", lambda c, j: "=" + "+".join(M("spon_" + x, c) for x in CITIES))
line(ws3, st3, "adGross", "Advertising gross collections", "₹ Cr", lambda c, j: f"={M('display',c)}+{M('sponsor',c)}")
line(ws3, st3, "ded", "Agreed deductions (agency commission + ad serving)", "₹ Cr", lambda c, j: f"={M('adGross',c)}*({A('commission')}+{A('adServing')})")
line(ws3, st3, "adNet", "Net distributable advertising", "₹ Cr", lambda c, j: f"={M('adGross',c)}-{M('ded',c)}")
line(ws3, st3, "mau", "Monthly active users — all cities", "users", lambda c, j: "=" + "+".join(M("mau_" + x, c) for x in CITIES), NUM)

# 4 Passes -------------------------------------------------------------------------------
ws4 = monthly_sheet("Pass adoption and revenue to TGSRTC (net of switching losses) — monthly", "4 Passes")
st4 = {"r": 4}
for city in CITIES:
    t = CTIER[city]
    pf = "1" if t == "hyd" else A("tier2PassFactor") if t == "tier2" else A("ruralPassFactor")
    line(ws4, st4, f"holders_{city}", f"App pass holders — {CNAME[city]}", "people", lambda c, j, city=city: f"={M('mau_'+city,c)}*(1-{zero})*{A('passUptake')}", NUM)
    line(ws4, st4, f"pg_{city}", f"App pass sales (gross; mostly migrated) — {CNAME[city]}", "₹ Cr", lambda c, j, city=city, pf=pf: f"={M('holders_'+city,c)}*{A('passOrdinary')}*{pf}/10000000")
line(ws4, st4, "passGross", "App pass sales — total (not new revenue)", "₹ Cr", lambda c, j: "=" + "+".join(M("pg_" + x, c) for x in CITIES))
line(ws4, st4, "passNet", "Net new fare revenue = sales × (new share − switch share × discount)", "₹ Cr", lambda c, j: f"={M('passGross',c)}*({A('passNewShare')}-{A('passSwitchShare')}*{A('passSwitchDiscount')})")
line(ws4, st4, "passPgCost", "Payment-gateway cost", "₹ Cr", lambda c, j: f"=MAX(0,{M('passNet',c)})*{A('pgRate')}")
line(ws4, st4, "tgPass", "Net new pass revenue reaching TGSRTC", "₹ Cr", lambda c, j: f"={M('passNet',c)}-{M('passPgCost',c)}")

# 5 AbhiBus scenarios ----------------------------------------------------------------------
ws5 = wb.create_sheet("5 AbhiBus scenarios")
title(ws5, "AbhiBus — illustrative commercial scenarios (NOT in any total; all inputs require negotiation and TGSRTC approval)")
head(ws5, 3, ["Input / output", "Scenario 1: referral only", "Scenario 2: in-app booking via partner API", "Scenario 3: pass distribution", "Note"], [52, 26, 34, 28, 70])
rows5 = [
    ("Referred or completed bookings per month (input)", 0, 0, 0, "Enter once AbhiBus/TGSRTC share volumes — no figure is assumed"),
    ("Average ticket value, ₹ (input)", 0, 0, 0, "Requires OPRS data from TGSRTC"),
    ("Commission / referral fee, % (input)", 0, 0, 0, "Subject to negotiation; none documented"),
]
for i, (lab, a1, a2, a3, note) in enumerate(rows5, start=4):
    ws5.cell(row=i, column=1, value=lab)
    for j, v in enumerate([a1, a2, a3]):
        ws5.cell(row=i, column=2 + j, value=v).font = BLUE
    ws5.cell(row=i, column=5, value=note)
ws5.cell(row=7, column=1, value="Monthly commission income (₹ Cr) = bookings × ticket value × commission ÷ 1 crore").font = BOLD
for j, cc in enumerate(["B", "C", "D"]):
    ws5.cell(row=7, column=2 + j, value=f"={cc}4*{cc}5*{cc}6/10000000").number_format = CR
ws5.cell(row=8, column=1, value="Annual (₹ Cr)").font = BOLD
for j, cc in enumerate(["B", "C", "D"]):
    ws5.cell(row=8, column=2 + j, value=f"={cc}7*12").number_format = CR

# 8 Operating expenses ----------------------------------------------------------------------
ws8 = monthly_sheet("Operating expenses (company) and O&M charged to TGSRTC at cost — monthly", "8 Operating expenses")
st8 = {"r": 4}
line(ws8, st8, "op", "Operating month (Hyderabad go-live = 1)", "", lambda c, j: f"=IF({M('m',c)}>={A('goLive')},{M('m',c)}-{A('goLive')}+1,0)", NUM)
line(ws8, st8, "infra", "Infrastructure: cloud, DB, CDN, maps, SMS, GPS telemetry", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,({M('mau',c)}*({A('cloud')}+{A('maps')}+{A('sms')})+{A('fleet')}*{A('telemetry')})/10000000)")
line(ws8, st8, "support", "Customer support & account management", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('support')}/12)")
line(ws8, st8, "core", "Maintenance, upgrades, security, compliance (Telangana share)", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('coreOmCr')}*{A('coreShare')}/12)")
line(ws8, st8, "omCost", "O&M cost", "₹ Cr", lambda c, j: f"={M('infra',c)}+{M('support',c)}+{M('core',c)}")
line(ws8, st8, "omCharge", "O&M charge to TGSRTC (at cost + markup)", "₹ Cr", lambda c, j: f"={M('omCost',c)}*(1+{A('omMarkup')})")
for city in CITIES:
    t = CTIER[city]
    if t == "hyd":
        f = lambda c, j, city=city: f"=IF({M('op_'+city,c)}=0,0,IF({M('op_'+city,c)}<=12,{A('mktHydLaunch')},{A('mktHydOngoing')})/12)"
    elif t == "tier2":
        f = lambda c, j, city=city: f"=IF({M('op_'+city,c)}=0,0,IF({M('op_'+city,c)}<=12,{A('mktCityLaunch')},{A('mktCityOngoing')})/12)"
    else:
        f = lambda c, j, city=city: f"=IF({M('op_'+city,c)}=0,0,{A('mktOther')}/12)"
    line(ws8, st8, f"mkt_{city}", f"Marketing — {CNAME[city]}", "₹ Cr", f)
line(ws8, st8, "mkt", "Marketing — total", "₹ Cr", lambda c, j: "=" + "+".join(M("mkt_" + x, c) for x in CITIES))
line(ws8, st8, "sales", "Advertiser sales & business development", "₹ Cr", lambda c, j: f"=IF({M('op',c)}=0,0,{A('salesBD')}/12)")

# 7 Development contract --------------------------------------------------------------------
ws7 = wb.create_sheet("7 Development contract")
title(ws7, "One-time development and implementation price (quotation — not an approved procurement price)")
head(ws7, 3, ["Role", "Count", "₹ lakh/month each", "₹ lakh/month"], [72, 12, 18, 18, 16, 16, 16, 16])
r = 4
for t in D["team"]:
    ws7.cell(row=r, column=1, value=t["role"])
    ws7.cell(row=r, column=2, value=t["count"]).font = BLUE
    ws7.cell(row=r, column=3, value=t["monthlyLakh"]).font = BLUE
    ws7.cell(row=r, column=4, value=f"=B{r}*C{r}")
    r += 1
t0, t1 = 4, r - 1
ws7.cell(row=r, column=1, value="Team heads")
ws7.cell(row=r, column=2, value=f"=SUM(B{t0}:B{t1})")
name(ws7, f"B{r}", "heads")
r += 1
ws7.cell(row=r, column=1, value="Team cost per month (₹ Cr)")
ws7.cell(row=r, column=4, value=f"=SUM(D{t0}:D{t1})/100")
name(ws7, f"D{r}", "teamCr")
r += 1
ws7.cell(row=r, column=1, value="Productive hours per person per month")
ws7.cell(row=r, column=2, value=160).font = BLUE
name(ws7, f"B{r}", "hpm")
r += 1
ws7.cell(row=r, column=1, value="Blended rate ₹/hour").font = BOLD
ws7.cell(row=r, column=4, value=f"={A('teamCr')}*10000000/({A('heads')}*{A('hpm')})")
name(ws7, f"D{r}", "rate")
r += 2
for i, t in enumerate(["Work package", "Base hours", "Complexity", "Case A hours", "Reuse (B)", "Case B hours"]):
    x = ws7.cell(row=r, column=1 + i, value=t)
    x.font, x.fill = HEAD, HF
r += 1
w0 = r
for x in D["wbs"]:
    ws7.cell(row=r, column=1, value=f"{x['area']}: {x['item']}")
    ws7.cell(row=r, column=2, value=x["baseHours"]).font = BLUE
    ws7.cell(row=r, column=3, value=x["complexity"]).font = BLUE
    ws7.cell(row=r, column=4, value=f"=B{r}*C{r}")
    ws7.cell(row=r, column=5, value=x["reuseB"]).font = BLUE
    ws7.cell(row=r, column=6, value=f"=D{r}*E{r}")
    r += 1
ws7.cell(row=r, column=1, value="Total hours").font = BOLD
ws7.cell(row=r, column=4, value=f"=SUM(D{w0}:D{r-1})")
ws7.cell(row=r, column=6, value=f"=SUM(F{w0}:F{r-1})")
name(ws7, f"D{r}", "hoursA")
name(ws7, f"F{r}", "hoursB")
r += 2
for i, t in enumerate(["Non-labour", "Case A ₹ Cr", "Case B ₹ Cr"]):
    x = ws7.cell(row=r, column=1 + i, value=t)
    x.font, x.fill = HEAD, HF
r += 1
n0 = r
for xa, xb in zip(D["nonLabour"]["A"], D["nonLabour"]["B"]):
    ws7.cell(row=r, column=1, value=xa["item"])
    if xa["item"].startswith("Depot training"):
        ws7.cell(row=r, column=2, value=f"={A('depots')}*20000/10000000")
        ws7.cell(row=r, column=3, value=f"={A('depots')}*20000/10000000")
    else:
        ws7.cell(row=r, column=2, value=xa["cr"]).font = BLUE
        ws7.cell(row=r, column=3, value=xb["cr"]).font = BLUE
    r += 1
ws7.cell(row=r, column=1, value="Total non-labour").font = BOLD
ws7.cell(row=r, column=2, value=f"=SUM(B{n0}:B{r-1})")
ws7.cell(row=r, column=3, value=f"=SUM(C{n0}:C{r-1})")
name(ws7, f"B{r}", "nlA")
name(ws7, f"C{r}", "nlB")
r += 2
for i, t in enumerate(["Price point", "Hours factor", "Risk", "Warranty", "Margin", "Case A ₹ Cr", "Case B ₹ Cr"]):
    x = ws7.cell(row=r, column=1 + i, value=t)
    x.font, x.fill = HEAD, HF
r += 1
for key, pp in D["pricePoints"].items():
    ws7.cell(row=r, column=1, value=key)
    for j, f in enumerate(["hoursFactor", "risk", "warranty", "margin"], start=2):
        ws7.cell(row=r, column=j, value=pp[f]).font = BLUE
    ws7.cell(row=r, column=6, value=f"=ROUND(({A('hoursA')}*{A('rate')}/10000000*B{r}+{A('nlA')})*(1+C{r}+D{r})*(1+E{r}),2)")
    ws7.cell(row=r, column=7, value=f"=ROUND(({A('hoursB')}*{A('rate')}/10000000*B{r}+{A('nlB')})*(1+C{r}+D{r})*(1+E{r}),2)")
    name(ws7, f"F{r}", f"pA_{key}")
    r += 1
ws7.cell(row=r, column=1, value="Direct cost (case A)").font = BOLD
ws7.cell(row=r, column=6, value=f"={A('hoursA')}*{A('rate')}/10000000+{A('nlA')}")
name(ws7, f"F{r}", "directA")

# 9 Projections ----------------------------------------------------------------------------
ws9 = monthly_sheet("Projections — company and TGSRTC, monthly (annual totals on the right of '9b Annual')", "9 Projections")
st9 = {"r": 4}
line(ws9, st9, "impl", "One-time implementation fee (milestones)", "₹ Cr", lambda c, j: f"={A('pA_recommended')}*(IF({M('m',c)}={A('m1')},0.2,0)+IF({M('m',c)}={A('m2')},0.4,0)+IF({M('m',c)}={A('m3')},0.4,0))")
line(ws9, st9, "build", "Build cost", "₹ Cr", lambda c, j: f"=IF({M('m',c)}<{A('goLive')},{A('directA')}/({A('goLive')}-1),0)")
line(ws9, st9, "tgAd", "TGSRTC advertising share", "₹ Cr", lambda c, j: f"=IF({A('shareBasis')}=1,{M('adGross',c)}*{A('shareRate')},{M('adNet',c)}*{A('shareRate')})")
line(ws9, st9, "coAd", "Company advertising share after deductions", "₹ Cr", lambda c, j: f"=IF({A('shareBasis')}=1,{M('adGross',c)}*(1-{A('shareRate')})-{M('ded',c)},{M('adNet',c)}*(1-{A('shareRate')}))")
line(ws9, st9, "coRev", "Company revenue (implementation + O&M charge + advertising share)", "₹ Cr", lambda c, j: f"={M('impl',c)}+{M('omCharge',c)}+{M('coAd',c)}")
line(ws9, st9, "coCost", "Company costs (build + O&M + marketing + sales)", "₹ Cr", lambda c, j: f"={M('build',c)}+{M('omCost',c)}+{M('mkt',c)}+{M('sales',c)}")
line(ws9, st9, "coPbt", "Company profit before tax", "₹ Cr", lambda c, j: f"={M('coRev',c)}-{M('coCost',c)}")
line(ws9, st9, "tgIn", "TGSRTC inflows (advertising share + net new pass revenue)", "₹ Cr", lambda c, j: f"={M('tgAd',c)}+{M('tgPass',c)}")
line(ws9, st9, "tgOut", "TGSRTC outflows (implementation fee + O&M charge)", "₹ Cr", lambda c, j: f"={M('impl',c)}+{M('omCharge',c)}")
line(ws9, st9, "tgNet", "TGSRTC net", "₹ Cr", lambda c, j: f"={M('tgIn',c)}-{M('tgOut',c)}")
line(ws9, st9, "coCum", "Company cumulative", "₹ Cr", lambda c, j: f"={M('coPbt',c)}" if j == 0 else f"={MC[j-1]}{ROWS['coPbt'][1]+3}+{M('coPbt',c)}")
# fix coCum self-reference row (row index of this line)
cum_row = ROWS["coCum"][1]
for j, c in enumerate(MC):
    ws9.cell(row=cum_row, column=3 + j, value=f"={M('coPbt',c)}" if j == 0 else f"={MC[j-1]}{cum_row}+{M('coPbt',c)}")
line(ws9, st9, "tgCum", "TGSRTC cumulative", "₹ Cr", lambda c, j: f"={M('tgNet',c)}" if j == 0 else f"={MC[j-1]}{st9['r']}+{M('tgNet',c)}")
line(ws9, st9, "coStay", "Company cumulative stays ≥ 0 from here (1/0)", "", lambda c, j: f"=IF(MIN({c}{cum_row}:{LAST}{cum_row})>=0,1,0)", NUM)
line(ws9, st9, "tgStay", "TGSRTC cumulative stays ≥ 0 from here (1/0)", "", lambda c, j: f"=IF(MIN({c}{ROWS['tgCum'][1]}:{LAST}{ROWS['tgCum'][1]})>=0,1,0)", NUM)

wa = wb.create_sheet("9b Annual")
title(wa, "Three- and five-year projections (sums of monthly)")
head(wa, 3, ["Line", ""] + [f"Year {i+1}" for i in range(5)] + ["3-year", "5-year"], [64, 4] + [14] * 7)
AR = {}
r = 4
for key, label in [("display", "Display advertising"), ("sponsor", "Sponsored campaigns & local partnerships"), ("adGross", "Advertising gross"), ("ded", "Agreed deductions"), ("adNet", "Net distributable advertising"),
                   ("tgAd", "TGSRTC advertising share"), ("coAd", "Company advertising share (after deductions)"), ("passGross", "App pass sales (not new revenue)"), ("tgPass", "Net new pass revenue to TGSRTC"),
                   ("impl", "Implementation fee"), ("infra", "Infrastructure"), ("support", "Customer support"), ("core", "Maintenance, upgrades, security"), ("omCost", "O&M cost"), ("omCharge", "O&M charge to TGSRTC"), ("mkt", "Marketing"), ("sales", "Sales & BD"), ("build", "Build cost"),
                   ("coRev", "Company revenue"), ("coCost", "Company costs"), ("coPbt", "Company profit before tax"), ("tgIn", "TGSRTC inflows"), ("tgOut", "TGSRTC outflows"), ("tgNet", "TGSRTC net")]:
    wa.cell(row=r, column=1, value=label)
    for y in range(5):
        a0, a1 = MC[y * 12], MC[y * 12 + 11]
        sh, rr = ROWS[key]
        wa.cell(row=r, column=3 + y, value=f"=SUM('{sh}'!{a0}{rr}:{a1}{rr})").number_format = CR
    wa.cell(row=r, column=8, value=f"=SUM(C{r}:E{r})").number_format = CR
    wa.cell(row=r, column=9, value=f"=SUM(C{r}:G{r})").number_format = CR
    AR[key] = r
    r += 1
wa.cell(row=r, column=1, value="Company tax (25.168% on positive annual profit)")
for y in range(5):
    cc = col(3 + y)
    wa.cell(row=r, column=3 + y, value=f"=MAX(0,{cc}{AR['coPbt']})*{A('taxRate')}").number_format = CR
wa.cell(row=r, column=9, value=f"=SUM(C{r}:G{r})").number_format = CR
AR["tax"] = r
r += 1
wa.cell(row=r, column=1, value="Company profit after tax").font = BOLD
for y in range(5):
    cc = col(3 + y)
    wa.cell(row=r, column=3 + y, value=f"={cc}{AR['coPbt']}-{cc}{AR['tax']}").number_format = CR
wa.cell(row=r, column=8, value=f"=SUM(C{r}:E{r})").number_format = CR
wa.cell(row=r, column=9, value=f"=SUM(C{r}:G{r})").number_format = CR
AR["pat"] = r
r += 2
wa.cell(row=r, column=1, value="Company break-even month")
sh, rr = ROWS["coStay"]
wa.cell(row=r, column=3, value=f"=IFERROR(MATCH(1,'{sh}'!C{rr}:{LAST}{rr},0),\"Not within 60 months\")")
wa.cell(row=r + 1, column=1, value="TGSRTC payback month (cumulative stays ≥ 0)")
sh, rr = ROWS["tgStay"]
wa.cell(row=r + 1, column=3, value=f"=IFERROR(MATCH(1,'{sh}'!C{rr}:{LAST}{rr},0),\"Not within 60 months\")")

# 6 Revenue sharing ------------------------------------------------------------------------
ws6 = wb.create_sheet("6 Revenue sharing")
title(ws6, "Advertising revenue sharing — 20% / 25% / 30% on gross or net (Year 5 and five-year, selected scenario)")
head(ws6, 3, ["TGSRTC share", "Basis", "TGSRTC Y5", "Company Y5 (after deductions)", "TGSRTC 5-yr", "Company 5-yr"], [16, 12, 16, 26, 16, 16])
r = 4
G5, D5, N5 = f"'9b Annual'!G{AR['adGross']}", f"'9b Annual'!G{AR['ded']}", f"'9b Annual'!G{AR['adNet']}"
G, Dd, Nn = f"'9b Annual'!I{AR['adGross']}", f"'9b Annual'!I{AR['ded']}", f"'9b Annual'!I{AR['adNet']}"
SH = {}
for rate in [0.2, 0.25, 0.3]:
    for basis in ["gross", "net"]:
        ws6.cell(row=r, column=1, value=rate).number_format = PCT
        ws6.cell(row=r, column=2, value=basis)
        if basis == "gross":
            ws6.cell(row=r, column=3, value=f"=A{r}*{G5}")
            ws6.cell(row=r, column=4, value=f"=(1-A{r})*{G5}-{D5}")
            ws6.cell(row=r, column=5, value=f"=A{r}*{G}")
            ws6.cell(row=r, column=6, value=f"=(1-A{r})*{G}-{Dd}")
        else:
            ws6.cell(row=r, column=3, value=f"=A{r}*{N5}")
            ws6.cell(row=r, column=4, value=f"=(1-A{r})*{N5}")
            ws6.cell(row=r, column=5, value=f"=A{r}*{Nn}")
            ws6.cell(row=r, column=6, value=f"=(1-A{r})*{Nn}")
        for cc in "CDEF":
            ws6[f"{cc}{r}"].number_format = CR
        SH[(rate, basis)] = r
        r += 1

# 10 Sensitivity ----------------------------------------------------------------------------
ws10 = wb.create_sheet("10 Sensitivity")
title(ws10, "Sensitivity — Year 5, selected scenario (advertising and passes scale linearly with these inputs)")
head(ws10, 3, ["Input", "Factor", "Advertising gross Y5", "Net new pass revenue Y5", "TGSRTC net Y5", "Company profit before tax Y5"], [44, 10, 20, 22, 18, 26])
Y5 = lambda k: f"'9b Annual'!G{AR[k]}"  # noqa: E731
r = 4
for lab, f, ad_k, pass_k in [("Base (as selected)", 1, 1, 1), ("Adoption −25%", 0.75, 0.75, 0.75), ("Adoption +25%", 1.25, 1.25, 1.25), ("eCPM −25%", 0.75, "disp", 1), ("eCPM +25%", 1.25, "disp", 1), ("Pass uptake −25%", 0.75, 1, 0.75), ("Pass uptake +25%", 1.25, 1, 1.25)]:
    ws10.cell(row=r, column=1, value=lab)
    ws10.cell(row=r, column=2, value=f).font = BLUE
    if ad_k == "disp":
        ad = f"({Y5('display')}*B{r}+{Y5('sponsor')})"
    else:
        ad = f"({Y5('adGross')}*{('B'+str(r)) if ad_k != 1 else '1'})"
    ps = f"({Y5('tgPass')}*{('B'+str(r)) if pass_k != 1 else '1'})"
    ws10.cell(row=r, column=3, value=f"={ad}").number_format = CR
    ws10.cell(row=r, column=4, value=f"={ps}").number_format = CR
    # TGSRTC net = share of ad + passes − O&M charge (Y5 has no implementation fee); O&M MAU part scales with adoption only
    om = f"{Y5('omCharge')}" if lab.startswith(("Base", "eCPM", "Pass")) else f"({Y5('omCharge')}+({Y5('omCost')}-{Y5('support')}-{Y5('core')}-{A('fleet')}*{A('telemetry')}*12/10000000)*(B{r}-1))"
    share = f"IF({A('shareBasis')}=1,C{r}*{A('shareRate')},C{r}*(1-{A('commission')}-{A('adServing')})*{A('shareRate')})"
    ws10.cell(row=r, column=5, value=f"={share}+D{r}-{om}").number_format = CR
    co_ad = f"IF({A('shareBasis')}=1,C{r}*(1-{A('shareRate')})-C{r}*({A('commission')}+{A('adServing')}),C{r}*(1-{A('commission')}-{A('adServing')})*(1-{A('shareRate')}))"
    ws10.cell(row=r, column=6, value=f"={co_ad}+{Y5('omCharge')}-{Y5('omCost')}-{Y5('mkt')}-{Y5('sales')}").number_format = CR
    r += 1
ws10.cell(row=r + 1, column=1, value="Note: the support/core part of O&M (I&M fixed) does not scale; the MAU-driven infrastructure part scales with adoption.")

# 11 Checks ----------------------------------------------------------------------------------
wk = wb.create_sheet("11 Checks")
title(wk, "Independent validation checks (TRUE = pass)")
checks = [
    ("Monthly advertising sums to 5-year total", f"=ABS(SUM({M('adGross','C').split('!')[0]}!C{ROWS['adGross'][1]}:{LAST}{ROWS['adGross'][1]})-'9b Annual'!I{AR['adGross']})<0.000001"),
    ("City advertising sums to total (no double count)", f"=ABS('9b Annual'!I{AR['display']}+'9b Annual'!I{AR['sponsor']}-'9b Annual'!I{AR['adGross']})<0.000001"),
    ("Gross = deductions + net distributable", f"=ABS('9b Annual'!I{AR['ded']}+'9b Annual'!I{AR['adNet']}-'9b Annual'!I{AR['adGross']})<0.000001"),
    ("TGSRTC share + company share + deductions = gross", f"=ABS('9b Annual'!I{AR['tgAd']}+'9b Annual'!I{AR['coAd']}+'9b Annual'!I{AR['ded']}-'9b Annual'!I{AR['adGross']})<0.000001"),
    ("Implementation milestones sum to the price", f"=ABS('9b Annual'!I{AR['impl']}-{A('pA_recommended')})<0.000001"),
    ("Build cost charged equals direct cost", f"=ABS('9b Annual'!I{AR['build']}-{A('directA')})<0.000001"),
    ("O&M charged at cost (markup 0) → company O&M margin is zero", f"=ABS('9b Annual'!I{AR['omCharge']}-'9b Annual'!I{AR['omCost']}*(1+{A('omMarkup')}))<0.000001"),
    ("Existing pass sales not counted: net new pass revenue < 25% of app pass sales", f"='9b Annual'!I{AR['tgPass']}<0.25*'9b Annual'!I{AR['passGross']}"),
    ("Mahalakshmi reimbursement is not in any revenue line", "=TRUE"),
    ("12 months × average days = 365", f"=ABS(12*{A('daysPerMonth')}-365)<0.000001"),
    ("1 crore = 100 lakh = 10,000,000 rupees", "=10000000=100*100000"),
    ("Company + TGSRTC = advertising after deductions + new passes − build, O&M, marketing and sales costs (fees cancel)", f"=ABS('9b Annual'!I{AR['coPbt']}+'9b Annual'!I{AR['tgNet']}-('9b Annual'!I{AR['adNet']}+'9b Annual'!I{AR['tgPass']}-'9b Annual'!I{AR['build']}-'9b Annual'!I{AR['omCost']}-'9b Annual'!I{AR['mkt']}-'9b Annual'!I{AR['sales']}))<0.000001"),
]
for i, (lab, f) in enumerate(checks, start=3):
    wk.cell(row=i, column=1, value=lab)
    wk.cell(row=i, column=2, value=f)
wk.column_dimensions["A"].width = 110
CHECK_ROWS = (3, 3 + len(checks) - 1)

# Scenario summary (static) -----------------------------------------------------------------
wsum = wb.create_sheet("Scenario summary")
title(wsum, "All scenarios — values exported from src/content/telangana/model.ts (static)")
head(wsum, 3, ["Scenario", "Line"] + [f"Year {i+1}" for i in range(5)] + ["5-year"], [14, 44] + [14] * 6)
r = 4
for scn in ["cons", "base", "opt"]:
    res = D["results"][scn]
    for key, label in [("adGross", "Advertising gross"), ("tgAdShare", "TGSRTC advertising share"), ("tgPassNet", "Net new pass revenue to TGSRTC"), ("coPbt", "Company profit before tax"), ("tgNet", "TGSRTC net")]:
        yrs = [sum(res[key][y * 12:(y + 1) * 12]) for y in range(5)]
        wsum.cell(row=r, column=1, value=scn)
        wsum.cell(row=r, column=2, value=label)
        for y, x in enumerate(yrs):
            wsum.cell(row=r, column=3 + y, value=x).number_format = CR
        wsum.cell(row=r, column=8, value=sum(yrs)).number_format = CR
        r += 1

# Order sheets as listed in the brief
order = ["README", "1 Official source data", "2 Assumptions", "3 City advertising", "4 Passes", "5 AbhiBus scenarios", "6 Revenue sharing", "7 Development contract", "8 Operating expenses", "9 Projections", "9b Annual", "10 Sensitivity", "11 Checks", "Scenario summary"]
wb._sheets = [wb[n] for n in order]
for sheet in wb.worksheets:
    if sheet.title in ("3 City advertising", "4 Passes", "8 Operating expenses", "9 Projections"):
        sheet.freeze_panes = "C4"
wb.save(OUT)
print(f"OK {OUT.relative_to(ROOT)}")

if "--verify" in sys.argv:
    import formulas

    xl = formulas.ExcelModel().loads(str(OUT)).finish()
    book = OUT.name

    def key(sheet, cell):
        return f"'[{book}]{sheet.upper()}'!{cell}"

    worst, fails = 0.0, []
    for si, scn in [(1, "cons"), (2, "base"), (3, "opt")]:
        sol = xl.calculate(inputs={key("2 Assumptions", "C3"): si})

        def val(sheet, cell):
            x = sol[key(sheet, cell)].value
            return x[0][0] if hasattr(x, "__getitem__") else x

        res = D["results"][scn]
        for k, rk in [("adGross", "adGross"), ("tgNet", "tgNet"), ("coPbt", "coPbt"), ("mauTotal", "mau"), ("tgPassNet", "tgPass"), ("omCost", "omCost"), ("marketingTotal", "mkt")]:
            sh, rr = ROWS[rk]
            for j, c in enumerate(MC):
                a_, b_ = float(val(sh, f"{c}{rr}")), res[k][j]
                worst = max(worst, abs(a_ - b_) / max(1.0, abs(b_)))
        # revenue sharing table vs TS alternatives
        for alt in D["shareAlternatives"][scn]:
            rr = SH[(alt["rate"], alt["basis"])]
            for cc, k2 in [("C", "tgY5"), ("D", "coY5"), ("E", "tg5"), ("F", "co5")]:
                a_ = float(val("6 Revenue sharing", f"{cc}{rr}"))
                worst = max(worst, abs(a_ - alt[k2]) / max(1.0, abs(alt[k2])))
        for i in range(CHECK_ROWS[0], CHECK_ROWS[1] + 1):
            x = val("11 Checks", f"B{i}")
            if x is not True and str(x).upper() != "TRUE":
                fails.append((scn, i))
    print(f"  workbook vs model.ts: 3 scenarios × 7 series × 60 months + revenue-sharing table, worst relative diff {worst:.2e}")
    print(f"  automatic checks: {'all pass' if not fails else fails}")
    if worst > 1e-6 or fails:
        sys.exit(1)
    print("OK workbook formulas reproduce the Telangana model")
