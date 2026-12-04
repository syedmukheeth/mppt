# Handover: Transit deck redesign (v3)

**For:** the developer taking over the Transit web deck (Government of Telangana and TGSRTC edition)
**Repo:** `github.com/syedmukheeth/mppt` (every push to `main` deploys to https://mppt-six.vercel.app)
**Goal:** take the current 18 slide dark deck to **exactly 10 slides**, on a **light, premium, non AI looking** theme, with **real visuals** that a transport secretary understands in 5 seconds per slide.

Read this file top to bottom before touching code. The numbers and evidence work done by the team stays; this is a design, structure and copy pass.

---

## 1. The short version

| Today (commit `8b66cff`) | Target |
|--------------------------|--------|
| 18 slides, several repeat the same numbers (slides 4, 11, 13, 14) | **10 slides**. Every client question answered, each number shown once |
| Dark ink canvas, gold + teal + emerald glows, gradient cards | **Warm ivory paper**, deep forest green, one brick red highlight. No glows, no gradients |
| Instrument Serif + Geist (the default "AI deck" pairing) | **Source Serif 4** headlines, **IBM Plex Sans** body and numbers, **IBM Plex Mono** labels |
| Dashboards of cards with big coloured numbers | One clear visual per slide: real photo, real map, phone screens, one chart |
| Cover and commuter photos look AI generated | Real photographs of Hyderabad buses and passengers |
| Map is a hand drawn geometric silhouette | Real Telangana boundary with real city positions |
| Italic gold phrase in every headline, mono eyebrow over every slide | Plain headline that states the answer. Slide tag lives in the footer |
| 121 em/en dashes in `src/` | Zero |

Keep: the presenter engine (`src/deck/`), `blueprintModel.ts` as the only source of numbers, speaker notes, print mode, PDF/PPTX export, the "content is data, layout is code" rule, the evidence rules in `CLAUDE.md`.

---

## 2. Audit of the current deck

Checked on `npm run dev` at 1920x1080, all 18 slides in overview (`O`).

1. **Too long for the room.** 18 slides for a 15 to 20 minute ministerial review. `CLAUDE.md` already says the Telangana edition is fixed at exactly 10 slides; the 18 slide version broke that rule and `scripts/audit-telangana-18.ts` now enforces 18.
2. **The same numbers appear on several slides.** ₹8.03 to ₹56.90 Cr is on slides 4, 11 and 18. The TGSRTC share is on 4, 13 and 14. Repetition makes officials doubt the numbers, not trust them.
3. **Dashboard, not presentation.** Slides 4, 11, 13, 14 and 15 are grids of cards with 4 to 8 large coloured numbers each. Nothing tells the eye which number matters.
4. **The look reads as AI generated.** Dark canvas + amber glow + teal glow + Instrument Serif italic + mono uppercase eyebrow + gradient cards is the default output of most AI tools. Officials and investors have seen it many times.
5. **The photos look AI generated.** `tgsrtc-cover-bus.jpg` has a blank destination board, a blank number plate and a generic skyline. `hyderabad-commuters-bus.jpg` has the too perfect light and faces of generated images. In a government review this is a credibility risk.
6. **The map is not a map.** `TelanganaMap.tsx` draws a "geometric border silhouette" with hand placed city dots, captioned "illustrative". A real state boundary costs the same effort and looks far more serious.
7. **Dark decks project badly** in lit meeting rooms and print badly as PDF.
8. **Five accent colours** (gold, emerald, teal, sky, rose) on one canvas. No hierarchy.
9. **Copy.** 121 em/en dashes in `src/`. Headlines are slogans ("An existing network. An extraordinary opportunity.") instead of answers. "Six revenue engines" style phrasing sounds like marketing, not a proposal to government.
10. **Docs are out of date.** `CLAUDE.md`, `README.md` and `docs/brief/slide-map.md` still describe `model.ts`, `src/content/sections/`, `npm run tg:all`, `npm run tg:deck`, `audit:content`. None of these exist on `main` now.

---

## 3. New structure: exactly 10 slides

The 10 client questions (as listed on the current agenda slide):
Q1 Target users and citizen benefits, Q2 Government partnership, Q3 Advertising revenue, Q4 Technology and scalability, Q5 Telangana statewide expansion, Q6 Revenue model and projections, Q7 Government financial benefits, Q8 Development cost and investment, Q9 Data accuracy and security, Q10 60 day implementation plan.

The 10 slides, in story order (who, where, how, trust, money, cost, ask):

| # | Slide | Answers | Built from today's slides | The one visual |
|---|-------|---------|---------------------------|----------------|
| 1 | Cover | | 1, 2, 4 | Full bleed real photo, title on a forest panel, 3 fact row |
| 2 | Who it serves and how a trip works | Q1 | 3, 7 | Four phone screens + a 5 step journey strip |
| 3 | Telangana network and rollout | Q5 | 5, 17 (map part) | Real Telangana map: Hyderabad pilot, then cities, then statewide |
| 4 | How it is built to scale | Q4 | 17 (dashboard part), 7 | Flow: passenger → QR scan → depot → TGSRTC dashboard, with the dashboard mockup |
| 5 | Data you can trust, Mahalakshmi protected | Q9 | 8, 6 | Mahalakshmi pass mockup + 5 row verification matrix |
| 6 | Advertising | Q3 | 9, 10 | Funnel: daily journeys → digital tickets → ad views → revenue, with the ticket ad slot |
| 7 | Revenue model | Q6 | 11, 12 | One chart: annual revenue at 10 / 30 / 50 / 75% adoption, 3 scenario band |
| 8 | What TGSRTC and the government gain | Q2, Q7 | 13, 14 | Waterfall: revenue share + paper savings + fare collection = total. Hypothetical subsidy scenario hatched and separate |
| 9 | Cost and the 60 day pilot | Q8, Q10 | 15, 16 | 60 day Gantt with gates + funding bar (₹0 government capex, partner funded pilot) |
| 10 | Summary and the ask | all | 18 | 10 row scorecard (Q1 to Q10 → slide) + the decision needed, on a forest panel |

Dropped as separate slides: agenda (2), financial summary (4), before/after (6), revenue engines (10), adoption growth (12). Their content moves into the slides above or into speaker notes.

Why this order instead of Q1 to Q10: officials need context (who and where) before money. The scorecard on slide 10 lists Q1 to Q10 with the slide that answers each, so the client can still tick every question.

---

## 4. Slide by slide spec

Rules for every slide: headline is the answer, max 2 lines. Max 5 points and 45 words of body (existing `CLAUDE.md` rule). Every number is imported from `src/content/telangana/blueprintModel.ts`, never typed into a slide. Anything not confirmed by TGSRTC says "Requires confirmation from TGSRTC".

### 1. Cover
- Left 56%: `forest-deep` panel. "Transit" in Source Serif 4, 150px. One line under it: "Digital ticketing and verified free travel for TGSRTC, at no upfront cost to the government."
- Fact row at the bottom, 3 items: daily passenger journeys (61.14 lakh), proposed government capital for the pilot (₹0), pilot length (60 days). Prepared for / date / version in small mono under it.
- Right 44%: one real photograph (section 7). No light trails, no glow.

### 2. Who it serves and how a trip works (Q1)
- Top: four phone screens in a row (reuse and restyle `TicketMockups.tsx`): women (Mahalakshmi zero fare pass), students (route pass), daily commuters (QR ticket), senior citizens or families (WhatsApp ticket). Under each: group name, 1 benefit line.
- Bottom: one thin strip with 5 numbered steps (open Transit or WhatsApp → pick route → buy ticket or zero fare pass → conductor scans → records update). Text from today's slide 7.
- Group colours (section 5) only as a 4px top rule on each phone.

### 3. Telangana network and rollout (Q5)
- Left 60%: real map of Telangana (section 7). Hyderabad filled `forest` (pilot), next cities `slate` (phase 2), rest of the state `sage` (statewide). Labels outside the shape with leader lines.
- Right 40%: 4 numbers stacked, each with a hairline above: buses (10,221), routes (2,889), depots (97), daily journeys (61.14 lakh). Source in the footer.
- One line: what changes per phase.

### 4. How it is built to scale (Q4)
- Left: a simple left to right flow in 4 boxes: passenger phone → QR scan by conductor → depot record → TGSRTC control dashboard. Under each box, one plain line on what scales (example: "each depot sees only its own data; headquarters sees all 97").
- Right: the restyled `GovDashboardMockup` on light, showing real field names.
- No jargon. "Works for 1 depot or all 97 without changes" beats "multi tenant architecture".

### 5. Data you can trust, Mahalakshmi protected (Q9)
- Left third: `MahalakshmiPassMockup` restyled.
- Right two thirds: matrix, 5 rows (passenger eligibility, tickets, routes, timings, conductors) x 3 columns (how it is verified, how often it refreshes, who checks it).
- Keep the `CLAUDE.md` line: Mahalakshmi passenger savings are not TGSRTC losses; the state reimburses. Say it once, plainly.

### 6. Advertising (Q3)
- A horizontal funnel, 4 steps with real widths to scale: daily journeys → digital tickets (at the stated adoption) → ad views → annual ad revenue. Values from `FUNNEL_ASSUMPTIONS`.
- Left of the funnel: a small ticket screen showing exactly where the ad sits.
- Bottom line: allowed formats | not allowed (alcohol, tobacco, betting, political). Today's 6 "revenue engines" become one line of small text here or go to notes.

### 7. Revenue model (Q6)
- One chart only. X axis: adoption 10%, 30%, 50%, 75% (`ADOPTION_LEVELS`). Y axis: ₹ Cr per year. Moderate scenario as `forest` columns, conservative to aggressive as a thin range whisker on each column.
- Highlight the 30% column in `brick`: that is the headline number.
- Headline example: "At 30% digital adoption, Transit earns ₹8 to 57 Cr a year" (bind to `PLANNING_SCENARIOS`).

### 8. What TGSRTC and the government gain (Q2, Q7)
- Left 65%: waterfall chart. Bars: TGSRTC revenue share (30 to 40% of gross), paper ticket savings, better paid fare collection. Last bar: total per year.
- Right 35%, separated by a hairline and visibly different (hatched, `ink-3` text): the hypothetical subsidy scenario on the ₹3,305 Cr Mahalakshmi allocation. Label it "Illustrative sensitivity, not a measured saving". It must never be added into the total.
- Q2 partnership terms (who funds what, who owns data) as 3 short lines under the chart.

### 9. Cost and the 60 day pilot (Q8, Q10)
- Top 60%: Gantt over 60 days with today's 4 phases (approval and assessment, development and integration, controlled live deployment, evaluation and review). Approval gates as small diamonds with the approving body.
- Bottom 40%: one horizontal bar for pilot cost (₹35 to 55 lakh, partner funded) and a second for phase 2 statewide, with "government capital: ₹0" called out in `brick`. Pilot scope numbers (200 buses, 1 to 2 depots) as one line.

### 10. Summary and the ask
- Left 60%: scorecard, 10 rows: Q number, one line answer, the slide number that proves it.
- Right 40%: `forest-deep` panel with the single decision we need ("Approve a 60 day pilot on 200 buses in 1 to 2 Hyderabad depots"), what TGSRTC provides, and the contact line. No "Thank you" slide.

---

## 5. Colour system: "Ivory and Forest"

Calm, warm, public sector appropriate. Reads like a well made annual report or a consulting board pack. The forest green also sits naturally next to the green and white city bus livery without copying any TGSRTC branding.

| Token | Hex | Role | Contrast |
|-------|-----|------|----------|
| `paper` | `#F6F3EC` | Slide background | base |
| `paper-2` | `#ECE7DC` | Panels, table zebra, phone surround | |
| `rule` | `#D9D2C3` | Hairlines, axis lines, table rules | |
| `ink` | `#15211D` | Headlines, primary text | 14.95 on paper |
| `ink-2` | `#48544F` | Body text | 7.13 |
| `ink-3` | `#646D68` | Captions, axis labels, footer (on `paper` only) | 4.82 |
| `forest` | `#1E4A3D` | Brand colour. Primary data series, structure | 9.01 |
| `forest-deep` | `#13291F` | Cover panel, ask panel, decision boxes | paper on it 13.89 |
| `brick` | `#B3432A` | **The one highlight.** The answer number, the chosen scenario, "start here" | 5.05 |
| `slate` | `#5B6E7A` | Second data series, comparisons | 4.79 |
| `ochre` | `#C49536` | Third data series. **Fills only, never text on paper** (2.46) | |
| `sage` | `#8FA89A` | Fourth series, background areas. Fills only | |
| `sand` | `#D8CFBD` | "Other", empty bar tracks, disabled | |

On `forest-deep` only: text `paper`, highlight `#D9B061` (7.57) instead of brick.

**Rules**
- Light slides by default. Only the cover panel, the ask panel and decision boxes use `forest-deep`.
- Brick appears **once per slide**, on the single most important thing.
- Chart series order: `forest`, `slate`, `ochre`, `sage`, `sand`. Brick only for the highlighted value.
- Rider groups everywhere: women `brick`, students `slate`, daily commuters `forest`, seniors and families `ochre`.
- Rollout phases: Hyderabad pilot `forest`, phase 2 cities `slate`, statewide `sage`.
- Hypothetical or unconfirmed values: same colour with a 45 degree hatch (`repeating-linear-gradient`) and the label "Requires confirmation from TGSRTC" or "Illustrative".
- No gradients, glows, shadows, glass, gradient text or film grain.

Replace the colour and font tokens in `src/index.css` `@theme` with:

```css
@theme {
  --color-paper: #f6f3ec;
  --color-paper-2: #ece7dc;
  --color-rule: #d9d2c3;
  --color-ink: #15211d;
  --color-ink-2: #48544f;
  --color-ink-3: #646d68;
  --color-forest: #1e4a3d;
  --color-forest-deep: #13291f;
  --color-brick: #b3432a;
  --color-slate: #5b6e7a;
  --color-ochre: #c49536;
  --color-sage: #8fa89a;
  --color-sand: #d8cfbd;
  --color-on-dark-accent: #d9b061;

  --font-display: "Source Serif 4 Variable", Georgia, serif;
  --font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}
```

All text colours above pass WCAG AA on `paper` (ratios in the table were computed, not guessed).

---

## 6. Typography

| Use | Font | Size (canvas px) | Weight | Notes |
|-----|------|------------------|--------|-------|
| Cover title | Source Serif 4 | 150 | 500 | tracking -0.02em |
| Slide headline | Source Serif 4 | 60 | 500 | max 2 lines, `text-balance`, line height 1.08 |
| Hero number | IBM Plex Sans | 120 to 140 | 300 | `tnum`, unit in Plex Mono 28px |
| Lead | IBM Plex Sans | 28 | 400 | `ink-2` |
| Body | IBM Plex Sans | 24 | 400 | line height 1.45 |
| Small, tables | IBM Plex Sans | 20 | 400 | |
| Labels, axis, footer | IBM Plex Mono | 16 | 400 | uppercase only in the footer, tracking 0.06em |

- Install: `npm i @fontsource-variable/source-serif-4 @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono`. Remove `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/instrument-serif` and their imports in `src/main.tsx`.
- Numbers always in Plex Sans with tabular figures. Financial figures read more credible in a clean sans.
- No italic emphasis inside headlines (drop the `*emphasis*` styling in `Rich.tsx`, or map it to plain `brick` colour for a number only).
- Telugu text on phone screens: add `@fontsource/noto-sans-telugu` and use it only there. A Telugu label next to English on the mockups makes them feel real.
- Never bold body text. Hierarchy comes from size and colour.

---

## 7. Visual assets

**Photography (cover, and optionally slide 2 background panel)**
- Replace both files in `public/images/`. They look AI generated.
- Best: the team's own photos in Hyderabad. A TGSRTC city bus at a stop, a conductor scanning a phone, a woman showing a pass. Shoot on a phone in daylight, landscape, 4000px wide.
- Fallback: real, licensed stock (Unsplash, Pexels, Wikimedia Commons with a free licence). Record source, author and licence in `public/images/CREDITS.md`.
- No government emblems or seals in shot. A bus livery in the background is fine; a large logo is not.
- Treatment: about 15% desaturation, nothing else. WebP, max 400 KB each.

**Map (slide 3)**
- Use real boundaries: Telangana state and district shapes from `datameet/maps` (open licence) or another official source. Simplify with mapshaper (5 to 10%), export SVG path data into `TelanganaMap.tsx`.
- Show only Telangana. Do not draw a full India outline unless it follows Survey of India boundaries.
- City dots at real coordinates (Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam). Remove the "illustrative" caption once the geometry is real.

**Phone screens (slides 2, 5, 6)**
- Keep `TicketMockups.tsx`, restyle to light: plain frame, 14px `ink` bezel, 48px radius, no tilt, no reflection, no glow.
- Content must look like the real product: real route numbers, Telugu plus English labels, real scheme name (Mahalakshmi).

**Dashboard (slide 4)**
- Keep `GovDashboardMockup.tsx`, restyle to light, real column names (depot, route, tickets today, zero fare trips, revenue). It should look like a real admin screen, not a hero graphic.

**Charts**
- Hand built SVG as today. Hairline gridlines `rule`, axis labels Plex Mono 16px `ink-3`, values Plex Sans. Takeaway in the headline, units on the axis, source in the footer.

**Icons**
- Lucide, 1.5px stroke, `ink-2`, only to label something. No icon inside a tinted rounded square. No emoji.

---

## 8. Layout, components, motion

**Grid** (1920x1080 canvas): 96px side margins, 72px top, 56px bottom, 12 columns, 32px gutters.
- Headline top left, max 9 columns wide.
- Visual takes 7 to 8 columns; takeaways 4 to 5 columns on the right, separated by a `rule` hairline.
- Footer, one line, Plex Mono 14px `ink-3`: `Q3 · Advertising revenue` (left), source (middle), `06 / 10` (right). This replaces the eyebrow above every headline and the pill badges in the top right corner.

**Components**
- Panels: `paper-2` fill, 6px radius, no border, no shadow. Use rarely; prefer whitespace and hairlines.
- Tables: no outer border, `rule` hairlines between rows, header in Plex Mono 16px, numbers right aligned with `tnum`.
- Big number block: number, unit, one line label, hairline above. Max 3 big numbers per slide (today some slides have 8).
- Delete `.card`, `.card-highlight`, `.glow-*`, `.eyebrow` from `index.css`.

**Motion** (a presentation, not a website)
- Enter: fade + 12px rise, 0.4s, ease `[0.16, 1, 0.3, 1]`, stagger 0.06s. No blur.
- Bars grow from their axis, the hero number counts up once. Nothing else moves, nothing loops.
- Slide change: 0.3s crossfade.
- Keep `MotionConfig reducedMotion="user"` and the `useIsStatic()` final state for print, PDF and overview.

---

## 9. Code changes

| File | Change |
|------|--------|
| `src/index.css` | New tokens (section 5). Delete `.card`, `.card-highlight`, `.glow-*`, `.eyebrow`. Body background `paper`, text `ink`. Print background `paper` |
| `src/components/Backdrop.tsx` | Delete and remove every usage |
| `src/components/accent.ts` | Accents become `forest`, `brick`, `slate`, `ochre`, `sage` |
| `src/components/SlideFrame.tsx` | New margins and footer (section 8), no eyebrow, no top right badge |
| `src/components/Rich.tsx` | Stop rendering `*emphasis*` as italic gold |
| `src/content/telangana/presentation18.ts` | Rewrite as `presentation10.ts` with the 10 slides in section 4. Add `answers: ['Q2', 'Q7']` per slide for the footer and scorecard |
| `src/content/types.ts` | Remove kinds no longer used (`tg-agenda`, `tg-financial-opportunity`, `tg-before-after`, `tg-revenue-channels`, `tg-adoption-growth`), add `tg-waterfall` |
| `src/content/index.ts` | Import `presentation10` |
| `src/slides/Telangana*.tsx` | Restyle to light; merge layouts per section 4; add the waterfall |
| `src/components/visuals/*` | Light restyle, real map geometry, Telugu labels |
| `scripts/audit-telangana-18.ts` | Rename to `audit-telangana.ts`, enforce exactly 10 slides, keep the number parity checks |
| `scripts/export-pdf.mjs`, `scripts/export-pptx.py`, `scripts/qa-slides.mjs` | Update slide count and file names (`transit-telangana-10-slides.pdf`) |
| `package.json` | Font swap (section 6), script names |
| `CLAUDE.md`, `README.md`, `docs/brief/slide-map.md`, `docs/brief/presentation-brief.md` | Bring up to date: real file paths, real scripts, 10 slides, the new design direction |
| `.claude/skills/deck-design-system/SKILL.md` | Replace with sections 5 to 8 of this file so future work follows the new system |

---

## 10. Copy rules

- **No em dashes or en dashes anywhere** (slides, notes, docs). Use a comma, colon or full stop. Ranges: "₹35 to 55 lakh". Check with `LC_ALL=C.UTF-8 grep -rnP "\x{2013}|\x{2014}" src docs` (Git Bash on Windows needs the `LC_ALL` part). Slides and notes must return nothing; generated docs get fixed in their generator scripts.
- Headline = the answer an official would repeat out loud. Good: "At 30% digital adoption, Transit earns ₹8 to 57 Cr a year". Bad: "Six revenue engines. One sustainable platform."
- No slogans, no pairs of short sentences for rhythm ("Generate new revenue. Protect public expenditure."). One clear sentence.
- Banned words: guarantee, zero downtime, seamless, revolutionary, cutting edge, robust, leverage, extraordinary, intelligent, empower.
- Say what it does, not the technology: "A QR that changes every few seconds, so a screenshot cannot be reused."
- Indian formats: ₹ lakh / ₹ crore, Indian digit grouping.
- Never present a press figure as official, never call a hypothetical a saving, never equate Mahalakshmi passenger savings with TGSRTC losses (existing `CLAUDE.md` rules).

---

## 11. Data rules (unchanged)

- Every number comes from `src/content/telangana/blueprintModel.ts`. Change inputs there, never on a slide.
- Evidence and classifications: `docs/telangana-financial-evidence-register.md`, `docs/telangana-financial-assumptions.md`, audit in `docs/telangana-pre-submission-audit.md`.
- Source PDFs are not in the repo (`docs/source/*.pdf` is gitignored). Get them from the team before checking any figure.
- After any number change: `npm run check` must pass, and the PDF and PPTX must be re-exported.

---

## 12. Work order

1. `npm install`, `npm run dev`, press `O` to see the current 18 slides.
2. Branch off `main` (pushes to `main` go straight to production).
3. Tokens and fonts (sections 5, 6). Delete `Backdrop`, glows, cards, eyebrow. Old slides should still render on the new palette.
4. `SlideFrame` grid and footer (section 8).
5. Rewrite content as `presentation10.ts` (sections 3, 4, 10). Update the audit script to 10.
6. Merge and restyle layouts in `src/slides/`, add the waterfall.
7. Replace photos and map (section 7).
8. Update `CLAUDE.md`, `README.md`, brief docs and the design skill (section 9).
9. QA (section 13), export PDF and PPTX, open a PR.

---

## 13. Definition of done

- [ ] Exactly 10 slides. Every question Q1 to Q10 is answered and listed on the slide 10 scorecard.
- [ ] Each number appears on one slide only (the scorecard may repeat the headline figure).
- [ ] Every slide has one clear visual; no slide is a grid of cards.
- [ ] No glows, gradients, shadows, grain, italic accent phrases, eyebrows, pill badges, emoji.
- [ ] Brick used at most once per slide.
- [ ] Photos are real and credited in `public/images/CREDITS.md`; map uses real boundaries.
- [ ] `LC_ALL=C.UTF-8 grep -rnP "\x{2013}|\x{2014}" src` returns nothing.
- [ ] Nothing overflows the 1920x1080 frame (check every slide in `?print`).
- [ ] Projector test: laptop at 70% brightness in a lit room; every label readable from 3 metres.
- [ ] `npm run check` and `npm run qa` pass.
- [ ] `npm run export:pdf` gives 10 pages on a light background, under 10 MB. PPTX export matches.
- [ ] Speaker notes on every slide carry the detail removed from the slide.
- [ ] `CLAUDE.md` and `README.md` describe the repo as it actually is.
