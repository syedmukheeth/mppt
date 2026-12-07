"""
Build exports/transit-andhra-pradesh.pptx: a native, editable 10-slide 16:9 deck in the Transit
dark editorial design language (ink background, serif headlines with marigold italic emphasis,
mono eyebrows, card panels). All figures come from content.py / docs/andhra-pradesh-model.json.

Run: python scripts/ap/build_deck.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

sys.path.insert(0, str(Path(__file__).resolve().parent))
import content as C  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "exports" / "transit-andhra-pradesh.pptx"

INK = RGBColor(0x0B, 0x0F, 0x12)
INK2 = RGBColor(0x14, 0x18, 0x1D)
CARD = RGBColor(0x16, 0x1B, 0x21)
CARD_HI = RGBColor(0x1E, 0x24, 0x2B)
LINE = RGBColor(0x2C, 0x31, 0x37)
LINE2 = RGBColor(0x3E, 0x44, 0x4B)
PAPER = RGBColor(0xF5, 0xF2, 0xE9)
MUTE = RGBColor(0xD0, 0xD5, 0xDB)
FAINT = RGBColor(0xA6, 0xAE, 0xB8)
MARI = RGBColor(0xF4, 0xB5, 0x44)
EMER = RGBColor(0x49, 0xC6, 0x9B)
TEAL = RGBColor(0x42, 0xBD, 0xB1)
SKY = RGBColor(0x79, 0xA9, 0xF5)
ROSE = RGBColor(0xE5, 0x8A, 0xA7)
ORANGE = RGBColor(0xF2, 0x8C, 0x48)

SERIF = "Georgia"
SANS = "Segoe UI"
SANS_B = "Segoe UI Semibold"
MONO = "Consolas"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]
W = 13.333
MX = 0.6


# ------------------------------------------------------------------------------------------ helpers
def _font(run, size, font=SANS, color=PAPER, bold=False, italic=False):
    run.font.size = Pt(size)
    run.font.name = font
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    rpr = run._r.get_or_add_rPr()
    for tag in ("a:latin", "a:cs"):
        el = rpr.find(qn(tag))
        if el is None:
            el = rpr.makeelement(qn(tag), {})
            rpr.append(el)
        el.set("typeface", font)


def text(slide, x, y, w, h, content, size=14, font=SANS, color=PAPER, bold=False, italic=False, align="l",
         anchor="t", spacing=None, emph=MARI, emph_font=None, line_spacing=1.1):
    """content: str with *emphasis* markup, or list of paragraphs (each str or (str, dict overrides))."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = Inches(0)
    tf.margin_top = tf.margin_bottom = Inches(0)
    tf.vertical_anchor = {"t": MSO_ANCHOR.TOP, "m": MSO_ANCHOR.MIDDLE, "b": MSO_ANCHOR.BOTTOM}[anchor]
    paras = content if isinstance(content, list) else [content]
    for i, p in enumerate(paras):
        opts = {}
        if isinstance(p, tuple):
            p, opts = p
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = {"l": PP_ALIGN.LEFT, "c": PP_ALIGN.CENTER, "r": PP_ALIGN.RIGHT}[opts.get("align", align)]
        para.line_spacing = opts.get("line_spacing", line_spacing)
        if spacing is not None or "space" in opts:
            para.space_after = Pt(opts.get("space", spacing))
        for j, part in enumerate(re.split(r"(\*[^*]+\*)", p)):
            if not part:
                continue
            r = para.add_run()
            is_em = part.startswith("*") and part.endswith("*")
            r.text = part[1:-1] if is_em else part
            _font(r, opts.get("size", size), (emph_font or font) if is_em else opts.get("font", font),
                  emph if is_em else opts.get("color", color), opts.get("bold", bold),
                  True if (is_em and (emph_font or font) == SERIF) else opts.get("italic", italic))
    return tb


def rect(slide, x, y, w, h, fill=CARD, line=LINE, radius=0.06, weight=0.75, shape=MSO_SHAPE.ROUNDED_RECTANGLE):
    s = slide.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    if fill is None:
        s.fill.background()
    else:
        s.fill.solid()
        s.fill.fore_color.rgb = fill
    if line is None:
        s.line.fill.background()
    else:
        s.line.color.rgb = line
        s.line.width = Pt(weight)
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        s.adjustments[0] = min(radius / min(w, h), 0.5)
    s.shadow.inherit = False
    s.text_frame.text = ""
    return s


def card(slide, x, y, w, h, hi=False, accent=None):
    s = rect(slide, x, y, w, h, fill=CARD_HI if hi else CARD, line=(MARI if hi else LINE), weight=1.25 if hi else 0.75)
    if accent is not None:
        rect(slide, x + 0.0, y + 0.18, 0.05, h - 0.36, fill=accent, line=None, radius=0.02)
    return s


def hline(slide, x, y, w, color=LINE, weight=0.75):
    c = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x), Inches(y), Inches(x + w), Inches(y))
    c.line.color.rgb = color
    c.line.width = Pt(weight)
    return c


def line(slide, x1, y1, x2, y2, color=LINE2, weight=1.0):
    c = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.rgb = color
    c.line.width = Pt(weight)
    return c


def dot(slide, cx, cy, d, fill=MARI, line_c=None):
    s = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(cx - d / 2), Inches(cy - d / 2), Inches(d), Inches(d))
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    if line_c is None:
        s.line.fill.background()
    else:
        s.line.color.rgb = line_c
        s.line.width = Pt(1)
    s.shadow.inherit = False
    return s


def pill(slide, x, y, label, color=MARI, w=None, align_right=True):
    w = w or (0.105 * len(label) + 0.4)
    x0 = x - w if align_right else x
    s = rect(slide, x0, y, w, 0.32, fill=INK2, line=color, radius=0.16, weight=0.75)
    text(slide, x0, y + 0.065, w, 0.22, label.upper(), size=8.5, font=MONO, color=color, align="c")
    return s


def frame(n, section, headline, tag=None, sub=None):
    s = prs.slides.add_slide(BLANK)
    bg = s.background.fill
    bg.solid()
    bg.fore_color.rgb = INK
    # subtle top marigold progress rule, like the web deck
    rect(s, 0, 0, W * n / 10, 0.045, fill=MARI, line=None, shape=MSO_SHAPE.RECTANGLE)
    text(s, MX, 0.42, 8, 0.25, f"{n:02d}  ·  {section.upper()}", size=10, font=MONO, color=MARI)
    if tag:
        pill(s, W - MX, 0.36, tag)
    text(s, MX, 0.74, W - 2 * MX, 0.95, headline, size=27, font=SERIF, color=PAPER, emph_font=SERIF, line_spacing=1.0)
    if sub:
        text(s, MX, 1.58, W - 2 * MX, 0.3, sub, size=12.5, color=MUTE)
    hline(s, MX, 7.0, W - 2 * MX, color=LINE)
    text(s, MX, 7.1, 3.0, 0.22, "TRANSIT  ·  ANDHRA PRADESH & APSRTC", size=8, font=MONO, color=FAINT)
    text(s, 3.55, 7.08, 8.4, 0.3, C.FOOT[n], size=8, color=FAINT, align="c")
    text(s, W - MX - 0.8, 7.1, 0.8, 0.22, f"{n:02d} / 10", size=8, font=MONO, color=FAINT, align="r")
    return s


