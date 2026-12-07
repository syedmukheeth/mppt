"""
Publish the Andhra Pradesh edition as a full-screen web presentation (one slide at a time, like the
Telangana deck): arrow keys, overview grid (O), speaker notes (N), fullscreen (F), shortcuts (?),
slide number in the URL hash, swipe on touch screens, and a PDF download.

Copies the rendered slides (exports/qa-ap/NN.png, made by render.py) as JPEGs and the PDF into
public/andhra-pradesh/ (served by the existing Vite site at /andhra-pradesh/) and writes index.html.
Speaker notes come from content.py, the same source as the PPTX notes.
The React app and the Telangana edition are not touched.

Run after render.py:  python scripts/ap/build_web.py [extra output folder]
"""
from __future__ import annotations

import html
import json
import re
import shutil
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
import content  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "exports" / "qa-ap"
PDF = ROOT / "exports" / "transit-andhra-pradesh.pdf"
OUT = ROOT / "public" / "andhra-pradesh"
EXTRA = [Path(a) for a in sys.argv[1:]]


def plain(s: str) -> str:
    return re.sub(r"\*([^*]+)\*", r"\1", str(s)).strip()


slides = []
for i, s in enumerate(content.SLIDES, 1):
    n = s["notes"]
    slides.append({
        "src": f"slide-{i:02d}.jpg",
        "section": plain(s["section"]),
        "headline": plain(s["headline"]),
        "notes": [["What to explain", plain(n["explain"])],
                  ["How to explain the numbers", plain(n["numbers"])],
                  ["Why it matters", plain(n["matters"])],
                  ["Transition to next slide", plain(n["transition"])]],
    })
assert len(slides) == 10

