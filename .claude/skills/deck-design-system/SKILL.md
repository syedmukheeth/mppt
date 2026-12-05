---
name: deck-design-system
description: The visual rules of the Sree Shakthi deck — 1920x1080 canvas, tokens, typography, colour roles, layout grid, motion, chart styling and anti-patterns. Use before changing any component in src/slides or src/components, restyling a slide, or judging whether a slide looks premium.
---

# Deck design system

**Mood:** confident, calm, expensive — a top-tier consulting / venture deck. Dark ink canvas,
one warm accent, generous space, precise alignment. Not a template, not a dashboard.

## Canvas
- Every slide is a fixed **1920 × 1080** canvas (`src/deck/Stage.tsx` scales it to any screen).
  Use px sizes freely — they are canvas pixels.
- Content frame (`SlideFrame`): 112px side margins, 84px top, 60px bottom. Eyebrow → headline
  → optional intro → body (flex-1) → footer (brand · source line · page).
- Never let content overflow the frame. If it does not fit, cut words or split the slide.

## Tokens (`src/index.css` → `@theme`)
| Role | Token | Use |
|------|-------|-----|
| Background | `ink` #0A0C10, `ink-2`, `ink-3` | canvas, raised surfaces |
| Text | `paper` #EEEAE2 / `mute` / `faint` | primary / secondary / labels & captions |
| Lines | `line`, `line-strong` | hairlines, card borders |
| Accent | `marigold` #F4A93B | THE accent: emphasis, base-case values, progress |
| Data 2–4 | `teal`, `sky`, `rose` | chart series, segment colours — never decoration |

- One accent per slide does the talking (marigold). Teal/sky/rose only encode data or segments.
- Segment colours are fixed: Children = sky, Students = teal, Adults = marigold, Women = rose.

## Type
- **Display:** Instrument Serif — headlines (84px), big numbers, dividers. Italic for `*emphasis*`.
- **UI/body:** Geist Variable — 32 lead, 26 body, 22 small.
- **Mono:** Geist Mono — eyebrows (17px, 0.18em tracking, uppercase), units, axis labels, page numbers.
- Numbers use tabular figures (`tnum`). Headlines use `text-balance`, paragraphs `text-pretty`.
- Hierarchy by size and colour, never by bold. No weights above 500.

## Layout patterns
- Left-aligned, asymmetric. Two-column slides: content 1.5fr / takeaways 1fr with a hairline.
- Cards: `card` utility (subtle gradient, 1px line, 28px radius). Max 4 per row, 6 per slide.
- Big numbers sit on a top hairline with label below (see `KpiBlock`).

## Motion (`src/components/Reveal.tsx`, `Counter.tsx`)
- Enter: fade + 28px rise + slight blur, ease `[0.16, 1, 0.3, 1]`, 0.9s, stagger 0.07–0.1s.
- Numbers count up once; bars/bands grow from their origin; donut sweeps.
- Slide change: 0.45s crossfade. Nothing loops except nothing — no idle animation.
- `MotionConfig reducedMotion="user"`; print/thumbnail modes render final state (`useIsStatic`).
- Any new animated element MUST render statically when `useIsStatic()` is true (PDF export).

## Charts (`src/components/charts/*`)
- No chart libraries — hand-built SVG/HTML so they match the type and colour system.
- Gridlines `rgb(238 234 226 / 0.08)`, axis labels mono 16px `faint`, values in display serif.
- Ranges: band = conservative→optimistic, dot = base case, base value is the hero.
- Every chart has a one-line takeaway in the headline and 2–3 takeaway metrics beside it.

## Anti-patterns (reject on sight)
- Gradient text, glassmorphism stacks, neon glows, drop shadows on text.
- Emoji or stock icons as decoration; icon only when it labels something (lucide via `Icon`).
- Centered body paragraphs, walls of bullets, more than 2 type families, ALL CAPS sentences.
- Government emblems/logos without written permission.
- Light-grey text below `faint` contrast; anything under 15px on the canvas.