def notes(s, n):
    sl = C.SLIDES[n - 1]
    nt = sl["notes"]
    s.notes_slide.notes_text_frame.text = (
        f"Slide {n:02d}. {sl['section']}: {sl['headline']}\n\n"
        f"WHAT TO EXPLAIN:\n{nt['explain']}\n\n"
        f"HOW TO EXPLAIN THE NUMBERS:\n{nt['numbers']}\n\n"
        f"WHY IT MATTERS TO GOVERNMENT:\n{nt['matters']}\n\n"
        f"TRANSITION:\n{nt['transition']}")


def eyebrow(s, x, y, label, color=MARI, w=5):
    text(s, x, y, w, 0.2, label.upper(), size=8.5, font=MONO, color=color)


def stat(s, x, y, w, label, value, sub=None, color=PAPER, vsize=24):
    eyebrow(s, x, y, label, FAINT, w)
    text(s, x, y + 0.22, w, 0.5, value, size=vsize, font=SANS_B, color=color)
    if sub:
        text(s, x, y + 0.22 + vsize / 72 + 0.08, w, 0.4, sub, size=9.5, color=MUTE)


def tag_line(s, x, y, w, label, color):
    rect(s, x, y + 0.045, 0.09, 0.09, fill=color, line=None, shape=MSO_SHAPE.OVAL)
    text(s, x + 0.17, y, w - 0.17, 0.2, label, size=9, color=MUTE)


def table(s, x, y, col_w, rows, header=True, size=9.5, row_h=0.3, head_color=MARI, zebra=False, bold_last=False,
          col_align=None, colors=None):
    """rows: list of lists of str. col_w: list of widths (in)."""
    col_align = col_align or ["l"] + ["r"] * (len(col_w) - 1)
    yy = y
    for i, row in enumerate(rows):
        is_head = header and i == 0
        last = bold_last and i == len(rows) - 1
        h = row_h if not isinstance(row, dict) else row["h"]
        cells = row if not isinstance(row, dict) else row["cells"]
        if zebra and not is_head and i % 2 == 0:
            rect(s, x - 0.05, yy - 0.02, sum(col_w) + 0.1, h, fill=INK2, line=None, shape=MSO_SHAPE.RECTANGLE)
        xx = x
        for j, (cw, cell) in enumerate(zip(col_w, cells)):
            col = head_color if is_head else (colors[i][j] if colors and colors[i] and colors[i][j] else (PAPER if j == 0 or last else MUTE))
            text(s, xx + (0.05 if col_align[j] == "l" else 0), yy + 0.04, cw - 0.1, h - 0.04, cell,
                 size=(8.5 if is_head else size), font=(MONO if is_head else (SANS_B if (last or j == 0) else SANS)),
                 color=col, align=col_align[j])
            xx += cw
        yy += h
        hline(s, x, yy - 0.01, sum(col_w), color=(LINE2 if is_head else LINE), weight=0.5)
    return yy


J = C.J
F = C.F
AD = C.AD
inr, ind, cr, lk = C.inr, C.ind, C.cr, C.lakh_count

# ============================================================================== 1 Cover
s = prs.slides.add_slide(BLANK)
s.background.fill.solid()
s.background.fill.fore_color.rgb = INK
rect(s, 0, 0, W * 0.1, 0.045, fill=MARI, line=None, shape=MSO_SHAPE.RECTANGLE)
text(s, MX, 0.55, 9, 0.25, "■  TRANSIT  ·  PROPOSAL TO THE GOVERNMENT OF ANDHRA PRADESH AND APSRTC", size=10, font=MONO, color=MARI)
pill(s, W - MX, 0.48, "Andhra Pradesh edition · 01 / 10")

# Network motif: 10 cities placed by longitude/latitude, sized by population, joined by trunk routes
GEO = {"vsp": (83.22, 17.69), "vja": (80.65, 16.51), "tpt": (79.42, 13.63), "gnt": (80.44, 16.31), "nlr": (79.99, 14.44),
       "knl": (78.04, 15.83), "rjy": (81.80, 17.00), "kkd": (82.25, 16.99), "atp": (77.60, 14.68), "kdp": (78.82, 14.47)}
PX0, PY0, PW, PH = 7.6, 1.35, 4.9, 4.15
lon0, lon1, lat0, lat1 = 77.3, 83.6, 13.3, 18.0


def geo(k):
    lo, la = GEO[k]
    return PX0 + (lo - lon0) / (lon1 - lon0) * PW, PY0 + (lat1 - la) / (lat1 - lat0) * PH


for a, b in [("vsp", "kkd"), ("kkd", "rjy"), ("rjy", "vja"), ("vja", "gnt"), ("gnt", "nlr"), ("nlr", "tpt"), ("tpt", "kdp"),
             ("kdp", "atp"), ("atp", "knl"), ("knl", "vja"), ("kdp", "nlr"), ("knl", "kdp"), ("gnt", "knl")]:
    (x1, y1), (x2, y2) = geo(a), geo(b)
    line(s, x1, y1, x2, y2, color=LINE2, weight=1.25)
popmax = max(c["population"] for c in J["cities"])
for c in J["cities"]:
    cx, cy = geo(c["key"])
    d = 0.12 + 0.34 * (c["population"] / popmax) ** 0.5
    dot(s, cx, cy, d + 0.18, fill=INK2, line_c=(MARI if c["tier"] == "A" else LINE2))
    dot(s, cx, cy, d, fill=(MARI if c["tier"] == "A" else (TEAL if c["tier"] == "B" else SKY)))
    side = {"vsp": "u", "rjy": "u", "kkd": "r", "gnt": "l", "atp": "l"}.get(c["key"], "r")
    r_ = d / 2 + 0.14
    lx, ly, al = {"r": (cx + r_, cy - 0.11, "l"), "l": (cx - r_ - 1.6, cy - 0.11, "r"),
                  "u": (cx - 0.8, cy - r_ - 0.24, "c"), "d": (cx - 0.8, cy + r_ + 0.02, "c")}[side]
    text(s, lx, ly, 1.6, 0.22, c["name"], size=9.5, color=(PAPER if c["tier"] == "A" else MUTE),
         font=(SANS_B if c["tier"] == "A" else SANS), align=al)
