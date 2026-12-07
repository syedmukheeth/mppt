"""
Render exports/transit-andhra-pradesh.pptx through Microsoft PowerPoint (COM):
- exports/transit-andhra-pradesh.pdf (one page per slide)
- exports/qa-ap/NN.png (1920x1080) for visual inspection (gitignored folder pattern qa-*)

Run: python scripts/ap/render.py
"""
from pathlib import Path

import win32com.client

ROOT = Path(__file__).resolve().parents[2]
PPTX = ROOT / "exports" / "transit-andhra-pradesh.pptx"
PDF = ROOT / "exports" / "transit-andhra-pradesh.pdf"
PNG = ROOT / "exports" / "qa-ap"
PNG.mkdir(parents=True, exist_ok=True)

app = win32com.client.Dispatch("PowerPoint.Application")
pres = app.Presentations.Open(str(PPTX), True, False, False)  # read-only, untitled, no window
try:
    pres.SaveAs(str(PDF), 32)  # ppSaveAsPDF
    for i in range(1, pres.Slides.Count + 1):
        pres.Slides(i).Export(str(PNG / f"{i:02d}.png"), "PNG", 1920, 1080)
    print("slides", pres.Slides.Count)
finally:
    pres.Close()
print("pdf", PDF)
