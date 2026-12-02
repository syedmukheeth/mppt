"""
Export the deck as a PowerPoint file: one full-bleed 16:9 image per slide + speaker notes.

    npm run dev                      # in another terminal (or any running preview)
    node scripts/qa-slides.mjs       # renders exports/qa/NN.png at 1920x1080 (print mode, clean)
    npx tsx scripts/dump-notes.ts    # writes exports/slide-notes.json
    python scripts/export-pptx.py    # writes exports/transit-deck.pptx

The web deck in src/ stays the editable source; this file is for sharing with officials who
present from PowerPoint. Requires python-pptx and Pillow.
"""
import io
import json
from pathlib import Path

from PIL import Image
from pptx import Presentation
from pptx.util import Emu

ROOT = Path(__file__).resolve().parent.parent
import os

TG = os.environ.get("EDITION") == "tg"
QA = ROOT / "exports" / ("qa-tg" if TG else "qa")
notes = json.loads((ROOT / "exports" / ("slide-notes-tg.json" if TG else "slide-notes.json")).read_text(encoding="utf-8"))
out = ROOT / "exports" / ("transit-telangana.pptx" if TG else "transit-deck.pptx")

prs = Presentation()
prs.slide_width = Emu(12192000)  # 13.333 in
prs.slide_height = Emu(6858000)  # 7.5 in
blank = prs.slide_layouts[6]

pngs = sorted(p for p in QA.glob("[0-9][0-9].png"))
if len(pngs) != len(notes):
    raise SystemExit(f"{len(pngs)} slide images but {len(notes)} slides — rerun scripts/qa-slides.mjs")

for png, meta in zip(pngs, notes):
    buf = io.BytesIO()
    Image.open(png).convert("RGB").save(buf, "JPEG", quality=88, optimize=True)
    buf.seek(0)
    slide = prs.slides.add_slide(blank)
    slide.shapes.add_picture(buf, 0, 0, width=prs.slide_width, height=prs.slide_height)
    slide.shapes.title  # blank layout has no title placeholder; keep the title in notes
    slide.notes_slide.notes_text_frame.text = f"{meta['title']}\n\n{meta['notes']}".strip()

prs.core_properties.title = "Transit for TGSRTC — Telangana edition (proposal)" if TG else "Transit — Integrated Public Transport Platform (revised proposal v2.0)"
prs.core_properties.subject = "Revised revenue model and four-state proposal — projections, not guarantees"
prs.save(out)
print(f"OK {out.relative_to(ROOT)} ({len(pngs)} slides, {out.stat().st_size / 1e6:.1f} MB)")