text(s, PX0, PY0 + PH + 0.12, PW, 0.22, "Illustrative network: ten priority cities, sized by Census 2011 population. Not to scale.",
     size=8, color=FAINT)

text(s, MX, 1.55, 6.6, 1.2, "Transit", size=80, font=SERIF, color=PAPER)
text(s, MX, 2.85, 6.6, 0.9, "*Integrated Digital Public Transport and Revenue Growth Platform*", size=26, font=SERIF,
     emph_font=SERIF, line_spacing=1.0)
text(s, MX, 3.95, 6.3, 1.2, C.STRATEGIC, size=13.5, color=MUTE, line_spacing=1.2)
hline(s, MX, 5.75, W - 2 * MX, color=LINE)
cols = [("Prepared for", "Government of Andhra Pradesh · Transport Department · APSRTC"),
        ("Statewide network", f"{ind(F['fleet_held'])} buses · {F['depots']} depots · {lk(F['pax_day_ytd'])} passengers a day"),
        ("Commercial model", f"One-time build {inr(J['build']['price_ex_gst'])} excl. GST · no per-bus fee · 25% of gross ads to APSRTC"),
        ("Principle", "Stree Shakti free travel continues unchanged. Commercial revenue is additional.")]
for i, (h, b) in enumerate(cols):
    x = MX + i * 3.06
    eyebrow(s, x, 5.92, h)
    text(s, x, 6.17, 2.85, 0.7, b, size=10.5, color=PAPER, line_spacing=1.15)
hline(s, MX, 7.0, W - 2 * MX, color=LINE)
text(s, MX, 7.1, 3.0, 0.22, "TRANSIT  ·  ANDHRA PRADESH & APSRTC", size=8, font=MONO, color=FAINT)
text(s, 3.55, 7.08, 8.4, 0.3, C.FOOT[1], size=8, color=FAINT, align="c")
text(s, W - MX - 0.8, 7.1, 0.8, 0.22, "01 / 10", size=8, font=MONO, color=FAINT, align="r")
notes(s, 1)

# ============================================================================== 2 Landscape
s = frame(2, "APSRTC Landscape",
          f"APSRTC carries *{lk(F['pax_day_ytd'])} passengers a day*, but each kilometre costs more than it earns.",
          tag="Official · At a Glance 01.10.2026")