PAGE = r'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#050608">
<title>Transit · Andhra Pradesh and APSRTC Presentation</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" as="image" href="slide-01.jpg">
<style>
  :root { --bg:#050608; --ink:#0B0F12; --panel:rgba(13,18,23,.94); --line:rgba(255,255,255,.09);
          --paper:#F5F2E9; --mute:#93A0AC; --gold:#F4B544; --mono:Consolas, "SF Mono", ui-monospace, monospace; }
  * { box-sizing:border-box; }
  html, body { margin:0; height:100%; background:var(--bg); color:var(--paper); overflow:hidden;
               font:14px/1.55 "Segoe UI", system-ui, sans-serif; -webkit-tap-highlight-color:transparent; }
  button { font:inherit; color:inherit; background:none; border:0; cursor:pointer; }
  .sr { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); }

  /* stage: one 16:9 slide, fitted to the window */
  .stage { position:fixed; inset:0; display:flex; align-items:center; justify-content:center; }
  .slide { position:relative; width:min(100vw, calc(100vh * 16 / 9)); aspect-ratio:16/9; }
  .slide img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; display:block;
               opacity:0; transition:opacity .28s ease; user-select:none; -webkit-user-drag:none; }
  .slide img.on { opacity:1; }

  /* progress */
  .progress { position:fixed; inset:0 0 auto; height:3px; background:rgba(255,255,255,.05); z-index:20; }
  .progress i { display:block; height:100%; background:var(--gold); transition:width .3s ease; }

  /* controls */
  .ctrl { position:fixed; right:0; bottom:0; z-index:20; padding:12px; transition:opacity .4s ease; }
  .bar { display:flex; align-items:center; gap:2px; padding:4px; border-radius:999px; background:var(--panel);
         border:1px solid var(--line); backdrop-filter:blur(10px); box-shadow:0 8px 30px rgba(0,0,0,.45); }
  .bar button, .bar a { height:32px; min-width:32px; padding:0 10px; border-radius:999px; display:inline-flex;
         align-items:center; justify-content:center; color:var(--mute); text-decoration:none; font-size:13px; }
  .bar button:hover, .bar a:hover, .bar button:focus-visible, .bar a:focus-visible { color:var(--paper); background:rgba(255,255,255,.07); outline:none; }
  .bar button[aria-pressed="true"] { color:var(--ink); background:var(--gold); }
  .count { font:12px var(--mono); color:var(--paper); padding:0 6px; letter-spacing:.04em; }
  .count b { color:var(--gold); font-weight:400; }
  .sep { width:1px; height:18px; background:var(--line); margin:0 4px; }
  body.idle .ctrl { opacity:0; }
  body.idle { cursor:none; }

  /* bottom sheet: speaker notes */
  .notes { position:fixed; left:0; right:0; bottom:0; z-index:15; max-height:58vh; overflow:auto;
           background:var(--panel); border-top:1px solid var(--line); backdrop-filter:blur(12px);
           padding:18px clamp(16px,3vw,40px) 64px; transform:translateY(100%); transition:transform .3s ease; }
  .notes.open { transform:none; }
  .notes h2 { margin:0 0 4px; font:12px var(--mono); letter-spacing:.14em; text-transform:uppercase; color:var(--paper); }
  .notes h2 span { color:var(--gold); }
  .notes .hl { margin:0 0 14px; color:var(--mute); font-size:13px; }
  .cols { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:12px; }
  .col { border:1px solid var(--line); border-radius:8px; padding:12px 14px; background:rgba(255,255,255,.02); }
  .col h3 { margin:0 0 8px; font:11px var(--mono); letter-spacing:.12em; text-transform:uppercase; color:var(--gold); }
  .col p { margin:0; font-size:13px; color:#DAD6CC; }
  .close { position:absolute; top:12px; right:14px; width:30px; height:30px; border-radius:50%; color:var(--mute); }
  .close:hover { color:var(--paper); background:rgba(255,255,255,.08); }

  /* overlays: overview and help */
  .overlay { position:fixed; inset:0; z-index:30; background:rgba(5,6,8,.97); overflow:auto; display:none;
             padding:28px clamp(16px,4vw,56px) 48px; }
  .overlay.open { display:block; }
  .overlay h2 { margin:0 0 20px; font:12px var(--mono); letter-spacing:.14em; text-transform:uppercase; color:var(--mute); }
  .grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(280px,1fr)); gap:18px; }
  .thumb { text-align:left; padding:0; }
  .thumb img { width:100%; aspect-ratio:16/9; display:block; border-radius:6px; border:1px solid var(--line); }
  .thumb.cur img { border-color:var(--gold); box-shadow:0 0 0 1px var(--gold); }
  .thumb:hover img, .thumb:focus-visible img { border-color:rgba(244,181,68,.6); }
  .thumb:focus-visible { outline:none; }
  .thumb div { display:flex; justify-content:space-between; gap:10px; margin-top:8px; font-size:12px; color:var(--mute); }
  .thumb div b { font:12px var(--mono); color:var(--gold); font-weight:400; }
  .keys { max-width:440px; margin:12vh auto 0; background:var(--ink); border:1px solid var(--line); border-radius:12px; padding:22px 24px; }
  .keys dl { display:grid; grid-template-columns:auto 1fr; gap:10px 18px; margin:0; }
  .keys dt { font:12px var(--mono); color:var(--gold); }
  .keys dd { margin:0; color:#DAD6CC; }

  @media (max-width:900px) { .cols { grid-template-columns:1fr 1fr; } }
  @media (max-width:560px) { .cols { grid-template-columns:1fr; } .hide-sm { display:none !important; } .ctrl { left:0; display:flex; justify-content:center; } }
  @media (prefers-reduced-motion:reduce) { * { transition:none !important; } }
</style>
</head>
<body>
<h1 class="sr">Transit: Andhra Pradesh proposal to APSRTC</h1>
<div class="progress" aria-hidden="true"><i id="prog"></i></div>

<main class="stage" id="stage" aria-live="polite">
  <div class="slide" id="slide"></div>
</main>

<div class="ctrl" id="ctrl">
  <div class="bar" role="toolbar" aria-label="Presentation controls">
    <button id="prev" title="Previous (←)" aria-label="Previous slide">&#8592;</button>
    <span class="count" id="count"><b>01</b> / 10</span>
    <button id="next" title="Next (→ / Space)" aria-label="Next slide">&#8594;</button>
    <span class="sep"></span>
    <button id="ovBtn" title="Slide overview (O)" aria-label="Slide overview" aria-pressed="false">&#9638;</button>
    <button id="notesBtn" title="Speaker notes (N)" aria-label="Speaker notes" aria-pressed="false">Notes</button>
    <a class="hide-sm" href="transit-andhra-pradesh.pdf" download title="Download PDF" aria-label="Download PDF">PDF</a>
    <button id="fsBtn" class="hide-sm" title="Fullscreen (F)" aria-label="Fullscreen">&#9974;</button>
    <button id="helpBtn" class="hide-sm" title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts">?</button>
  </div>
</div>

<section class="notes" id="notes" aria-label="Speaker notes">
  <button class="close" data-close="notes" aria-label="Close notes">&#10005;</button>
  <h2 id="notesTitle"></h2>
  <p class="hl" id="notesHl"></p>
  <div class="cols" id="notesCols"></div>
</section>

<section class="overlay" id="overview" aria-label="Slide overview">
  <button class="close" data-close="overview" aria-label="Close overview">&#10005;</button>
  <h2>Slide overview · Transit · Andhra Pradesh</h2>
  <div class="grid" id="grid"></div>
</section>

<section class="overlay" id="help" aria-label="Keyboard shortcuts">
  <div class="keys">
    <h2>Keyboard shortcuts</h2>
    <dl>
      <dt>→ Space PgDn</dt><dd>Next slide</dd>
      <dt>← PgUp</dt><dd>Previous slide</dd>
      <dt>Home / End</dt><dd>First / last slide</dd>
      <dt>1 to 9, 0</dt><dd>Go to slide (0 is slide 10)</dd>
      <dt>O</dt><dd>Slide overview</dd>
      <dt>N</dt><dd>Speaker notes</dd>
      <dt>F</dt><dd>Fullscreen</dd>
      <dt>Esc</dt><dd>Close panel</dd>
    </dl>
  </div>
</section>

<script>
const SLIDES = __SLIDES__;
const N = SLIDES.length;
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const slideEl = $('slide');
const imgs = SLIDES.map((s, i) => {
  const im = new Image();
  im.alt = `Slide ${i + 1} of ${N}: ${s.headline}`;
  im.decoding = 'async';
  im.draggable = false;
  slideEl.appendChild(im);
  return im;
});
const load = i => { if (i >= 0 && i < N && !imgs[i].src) imgs[i].src = SLIDES[i].src; };

$('grid').innerHTML = SLIDES.map((s, i) =>
  `<button class="thumb" data-go="${i}"><img src="${s.src}" alt="" loading="lazy"><div><b>${pad(i + 1)}</b><span>${esc(s.section)}</span></div></button>`).join('');

let cur = -1;
function go(i, push = true) {
  i = Math.max(0, Math.min(N - 1, i));
  if (i === cur) return;
  cur = i;
  [i, i + 1, i - 1, i + 2].forEach(load);
  imgs.forEach((im, k) => im.classList.toggle('on', k === i));
  $('count').innerHTML = `<b>${pad(i + 1)}</b> / ${N}`;
  $('prog').style.width = `${(i + 1) / N * 100}%`;
  $('prev').disabled = i === 0; $('next').disabled = i === N - 1;
  document.title = `${pad(i + 1)} ${SLIDES[i].section} · Transit · Andhra Pradesh`;
  const s = SLIDES[i];
  $('notesTitle').innerHTML = `Speaker notes · <span>Slide ${pad(i + 1)} / ${N}</span> · ${esc(s.section)}`;
  $('notesHl').textContent = s.headline;
  $('notesCols').innerHTML = s.notes.map(([h, p]) => `<div class="col"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
  document.querySelectorAll('.thumb').forEach((t, k) => t.classList.toggle('cur', k === i));
  const h = `#${i + 1}`;
  if (location.hash !== h) (push ? history.pushState : history.replaceState).call(history, null, '', h);
}
const fromHash = () => { const n = parseInt(location.hash.slice(1), 10); return Number.isFinite(n) ? n - 1 : 0; };
window.addEventListener('hashchange', () => go(fromHash(), false));
window.addEventListener('popstate', () => go(fromHash(), false));

function toggle(id, force) {
  const el = $(id), open = force ?? !el.classList.contains('open');
  if (open && id !== 'notes') ['overview', 'help'].forEach(o => o !== id && $(o).classList.remove('open'));
  el.classList.toggle('open', open);
  const btn = { notes: 'notesBtn', overview: 'ovBtn' }[id];
  if (btn) $(btn).setAttribute('aria-pressed', String(open));
  if (id === 'overview' && open) document.querySelector('.thumb.cur')?.scrollIntoView({ block: 'center' });
}
const anyOverlay = () => $('overview').classList.contains('open') || $('help').classList.contains('open');
function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

$('prev').onclick = () => go(cur - 1);
$('next').onclick = () => go(cur + 1);
$('ovBtn').onclick = () => toggle('overview');
$('notesBtn').onclick = () => toggle('notes');
$('fsBtn').onclick = fullscreen;
$('helpBtn').onclick = () => toggle('help');
document.querySelectorAll('[data-close]').forEach(b => b.onclick = e => { e.stopPropagation(); toggle(b.dataset.close, false); });
$('grid').addEventListener('click', e => { const t = e.target.closest('[data-go]'); if (t) { go(+t.dataset.go); toggle('overview', false); } });
$('help').addEventListener('click', e => { if (e.target === $('help')) toggle('help', false); });

// click the slide: right two thirds forward, left third back
$('stage').addEventListener('click', e => {
  if (anyOverlay()) return;
  const r = slideEl.getBoundingClientRect();
  go(e.clientX < r.left + r.width / 3 ? cur - 1 : cur + 1);
});

document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'Escape') { ['help', 'overview', 'notes'].some(o => $(o).classList.contains('open') && (toggle(o, false), true)); return; }
  if (k === 'o' || k === 'O') return toggle('overview');
  if (k === 'n' || k === 'N') return toggle('notes');
  if (k === 'f' || k === 'F') return fullscreen();
  if (k === '?') return toggle('help');
  if (anyOverlay()) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(N - 1);
  else if (/^[0-9]$/.test(k)) go(k === '0' ? 9 : +k - 1);
});

// swipe
let tx = null, ty = null;
$('stage').addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
$('stage').addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
  tx = null;
});

// hide the control bar when the mouse rests
let idle;
const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle);
  idle = setTimeout(() => { if (!$('ctrl').matches(':hover')) document.body.classList.add('idle'); }, 2600); };
['mousemove', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, wake, { passive: true }));

go(fromHash(), false);
wake();
</script>
</body>
</html>
'''

page = PAGE.replace("__SLIDES__", json.dumps(slides, ensure_ascii=False).replace("</", "<\\/"))
fav = ROOT / "public" / "favicon.svg"

for out in [OUT, *EXTRA]:
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("slide-*.jpg"):
        old.unlink()
    for i in range(1, 11):
        Image.open(SRC / f"{i:02d}.png").convert("RGB").save(out / f"slide-{i:02d}.jpg", "JPEG", quality=90, optimize=True)
    shutil.copyfile(PDF, out / "transit-andhra-pradesh.pdf")
    shutil.copyfile(fav, out / "favicon.svg")
    (out / "index.html").write_text(page, encoding="utf-8", newline="\n")
    print("written", out)
