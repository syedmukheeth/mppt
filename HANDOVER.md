# Handover: Transit deck redesign (v4, 12 slides)

**For:** the developer taking over the Transit web deck (Government of Telangana and TGSRTC edition)
**Repo:** `github.com/syedmukheeth/mppt` (every push to `main` deploys to https://mppt-six.vercel.app)
**Goal:** keep the **12 slide structure** merged in PR #4, and take it to a **light, premium, non AI looking** theme with **real visuals** that a transport secretary understands in 5 seconds per slide.

Read this file top to bottom before touching code. The slide order, the numbers and the evidence work stay; this is a design, copy and coverage pass.

> v3 of this file planned a cut from 18 to 10 slides. PR #4 replaced that with a 12 slide deck in a fixed order that `scripts/audit-telangana-12.ts` enforces. This version keeps those 12 slides and applies the same design direction to them.

---

## 1. The short version

| Today (commit `9eb48e1`) | Target |
|--------------------------|--------|
| 12 slides in the audited order | **Same 12 slides, same order.** Every client question answered somewhere, each number shown once |
| Agenda lists the deck's own 10 questions; client Q4 (scalability) and Q9 (data verification) have no slide | Agenda lists the **client's** 10 questions with the slide that answers each. Q4 and Q9 folded into slides 11 and 10 |
| Dark ink canvas, six accents (gold, emerald, teal, sky, rose, orange), glows, cards | **Warm ivory paper**, deep forest green, one brick red highlight. No glows, no gradients |
| Instrument Serif + Geist (the default "AI deck" pairing) | **Source Serif 4** headlines, **IBM Plex Sans** body and numbers, **IBM Plex Mono** labels |
| Grids of cards with big coloured numbers | One clear visual per slide: real photo, real map, phone screens, one chart |
| Cover photo captioned "Illustrative Visual"; commuter and conductor photos look generated | Real, credited photographs of Hyderabad buses and passengers |
| Map is a hand drawn geometric silhouette | Real Telangana boundary with real city positions |
| Italic gold phrase in every headline, slogan pairs, `eyebrow` labels | Plain headline that states the answer. Slide tag lives in the footer |
| 130 em/en dashes in `src/` | Zero |

Keep: the presenter engine (`src/deck/`), `blueprintModel.ts` as the only source of numbers, the 12 slide kinds and their order, speaker notes, print mode, PDF/PPTX export, the "content is data, layout is code" rule, the evidence rules in `CLAUDE.md`.

---

## 2. Audit of the current deck

Checked in code on `main` at `9eb48e1`, after PR #4.

1. **The look is unchanged from the 18 slide version.** `src/index.css` still sets a `#0B0F12` canvas; `src/components/accent.ts` now has six accents (orange was added). `Backdrop.tsx` is still used by `SlideFrame` and `TelanganaOpening`; `.card`, `.card-highlight`, `.glow-*` and `.eyebrow` are still in `index.css`, and `eyebrow` appears 28 times across `src/slides/` and `SlideFrame.tsx`.
2. **Fonts unchanged.** Instrument Serif + Geist + Geist Mono, imported in `src/main.tsx`.
3. **Headlines are slogans, not answers.** Every headline uses `*emphasis*` italics, and several are rhythm pairs: "Ten questions. Clear answers.", "Generate additional revenue. Protect public expenditure.", "Start in Hyderabad. Scale across Telangana.", "A smarter transport system. A stronger financial future for Telangana." Slide 12 adds a three part tagline.
4. **The agenda is not the client's brief.** `docs/brief/client-questions.md` asks 10 questions. Slide 2 lists 10 different ones. Client **Q4 (scalability)** and **Q9 (data accuracy and verification)** have no slide. **Q8** asks for servers, maintenance, security, salaries and upgrades; slide 9 covers build and launch items only.
5. **A hypothetical is summed into a headline total.** `TGSRTC_FINANCE.minCombinedImprovementCr` / `maxCombinedImprovementCr` (₹210.61 to 352.79 Cr, shown on slides 4 and 12) include the Mahalakshmi 5 to 8% sensitivity (₹165.25 to 264.40 Cr), which is 75 to 78% of the total. The data rules below say a hypothetical is never a saving. See open decision B.
6. **Numbers repeat.** Commercial revenue figures are on slides 2, 6, 8, 11 and 12. The combined improvement is on 4 and 12. The pilot budget (₹35 to 55 lakh) is on 9, 10 and 12; 200 buses on 2, 10 and 12.
7. **Photos.** Slide 1 captions its own photo "Illustrative Visual". `hyderabad-commuters-bus.jpg` (slide 3) is unchanged from the v3 audit. `conductor-qr-scan.jpg` (new, slide 10, shown at 96 x 58 px) has no source or licence recorded, and its glowing green scan beam reads as generated. There is no `public/images/CREDITS.md`.
8. **The map is not a map.** `TelanganaMap.tsx` still draws a "geometric border silhouette" with hand placed city dots.
9. **Colour lives in the model.** `computeScenario()` in `blueprintModel.ts` takes `'sky' | 'marigold' | 'emerald'`. Colour is a layout decision; move it to the slide component.
10. **Tooling and docs lag.** `scripts/qa-slides.mjs` header still says 18 slides. `scripts/export-pptx.py` hardcodes the dark background (`RGBColor(0x0B, 0x0F, 0x12)`). `CLAUDE.md` still says the Telangana edition is "exactly 10 slides" and describes `model.ts`, `src/content/sections/`, `npm run tg:all` and `npm run tg:deck`, none of which exist. `docs/brief/slide-map.md` describes the old sections layout.

---

## 3. Structure: the 12 slides

The 12 kinds and their order are fixed by `scripts/audit-telangana-12.ts`. Do not add, drop or reorder slides; change what is on them.

The client's 10 questions, in Telangana wording:
Q1 Target users and citizen benefits, Q2 Government partnership and payments, Q3 Advertising revenue, Q4 Technology and scalability, Q5 Telangana statewide expansion, Q6 Revenue model and projections, Q7 Government financial benefits, Q8 Development cost and investment, Q9 Data accuracy and verification, Q10 Implementation timeline, funding and approvals.

| # | Kind | Slide | Answers | The one visual |
|---|------|-------|---------|----------------|
| 1 | `tg-cover` | Cover | | Real photo, title on a forest panel, 3 fact row |
| 2 | `tg-agenda` | The 10 questions | all | Plain 10 row table: client question → slide number. No figures |
| 3 | `tg-audiences` | Who it serves | Q1 | Four phone screens: children, students, adults, women |
| 4 | `tg-financial-position` | TGSRTC today | Q7 | Revenue vs expenditure bars, surplus as the gap |
| 5 | `tg-ad-funnel` | How a ticket earns | Q3 | Funnel to scale, with the ticket ad slot |
| 6 | `tg-revenue-projections` | What it earns a year | Q6, Q3 | One chart: 25 paise, 50 paise, ₹1 per ticket |
| 7 | `tg-revenue-channels` | Other revenue sources | Q6, Q2 | One table, 6 rows |
| 8 | `tg-gov-benefits` | What TGSRTC and the government gain | Q7, Q2 | Range waterfall; Mahalakshmi sensitivity hatched and separate |
| 9 | `tg-csr-investment` | Cost and who pays | Q8, Q10 | Two stacked cost bars, pilot and statewide year 1 |
| 10 | `tg-pilot-60` | The 60 day pilot | Q10, Q9 | 60 day Gantt with gates + data verification matrix |
| 11 | `tg-scale-monitoring` | Statewide rollout and how it scales | Q5, Q4 | Real Telangana map + 4 step scale flow with the dashboard |
| 12 | `tg-closing` | The ask | | Decision panel on forest |

---

## 4. Slide by slide spec

Rules for every slide: headline is the answer, max 2 lines. Max 5 points and 45 words of body (existing `CLAUDE.md` rule). Every number is imported from `src/content/telangana/blueprintModel.ts`, never typed into a slide. Anything not confirmed by TGSRTC says "Requires confirmation from TGSRTC".

### 1. Cover
- Left 56%: `forest-deep` panel. "Transit" in Source Serif 4, 150px. One line under it: what it is and who it is for, no slogan.
- Fact row, 3 items: buses (`SOURCE_INPUTS.buses`), pilot length (`pilotDurationDays`), and "Target ₹0 upfront State capex, subject to funding confirmation". Prepared for / date / version in small mono under it.
- Right 44%: one real photograph (section 7). Remove the "Illustrative Visual" caption once it is real.

### 2. The 10 questions (all)
- Table, 10 rows: Q number, the client's question in one line, the slide that answers it.
- No figures on this slide (today it repeats the commercial range and pilot scope).
- This replaces the summary scorecard; the client ticks every question here.

### 3. Who it serves (Q1)
- Four phone screens in a row (reuse and restyle `TicketMockups.tsx`): children, students, adults, women (Mahalakshmi zero fare pass). Under each: group name, 1 benefit line.
- Group colours (section 5) only as a 4px top rule on each phone. Drop the background photo if the phones carry the slide.

### 4. TGSRTC today (Q7)
- Left 60%: two horizontal bars on one axis, revenue (`TGSRTC_FINANCE.annualRevenueCr`) and expenditure (`annualExpenditureCr`); the implied surplus is the labelled gap. Source: Blueprint PDF pp.2 and 4, FY 2026 to 27 estimates.
- Right 40%: one line pointing to slide 8 for what Transit adds. Do not show the combined improvement here (it lives on slide 8, see open decision B).

### 5. How a ticket earns (Q3)
- A horizontal funnel, 4 steps with real widths to scale: daily journeys (`SOURCE_INPUTS.dailyPassengerJourneys`) → digital sessions at 30% (`DERIVED_OPERATIONS.dailyDigitalSessions`) → daily ad impressions (`dailyImpressions`) → monthly impressions (`monthlyImpressionsCr`).
- Left of the funnel: a small ticket screen showing exactly where the ad sits.
- Bottom line: allowed formats | not allowed (alcohol, tobacco, betting, political).

### 6. What it earns a year (Q6, Q3)
- One chart only: three columns at 1:2:4, 25 paise, 50 paise, ₹1 per ticket, ₹ Cr per year, from `SCENARIO_LIST` (`annualCrExact`).
- 25 paise column in `brick`: the figure to plan on. The other two in `forest` and `slate`, labelled as upside.
- Headline example: "At 25 paise a ticket, Transit earns ₹16.74 Cr a year" (bind to `COMMERCIAL_SCENARIOS.conservative`).

### 7. Other revenue sources (Q6, Q2)
- One table, 6 rows (today's six cards): channel, who pays, how it is measured, status (needs pilot / requires confirmation).
- No figures unless they come from `blueprintModel.ts`. The PDF benchmarks (affiliate ₹15 to 150, last mile ₹3 to 8) stay in speaker notes.

### 8. What TGSRTC and the government gain (Q7, Q2)
- Left 65%: range waterfall. Floating bars, low to high: TGSRTC share of commercial revenue (30 to 40% of gross, `tgsrtcMinCrExact` / `tgsrtcMaxCrExact`), paper ticket savings (`minPaperSavingCr` / `maxPaperSavingCr`), paid fare recovery (`minFareImprovementCr` / `maxFareImprovementCr`). Last bar: total.
- Right 35%, separated by a hairline and visibly different (hatched, `ink-3` text): the Mahalakshmi sensitivity on the ₹3,305 Cr allocation (`TGSRTC_FINANCE.subsidySensitivity`). Label it "Illustrative sensitivity, not a measured saving". It is never added into the total.
- Q2 partnership terms (who funds what, who owns the data, revenue share) as 3 short lines under the chart.

### 9. Cost and who pays (Q8, Q10)
- Two horizontal stacked bars: pilot (`INVESTMENT_TOTALS.pilotMinLakh` to `pilotMaxLakh`, 4 parts from `SOURCE_INPUTS.pilotBreakdownLakh`) and statewide year 1 (`statewideMinCr` to `statewideMaxCr`, 3 parts from `statewideYear1BreakdownCr`).
- "Target ₹0 upfront State capex, subject to funding confirmation" in `brick`. CSR Schedule VII line kept, one sentence.
- Q8 also asks for maintenance, salaries and upgrades. If the source has no figure, show the row as "Requires confirmation" rather than leaving it out (open decision C).

### 10. The 60 day pilot (Q10, Q9)
- Top 55%: Gantt over 60 days with today's 4 phases (approvals and readiness, build and integration, controlled live pilot, audit and state decision). Approval gates as small diamonds with the approving body.
- Bottom 45%: Q9 verification matrix, 5 rows (passenger eligibility, conductors, drivers, routes, timings) x 3 columns (how it is verified, how often it refreshes, who checks it).
- Pilot scope (200 buses, 1 to 2 depots, about 1.5 lakh daily journeys) as one line. Drop the 96 px conductor thumbnail.

### 11. Statewide rollout and how it scales (Q5, Q4)
- Left 55%: real map of Telangana (section 7). Hyderabad filled `forest` (pilot), next cities `slate` (phase 2), rest of the state `sage` (statewide). Labels outside the shape with leader lines. Routes and depots (`SOURCE_INPUTS.routes`, `depots`) as map annotations.
- Right 45%: 4 step flow, passenger phone → conductor QR scan → depot record → TGSRTC dashboard, with the restyled `GovDashboardMockup` under it. One plain line per step on what scales ("each depot sees only its own data; headquarters sees all 97").
- No jargon. "Works for 1 depot or all 97 without changes" beats "multi tenant architecture".

### 12. The ask
- `forest-deep` panel with the single decision (today's `approvalRequest`: a non exclusive 60 day pilot on about 200 buses in Hyderabad), what TGSRTC provides, and the contact line.
- Drop the tagline and the 4 number recap; slide 2 already maps every answer. If the team wants one figure, use the pilot budget.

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
- Rider groups everywhere: women `brick`, students `slate`, adults `forest`, children `ochre`.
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

**Photography (slides 1, 3, 10, 12 today)**
- Replace all three files in `public/images/` (`tgsrtc-cover-bus.jpg`, `hyderabad-commuters-bus.jpg`, `conductor-qr-scan.jpg`). None has a recorded source, and all three look generated.
- Best: the team's own photos in Hyderabad. A TGSRTC city bus at a stop, a conductor scanning a phone, a woman showing a pass. Shoot on a phone in daylight, landscape, 4000px wide.
- Fallback: real, licensed stock (Unsplash, Pexels, Wikimedia Commons with a free licence). Record source, author and licence in `public/images/CREDITS.md`.
- No government emblems or seals in shot. A bus livery in the background is fine; a large logo is not.
- Treatment: about 15% desaturation, nothing else. WebP, max 400 KB each.

**Map (slide 11)**
- Use real boundaries: Telangana state and district shapes from `datameet/maps` (open licence) or another official source. Simplify with mapshaper (5 to 10%), export SVG path data into `TelanganaMap.tsx`.
- Show only Telangana. Do not draw a full India outline unless it follows Survey of India boundaries.
- City dots at real coordinates (Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam).

**Phone screens (slides 3, 5)**
- Keep `TicketMockups.tsx`, restyle to light: plain frame, 14px `ink` bezel, 48px radius, no tilt, no reflection, no glow.
- Content must look like the real product: real route numbers, Telugu plus English labels, real scheme name (Mahalakshmi).

**Dashboard (slide 11)**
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
- Footer, one line, Plex Mono 14px `ink-3`: `Q3 · Advertising revenue` (left), source (middle), `05 / 12` (right). This replaces the eyebrow above every headline and the pill badges in the top right corner.

**Components**
- Panels: `paper-2` fill, 6px radius, no border, no shadow. Use rarely; prefer whitespace and hairlines.
- Tables: no outer border, `rule` hairlines between rows, header in Plex Mono 16px, numbers right aligned with `tnum`.
- Big number block: number, unit, one line label, hairline above. Max 3 big numbers per slide.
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
| `src/components/Backdrop.tsx` | Delete and remove its use in `SlideFrame.tsx` and `TelanganaOpening.tsx` |
| `src/components/accent.ts` | Accents become `forest`, `brick`, `slate`, `ochre`, `sage` (update the `Accent` type in `types.ts` to match) |
| `src/components/SlideFrame.tsx` | New margins and footer (section 8), no eyebrow, no top right badge |
| `src/components/Rich.tsx` | Stop rendering `*emphasis*` as italic gold |
| `src/content/telangana/presentation12.ts` | Rewrite copy in place, same 12 kinds and order (section 4). Add `answers: ['Q7', 'Q2']` per slide for the footer and the slide 2 table |
| `src/content/types.ts` | Keep the 12 kinds; reshape their fields to the new layouts (agenda rows with `answers` and slide number, waterfall bars on `tg-gov-benefits`, verification matrix on `tg-pilot-60`, scale flow on `tg-scale-monitoring`) |
| `src/content/telangana/blueprintModel.ts` | Remove the colour argument from `computeScenario()`. Only change totals after open decision B |
| `src/slides/Telangana*.tsx` | Restyle to light; rebuild layouts per section 4; add the range waterfall |
| `src/components/visuals/*` | Light restyle, real map geometry, Telugu labels |
| `scripts/audit-telangana-12.ts` | Keep the count, order and parity checks. Add: no em/en dashes in visible slide text, every slide has `answers`, Q1 to Q10 each covered at least once |
| `scripts/export-pptx.py` | Light background instead of the hardcoded `0B0F12` |
| `scripts/qa-slides.mjs` | Fix the header comment (says 18 slides) |
| `package.json` | Font swap (section 6) |
| `CLAUDE.md`, `docs/brief/slide-map.md`, `docs/brief/presentation-brief.md` | Bring up to date: real file paths and scripts, 12 slides, the new design direction |
| `.claude/skills/deck-design-system/SKILL.md` | Replace with sections 5 to 8 of this file so future work follows the new system |

---

## 10. Copy rules

- **No em dashes or en dashes anywhere** (slides, notes, docs). Use a comma, colon or full stop. Ranges: "₹35 to 55 lakh". Check with `LC_ALL=C.UTF-8 grep -rnP "\x{2013}|\x{2014}" src docs` (Git Bash on Windows needs the `LC_ALL` part). Slides and notes must return nothing; generated docs get fixed in their generator scripts.
- Headline = the answer an official would repeat out loud. Good: "At 25 paise a ticket, Transit earns ₹16.74 Cr a year". Bad: "Generate additional revenue. Protect public expenditure."
- No slogans, no pairs of short sentences for rhythm. One clear sentence.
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

## 12. Open decisions (settle with the team before step 5 of the work order)

- **A. Q4 and Q9 coverage.** This plan folds them into slides 11 and 10 to keep the requested 12 slide order. If the client prefers dedicated slides, the order in `audit-telangana-12.ts` has to change first.
- **B. Combined improvement total.** ₹210.61 to 352.79 Cr includes the Mahalakshmi sensitivity. Either split the getters in `TGSRTC_FINANCE` into a total without it (paper savings + paid fare recovery) and the sensitivity on its own, or keep the total and label it as illustrative everywhere it appears. Do not change it silently; the audit checks these figures.
- **C. Running costs (Q8).** Maintenance, salaries and upgrades are not in `SOURCE_INPUTS`. Get figures from the source documents or show them as "Requires confirmation".
- **D. Photos.** Who supplies real Hyderabad photos, and by when. Until then, use credited stock (section 7).

---

## 13. Work order

1. `npm install`, `npm run dev`, press `O` to see the current 12 slides.
2. Branch off `main` (pushes to `main` go straight to production).
3. Tokens and fonts (sections 5, 6). Delete `Backdrop`, glows, cards, eyebrow. Old slides should still render on the new palette.
4. `SlideFrame` grid and footer (section 8).
5. Settle the open decisions (section 12), then rewrite copy in `presentation12.ts` (sections 3, 4, 10). Extend the audit script.
6. Rebuild and restyle layouts in `src/slides/`, add the range waterfall, the verification matrix and the scale flow.
7. Replace photos and map (section 7).
8. Update `CLAUDE.md`, brief docs and the design skill (section 9).
9. QA (section 14), export PDF and PPTX, open a PR.

---

## 14. Definition of done

- [ ] Exactly 12 slides in the order `audit-telangana-12.ts` checks. Every client question Q1 to Q10 is answered and mapped on slide 2.
- [ ] Each number appears on one slide only.
- [ ] Every slide has one clear visual; no slide is a grid of cards.
- [ ] No glows, gradients, shadows, grain, italic accent phrases, eyebrows, pill badges, emoji.
- [ ] Brick used at most once per slide.
- [ ] The Mahalakshmi sensitivity is never inside a total and is hatched wherever it appears.
- [ ] Photos are real and credited in `public/images/CREDITS.md`; map uses real boundaries.
- [ ] `LC_ALL=C.UTF-8 grep -rnP "\x{2013}|\x{2014}" src` returns nothing.
- [ ] Nothing overflows the 1920x1080 frame (check every slide in `?print`).
- [ ] Projector test: laptop at 70% brightness in a lit room; every label readable from 3 metres.
- [ ] `npm run check` and `npm run qa` pass.
- [ ] `npm run export:pdf` gives 12 pages on a light background (`exports/transit-telangana-12-slides.pdf`), under 10 MB. PPTX export matches.
- [ ] Speaker notes on every slide carry the detail removed from the slide.
- [ ] `CLAUDE.md` and `README.md` describe the repo as it actually is.
