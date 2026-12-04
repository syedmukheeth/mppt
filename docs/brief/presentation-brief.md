# Presentation brief

## What we are building
A 12 slide, PowerPoint style presentation that runs as a website. It is presented full screen in a browser (keyboard or clicker), shared as a link, and exported to a 16:9 PDF and PPTX. It must read like a well made annual report or a consulting board pack, in a review of about 15 minutes.

## Audience
1. **Government of Telangana, Transport Department and TGSRTC leadership**: cost, verified free travel, reimbursement, reliability, approvals, timeline, risk.
2. **Finance Department reviewers**: where each number comes from, what is confirmed and what is an assumption.
3. **Internal team**: one source of truth for numbers and plan (`blueprintModel.ts`).

## The one line story
> Transit puts every TGSRTC ticket, paid or Mahalakshmi zero fare, on a verified digital record. Advertising on the ticket earns new income without raising fares, TGSRTC shares that revenue, and a 60 day Hyderabad pilot funded by CSR and external partners decides the next step.

## Narrative arc
The 12 slides follow a fixed order (who, today's baseline, money, cost, pilot, rollout, ask). Slide 2 maps every client question to the slide that answers it.

| # | Slide | Answers |
|---|-------|---------|
| 1 | Cover | |
| 2 | The 10 questions | all |
| 3 | Who it serves | Q1 |
| 4 | TGSRTC today | Q7 |
| 5 | How a ticket earns | Q3 |
| 6 | What it earns a year | Q6, Q3 |
| 7 | Other revenue sources | Q6, Q2 |
| 8 | What TGSRTC and the government gain | Q7, Q2 |
| 9 | Cost and who pays | Q8, Q10 |
| 10 | The 60 day pilot | Q10, Q9 |
| 11 | Statewide rollout and how it scales | Q5, Q4 |
| 12 | The ask | |

Every headline is the answer an official would repeat out loud ("At 25 paise a ticket, Transit earns ₹16.74 Cr a year"), not a topic and not a slogan.

## Content rules
- Every number comes from `src/content/telangana/blueprintModel.ts`, never typed into a slide.
- Each precise figure appears on one slide only.
- Plan on the conservative case and show the others as upside.
- Max 5 points and 45 words of body per slide. Detail goes in the speaker notes.
- Indian formats: ₹ lakh and ₹ crore, Indian digit grouping.
- No em or en dashes. Ranges read "₹35 to 55 lakh".
- Banned words: guarantee, zero downtime, seamless, revolutionary, cutting edge, robust, leverage, extraordinary, intelligent, empower.
- Never present a press figure as official, never call a hypothetical a saving (the Mahalakshmi sensitivity is never inside a total), never equate Mahalakshmi passenger savings with TGSRTC losses. No per bus fees.
- "Target ₹0 upfront State capex" always carries "subject to funding confirmation".
- Anything TGSRTC has not confirmed says "Requires confirmation from TGSRTC".
- Telangana only. No government logos, emblems or seals.

## Design direction
- **Theme:** light "Ivory and Forest". Warm ivory paper, deep forest green, one brick red highlight per slide. Dark `forest-deep` only for the cover panel and the decision panel.
- **Type:** Source Serif 4 (headlines), IBM Plex Sans (body and every number, tabular figures), IBM Plex Mono (labels, axes, footer). Noto Sans Telugu on phone screens only.
- **Visuals:** one clear visual per slide: a real photograph, a real map, phone screens, one chart or one table. No grids of cards.
- **Motion:** fade and 12px rise, bars grow from the axis. Nothing loops. Respects `prefers-reduced-motion`.
- **Canvas:** fixed 1920x1080, scaled to any screen.
- Full design system: `.claude/skills/deck-design-system/SKILL.md`.

## Deliverables
1. Live website deck.
2. `npm run export:pdf` to `exports/transit-telangana-12-slides.pdf`.
3. `npm run export:pptx` to `exports/transit-telangana-12-slides.pptx`, with notes on every slide.
4. Speaker notes per slide (press `N`), also in `docs/telangana-speaker-notes.md`.
5. `docs/telangana-government-qa.md` and `docs/telangana-financial-assumptions.md` for follow up questions.