tiles = [
    ("Buses held, Sep 2026", ind(F["fleet_held"]), f"{ind(F['fleet_rtc'])} RTC-owned · {ind(F['fleet_hired'])} hired"),
    ("Depots · bus stations", f"{F['depots']} · {F['bus_stations']}", f"{ind(F['routes'])} routes · 27 districts, 4 zones"),
    ("Passengers per day", lk(F["pax_day_ytd"]), f"Apr to Sep 2026 · {lk(F['pax_day_fy25'])} in FY 2024-25"),
    ("Average daily earnings", f"₹{F['earn_day_ytd_lakh'] / 100:,.2f} Cr", f"Apr to Sep 2026 · ₹{F['earn_day_fy26_lakh'] / 100:,.2f} Cr in FY 2025-26"),
    ("Occupancy ratio", f"{F['or_ytd']:.2f}%", f"Apr to Sep 2026 · {F['or_fy25']:.2f}% in FY 2024-25"),
    ("Employees", ind(F["employees"]), f"{F['km_day_ytd_lakh']:.2f} lakh km operated a day"),
]
for i, (lab, val, sub) in enumerate(tiles):
    cx = MX + (i % 3) * 2.42
    cy = 2.0 + (i // 3) * 1.72
    card(s, cx, cy, 2.27, 1.55)
    stat(s, cx + 0.2, cy + 0.2, 1.95, lab, val, sub, vsize=22)
# financial position
fx = MX + 7.38
card(s, fx, 2.0, W - MX - fx, 3.27, hi=True)
eyebrow(s, fx + 0.25, 2.18, "Financial position (operational, unaudited)")
gepk, cpk = F["gepk_jun26_ps"] / 100, F["cpk_jun26_ps"] / 100
bw = W - MX - fx - 0.5
for i, (lab, v, colr) in enumerate([("Gross earnings per km, Apr to Jun 2026", gepk, EMER), ("Cost per km, Apr to Jun 2026", cpk, ORANGE)]):
    yy = 2.55 + i * 0.66
    text(s, fx + 0.25, yy, bw - 1.2, 0.22, lab, size=10, color=MUTE)
    text(s, fx + 0.25 + bw - 1.2, yy - 0.04, 1.2, 0.3, f"₹{v:.2f}", size=15, font=SANS_B, color=colr, align="r")
    rect(s, fx + 0.25, yy + 0.3, bw, 0.13, fill=INK2, line=None, radius=0.06)
    rect(s, fx + 0.25, yy + 0.3, bw * v / 70, 0.13, fill=colr, line=None, radius=0.06)
text(s, fx + 0.25, 3.92, bw, 0.25, f"Gap: *{C.CUR['cost_gap_ps_jun26']:.0f} paise lost on every kilometre*", size=11, color=PAPER)
hline(s, fx + 0.25, 4.27, bw)
stat(s, fx + 0.25, 4.38, bw / 2 - 0.1, "Loss Apr 2025 to Feb 2026", cr(abs(F["pl_fy26_to_feb_cr"])), None, ROSE, vsize=18)
stat(s, fx + 0.25 + bw / 2, 4.38, bw / 2, "Loss Apr to Jun 2026", cr(abs(F["pl_fy27_to_jun_cr"])), None, ROSE, vsize=18)
# existing digital services
card(s, MX, 5.55, W - 2 * MX, 1.25)
eyebrow(s, MX + 0.25, 5.7, "Digital services APSRTC already runs (we integrate, not replace)")
svc = [("UTS ePOS ticketing", "UPI and QR, built under a 2022 MSA with ixigo-AbhiBus"),
       ("OPRS reservations", "111 bus stations · 3,585 services · 2,051 agents"),
       ("Ticket machines", f"{ind(F['tims'])} TIMs in use, incl. 20% spares"),
       ("Passes and tracking", "Online passes since 2015 · 135 centres · Live Track app")]
for i, (h, b) in enumerate(svc):
    x = MX + 0.25 + i * 3.03
    text(s, x, 6.0, 2.85, 0.25, h, size=11, font=SANS_B, color=PAPER)
    text(s, x, 6.27, 2.85, 0.45, b, size=9.5, color=MUTE, line_spacing=1.1)
notes(s, 2)

# ============================================================================== 3 Stree Shakti
SS = C.SS
s = frame(3, "Stree Shakti and Financial Sustainability",
          f"Stree Shakti serves *{lk(F['ss_women_day'], 0)} women a day*. The finance question is reimbursement, not lost fares.",
          tag="Reported figures · confirmation required")
card(s, MX, 2.0, 3.55, 4.8)
eyebrow(s, MX + 0.25, 2.17, "The scheme")
facts = [("Launched", "15 August 2025"),
         ("Who travels free", "Women, girls and transgender persons domiciled in AP"),
         ("Where", "Palle Velugu, Ultra Palle Velugu, City Ordinary, Metro Express, Express"),
         ("Free journeys", f"{F['ss_journeys_cr']} crore by 5 Oct 2026"),
         ("Women's share of riders", "40% before, 62% by Aug 2026"),
         ("Occupancy, all services", f"{F['or_fy25']:.1f}% (FY25) to {F['or_ytd']:.1f}% (FY27 YTD)")]
yy = 2.48
for h, b in facts:
    text(s, MX + 0.25, yy, 3.1, 0.2, h.upper(), size=8, font=MONO, color=FAINT)
    text(s, MX + 0.25, yy + 0.2, 3.1, 0.5, b, size=10.5, color=PAPER, line_spacing=1.05)
    yy += 0.71
# A-F ladder
lx = MX + 3.75
lw = 5.55
card(s, lx, 2.0, lw, 4.8, hi=True)
eyebrow(s, lx + 0.25, 2.17, "Six quantities kept separate (Rs crore)")
ladder = [
    ("A", "Value of free journeys to Oct 2026", SS["A_value_free_journeys_cr"], SKY, "Saving to women. Not an APSRTC loss."),
    ("B", "Fares women paid before the scheme (illustrative)", SS["B_fares_previously_paid_cr"], TEAL, "A x 9.47 lakh / 24 lakh riders"),
    ("C", "Reimbursement run-rate, per year", SS["C_entitlement_runrate_year_cr"], MARI, "₹160 Cr a month, as reported"),
    ("D", "Released to APSRTC, to Aug 2026", SS["D_released_to_aug26_cr"], EMER, "Transport Minister, as reported"),
]
mx_v = 3600
yy = 2.5
for code, lab, v, colr, sub in ladder:
    text(s, lx + 0.25, yy, 0.3, 0.3, code, size=16, font=SERIF, color=colr)
    text(s, lx + 0.6, yy + 0.02, 3.3, 0.22, lab, size=10, color=PAPER)
    text(s, lx + lw - 1.45, yy - 0.02, 1.2, 0.3, f"₹{v:,.0f}", size=14, font=SANS_B, color=colr, align="r")
    rect(s, lx + 0.6, yy + 0.3, (lw - 0.85) * v / mx_v, 0.12, fill=colr, line=None, radius=0.05)
    text(s, lx + 0.6, yy + 0.46, 4.5, 0.2, sub, size=8.5, color=FAINT)
    yy += 0.78
for code, lab, sub in [("E", "Outstanding reimbursement", "Not officially documented. Unions sought ₹350 Cr/month for all concessions (Jul 2026)"),
                       ("F", "Extra operating cost from demand", "Not published. 180 extra buses sought in Visakhapatnam")]:
    text(s, lx + 0.25, yy, 0.3, 0.3, code, size=16, font=SERIF, color=ROSE)
    text(s, lx + 0.6, yy + 0.02, 4.6, 0.22, lab, size=10, color=PAPER)
    text(s, lx + 0.6, yy + 0.25, 4.7, 0.3, sub, size=8.5, color=FAINT)
    yy += 0.55
# budget and role
rx = lx + lw + 0.2
rw = W - MX - rx
card(s, rx, 2.0, rw, 2.55)
eyebrow(s, rx + 0.22, 2.17, "Budget 2026-27 (BE)")
text(s, rx + 0.22, 2.45, rw - 0.4, 0.45, cr(SS["budget_be_2627_cr"], 0), size=24, font=SANS_B, color=PAPER)
text(s, rx + 0.22, 2.95, rw - 0.4, 0.5, "allocated for Stree Shakti (PRS analysis of the State Budget)", size=9.5, color=MUTE)
text(s, rx + 0.22, 3.5, rw - 0.4, 0.9, f"*{cr(SS['budget_gap_vs_runrate_cr'], 0)} below* the reported ₹1,920 Cr yearly run-rate. "
     f"Risk of arrears if not revised.", size=10.5, color=PAPER, line_spacing=1.1)
card(s, rx, 4.7, rw, 2.1)
eyebrow(s, rx + 0.22, 4.87, "What Transit adds", EMER)
text(s, rx + 0.22, 5.15, rw - 0.4, 1.6,
     ["Free travel stays unchanged.", "Digital zero-fare records can speed claim checks, if APSRTC approves.",
      "New commercial income is additional to reimbursement."], size=10, color=MUTE, spacing=5)
notes(s, 3)

# ============================================================================== 4 Marketing
s = frame(4, "Marketing Strategy and Passenger Growth",
          "Acquire riders city by city, starting with *Visakhapatnam, Vijayawada and Tirupati*.",
          tag="Estimates · pilot to measure")
base_rows = {r["key"]: r for r in AD["base"]["rows"]}
CITY_PLAN = {
    "vsp": ("Port, steel and IT workers; Andhra University and GITAM students", "Campus ambassadors, station QR, Telugu Instagram/YouTube", "Malls, education, beach tourism, airport route"),
    "vja": ("Secretariat and HoD staff; PNBS hub traders; students", "Employee pass desks, WhatsApp depot groups, college fests", "Retail, coaching, Kanaka Durga festival seasons"),
    "tpt": ("Pilgrims (multi-lingual), SVU students, new e-bus riders", "Station kiosks, hotel tie-ups, Tamil/Kannada/Hindi UI", "Hospitality, travel. TTD rules apply in Tirumala"),
    "gnt": ("Coaching students, Amaravati commuters, chilli-yard traders", "Coaching centre tie-ups, referral codes", "Education, agri inputs, local retail"),
}
rows = [["City", "Census 2011", "Daily journeys (est.)", "Base app users", "Who we target", "Channels", "Advertising fit"]]
for k in ("vsp", "vja", "tpt", "gnt"):
    c = next(x for x in J["cities"] if x["key"] == k)
    p = CITY_PLAN[k]
    rows.append([c["name"], ind(c["population"]), ind(c["journeys"]), ind(base_rows[k]["mau"]), p[0], p[1], p[2]])
tb_rows = [x for x in J["cities"] if x["tier"] != "A" and x["key"] != "gnt"]
rows.append(["Nellore, Kurnool, Rajahmundry, Kakinada, Anantapur, Kadapa", ind(sum(x["population"] for x in tb_rows)),
             ind(sum(x["journeys"] for x in tb_rows)), ind(sum(base_rows[x["key"]]["mau"] for x in tb_rows)),
             "District HQ commuters, JNTU and polytechnic students, pilgrims (Srisailam, Puttaparthi)",
             "Phase 2: depot-led QR drives, college MoUs", "Local merchants, Godavari Pushkaralu 2027 (dates to confirm)"])
cw = [1.55, 0.95, 1.15, 0.95, 2.75, 2.55, 2.23]
rows_fmt = [rows[0]] + [dict(h=0.72, cells=r) for r in rows[1:]]
table(s, MX, 1.95, cw, rows_fmt, size=9, row_h=0.36, col_align=["l", "r", "r", "r", "l", "l", "l"])
yb = 1.95 + 0.36 + 0.72 * 5 + 0.15
levers = [("Acquisition cost (assumed)", "₹60 / ₹40 / ₹30 per user", "Conservative / base / optimistic. No AP data yet."),
          ("Year-1 marketing, base", inr(C.CO["base"]["years"][0]["marketing"]), f"{ind(C.CO['base']['years'][0]['marketing'] / 40)} users at ₹40"),
          ("Existing lever", "RTC e-wallet 5% cash back", "Already offered by APSRTC (AP-64)"),
          ("Needs APSRTC approval", "Referral credit, weekly pass", "Proposals only; no price assumed")]
for i, (h, v, sub) in enumerate(levers):
    x = MX + i * 3.06
    card(s, x, yb, 2.9, 0.9)
    eyebrow(s, x + 0.18, yb + 0.12, h, FAINT, 2.6)
    text(s, x + 0.18, yb + 0.33, 2.6, 0.3, v, size=12.5, font=SANS_B, color=MARI if i < 2 else PAPER)
    text(s, x + 0.18, yb + 0.62, 2.65, 0.25, sub, size=8.5, color=MUTE)
notes(s, 4)

# ============================================================================== 5 Advertising
s = frame(5, "Advertising Revenue Opportunity",
          f"In-app advertising adds *{inr(AD['conservative']['gross_year'], 1)} to {inr(AD['optimistic']['gross_year'], 1)} a year gross*: real, but modest.",
          tag="Assumptions · not a forecast")
# funnel (base)
card(s, MX, 2.0, 4.15, 4.8)
eyebrow(s, MX + 0.25, 2.17, "Base-case funnel, statewide")
b = AD["base"]
riders = sum(r["riders"] for r in b["rows"])
fun = [("Unique riders a day", riders, PAPER), ("Monthly app users", b["mau"], PAPER), ("Daily app users", b["dau"], PAPER),
       ("Impressions a month", sum(r["imps_month"] for r in b["rows"]), PAPER), ("Sold impressions a month", b["monetized_month"], MARI)]
yy = 2.5
for i, (lab, v, colr) in enumerate(fun):
    wbar = 3.6 * (0.5 + 0.5 * (1 - i / 5))
    rect(s, MX + 0.25, yy, wbar, 0.52, fill=INK2, line=LINE2, radius=0.08)
    text(s, MX + 0.4, yy + 0.06, wbar - 0.3, 0.2, lab.upper(), size=7.5, font=MONO, color=FAINT)
    text(s, MX + 0.4, yy + 0.23, wbar - 0.3, 0.3, ind(v), size=13, font=SANS_B, color=colr)
    yy += 0.63
text(s, MX + 0.25, yy + 0.05, 3.7, 0.9,
     ["Revenue = monetised impressions / 1,000 x eCPM, plus sponsorship packages.",
      "eCPM ₹40 to ₹150 by city tier and scenario."], size=9, color=MUTE, spacing=3)
# city chart (base, gross per year, Rs lakh)
cx0 = MX + 4.35
card(s, cx0, 2.0, 4.6, 4.8)
eyebrow(s, cx0 + 0.25, 2.17, "Base-case gross by city, Rs lakh a year")
cd = CategoryChartData()
crows = sorted(b["rows"], key=lambda r: -r["gross_year"])
cd.categories = [r["name"].replace("Rest of Andhra Pradesh (inter-city and rural)", "Rest of AP") for r in crows]
cd.add_series("Gross", [round(r["gross_year"] / 1e5, 2) for r in crows])
gf = s.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, Inches(cx0 + 0.1), Inches(2.4), Inches(4.4), Inches(4.3), cd)
ch = gf.chart
ch.has_legend = False
ch.has_title = False
ch.font.size = Pt(9)
ch.font.color.rgb = MUTE
ch.font.name = SANS
plot = ch.plots[0]
plot.gap_width = 45
plot.has_data_labels = True
plot.data_labels.number_format = '0.0'
plot.data_labels.number_format_is_linked = False
plot.data_labels.position = XL_LABEL_POSITION.OUTSIDE_END
plot.data_labels.font.size = Pt(8.5)
plot.data_labels.font.color.rgb = PAPER
ser = plot.series[0]
ser.format.fill.solid()
ser.format.fill.fore_color.rgb = MARI
for i, r in enumerate(crows):
    pt = ser.points[i]
    pt.format.fill.solid()
    pt.format.fill.fore_color.rgb = {"A": MARI, "B": TEAL, "C": SKY}[r["tier"]]
