"""
Publish the Andhra Pradesh edition as a static page served by the existing Vite site at /andhra-pradesh/.
Copies the rendered slides (exports/qa-ap/NN.png, made by render.py) as JPEGs and the PDF into
public/andhra-pradesh/, and writes index.html. The React app and the Telangana edition are not touched.

Run after render.py: python scripts/ap/build_web.py
"""
from __future__ import annotations

import html
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "exports" / "qa-ap"
PDF = ROOT / "exports" / "transit-andhra-pradesh.pdf"
OUT = ROOT / "public" / "andhra-pradesh"

TITLES = ["Introduction and Vision", "APSRTC Landscape", "Stree Shakti and Financial Sustainability",
          "Marketing Strategy and Passenger Growth", "Advertising Revenue Opportunity",
          "Bus Passes, AbhiBus and Partnerships", "Crowd Management and Operational Improvement",
          "Current Revenue vs Additional Revenue", "Revenue Sharing, Profitability and One-Time Investment",
          "Government Partnership and Implementation Roadmap"]

if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir(parents=True)
for i in range(1, 11):
    Image.open(SRC / f"{i:02d}.png").convert("RGB").save(OUT / f"slide-{i:02d}.jpg", "JPEG", quality=88, optimize=True)
shutil.copyfile(PDF, OUT / "transit-andhra-pradesh.pdf")

figs = "\n".join(
    f'''    <figure id="s{i}">
      <img src="slide-{i:02d}.jpg" width="1920" height="1080" alt="Slide {i}: {html.escape(t)}" {'loading="lazy" ' if i > 1 else ''}decoding="async">
      <figcaption><span>{i:02d}</span>{html.escape(t)}</figcaption>
    </figure>''' for i, t in enumerate(TITLES, 1))

page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Transit · Andhra Pradesh proposal to APSRTC</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  :root {{ --ink:#0B0F12; --panel:#121820; --line:#24303B; --paper:#F5F2E9; --mute:#9AA6B2; --gold:#F4B544; }}
  * {{ box-sizing:border-box; }}
  html {{ scroll-behavior:smooth; scroll-padding-top:72px; }}
  body {{ margin:0; background:var(--ink); color:var(--paper); font:15px/1.5 "Segoe UI", system-ui, sans-serif; }}
  header {{ position:sticky; top:0; z-index:2; display:flex; align-items:center; gap:16px; padding:12px clamp(16px,4vw,40px);
           background:rgba(11,15,18,.92); backdrop-filter:blur(8px); border-bottom:1px solid var(--line); }}
  header h1 {{ margin:0; font:400 22px/1.2 Georgia, serif; }}
  header h1 em {{ color:var(--gold); font-style:italic; }}
  header p {{ margin:0; color:var(--mute); font-size:13px; }}
  header nav {{ margin-left:auto; display:flex; gap:8px; flex-wrap:wrap; }}
  a.btn {{ color:var(--ink); background:var(--gold); padding:8px 14px; border-radius:6px; text-decoration:none; font-weight:600; font-size:13px; white-space:nowrap; }}
  a.btn.ghost {{ color:var(--paper); background:transparent; border:1px solid var(--line); }}
  main {{ max-width:1280px; margin:0 auto; padding:24px clamp(12px,3vw,32px) 64px; }}
  .toc {{ display:flex; flex-wrap:wrap; gap:6px; margin:0 0 24px; padding:0; list-style:none; }}
  .toc a {{ display:block; color:var(--mute); text-decoration:none; font-size:12px; padding:5px 10px; border:1px solid var(--line); border-radius:999px; }}
  .toc a:hover, .toc a:focus-visible {{ color:var(--paper); border-color:var(--gold); }}
  figure {{ margin:0 0 28px; }}
  figure img {{ display:block; width:100%; height:auto; border:1px solid var(--line); border-radius:6px; background:var(--panel); }}
  figcaption {{ margin-top:8px; color:var(--mute); font-size:13px; }}
  figcaption span {{ color:var(--gold); font-family:Consolas, monospace; margin-right:10px; }}
  footer {{ color:var(--mute); font-size:12px; text-align:center; padding:0 16px 40px; }}
  @media (max-width:640px) {{ header {{ flex-wrap:wrap; }} header p {{ display:none; }} }}
</style>
</head>
<body>
<header>
  <div>
    <h1>Transit · <em>Andhra Pradesh</em></h1>
    <p>Proposal to APSRTC · 10 slides · figures sourced in the evidence register</p>
  </div>
  <nav>
    <a class="btn" href="transit-andhra-pradesh.pdf" download>Download PDF</a>
  </nav>
</header>
<main>
  <ol class="toc">
{chr(10).join(f'    <li><a href="#s{i}">{i:02d} {html.escape(t)}</a></li>' for i, t in enumerate(TITLES, 1))}
  </ol>
{figs}
</main>
<footer>Use the arrow keys or J and K to move between slides.</footer>
<script>
  const figs = [...document.querySelectorAll('figure')];
  const current = () => {{
    const y = window.scrollY + 80;
    let idx = 0;
    figs.forEach((f, i) => {{ if (f.offsetTop <= y) idx = i; }});
    return idx;
  }};
  document.addEventListener('keydown', e => {{
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    let step = 0;
    if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'j' || k === 'PageDown') step = 1;
    if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'k' || k === 'PageUp') step = -1;
    if (!step) return;
    e.preventDefault();
    const n = Math.min(figs.length - 1, Math.max(0, current() + step));
    figs[n].scrollIntoView({{ behavior: 'smooth' }});
  }});
</script>
</body>
</html>
'''
(OUT / "index.html").write_text(page, encoding="utf-8", newline="\n")
print("written", OUT, sum(p.stat().st_size for p in OUT.iterdir()) // 1024, "KB")
