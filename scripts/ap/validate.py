"""
Final validation for the Andhra Pradesh edition (Phase 17). Exits non-zero on any failure.

Run: python scripts/ap/validate.py
"""
from __future__ import annotations

import json
import io
import re
import subprocess
import sys
from pathlib import Path

from openpyxl import load_workbook
from pptx import Presentation
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[2]
PPTX = ROOT / "exports" / "transit-andhra-pradesh.pptx"
PDF = ROOT / "exports" / "transit-andhra-pradesh.pdf"
XLSX = ROOT / "docs" / "andhra-pradesh-financial-model.xlsx"
PROP = ROOT / "docs" / "andhra-pradesh-transport-proposal.md"
REG = ROOT / "docs" / "andhra-pradesh-financial-evidence-register.md"
J = json.loads((ROOT / "docs" / "andhra-pradesh-model.json").read_text(encoding="utf-8"))

sys.stdout.reconfigure(encoding="utf-8")
results = []


def check(name, ok, detail=""):
    results.append((bool(ok), name, detail))


prs = Presentation(PPTX)
slide_text, notes_text = [], []
for s in prs.slides:
    t = []
    for sh in s.shapes:
        if sh.has_text_frame:
            t.append(sh.text_frame.text)
    slide_text.append("\n".join(t))
    notes_text.append(s.notes_slide.notes_text_frame.text if s.has_notes_slide else "")
deck = "\n".join(slide_text + notes_text)
prop = PROP.read_text(encoding="utf-8")
reg = REG.read_text(encoding="utf-8")
alltext = deck + prop + reg

check("PPTX has exactly 10 slides", len(prs.slides) == 10, str(len(prs.slides)))
check("PDF has exactly 10 pages", len(PdfReader(PDF).pages) == 10, str(len(PdfReader(PDF).pages)))
check("Every slide has speaker notes", all(len(n) > 200 for n in notes_text))
check("Proposal has exactly 10 slide sections", len(re.findall(r"^## Slide \d+:", prop, re.M)) == 10)
sections = ["Introduction and Vision", "APSRTC Landscape", "Stree Shakti and Financial Sustainability",
            "Marketing Strategy and Passenger Growth", "Advertising Revenue Opportunity", "Bus Passes, AbhiBus and Partnerships",
            "Crowd Management and Operational Improvement", "Current Revenue vs Additional Revenue",
            "Revenue Sharing, Profitability and One-Time Investment", "Government Partnership and Implementation Roadmap"]
check("Slides are in the required order", all(sections[i].upper() in slide_text[i].upper() or (i == 0 and "Transit" in slide_text[0])
                                               for i in range(10)))
# Source titles quoted in citation links may name other states; the data itself must not.
scan = re.sub(r"\[[^\]]*\]\([^)]*\)", "", alltext)
tg = re.findall(r"Telangana|TGSRTC|Mahalakshmi|Mahalaxmi|Hyderabad|MeeSeva|Gamyam", scan)
check("No Telangana data or terms in AP deliverables", not tg, ", ".join(sorted(set(tg))))
check("Stree Shakti value of journeys is not called an APSRTC loss", "Not an APSRTC loss" in deck and "not a loss to APSRTC" in deck)
check("Stree Shakti items A to F all present in proposal", all(f"| {x}." in prop for x in "ABCDEF"))
check("AbhiBus is not presented as our partnership", "no partnership, API access or commission with AbhiBus" in deck
      and "**no** existing partnership" in prop)
per_bus = [m for m in re.finditer(r"per[- ]bus", alltext, re.I)]
NEG = re.compile(r"\b(no|not)\s+per[- ]bus", re.I)
bad_pb = [alltext[max(0, m.start() - 30):m.end()] for m in per_bus
          if not NEG.search(alltext[max(0, m.start() - 8):m.end()])]
check("No per-bus fee anywhere (every mention is a negation)", not bad_pb, f"{len(per_bus)} mentions; {bad_pb}")
dashes = [c for c in "—–" if c in alltext]
check("No em or en dashes", not dashes)

