"""
Final deliverable checks for the Telangana proposal (run after the PPTX/PDF render):
PPTX slide count, PDF page count, slide 1 title, slide 10 closing, Telangana-only, no per-bus fee,
advertising exclusions only as exclusions, speaker notes on every slide, workbook sheets, proposal
sections and headline figures matching the model.

    python scripts/verify_telangana_deliverables.py
"""
import json
import re
import sys
from pathlib import Path

from openpyxl import load_workbook
from pptx import Presentation
from pypdf import PdfReader

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
PPTX, PDF = ROOT / "docs/telangana-proposal.pptx", ROOT / "docs/telangana-proposal.pdf"
XLSX, MD = ROOT / "docs/telangana-financial-model.xlsx", ROOT / "docs/telangana-transport-proposal.md"
REG = ROOT / "docs/telangana-financial-evidence-register.md"
D = json.loads((ROOT / "docs/telangana-model.json").read_text(encoding="utf-8"))
res = []


def chk(name, ok, detail=""):
    res.append((bool(ok), name, detail))


prs = Presentation(PPTX)
slides = list(prs.slides)
txt = []
for s in slides:
    parts = []
    for sh in s.shapes:
        if sh.has_text_frame:
            parts.append(sh.text_frame.text)
        if sh.has_table:
            parts += [c.text for r in sh.table.rows for c in r.cells]
    txt.append("\n".join(parts))
chk("PPTX has exactly 10 slides", len(slides) == 10, f"{len(slides)} slides · {PPTX.relative_to(ROOT)}")
pdf = PdfReader(PDF)
chk("PDF has exactly 10 pages", len(pdf.pages) == 10, f"{len(pdf.pages)} pages · {PDF.relative_to(ROOT)}")
chk("Slide 1 is the title (Integrated Digital Public Transport and Revenue Growth Platform for Telangana)", "Integrated Digital Public Transport and" in txt[0] and "Revenue Growth Platform for Telangana" in txt[0])
chk("Slide 10 is the closing partnership & roadmap slide", "ROADMAP" in txt[9].upper() and "Thank you." in txt[9])
alltxt = "\n".join(txt)
pdftxt = "\n".join(p.extract_text() or "" for p in pdf.pages)
for label, body in [("PPTX", alltxt), ("PDF", pdftxt)]:
    chk(f"{label}: Telangana only (no other state named)", not re.search(r"Andhra|APSRTC|Karnataka|KSRTC|BMTC|Tamil Nadu|Chennai", body, re.I))
    bad = [m.group(0) for m in re.finditer(r".{0,60}per[- ]bus.{0,60}", body, re.I | re.S) if re.search(r"fee|SaaS|charge", m.group(0), re.I) and not re.search(r"\bno\b|removed|not", m.group(0), re.I)]
    chk(f"{label}: no per-bus fee or SaaS", not bad, "; ".join(bad))
    excl = [body[max(0, m.start() - 80):m.end()] for m in re.finditer(r"\b(tobacco|alcohol|gambling)\b", body, re.I) if not re.search(r"\bno\b|exclud", body[max(0, m.start() - 80):m.start()], re.I)]
    chk(f"{label}: tobacco / alcohol / gambling only as exclusions", not excl, "; ".join(excl))
chk("Every slide has speaker notes", all(s.has_notes_slide and len(s.notes_slide.notes_text_frame.text) > 200 for s in slides))
chk("Data gaps are marked “Confirm with TGSRTC”", sum("CONFIRM WITH TGSRTC" in t for t in txt) >= 6)
chk("Mahalakshmi framed as reimbursed, not a loss", "not an unrecovered TGSRTC loss" in txt[2] and "Reimbursement received" in txt[2])
chk("Revenue share 20/25/30% gross and net shown", all(x in txt[8] for x in ["20%", "25%", "30%", "on gross", "on net"]))
b = D["results"]["base"]
y5 = lambda k: sum(b[k][48:60])  # noqa: E731
chk("Headline advertising figure matches model", f"₹{y5('adGross'):.2f} Cr" in txt[4], f"₹{y5('adGross'):.2f} Cr")
chk("Headline TGSRTC additional revenue matches model", f"₹{y5('tgInflow'):.2f} Cr" in txt[7], f"₹{y5('tgInflow'):.2f} Cr")
chk("One-time price matches model", f"₹{D['pricing']['A']['recommended']['price']:.2f} Cr" in txt[8])
wb = load_workbook(XLSX)
need = ["1 Official source data", "2 Assumptions", "3 City advertising", "4 Passes", "5 AbhiBus scenarios", "6 Revenue sharing", "7 Development contract", "8 Operating expenses", "9 Projections", "10 Sensitivity", "11 Checks"]
chk("Workbook has the 11 required sheets", all(n in wb.sheetnames for n in need), ", ".join(wb.sheetnames))
md = MD.read_text(encoding="utf-8")
secs = re.findall(r"^## Slide (\d+) — ", md, re.M)
chk("Proposal Markdown has exactly 10 slide sections", len(secs) == 10)
for k in ["**Title / main message:**", "**Presenter explanation:**", "**Calculations:**", "**Assumptions:**", "**Sources:**", "**Practical example:**", "**Questions officials may ask:**"]:
    chk(f"Every slide section has {k.strip('*:')}", md.count(k) == 10)
chk("Budget comparison TG/AP/KA/TN in supporting document", all(x in md for x in ["Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Budget estimate (BE)", "Revised estimate (RE)"]))
chk("Evidence register present", REG.exists() and "TG-43" in REG.read_text(encoding="utf-8"))
for ok, n, d in res:
    print(("PASS " if ok else "FAIL ") + n + (f" — {d}" if d else ""))
if not all(r[0] for r in res):
    sys.exit(1)
print("ALL DELIVERABLE CHECKS PASS")
