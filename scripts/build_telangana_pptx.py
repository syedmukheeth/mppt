"""
Native PowerPoint for the 10-slide Telangana edition: real text, tables and charts (editable), speaker notes.

    npx tsx scripts/dump-telangana-spec.ts        # exports/telangana-slides.json
    python scripts/build_telangana_pptx.py        # exports/transit-telangana.pptx

Content comes only from the slide data (src/content/telangana/sections.ts) and model outputs; nothing is typed here.
"""
import json
import re
import sys
from pathlib import Path

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Inches, Pt

ROOT = Path(__file__).resolve().parent.parent
import os
SPEC = json.loads(Path(os.environ.get("TG_SPEC", ROOT / "exports" / "telangana-slides.json")).read_text(encoding="utf-8"))
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "exports/transit-telangana.pptx"

INK, PAPER, MUTE, FAINT, LINE = RGBColor(0x14, 0x1B, 0x2D), RGBColor(0xFB, 0xFA, 0xF6), RGBColor(0x4B, 0x55, 0x63), RGBColor(0x8A, 0x91, 0x9C), RGBColor(0xE3, 0xE0, 0xD8)
NAVY, ACCENT, TEAL, SKY, ROSE = RGBColor(0x0E, 0x16, 0x2B), RGBColor(0xC9, 0x7A, 0x12), RGBColor(0x0F, 0x76, 0x6E), RGBColor(0x1D, 0x4E, 0xD8), RGBColor(0xBE, 0x12, 0x3C)
HL = RGBColor(0xFB, 0xF1, 0xDF)
CAT = {
    "fact": ("VERIFIED FACT", TEAL, RGBColor(0xE6, 0xF4, 0xF1)),
    "estimate": ("ESTIMATE", SKY, RGBColor(0xE8, 0xEE, 0xFC)),
    "proposal": ("PROPOSAL", ACCENT, RGBColor(0xFB, 0xF0, 0xDE)),
    "confirm": ("CONFIRM WITH TGSRTC", ROSE, RGBColor(0xFC, 0xE8, 0xEC)),
}
ACC = {"marigold": ACCENT, "teal": TEAL, "sky": SKY, "rose": ROSE}
SERIF, SANS, MONO = "Georgia", "Segoe UI", "Consolas"
W, H = Inches(13.333), Inches(7.5)
X0, XW = Inches(0.6), Inches(12.133)

prs = Presentation()
prs.slide_width, prs.slide_height = W, H
BLANK = prs.slide_layouts[6]


def rect(sl, x, y, w, h, fill=None, line=None, shape=MSO_SHAPE.RECTANGLE, radius=None):
    s = sl.shapes.add_shape(shape, x, y, w, h)
    if fill is None:
        s.fill.background()
    else:
        s.fill.solid()
        s.fill.fore_color.rgb = fill
    if line is None:
        s.line.fill.background()
    else:
        s.line.color.rgb = line
        s.line.width = Pt(0.75)
    if radius is not None and shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        s.adjustments[0] = radius
    s.shadow.inherit = False
    return s


def text(sl, x, y, w, h, runs, size=12, color=INK, font=SANS, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=None, wrap=True):
    tb = sl.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = wrap
    tf.vertical_anchor = anchor
    for m in ("margin_left", "margin_right", "margin_top", "margin_bottom"):
        setattr(tf, m, 0)
    paras = runs if isinstance(runs, list) and runs and isinstance(runs[0], list) else [runs if isinstance(runs, list) else [(runs, {})]]
    for i, pr in enumerate(paras):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        if spacing:
            p.line_spacing = spacing
        for t, st in pr:
            r = p.add_run()
            r.text = t
            f = r.font
            f.name = st.get("font", font)
            f.size = Pt(st.get("size", size))
            f.bold = st.get("bold", bold)
            f.italic = st.get("italic", False)
            f.color.rgb = st.get("color", color)
    return tb


def rich(t, color=INK, acc=ACCENT, **kw):
    """*emphasis* → accent italic runs."""
    out = []
    for i, part in enumerate(re.split(r"\*([^*]+)\*", t)):
        if part:
            out.append((part, {"color": acc, "italic": True, **kw} if i % 2 else {"color": color, **kw}))
    return out


