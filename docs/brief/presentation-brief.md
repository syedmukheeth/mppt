# Presentation Brief

## What we are building
A **premium, PowerPoint-style presentation that runs as a website**. It is presented
full-screen in a browser (keyboard / clicker navigation), shared as a link, and exported to a
16:9 PDF for email. It must look like a top-tier consulting / venture pitch — not a template.

## Audience
1. **Transport department & RTC leadership** — care about cost, savings, misuse reduction,
   reliability, approvals, timeline, risk.
2. **Investors / funding partners** — care about revenue streams, unit economics, scale,
   expansion, team cost, payback.
3. **Internal team** — needs one source of truth for numbers and plan.

## The one-line story
> Sree Shakthi turns a free-travel scheme into a **verified, data-driven transit platform** —
> it saves the government money, pays for itself through contracts and ads, and scales from
> one state to four on a single shared core.

## Narrative arc (order of the deck)
| # | Act | Slides |
|---|-----|--------|
| — | Open | Cover → The problem/opportunity in one number → Agenda |
| 01 | Who it serves | Target users (children, students, adults, women) |
| 02–03 | How it earns | Government revenue → Advertising revenue |
| 04 | How it scales | Architecture + capacity numbers |
| 05 | Where it grows | Four states — shared core vs state-specific |
| 06 | The money | Consolidated revenue model + 5-year projection |
| 07 | Why government wins | Savings + revenue at 4.2M users |
| 08 | What it costs | Initial funding + run costs |
| 09 | Why the data is trustworthy | Collection → verification → refresh |
| 10 | How we get there | Timeline, funding, approvals |
| — | Close | Summary scorecard → The ask → Thank you |

Each question gets: **a section divider** (big number + the client's question) followed by
**1–3 content slides**. Every content slide's headline is the *answer*, not the topic
("Digital verification can save ₹105 Cr a year", not "Government savings").

## Content rules (non-negotiable)
- **Numbers come from the source PDFs** in `docs/source/`. Anything not in a source stays
  flagged `draft: true` and is listed in the content audit.
- Show **ranges** (conservative / base / optimistic) for every financial estimate, with the
  base case highlighted, and state the key assumptions on the slide.
- Indian formats: **₹ lakh / ₹ crore**, Indian digit grouping (12,34,567), "4.2 million" may
  also be shown as "42 lakh".
- Max ~40 words of body copy per slide. One idea per slide. Detail goes in speaker notes.
- Every chart has a one-line takeaway. Every big number has a unit and a label.
- No government logos, emblems or seals unless the client supplies them with permission.

## Design direction
- **Mood:** confident, calm, expensive. Dark ink canvas, warm marigold accent, cool teal for
  data contrast. Large type, generous whitespace, precise grids.
- **Type:** Instrument Serif (display/accent), Geist (UI/body), Geist Mono (labels, figures).
- **Motion:** subtle, purposeful — staggered reveals, counters on key numbers, chart bars that
  grow. Always respects `prefers-reduced-motion`.
- **Canvas:** fixed 1920×1080 design canvas, scaled to any screen (true PPT fidelity).
- Full design system: `.claude/skills/deck-design-system/SKILL.md`.

## Deliverables
1. Live website deck (Vercel or any static host).
2. `npm run export:pdf` → `exports/sree-shakthi-deck.pdf` (16:9, one slide per page).
3. Speaker notes per slide (press `N` in the deck).
4. `docs/extracted/facts.md` — every fact used, with PDF + page citation.
5. `docs/extracted/gaps.md` — every question/figure the PDFs did not answer.
