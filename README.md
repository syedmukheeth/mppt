# Transit — Integrated Public Transport Platform · Web Presentation

A premium, PowerPoint-style presentation that runs as a website. It answers the transport
department's 10 questions — target users, revenue, ads, scalability, four-state expansion,
revenue model, government benefits, development cost, data accuracy and implementation.

> **Status:** revised proposal v2.0 (50 slides). Revenue model rebuilt around advertising, passes,
> a one-time implementation contract and a fixed state licence (per-bus SaaS removed), with
> separate analysis for AP, TG, TN and KA. Full write-up:
> [`docs/revised-transport-department-proposal.md`](docs/revised-transport-department-proposal.md) ·
> model spreadsheet [`docs/financial-model.xlsx`](docs/financial-model.xlsx) ·
> [`docs/change-summary.md`](docs/change-summary.md). All money figures are projections, not guarantees.

## Quick start
```bash
npm install
npm run dev          # http://localhost:5173
```
Requires Node 22.12+ (Vite 8). PDF export uses your installed Chrome or Edge.

## Build the final deck from the documents
1. Put the PDFs / sheets in [`docs/source/`](docs/source/).
2. Open Claude Code in this folder and paste the prompt from [`PROMPT.md`](PROMPT.md).
3. Claude extracts cited facts → updates the financial model → rewrites the slides → QA → PDF.

## Scripts
| Command | What it does |
|---------|--------------|
| `npm run dev` | Live deck with hot reload |
| `npm run typecheck` | TypeScript check |
| `npm run audit:content` | Lists draft figures, unsourced slides, draft assumptions |
| `npm run build` | Production build to `dist/` |
| `npm run export:pdf` | 16:9 PDF → `exports/transit-deck.pdf` |
| `npm run export:pptx` | PowerPoint (slide images + speaker notes) → `exports/transit-deck.pptx` (needs `npm run dev` running) |
| `npm run model:xlsx` | Rebuild `docs/financial-model.xlsx` from `model.ts` and verify its formulas |
| `npm run docs:proposal` | Regenerate the proposal Markdown and change summary from the model and slides |
| `npm run tg:all` | **Telangana edition:** evidence register, monthly model JSON, verified workbook, independent validation, 10-slide audit and `docs/telangana-transport-proposal.md` |

### Telangana edition
Open `http://localhost:5173/?edition=tg` — **exactly 10 slides** for TGSRTC and the Government of Telangana. Every figure traces to
[`docs/telangana-financial-evidence-register.md`](docs/telangana-financial-evidence-register.md);
model in `src/content/telangana/`, workbook [`docs/telangana-financial-model.xlsx`](docs/telangana-financial-model.xlsx),
detailed notes for all 10 slides, calculations and validation in [`docs/telangana-transport-proposal.md`](docs/telangana-transport-proposal.md).
Exports: `EDITION=tg npm run export:pdf`, `EDITION=tg npm run export:pptx`.
| `npm run check` | typecheck + audit + build |

## Presenting
→ / Space next · ← previous · **F** fullscreen · **N** speaker notes · **O** overview ·
**D** toggle DRAFT marks · `#12` deep-links to slide 12 · `?print` print layout.

## Deploy
Live: **https://mppt-six.vercel.app** (add `?review` to show DRAFT marks).
Vercel project `mppt` is connected to this repo — every push to `main` deploys to
production automatically; other branches get preview URLs.

## Project map
| Path | Purpose |
|------|---------|
| `docs/brief/` | Client questions (verbatim), presentation brief, slide map |
| `docs/source/` | Input documents (you add these) |
| `docs/extracted/` | Cited facts, assumptions, gaps (generated) |
| `src/content/model.ts` | Every number: assumptions → derived figures |
| `src/content/sections/` | Slide content per question |
| `src/slides/`, `src/components/` | Layouts, charts, motion primitives |
| `src/deck/` | Presenter: navigation, overview, notes, print mode |
| `.claude/skills/` | Project skills for Claude Code |
| `CLAUDE.md` | Rules for Claude Code in this repo |
