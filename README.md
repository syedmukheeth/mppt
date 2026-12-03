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
| `npm run tg:deck` | **Telangana edition:** native PowerPoint + PDF (via PowerPoint) in `docs/`, then deliverable checks |
| `npm run check` | typecheck + audit + build |

### Telangana edition
**Integrated Digital Public Transport and Revenue Growth Platform for Telangana** — exactly 10 slides for TGSRTC and the
Government of Telangana. Central objective: additional commercial revenue for TGSRTC while Mahalakshmi continues.

| Deliverable | File |
|---|---|
| Presentation (native, editable PowerPoint, 10 slides, speaker notes) | [`docs/telangana-proposal.pptx`](docs/telangana-proposal.pptx) |
| PDF (exported by PowerPoint, 10 pages) | [`docs/telangana-proposal.pdf`](docs/telangana-proposal.pdf) |
| Financial model (11 working sheets, live formulas) | [`docs/telangana-financial-model.xlsx`](docs/telangana-financial-model.xlsx) |
| Presenter document (10 slide sections, calculations, Q&A, budget comparison) | [`docs/telangana-transport-proposal.md`](docs/telangana-transport-proposal.md) |
| Evidence register (TG-xx sources, A-xx assumptions) | [`docs/telangana-financial-evidence-register.md`](docs/telangana-financial-evidence-register.md) |

Web version: `http://localhost:5173/?edition=tg`. Rebuild everything after any change:
`npm run tg:all` (model, workbook, independent validation, number audit, proposal document) then `npm run tg:deck`
(native PPTX → PowerPoint render to PDF → deliverable checks; needs Microsoft PowerPoint on Windows).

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
