# Transit — Government of Telangana & TGSRTC Presentation (12 Slides)

A 12-slide, 16:9 executive web presentation built for the **Government of Telangana**, **Transport Department**, and **TGSRTC leadership** (Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion).

> **Next developer:** the redesign of these 12 slides on a light "Ivory and Forest" theme with
> real visuals is specified in [`HANDOVER.md`](HANDOVER.md). Start there.

## Slide Structure (12 Slides)

1. **Transit: Integrated Public Transport Platform** — Cover page (Telangana scope, CSR-supported pilot model, 60-day pilot)
2. **Presentation Agenda** — Ten questions, clear answers
3. **One Platform, Four Tailored Journeys** — Children, Students, Adults, Women
4. **TGSRTC Annual Revenue, Expenditure & Potential Savings** — FY 2026–27 financial baseline (`₹9,639.50 Cr` revenue, `₹8,520.60 Cr` expenditure, `₹1,118.90 Cr` implied surplus) & illustrative improvement (`₹210.61–₹352.79 Cr`)
5. **Turning Digital Tickets into Revenue** — Funnel (`61.14L` journeys → `30%` → `18.34L` sessions → `2.5×` → `45.86L/day` → `13.76 Cr/mo`) & smartphone ad mockup
6. **Annual Commercial Revenue Projections** — Revised yields: 25p (`₹16.74 Cr`), 50p (`₹33.47 Cr`), ₹1 (`₹66.95 Cr`) with exact 1:2:4 proportional bars
7. **Six Revenue Generation Channels** — Hyperlocal ads, affiliate offers, SHG marketplace, last-mile referrals, corporate/institutional passes, WhatsApp & Telugu audio
8. **Government Financial Savings & Benefits** — Mahalakshmi sensitivity (`₹3,305 Cr`), paper reduction (`₹5.36–₹13.39 Cr`), fare improvement (`₹40–₹75 Cr`), and TGSRTC 30%–40% share (`₹5.02–₹26.78 Cr`)
9. **CSR Funding & Investment Model** — Target `₹0` upfront State capex (conditional), `₹35–₹55 Lakh` Phase 1 breakdown, CSR Schedule VII governance, and `₹3.20–₹4.80 Cr` Phase 2
10. **60-Day Pilot Implementation** — 5 scope indicators (`60 Days`, `200 Buses`, `1–2 Depots`, `1.5 Lakh` daily journeys, `₹35–₹55 Lakh`) & 4-stage timeline
11. **Statewide Expansion & Government Monitoring** — Telangana expansion map, statewide metrics, and illustrative monitoring dashboard
12. **Final Proposal to Telangana Government** — Revised highlights & non-exclusive 60-day Hyderabad pilot approval request

## Quick Start & Commands

```bash
npm install
npm run dev           # Live deck at http://localhost:5173
npm run check         # Typecheck + 12-slide Telangana financial audit + Vite build
npm run qa            # Playwright 1920x1080 & 1280x720 screenshot + overflow/navigation QA
npm run export:pdf    # Export 16:9 PDF → exports/transit-telangana-12-slides.pdf
npm run export:pptx   # Export 16:9 PPTX with speaker notes → exports/transit-telangana-12-slides.pptx
npm run export:notes  # Export speaker notes → docs/telangana-speaker-notes.md
```

## Controls

- `→` / `Space` / `PgDn`: Next slide · `←` / `Shift+Space` / `PgUp`: Previous slide
- `N`: Structured speaker notes · `O`: 12-slide overview grid · `F`: Fullscreen (`Esc` to exit)

## Key Documentation

- [src/content/telangana/blueprintModel.ts](src/content/telangana/blueprintModel.ts) — Centralized financial model (full internal precision)
- [src/content/telangana/presentation12.ts](src/content/telangana/presentation12.ts) — 12-slide content & speaker notes
- [docs/telangana-financial-assumptions.md](docs/telangana-financial-assumptions.md) — Formulas, assumptions, CSR conditions, and source discrepancy log
- [docs/telangana-government-qa.md](docs/telangana-government-qa.md) — Ministerial Q&A brief
- [docs/telangana-speaker-notes.md](docs/telangana-speaker-notes.md) — Printable 12-slide speaker notes