va = ch.value_axis
va.visible = False
va.has_major_gridlines = False
ca = ch.category_axis
ca.reverse_order = True
ca.format.line.color.rgb = LINE
ca.tick_labels.font.size = Pt(8.5)
ca.tick_labels.font.color.rgb = MUTE
ca.has_major_gridlines = False
# scenarios
sx = cx0 + 4.8
sw = W - MX - sx
for i, (sc, colr) in enumerate([("conservative", SKY), ("base", MARI), ("optimistic", EMER)]):
    a = AD[sc]
    yy = 2.0 + i * 1.33
    card(s, sx, yy, sw, 1.2, hi=(sc == "base"))
    eyebrow(s, sx + 0.2, yy + 0.13, C.SCN[sc], colr)
    text(s, sx + 0.2, yy + 0.35, sw - 0.4, 0.35, inr(a["gross_year"]), size=19, font=SANS_B, color=colr)
    text(s, sx + 0.2, yy + 0.75, sw - 0.4, 0.4, f"gross a year · net after ad costs {inr(a['net_year'])}", size=9, color=MUTE)
card(s, sx, 6.0, sw, 0.8)
text(s, sx + 0.2, 6.1, sw - 0.35, 0.65, "Excluded: tobacco, alcohol, gambling and betting, real-money gaming, political, adult.",
     size=8.5, color=MUTE, line_spacing=1.05)
notes(s, 5)

# ============================================================================== 6 Passes + AbhiBus
s = frame(6, "Bus Passes, AbhiBus and Partnerships",
          "Grow passes through the app, and *count only riders who are genuinely new*.",
          tag="Official tariffs · subscribers unpublished")
