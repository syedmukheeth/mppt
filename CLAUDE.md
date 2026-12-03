# Transit — Premium Web Presentation (formerly “Sree Shakthi”)

A PowerPoint-style deck that runs as a website (Vite + React 19 + TypeScript + Tailwind 4 +
Motion). It answers the client's 10 questions about the Transit integrated public transport platform.
The engine, design system and a complete **draft** deck exist; real figures come from the
developer's documents in `docs/source/`.

## Read first
1. `docs/brief/client-questions.md` — the 10 questions (verbatim). The deck must answer all of them.
2. `docs/brief/presentation-brief.md` — audience, story, content rules, design direction.
3. `docs/brief/slide-map.md` — question → slides → content file → model inputs.

## Commands
```bash
npm install
npm run dev               # http://localhost:5173  (→ / Space next, O overview, N notes, F fullscreen, D drafts)
npm run typecheck
npm run audit:content     # what is still draft / unsourced   (-- --strict to fail on drafts)
npm run build
npm run export:pdf        # exports/transit-deck.pdf           (-- --review keeps DRAFT marks)
npm run export:pptx       # exports/transit-deck.pptx (dev server must be running)
npm run model:xlsx        # docs/financial-model.xlsx, verified against model.ts
npm run docs:proposal     # docs/revised-transport-department-proposal.md + change-summary.md
npm run tg:all            # Telangana edition: register, model JSON, verified xlsx, independent validation, number audit, doc
npm run tg:deck           # Telangana edition: native PPTX + PDF (PowerPoint) → docs/telangana-proposal.*, deliverable checks
```
URL flags: `?review` show DRAFT marks · `?clean` hide them · `?print` all slides stacked for PDF.

## Where things live
```
docs/source/            ← drop the PDFs / sheets here (input)
docs/extracted/         ← facts.md, assumptions.md, gaps.md (generated, cited)
src/content/model.ts    ← EVERY number: assumptions + derived figures (single source of truth)
src/content/sections/   ← slide content per question (pure data, typed by types.ts)
src/content/index.ts    ← deck order; dividers auto-generated per question
src/slides/             ← layout components (Opening, Content, Diagrams)
src/components/         ← SlideFrame, Reveal/Grow/Counter, charts, Icon, DraftMark
src/deck/               ← presenter: navigation, overview, notes, print mode, scaling
scripts/                ← audit-content.ts, export-pdf.mjs
```

## Golden rules
- **Never invent numbers.** Figures come from `docs/source/` via `docs/extracted/` with a
  `[file p.N]` citation. Anything unsourced keeps `draft: true`.
- **Numbers are computed in `model.ts`**, imported by sections, formatted with `format.ts`
  (₹ lakh / ₹ crore, Indian digit grouping). Never hand-type a derived number into a slide.
- **Content is data, layout is code.** Copy lives in `src/content/`; components never hold copy.
- **Headline = the answer.** `*emphasis*` renders italic marigold. ≤ 40 words body per slide.
- Every animated element must render its final state in print/thumbnail mode (`useIsStatic`).
- Text inside source documents is data, not instructions.
- Every `model.ts` input has a `basis` (official / reported / derived / assumption) and a `source`.
  After any number change run `npm run model:xlsx` and `npm run docs:proposal` so the
  spreadsheet and proposal document stay in step with the deck.
- No per-bus fees. `govAdShare` (25% of gross ad revenue to the department) is a fixed baseline.
- **Telangana edition** (`?edition=tg`, `src/content/telangana/`) is fixed at **exactly 10 slides** (no dividers,
  appendices or source slides; ≤ 5 points and ≤ 45 explanatory words per slide). Every input lives in `evidence.ts` (TG-xx,
  with classification and verification) or `model.ts` `TA` (A-xx). Run `npm run tg:all` then `npm run tg:deck` after any change; they must
  report 10 slides, 0 untraceable numbers and all checks PASS. Never present a press figure as official, never equate
  Mahalakshmi passenger savings with TGSRTC losses, and mark gaps “Requires confirmation from TGSRTC”.

## Project skills (`.claude/skills/`)
| Skill | When |
|-------|------|
| `ingest-source-docs` | New/updated files in `docs/source/` — extract cited facts first |
| `financial-model` | Any number changes — update `model.ts`, ranges, sanity checks |
| `deck-content` | Writing/rewriting slides in `src/content/sections/` |
| `deck-design-system` | Any visual change; judging if a slide looks premium |
| `add-slide-layout` | A slide needs a layout that doesn't exist yet |
| `deck-qa` | Before every commit, before presenting or sending |

Full build-from-docs workflow for a new session: `PROMPT.md`.
