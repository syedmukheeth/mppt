# Transit — Government of Telangana & TGSRTC Presentation

An 18-slide, 16:9 executive web presentation built for formal ministerial review by the **Government of Telangana** and **Telangana State Road Transport Corporation (TGSRTC)** (Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion).

> **Next developer:** the redesign to 10 slides on a light "Ivory and Forest" theme with real
> visuals is specified in [`HANDOVER.md`](HANDOVER.md). Start there.

## Quick Start

```bash
npm install
npm run dev          # http://localhost:5173
```

Requires Node 22.12+. All fonts (`Instrument Serif`, `Geist Variable`, `Geist Mono Variable`) and slide visuals are bundled locally with zero external runtime dependencies.

## Presentation Controls

- `→` / `Space` / `PgDn`: Next slide
- `←` / `Shift+Space` / `PgUp`: Previous slide
- `Home` / `End`: Jump to Slide 01 / Slide 18
- `N`: Toggle structured speaker notes drawer
- `O`: Open 18-slide overview grid
- `F`: Toggle fullscreen presentation mode (`Esc` to exit)
- `?print`: Print-ready 1920×1080 stacked layout

## Scripts & Verification

| Command | Purpose |
|---|---|
| `npm run check` | TypeScript check (`tsc --noEmit`), 18-slide Telangana financial & scope audit, and Vite production build |
| `npm run qa` | Playwright Chrome visual & functional QA at `1920×1080` and `1280×720` (screenshots → `exports/qa-1920/` and `exports/qa-1280/`) |
| `npm run export:pdf` | Export 16:9 PDF → `exports/transit-telangana-18-slides.pdf` |
| `npm run export:notes` | Generate standalone Markdown speaker notes → `docs/telangana-speaker-notes.md` |

## Key Project Files

- `src/content/telangana/blueprintModel.ts` — Single source of truth for all baselines, formulas, scenarios, sensitivity matrix, and pilot figures
- `src/content/telangana/presentation18.ts` — Exact 18-slide content & structured ministerial speaker notes
- `src/slides/Telangana*.tsx` & `src/components/visuals/` — High-contrast dark editorial slide layouts, Telangana network map, digital/WhatsApp ticket mockups, and government monitoring dashboard
- `docs/telangana-speaker-notes.md` — Printable 15–20 minute speaker notes for all 18 slides
- `docs/telangana-government-qa.md` — Ministerial & Finance Department Q&A brief
- `docs/telangana-financial-assumptions.md` — Financial assumptions, formulas, rounding reconciliation, and classification register