cw3 = (W - 2 * MX - 0.4) / 3
# existing passes
x = MX
card(s, x, 2.0, cw3, 4.8)
eyebrow(s, x + 0.22, 2.17, "Existing passes (official tariffs)")
prow = [["Pass", "Rs/month"],
        ["General Bus Ticket, City Ordinary", ind(F["pass_gbt_ord"])],
        ["General Bus Ticket, Metro Express", ind(F["pass_gbt_mexp"])],
        ["General route pass, to 8 / 20 km", "400 / 960"],
        ["Student city route pass, 4 to 22 km", "120 to 270"],
        ["Student General Bus Ticket (city)", ind(F["pass_sgbt_city"])],
        ["AP Secretariat pass (2/3 Govt share)", ind(F["pass_secretariat"])],
        ["Travel As You Like day ticket", "100 / day"],
        ["Students under 12; girls to Class X", "Free"]]
table(s, x + 0.22, 2.45, [cw3 - 1.35, 0.95], prow, size=9.5, row_h=0.37)
text(s, x + 0.22, 5.9, cw3 - 0.4, 0.8, "Subscriber numbers and pass revenue are not published: *Requires confirmation from APSRTC*.",
     size=9, color=MUTE, line_spacing=1.1)
# incremental
x = MX + cw3 + 0.2
card(s, x, 2.0, cw3, 4.8, hi=True)
eyebrow(s, x + 0.22, 2.17, "Incremental passes via the app (Rs a year)")
P = C.PS
irow = [["", "Cons.", "Base", "Opt."],
        ["New monthly pass holders", f"{P['conservative']['new_subscribers']:.0f}", f"{P['base']['new_subscribers']:.0f}", f"{P['optimistic']['new_subscribers']:.0f}"],
        ["Pass sales through app", inr(P['conservative']['app_pass_sales_year'], 1), inr(P['base']['app_pass_sales_year'], 1), inr(P['optimistic']['app_pass_sales_year'], 1)],
        ["Switchers, not counted", inr(P['conservative']['switcher_sales_year'], 1), inr(P['base']['switcher_sales_year'], 1), inr(P['optimistic']['switcher_sales_year'], 1)],
        ["Incremental to APSRTC", inr(P['conservative']['incremental_year'], 1), inr(P['base']['incremental_year'], 1), inr(P['optimistic']['incremental_year'], 1)]]
table(s, x + 0.22, 2.45, [1.2, 0.73, 0.73, 0.74], irow, size=8.6, row_h=0.42, bold_last=True)
text(s, x + 0.22, 4.7, cw3 - 0.4, 2.0,
     ["Visakhapatnam and Vijayawada only, where general city passes exist.",
      "Only paying riders (38%) can be new pass buyers; Stree Shakti riders travel free.",
      "100% of pass revenue stays with APSRTC.",
      "*Proposals needing approval:* weekly pass, corporate employer pass (Secretariat model)."],
     size=9, color=MUTE, spacing=4, line_spacing=1.05)
# AbhiBus
x = MX + 2 * (cw3 + 0.2)
card(s, x, 2.0, cw3, 4.8)
eyebrow(s, x + 0.22, 2.17, "AbhiBus: what exists, what is proposed")
text(s, x + 0.22, 2.48, cw3 - 0.4, 0.22, "ALREADY IN PLACE (APSRTC AND ABHIBUS)", size=8, font=MONO, color=EMER)
text(s, x + 0.22, 2.72, cw3 - 0.4, 1.3,
     ["B2C booking portal listed for APSRTC OPRS, with redBus, Paytm and Goibibo.",
      "ixigo-AbhiBus signed an MSA in 2022 to build APSRTC's Unified Ticketing Solution."],
     size=9.5, color=PAPER, spacing=4, line_spacing=1.05)
text(s, x + 0.22, 3.95, cw3 - 0.4, 0.22, "PROPOSED, SUBJECT TO NEGOTIATION", size=8, font=MONO, color=MARI)
text(s, x + 0.22, 4.2, cw3 - 0.4, 1.6,
     ["Deep-link app users to APSRTC OPRS booking.", "Read-only UTS/ePOS data access for crowd insights.",
      "Referral or affiliate terms only if APSRTC approves."], size=9.5, color=MUTE, spacing=4, line_spacing=1.05)
rect(s, x + 0.22, 5.75, cw3 - 0.44, 0.85, fill=INK2, line=ROSE, radius=0.08)
text(s, x + 0.35, 5.83, cw3 - 0.7, 0.75, "Our company has *no* partnership, API access or commission with AbhiBus. Valued at ₹0.",
     size=9.5, color=PAPER, emph=ROSE, line_spacing=1.05)
notes(s, 6)

# ============================================================================== 7 Crowd management
s = frame(7, "Crowd Management and Operational Improvement",
          "Use ticket and GPS data APSRTC already collects to *put buses where the crowds are*.",
          tag="Ticket-based estimates · no camera claims")
# pipeline
card(s, MX, 2.0, 4.0, 4.8)
eyebrow(s, MX + 0.25, 2.17, "How the insight is built")
steps = [("Inputs", "ePOS ticket issues (stop, time, route) · bus GPS · app trip searches · optional passenger counters", SKY),
         ("Model", "Boardings per trip and stop, peak profiles, load estimates, demand forecasts", TEAL),
         ("Outputs", "Crowded-stop list · route load report · extra-trip advice · passenger alerts", MARI)]
yy = 2.5
for i, (h, b, colr) in enumerate(steps):
    rect(s, MX + 0.25, yy, 3.5, 1.05, fill=INK2, line=colr, radius=0.08)
    text(s, MX + 0.42, yy + 0.1, 3.2, 0.2, h.upper(), size=8.5, font=MONO, color=colr)
    text(s, MX + 0.42, yy + 0.33, 3.2, 0.7, b, size=9.5, color=PAPER, line_spacing=1.05)
    if i < 2:
        text(s, MX + 1.9, yy + 1.05, 0.3, 0.2, "↓", size=11, color=FAINT, align="c")
    yy += 1.3
