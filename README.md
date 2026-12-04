# Transit: proposal to the Government of Telangana and TGSRTC

A 12 slide, 16:9 presentation that runs as a website (Vite, React 19, TypeScript, Tailwind CSS 4, Motion). It answers the client's ten questions about Transit for the **Government of Telangana**, the **Transport Department** and **TGSRTC** leadership.

The design is the light "Ivory and Forest" system in [`HANDOVER.md`](HANDOVER.md) (v4), summarised in [`.claude/skills/deck-design-system/SKILL.md`](.claude/skills/deck-design-system/SKILL.md).

## The 12 slides

| # | Slide | Answers |
|---|-------|---------|
| 1 | Cover | |
| 2 | The 10 questions, with the slide that answers each | all |
| 3 | Who it serves: children, students, adults, women | Q1 |
| 4 | TGSRTC today: revenue, expenditure, implied surplus | Q7 |
| 5 | How a ticket earns: the ad funnel | Q3 |
| 6 | What it earns a year at 25 paise, 50 paise and ₹1 | Q6, Q3 |
| 7 | Six revenue channels | Q6, Q2 |
| 8 | What TGSRTC and the government gain (Mahalakshmi sensitivity kept apart) | Q7, Q2 |
| 9 | Cost and who pays | Q8, Q10 |
| 10 | The 60 day pilot and data verification | Q10, Q9 |
| 11 | Statewide rollout and how it scales | Q5, Q4 |
| 12 | The decision | |

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

Requires Node 22.12+. Fonts (Source Serif 4, IBM Plex Sans, IBM Plex Mono, Noto Sans Telugu), the cover photo and the map geometry are bundled locally, so the deck needs no network at runtime.

## Presenting

- `→` / `Space` / `PgDn`: next slide · `←` / `Shift+Space` / `PgUp`: previous slide
- `Home` / `End`: slide 01 / slide 12
- `N`: speaker notes · `O`: overview · `F`: fullscreen (`Esc` to exit)
- `?print`: all slides stacked at 1920x1080 for PDF

## Scripts

| Command | Purpose |
|---|---|
| `npm run check` | `tsc --noEmit`, the content and number audit (`audit:telangana`) and a production build |
| `npm run audit:telangana` | 12 slides in the fixed order, Q1 to Q10 mapped on slide 2, complete notes, no dashes or banned words, each precise figure on one slide, Mahalakshmi sensitivity outside every total, parity with `blueprintModel.ts` |
| `npm run qa` | Playwright visual and interactive QA at 1920x1080 and 1280x720 (renders to `exports/qa-1920/` and `exports/qa-1280/`) |
| `npm run export:notes` | Speaker notes to `docs/telangana-speaker-notes.md` and `exports/notes-12.json` |
| `npm run export:pdf` | `exports/transit-telangana-12-slides.pdf` |
| `npm run export:pptx` | `exports/transit-telangana-12-slides.pptx` (image slides from `npm run qa`, with notes; needs `python-pptx`) |

Run `npm run qa` before `npm run export:pptx`, because the PPTX is built from the QA renders.

`exports/` is gitignored. The shareable copies are committed as [`docs/transit-telangana-12-slides.pptx`](docs/transit-telangana-12-slides.pptx) and [`docs/transit-telangana-12-slides.pdf`](docs/transit-telangana-12-slides.pdf). After re-exporting, copy both files there and commit them.

To rebuild the map geometry from the DataMeet state shapefile: `python scripts/build-telangana-map.py path/to/Admin2.shp` (writes `src/components/visuals/telanganaBoundary.ts`).

## Key files

- `src/content/telangana/blueprintModel.ts`: every number (`SOURCE_INPUTS` with source pages, derived figures, `TGSRTC_GAIN` for slide 8)
- `src/content/telangana/presentation12.ts`: the 12 slides and their speaker notes
- `src/slides/Telangana*.tsx`: slide layouts
- `src/components/visuals/`: phone mockups, the government dashboard, the Telangana map
- `public/images/CREDITS.md`: photo and map licences
- `docs/telangana-financial-assumptions.md`: formulas, assumptions, CSR conditions and the source discrepancy log
- `docs/telangana-government-qa.md`: question and answer brief for officials
- `docs/telangana-speaker-notes.md`: printable notes (generated)