# Financial reconciliation
for sc, a in J["advertising"].items():
    for p in ("20", "25", "30"):
        g, n = a["shares"][p]["gross_basis"], a["shares"][p]["net_basis"]
        check(f"{sc} {p}% gross basis reconciles", abs(g["apsrtc"] + g["company"] + a["opex_year"] - a["gross_year"]) < 1)
        check(f"{sc} {p}% net basis reconciles", abs(n["apsrtc"] + n["company"] - a["net_year"]) < 1)
        check(f"{sc} {p}% share rate", abs(g["apsrtc"] - a["gross_year"] * int(p) / 100) < 1)
    rows_sum = sum(r["gross_year"] for r in a["rows"])
    check(f"{sc} city rows sum to total", abs(rows_sum - a["gross_year"]) < 1)
    for r in a["rows"]:
        exp = r["dau"] * 30 * J["assumptions"][4][sc] * J["assumptions"][5][sc] * J["assumptions"][6][sc] / 1000 * r["ecpm"]
        if abs(exp - r["programmatic_month"]) > 1:
            check(f"{sc} {r['name']} ad formula", False)
    ps = J["passes"][sc]
    check(f"{sc} pass sales = incremental + switchers", abs(ps["incremental_year"] + ps["switcher_sales_year"] - ps["app_pass_sales_year"]) < 1)
    t = J["company"][sc]["total"]
    check(f"{sc} company profit after tax = revenue - costs - tax", abs(t["revenue"] - t["costs"] - t["tax"] - t["profit_after_tax"]) < 1)
    check(f"{sc} costs include every category", all(t[k] >= 0 for k in ("build_cost", "ad_opex", "marketing", "hosting",
                                                                          "maintenance", "support", "gateway", "tax")))
    inc = J["incremental"][sc]
    check(f"{sc} incremental excludes ticketing and distribution", inc["ticketing"] == 0 and inc["distribution"] == 0)
b = J["build"]
check("Build price = direct + risk + margin", abs(b["direct"] + b["risk"] + b["margin"] - b["price_ex_gst"]) < 1)
check("GST shown separately", abs(b["price_ex_gst"] * b["gst_rate"] - b["gst"]) < 1)

# Workbook: formulas present and parity with the model (rebuild + Excel recalc + compare)
wb = load_workbook(XLSX)
nform = sum(1 for ws in wb.worksheets for row in ws.iter_rows() for c in row if isinstance(c.value, str) and c.value.startswith("="))
check("Workbook is formula-driven", nform > 500, f"{nform} formulas")
check("Workbook has Assumptions and Inputs sheets", {"Assumptions", "Inputs"} <= set(wb.sheetnames))
r = subprocess.run([sys.executable, str(ROOT / "scripts" / "ap" / "build_xlsx.py")], capture_output=True, text=True)
check("Workbook recalculated in Excel matches model", r.returncode == 0, r.stdout.strip().splitlines()[-2] if r.stdout else r.stderr[-300:])

# Evidence register coverage
ids = [e["id"] for e in J["evidence"]]
check("Every evidence row is in the register", all(f"| {i} |" in reg for i in ids), f"{len(ids)} rows")
check("Every evidence row has source URL, period, unit, location, class, verification",
      all(e["url"].startswith("http") and e["period"] and e["unit"] and e["location"] and e["classification"] and e["verification"]
          for e in J["evidence"]))

# Telangana edition untouched
diff = subprocess.run(["git", "-C", str(ROOT), "status", "--porcelain"], capture_output=True, text=True).stdout
changed = [l[3:] for l in diff.splitlines() if l[:2].strip() in ("M", "D", "R")]
check("No existing (Telangana) file modified", not changed, ", ".join(changed))

fails = [x for x in results if not x[0]]
for ok, name, det in results:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{det}]" if det else ""))
print(f"\n{len(results) - len(fails)}/{len(results)} checks passed")
sys.exit(1 if fails else 0)