text(s, MX + 0.25, 6.38, 3.55, 0.4, "Load is estimated from tickets; real-time detection only where counters exist.", size=8.5, color=FAINT)
# use cases
ux = MX + 4.2
uw = (W - MX - ux - 0.2) / 2
cases = [
    ("Visakhapatnam overcrowding", f"Ridership rose from 1.5 to {F['vizag_pax_now'] / 1e5:.1f} lakh a day on 720 buses; 180 more buses sought; full buses skip stops.",
     "Stop-level boardings show where the additional buses should run.", MARI),
    ("Festival peaks", f"₹{F['sankranti_day_cr']:.2f} Cr earned on one Sankranti day (19 Jan 2026).",
     "Forecast special services from last year's ticket curves; alert passengers.", EMER),
    ("Cyclones and disruption", f"Cyclone Arnab cancelled {F['cyclone_km_lakh']:.2f} lakh km (Nov 2026).",
     "Push route cancellations and restorations to app users by area.", SKY),
    ("New city e-bus fleets", f"{ind(F['ebus_pm'])} PM e-Bus Sewa buses in 11 cities, plus 300 for Tirupati.",
     "Plan routes and frequencies from observed demand before launch.", TEAL),
]
for i, (h, fact, use, colr) in enumerate(cases):
    x = ux + (i % 2) * (uw + 0.2)
    y = 2.0 + (i // 2) * 1.72
    card(s, x, y, uw, 1.57, accent=colr)
    text(s, x + 0.25, y + 0.14, uw - 0.4, 0.25, h, size=11.5, font=SANS_B, color=PAPER)
    text(s, x + 0.25, y + 0.45, uw - 0.4, 0.55, fact, size=9, color=MUTE, line_spacing=1.05)
    text(s, x + 0.25, y + 1.0, uw - 0.4, 0.5, use, size=9, color=colr, line_spacing=1.05)
y = 2.0 + 2 * 1.72
card(s, ux, y, W - MX - ux, 6.8 - y, hi=True)
eyebrow(s, ux + 0.25, y + 0.14, "Illustrative sensitivity, not counted in any total")
text(s, ux + 0.25, y + 0.4, W - MX - ux - 0.5, 0.5,
     f"Every *1 paise per km* of extra earnings = *{cr(J['epk_sensitivity']['per_paise_year_cr'])} a year* at {F['km_day_ytd_lakh']:.2f} lakh km a day.",
     size=13, color=PAPER)
text(s, ux + 0.25, y + 0.85, W - MX - ux - 0.5, 0.3,
     "Dependencies: APSRTC approval for UTS/ePOS and GPS data, a data-sharing agreement, depot staff time to act.", size=9, color=MUTE)
notes(s, 7)

# ============================================================================== 8 Current vs additional
s = frame(8, "Current Revenue vs Additional Revenue",
          "New revenue is *small beside APSRTC's earnings*, and we show it that way.",
          tag="Incremental only · existing sales excluded")
I = C.INC
rows = [["Revenue category", "Current APSRTC position", "Current (a year)", "Conservative", "Base", "Optimistic"],
        ["Ticketing", f"₹{F['earn_day_fy26_lakh']:,.2f} lakh a day, FY 2025-26 (official)", cr(C.CUR["earnings_fy26_cr"]), "₹0", "₹0", "₹0"],
        ["Bus passes", "Subscribers and revenue not published", "Requires confirmation",
         inr(I["conservative"]["passes"], 1), inr(I["base"]["passes"], 1), inr(I["optimistic"]["passes"], 1)],
        ["Advertising (APSRTC 25% of gross)", "Physical ad rights tendered; income not published", "Requires confirmation",
         inr(I["conservative"]["advertising_apsrtc"], 1), inr(I["base"]["advertising_apsrtc"], 1), inr(I["optimistic"]["advertising_apsrtc"], 1)],
        ["Commercial operations", "Cargo ₹137 Cr FY 2023-24 (reported, unverified)", "Requires confirmation", "₹0", "₹0", "₹0"],
        ["Digital distribution", "OPRS: 111 stations, 2,051 agents, B2C portals", "Not published", "₹0", "₹0", "₹0"],
        ["Total incremental to APSRTC, a year", "", "", inr(I["conservative"]["total_apsrtc_year"], 1), inr(I["base"]["total_apsrtc_year"], 1),
         inr(I["optimistic"]["total_apsrtc_year"], 1)],
        ["Total incremental, a month", "", "", inr(I["conservative"]["total_apsrtc_month"], 1), inr(I["base"]["total_apsrtc_month"], 1),
         inr(I["optimistic"]["total_apsrtc_month"], 1)]]
colors = [None] * len(rows)
colors[6] = [PAPER, None, None, SKY, MARI, EMER]
colors[7] = [PAPER, None, None, SKY, MARI, EMER]
card(s, MX, 1.95, W - 2 * MX, 3.65)
table(s, MX + 0.25, 2.1, [2.6, 3.4, 1.7, 1.3, 1.3, 1.3], rows, size=10, row_h=0.42, colors=colors,
      col_align=["l", "l", "r", "r", "r", "r"])
# bottom: comparison
card(s, MX, 5.75, 6.0, 1.05, hi=True)
text(s, MX + 0.25, 5.88, 5.6, 0.8,
     f"Base-case new revenue is *{C.pct(I['base']['share_of_fy26_earnings'], 3)}* of FY 2025-26 earnings ({cr(C.CUR['earnings_fy26_cr'], 0)}).",
     size=14, font=SERIF, emph_font=SERIF, line_spacing=1.05)
card(s, MX + 6.2, 5.75, W - 2 * MX - 6.2, 1.05)
text(s, MX + 6.45, 5.87, W - 2 * MX - 6.7, 0.85,
     ["Not counted: existing tickets or passes moving to the app; ticket uplift from crowd management; AbhiBus distribution.",
      "Each is measured in the pilot before it enters any total."], size=9.5, color=MUTE, spacing=3, line_spacing=1.05)
notes(s, 8)

# ============================================================================== 9 Share, profit, investment
s = frame(9, "Revenue Sharing, Profitability and One-Time Investment",
          "*25% of gross advertising* to APSRTC, a one-time build price, and our profit only after every cost.",
          tag="Proposal · no per-bus fee")
b = AD["base"]
# share table
card(s, MX, 1.95, 4.25, 4.85)
eyebrow(s, MX + 0.22, 2.1, "Revenue share, base case (Rs a year)")
srow = [["", "20%", "25%", "30%"]]
srow.append(["Gross collections", inr(b["gross_year"], 1), inr(b["gross_year"], 1), inr(b["gross_year"], 1)])
srow.append(["Advertising expenses", inr(b["opex_year"], 1), inr(b["opex_year"], 1), inr(b["opex_year"], 1)])
srow.append(["Net proceeds", inr(b["net_year"], 1), inr(b["net_year"], 1), inr(b["net_year"], 1)])
srow.append(["APSRTC, on gross"] + [inr(b["shares"][p]["gross_basis"]["apsrtc"], 1) for p in ("20", "25", "30")])
srow.append(["Company, on gross"] + [inr(b["shares"][p]["gross_basis"]["company"], 1) for p in ("20", "25", "30")])
srow.append(["APSRTC, on net"] + [inr(b["shares"][p]["net_basis"]["apsrtc"], 1) for p in ("20", "25", "30")])
srow.append(["Company, on net"] + [inr(b["shares"][p]["net_basis"]["company"], 1) for p in ("20", "25", "30")])
sc_colors = [None, None, None, None, [MARI, MUTE, MARI, MUTE], None, None, None]
table(s, MX + 0.22, 2.38, [1.45, 0.83, 0.83, 0.83], srow, size=8.8, row_h=0.37, colors=sc_colors)
text(s, MX + 0.22, 5.45, 3.85, 1.3,
     ["*Recommended: 25% of gross.* APSRTC's share is paid before any of our costs, so it cannot be reduced by cost allocation.",
      "Company share on gross is after advertising expenses."], size=8.8, color=MUTE, spacing=3, line_spacing=1.05)
# investment
ix = MX + 4.45
iw = 4.0
card(s, ix, 1.95, iw, 4.85, hi=True)
eyebrow(s, ix + 0.22, 2.1, "One-time development and implementation")
Bd = C.B
inv = [["Item", "Rs"],
       [f"Engineering, {ind(Bd['hours'])} hours", inr(Bd["labour_total"])],
       ["Audit, set-up, training, hypercare", inr(Bd["lump_total"])],
       ["Direct cost", inr(Bd["direct"])],
       [f"Delivery-risk contingency ({Bd['risk_rate'] * 100:.0f}%)", inr(Bd["risk"])],
       [f"Commercial margin ({Bd['margin_rate'] * 100:.0f}%)", inr(Bd["margin"])],
       ["Price excluding GST", inr(Bd["price_ex_gst"])],
       [f"GST ({Bd['gst_rate'] * 100:.0f}%)", inr(Bd["gst"])],
       ["APSRTC outlay including GST", inr(Bd["price_inc_gst"])]]
inv_colors = [None] * len(inv)
inv_colors[6] = [MARI, MARI]
table(s, ix + 0.22, 2.38, [2.55, 1.0], inv, size=8.8, row_h=0.33, colors=inv_colors)
text(s, ix + 0.22, 5.45, iw - 0.4, 1.3,
     ["APSRTC receives: passenger app, operations dashboard, UTS/OPRS/pass integrations, docs, training in 27 districts, 3 months hypercare. "
      "APSRTC owns all data."], size=8.8, color=MUTE, line_spacing=1.05)
# company profit
px = ix + iw + 0.2
pw = W - MX - px
card(s, px, 1.95, pw, 4.85)
eyebrow(s, px + 0.22, 2.1, "Our company, 3-year profit after tax")
CO = C.CO
prow = [["", "Option A", "Option B"]]
for sc in ("conservative", "base", "optimistic"):
    prow.append([C.SCN[sc], inr(CO[sc]["total"]["profit_after_tax"], 1), inr(CO[sc]["total"]["profit_after_tax_b"], 1)])
pc = [None, [None, ROSE, ROSE], [None, ROSE, ROSE], [None, ROSE, EMER]]
table(s, px + 0.22, 2.38, [1.15, 1.05, 1.05], prow, size=9.5, row_h=0.4, colors=pc)
cb = CO["base"]["total"]
text(s, px + 0.22, 4.05, pw - 0.4, 0.45, f"Base 3-year company revenue: *{inr(cb['revenue'], 2)}* (contract + 75% ad share), plus *{inr(cb['om_fee'], 1)}* O&M in Option B.",
     size=8.8, color=PAPER, line_spacing=1.05)
text(s, px + 0.22, 4.6, pw - 0.4, 2.2,
     ["*Option A:* we fund all running costs from our 75% ad share. Loss in every scenario.",
      f"*Option B:* fixed annual O&M fee for hosting, maintenance and support at cost plus margin ({inr(CO['base']['years'][1]['om_fee'], 1)} in base year 2). Shown separately; not per bus.",
      "After engineering, marketing, infrastructure, gateway, support, sales, maintenance and 25.17% tax."],
     size=8.8, color=MUTE, spacing=4, line_spacing=1.05)
notes(s, 9)

# ============================================================================== 10 Roadmap
s = frame(10, "Government Partnership and Implementation Roadmap",
          "Approve a *measured pilot in three cities*, then scale statewide on evidence.",
          tag="Gated rollout")
phases = [("Months 0 to 1", "Agree", "MoU and data-sharing agreement; UTS/OPRS access via APSRTC and its vendor; nodal officer named", SKY),
          ("Months 1 to 6", "Build", "Apps, dashboard, integrations, Telugu UI, CERT-In empanelled security audit", TEAL),
          ("Months 7 to 9", "Pilot", "Visakhapatnam, Vijayawada, Tirupati. Measure users, acquisition cost, fill, CPM, pass sales", MARI),
          ("Months 10 to 15", "Scale", "27 districts, 129 depots; Tier B and C cities; train-the-trainer", EMER),
          ("Year 2 onward", "Operate", "Quarterly revenue-share statements; O&M under fixed annual fee", ROSE)]
pw5 = (W - 2 * MX - 0.6) / 5
line(s, MX + 0.15, 2.32, W - MX - 0.15, 2.32, color=LINE2, weight=1.5)
for i, (when, h, body, colr) in enumerate(phases):
    x = MX + i * (pw5 + 0.15)
    dot(s, x + 0.15, 2.32, 0.2, fill=colr)
    text(s, x, 2.0, pw5, 0.2, when.upper(), size=8.5, font=MONO, color=colr)
    card(s, x, 2.6, pw5, 1.75)
    text(s, x + 0.18, 2.72, pw5 - 0.3, 0.35, h, size=17, font=SERIF, color=PAPER)
    text(s, x + 0.18, 3.15, pw5 - 0.3, 1.15, body, size=9.5, color=MUTE, line_spacing=1.08)
# decisions
card(s, MX, 4.55, 6.9, 2.25, hi=True)
eyebrow(s, MX + 0.25, 4.7, "Decisions requested from Government and APSRTC")
dec = ["1  Approve the three-city pilot and the data-sharing agreement.",
       "2  Agree 25% of gross advertising collections as the share basis.",
       "3  Nominate an APSRTC nodal officer and an advertising policy owner.",
       "4  Confirm the figures marked Requires confirmation (right)."]
text(s, MX + 0.25, 4.98, 6.4, 1.3, dec, size=10.5, color=PAPER, spacing=3)
text(s, MX + 0.25, 6.12, 6.4, 0.65, "*" + C.STRATEGIC + "*", size=10.5, font=SERIF, emph_font=SERIF, line_spacing=1.05)
cx = MX + 7.1
card(s, cx, 4.55, W - MX - cx, 2.25)
eyebrow(s, cx + 0.25, 4.7, "Requires confirmation from APSRTC", ROSE)
conf = ["Stree Shakti receipts and any outstanding balance", "Pass subscribers and revenue", "Existing advertising and cargo income",
        "City-wise ridership and digital ticket share", "UTS contract terms for third-party integration"]
text(s, cx + 0.25, 5.0, W - MX - cx - 0.45, 1.7, conf, size=9.5, color=MUTE, spacing=3)
notes(s, 10)

OUT.parent.mkdir(exist_ok=True)
prs.save(OUT)
print("saved", OUT, len(prs.slides), "slides")