def pill(sl, x, y, cat, size=7.5):
    label, fg, bg = CAT[cat]
    w = Inches(0.11 + 0.068 * len(label))
    s = rect(sl, x, y, w, Inches(0.2), fill=bg, line=fg, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.5)
    tf = s.text_frame
    for m in ("margin_left", "margin_right", "margin_top", "margin_bottom"):
        setattr(tf, m, 0)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = label
    r.font.name, r.font.size, r.font.bold, r.font.color.rgb = MONO, Pt(size), True, fg
    return w


def sources(s):
    src = s.get("sources") or []
    return ("Source: " + " · ".join(x.get("label") or x["doc"] for x in src)) if src else ""


def frame(sl, s, n, dense=False):
    rect(sl, 0, 0, W, H, fill=PAPER)
    rect(sl, 0, 0, Inches(0.12), H, fill=ACCENT)
    text(sl, X0, Inches(0.38), Inches(7), Inches(0.3), [(s["sectionNum"] + "  ", {"color": ACCENT, "bold": True, "font": MONO}), (s["sectionTitle"].upper(), {"color": FAINT, "font": MONO})], size=10)
    if s.get("legend"):
        x = X0 + XW
        for k in reversed(list(CAT)):
            w = Inches(0.11 + 0.068 * len(CAT[k][0]))
            x -= w
            pill(sl, x, Inches(0.38), k)
            x -= Inches(0.08)
    y = Inches(0.78)
    hl = s.get("headline", "")
    plain = len(hl.replace("*", ""))
    hsize = 24 if plain > 60 else 28
    cpl = 12.1 * 72 / (hsize * 0.46)  # Georgia: ~0.46 em per character on average
    lines = -(-plain // int(cpl))
    text(sl, X0, y, XW, Inches(1.0), rich(hl, font=SERIF), size=hsize, spacing=1.0)
    y += Pt(hsize * 1.22 * lines)
    if s.get("intro"):
        text(sl, X0, y + Inches(0.08), XW, Inches(0.4), s["intro"], size=13, color=MUTE)
        y += Inches(0.45)
    text(sl, X0, Inches(7.05), Inches(11.2), Inches(0.25), sources(s), size=7.5, color=FAINT, wrap=False)
    text(sl, X0 + XW - Inches(0.8), Inches(7.05), Inches(0.8), Inches(0.25), f"{n:02d} / 10", size=8, color=FAINT, font=MONO, align=PP_ALIGN.RIGHT)
    return Emu(int(y + Inches(0.22)))


def notes(sl, s):
    if s.get("notes"):
        sl.notes_slide.notes_text_frame.text = s["notes"]


def cell_text(c, t, size, color, bold=False, font=SANS):
    tf = c.text_frame
    tf.word_wrap = True
    tf.paragraphs[0].text = ""
    r = tf.paragraphs[0].add_run()
    r.text = t
    r.font.size, r.font.color.rgb, r.font.bold, r.font.name = Pt(size), color, bold, font
    c.margin_left = c.margin_right = Inches(0.06)
    c.margin_top = c.margin_bottom = Inches(0.035)
    c.vertical_anchor = MSO_ANCHOR.MIDDLE


def table(sl, s, x, y, w, size=10.5, row_h=0.3):
    tagged = any(r.get("cat") for r in s["rows"])
    cols = (["Type"] if tagged else []) + s["columns"]
    widths = s.get("widths") or [1] * len(s["columns"])
    tagw = Inches(1.45) if tagged else 0
    unit = (w - tagw) / sum(widths)
    rows = len(s["rows"]) + 1
    gt = sl.shapes.add_table(rows, len(cols), x, y, w, Inches(row_h) * rows).table
    tbl = gt._tbl
    tbl.tblPr.set("bandRow", "0")
    tbl.tblPr.set("firstRow", "0")
    if tagged:
        gt.columns[0].width = int(tagw)
    for j, wd in enumerate(widths):
        gt.columns[j + (1 if tagged else 0)].width = int(unit * wd)
    for j, c in enumerate(cols):
        cl = gt.cell(0, j)
        cl.fill.solid()
        cl.fill.fore_color.rgb = NAVY
        cell_text(cl, c.upper(), 8.5, PAPER, bold=True, font=SANS)
    for i, r in enumerate(s["rows"], start=1):
        bg = HL if r.get("highlight") else (RGBColor(0xFF, 0xFF, 0xFF) if i % 2 else RGBColor(0xF5, 0xF3, 0xEE))
        cells = ([CAT[r["cat"]][0]] if tagged else []) + r["cells"]
        for j, t in enumerate(cells):
            cl = gt.cell(i, j)
            cl.fill.solid()
            if tagged and j == 0:
                label, fg, tint = CAT[r["cat"]]
                cl.fill.fore_color.rgb = tint
                cell_text(cl, label, 7.5, fg, bold=True, font=MONO)
            else:
                cl.fill.fore_color.rgb = bg
                first = j == (1 if tagged else 0)
                cell_text(cl, t, size, INK if first else MUTE, bold=first and bool(r.get("highlight")))
        gt.rows[i].height = Inches(row_h)
    gt.rows[0].height = Inches(row_h)
    return gt


def chart(sl, spec, x, y, w, h):
    t = spec["type"]
    if t == "waterfall":
        cd = CategoryChartData()
        cd.categories = [st["label"] for st in spec["steps"]]
        base, vis, run = [], [], 0.0
        for st in spec["steps"]:
            if st.get("total"):
                base.append(0)
                vis.append(abs(st["value"]))
                run = st["value"]
            else:
                run += st["value"]
                base.append(run)
                vis.append(abs(st["value"]))
        cd.add_series("base", base)
        cd.add_series("₹ Cr", vis)
        gf = sl.shapes.add_chart(XL_CHART_TYPE.COLUMN_STACKED, x, y, w, h, cd)
        c = gf.chart
        c.plots[0].gap_width = 60
        b = c.series[0]
        b.format.fill.background()
        v = c.series[1]
        colours = [NAVY, FAINT, TEAL, ACCENT]
        for i, pt in enumerate(v.points):
            pt.format.fill.solid()
            pt.format.fill.fore_color.rgb = colours[i % len(colours)]
        v.data_labels.show_value = True
        v.data_labels.number_format = '"₹"0.00" Cr"'
        v.data_labels.number_format_is_linked = False
        v.data_labels.font.size = Pt(10)
        v.data_labels.position = XL_LABEL_POSITION.INSIDE_END
        v.data_labels.font.color.rgb = PAPER
        c.has_legend = False
    else:
        cd = CategoryChartData()
        cd.categories = spec["categories"]
        for se in spec["series"]:
            cd.add_series(se["name"], se["values"])
        kind = {"column": XL_CHART_TYPE.COLUMN_CLUSTERED, "bar": XL_CHART_TYPE.BAR_CLUSTERED, "stacked": XL_CHART_TYPE.COLUMN_STACKED}[t]
        gf = sl.shapes.add_chart(kind, x, y, w, h, cd)
        c = gf.chart
        palette = [FAINT, ACCENT, TEAL] if len(spec["series"]) == 3 else [TEAL, ACCENT]
        if t == "column" and len(spec["series"]) == 1:
            palette = [TEAL]
        for i, se in enumerate(c.series):
            se.format.fill.solid()
            se.format.fill.fore_color.rgb = palette[i % len(palette)]
            se.data_labels.show_value = True
            se.data_labels.number_format = spec.get("fmt", "0.00")
            se.data_labels.number_format_is_linked = False
            se.data_labels.font.size = Pt(8.5)
            se.data_labels.font.color.rgb = INK
        if t == "column" and len(c.series) == 3:
            c.plots[0].gap_width = 70
            c.plots[0].overlap = -5
        if t == "column" and len(c.series) == 1:
            pts = c.series[0].points
            pts[1].format.fill.solid()
            pts[1].format.fill.fore_color.rgb = ROSE
        if t == "bar":
            c.plots[0].gap_width = 40
            c.category_axis.reverse_order = True
        c.has_legend = len(spec.get("series", [])) > 1
        if c.has_legend:
            c.legend.position = XL_LEGEND_POSITION.BOTTOM
            c.legend.include_in_layout = False
            c.legend.font.size = Pt(9)
    c.has_title = True
    c.chart_title.text_frame.text = spec["title"]
    tp = c.chart_title.text_frame.paragraphs[0]
    tp.runs[0].font.size, tp.runs[0].font.bold, tp.runs[0].font.color.rgb = Pt(10.5), True, INK
    c.font.size = Pt(9)
    c.font.color.rgb = MUTE
    va = c.value_axis
    va.minimum_scale = 0
    va.has_major_gridlines = True
    va.major_gridlines.format.line.color.rgb = LINE
    va.format.line.fill.background()
    va.tick_labels.font.size = Pt(8)
    c.category_axis.tick_labels.font.size = Pt(9)
    c.category_axis.format.line.color.rgb = LINE
    return gf


def footnote(sl, s, y):
    if s.get("footnote"):
        text(sl, X0, y, XW, Inches(0.3), s["footnote"], size=10, color=MUTE)


# ── Slide builders ─────────────────────────────────────────────────────────────────────
def cover(sl, s, n):
    rect(sl, 0, 0, W, H, fill=NAVY)
    rect(sl, 0, 0, Inches(0.12), H, fill=ACCENT)
    text(sl, X0, Inches(0.7), XW, Inches(0.3), s["eyebrow"].upper(), size=11, color=ACCENT, font=MONO)
    text(sl, X0, Inches(1.45), Inches(11.5), Inches(2.4), [[(s["title"], {"color": PAPER})], [(s["titleAccent"], {"color": ACCENT, "italic": True})]], size=44, font=SERIF, spacing=1.0)
    text(sl, X0, Inches(3.65), Inches(10.5), Inches(0.9), s["subtitle"], size=17, color=RGBColor(0xCB, 0xD0, 0xD8), spacing=1.15)
    bw = (XW - Inches(0.3) * 3) / 4
    for i, m in enumerate(s["meta"]):
        x = X0 + (bw + Inches(0.3)) * i
        rect(sl, x, Inches(5.35), bw, Inches(1.15), fill=RGBColor(0x18, 0x22, 0x3A), line=RGBColor(0x2A, 0x36, 0x52), shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.08)
        text(sl, x + Inches(0.22), Inches(5.53), bw - Inches(0.4), Inches(0.3), m["label"].upper(), size=8.5, color=FAINT, font=MONO)
        text(sl, x + Inches(0.22), Inches(5.83), bw - Inches(0.4), Inches(0.6), m["value"], size=13, color=PAPER)
    text(sl, X0 + XW - Inches(0.8), Inches(7.05), Inches(0.8), Inches(0.25), f"{n:02d} / 10", size=8, color=FAINT, font=MONO, align=PP_ALIGN.RIGHT)


def table_slide(sl, s, n):
    y = frame(sl, s, n)
    sp = s.get("chart")
    bottom = Inches(6.95)
    if sp and s["id"] in ("tg-2-landscape", "tg-9-sharing"):
        tw = Inches(8.0) if s["id"] == "tg-2-landscape" else Inches(7.9)
        gt = table(sl, s, X0, y, tw, size=10)
        chart(sl, sp, X0 + tw + Inches(0.3), y, XW - tw - Inches(0.3), Inches(3.6))
        if s["id"] == "tg-9-sharing":
            cmp_ = sp["compare"]
            rows = [[("TGSRTC share, Year 5 (base)", {"bold": True, "color": INK})]] + [[(f"{int(c['rate']*100)}%:  gross ₹{c['gross']:.2f} Cr  ·  net ₹{c['net']:.2f} Cr", {"color": MUTE})] for c in cmp_]
            text(sl, X0 + tw + Inches(0.3), y + Inches(3.75), XW - tw - Inches(0.3), Inches(1.1), rows, size=10.5, spacing=1.15)
        footnote(sl, s, Inches(6.62))
    elif sp:
        gt = table(sl, s, X0, y, XW, size=9.5, row_h=0.27)
        th = Inches(0.29) * (len(s["rows"]) + 2)
        cy = Emu(int(y + th + Inches(0.15)))
        footnote(sl, s, cy)
        cy += Inches(0.35)
        chart(sl, sp, X0, cy, XW, bottom - cy)
    else:
        table(sl, s, X0, y + Inches(0.1), XW, size=13, row_h=0.52)
        footnote(sl, s, Inches(6.62))


def cards(sl, s, n):
    y = frame(sl, s, n) + Inches(0.1)
    cs = s["cards"]
    gap = Inches(0.22)
    cw = (XW - gap * (len(cs) - 1)) / len(cs)
    ch = Inches(6.75) - y
    for i, c in enumerate(cs):
        x = X0 + (cw + gap) * i
        acc = ACC.get(c.get("accent", "marigold"), ACCENT)
        rect(sl, x, y, cw, ch, fill=RGBColor(0xFF, 0xFF, 0xFF), line=LINE, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.05)
        rect(sl, x, y, cw, Inches(0.07), fill=acc)
        text(sl, x + Inches(0.22), y + Inches(0.3), cw - Inches(0.44), Inches(0.25), (c.get("tag") or "").upper(), size=9, color=acc, font=MONO, bold=True)
        text(sl, x + Inches(0.22), y + Inches(0.6), cw - Inches(0.44), Inches(0.7), c["title"], size=17, color=INK, font=SERIF)
        if c.get("cat"):
            pill(sl, x + Inches(0.22), y + Inches(1.05), c["cat"])
        text(sl, x + Inches(0.22), y + Inches(1.42), cw - Inches(0.44), Inches(1.6), c.get("body", ""), size=12, color=MUTE, spacing=1.12)
        if c.get("value"):
            text(sl, x + Inches(0.22), y + ch - Inches(1.2), cw - Inches(0.44), Inches(0.6), c["value"], size=28, color=acc, font=SERIF)
            text(sl, x + Inches(0.22), y + ch - Inches(0.55), cw - Inches(0.44), Inches(0.3), c.get("valueLabel", ""), size=10, color=FAINT)


def process(sl, s, n):
    y = frame(sl, s, n) + Inches(0.2)
    st = s["steps"]
    gap = Inches(0.08)
    cw = (XW - gap * (len(st) - 1)) / len(st)
    for i, p in enumerate(st):
        x = X0 + (cw + gap) * i
        shp = rect(sl, x, y, cw, Inches(0.75), fill=NAVY if i % 2 == 0 else RGBColor(0x1F, 0x2B, 0x47), shape=MSO_SHAPE.CHEVRON if i else MSO_SHAPE.PENTAGON)
        shp.adjustments[0] = 0.28
        text(sl, x + Inches(0.38), y + Inches(0.12), cw - Inches(0.6), Inches(0.5), [(f"{i+1:02d}  ", {"color": ACCENT, "font": MONO, "bold": True}), (p["title"], {"color": PAPER})], size=14, anchor=MSO_ANCHOR.MIDDLE)
        rect(sl, x + Inches(0.06), y + Inches(0.95), cw - Inches(0.12), Inches(1.9), fill=RGBColor(0xFF, 0xFF, 0xFF), line=LINE, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.06)
        text(sl, x + Inches(0.26), y + Inches(1.15), cw - Inches(0.52), Inches(2.2), p["body"], size=13.5, color=INK, spacing=1.15)


def closing(sl, s, n):
    rect(sl, 0, 0, W, H, fill=PAPER)
    rect(sl, 0, 0, Inches(0.12), H, fill=ACCENT)
    text(sl, X0, Inches(0.38), Inches(9), Inches(0.3), [(s["sectionNum"] + "  ", {"color": ACCENT, "bold": True, "font": MONO}), (s["eyebrow"].upper(), {"color": FAINT, "font": MONO})], size=10)
    x = X0 + XW
    for k in reversed(list(CAT)):
        w = Inches(0.11 + 0.068 * len(CAT[k][0]))
        x -= w
        pill(sl, x, Inches(0.38), k)
        x -= Inches(0.08)
    text(sl, X0, Inches(0.8), XW, Inches(0.8), rich(s["headline"], font=SERIF), size=30)
    # timeline axis
    ty = Inches(1.95)
    asks = s["asks"]
    phases = asks[:4]
    gap = Inches(0.06)
    cw = (XW - gap * 3) / 4
    for i, a in enumerate(phases):
        xx = X0 + (cw + gap) * i
        shp = rect(sl, xx, ty, cw, Inches(0.62), fill=[NAVY, TEAL, SKY, ACCENT][i], shape=MSO_SHAPE.CHEVRON if i else MSO_SHAPE.PENTAGON)
        shp.adjustments[0] = 0.3
        text(sl, xx + Inches(0.35), ty + Inches(0.1), cw - Inches(0.6), Inches(0.45), [(f"{i+1:02d}  ", {"color": PAPER, "font": MONO, "bold": True}), (a["title"], {"color": PAPER})], size=12, anchor=MSO_ANCHOR.MIDDLE)
        rect(sl, xx + Inches(0.05), ty + Inches(0.8), cw - Inches(0.1), Inches(1.35), fill=RGBColor(0xFF, 0xFF, 0xFF), line=LINE, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.06)
        pill(sl, xx + Inches(0.22), ty + Inches(0.95), a.get("cat", "proposal"))
        text(sl, xx + Inches(0.22), ty + Inches(1.28), cw - Inches(0.44), Inches(0.8), a["detail"], size=13, color=INK, spacing=1.1)
    a = asks[4]
    ay = ty + Inches(2.4)
    rect(sl, X0, ay, XW, Inches(1.05), fill=RGBColor(0xFC, 0xE8, 0xEC), line=ROSE, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.1)
    text(sl, X0 + Inches(0.3), ay + Inches(0.18), Inches(4), Inches(0.35), [("05  ", {"color": ROSE, "font": MONO, "bold": True}), (a["title"], {"color": INK})], size=15, font=SERIF)
    pill(sl, X0 + Inches(0.3), ay + Inches(0.62), a.get("cat", "confirm"))
    text(sl, X0 + Inches(4.4), ay + Inches(0.3), XW - Inches(4.7), Inches(0.6), a["detail"], size=14, color=INK, anchor=MSO_ANCHOR.MIDDLE)
    # contact strip
    cy = Inches(5.75)
    rect(sl, X0, cy - Inches(0.15), XW, Emu(9525), fill=LINE)
    text(sl, X0, cy, Inches(3.2), Inches(0.9), "Thank you.", size=40, color=ACCENT, font=SERIF)
    cw2 = (XW - Inches(3.4)) / len(s["contact"])
    for i, c in enumerate(s["contact"]):
        xx = X0 + Inches(3.4) + cw2 * i
        text(sl, xx, cy + Inches(0.12), cw2 - Inches(0.1), Inches(0.25), c["label"].upper(), size=8.5, color=FAINT, font=MONO)
        text(sl, xx, cy + Inches(0.42), cw2 - Inches(0.1), Inches(0.5), c["value"], size=12.5, color=INK)
    text(sl, X0, Inches(7.05), Inches(11.2), Inches(0.25), sources(s), size=7.5, color=FAINT, wrap=False)
    text(sl, X0 + XW - Inches(0.8), Inches(7.05), Inches(0.8), Inches(0.25), f"{n:02d} / 10", size=8, color=FAINT, font=MONO, align=PP_ALIGN.RIGHT)


BUILD = {"cover": cover, "table": table_slide, "cards": cards, "process": process, "closing": closing}
for n, s in enumerate(SPEC["slides"], start=1):
    sl = prs.slides.add_slide(BLANK)
    BUILD[s["kind"]](sl, s, n)
    notes(sl, s)
prs.save(OUT)
print(f"OK {OUT.name} ({len(prs.slides)} slides)")
