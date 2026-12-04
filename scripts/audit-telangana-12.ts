/**
 * Audit for the 12 slide Government of Telangana and TGSRTC presentation.
 *   npm run audit:telangana
 * Checks:
 *   1. Exactly 12 slides in the fixed order; every slide has `answers` and full speaker notes
 *   2. Q1 to Q10 each answered by at least one slide, and the slide 2 table maps every question to those slides
 *   3. No em or en dashes, no banned words, no legacy or out of scope terms, no per bus fees, no *emphasis*
 *   4. Each money or decimal figure appears on one content slide only (cover exempt)
 *   5. The Mahalakshmi sensitivity is never inside a total, and the legacy combined figure is not on a slide
 *   6. Model parity: blueprintModel.ts still produces the audited figures
 */
import { slides } from '../src/content'
import {
  COMMERCIAL_SCENARIOS,
  DERIVED_OPERATIONS,
  INVESTMENT_TOTALS,
  SOURCE_INPUTS,
  TGSRTC_FINANCE,
  TGSRTC_GAIN,
  roundDisplay,
} from '../src/content/telangana/blueprintModel'

const errors: string[] = []
const fail = (m: string) => errors.push(m)

// 1. Count, order, answers, notes
if (slides.length !== 12) fail(`Expected exactly 12 slides, found ${slides.length}`)
const expectedKinds = [
  'tg-cover',
  'tg-agenda',
  'tg-audiences',
  'tg-financial-position',
  'tg-ad-funnel',
  'tg-revenue-projections',
  'tg-revenue-channels',
  'tg-gov-benefits',
  'tg-csr-investment',
  'tg-pilot-60',
  'tg-scale-monitoring',
  'tg-closing',
]
slides.forEach((s, i) => {
  if (s.kind !== expectedKinds[i]) fail(`Slide ${i + 1} expected kind "${expectedKinds[i]}", found "${s.kind}"`)
  if (!Array.isArray(s.answers)) fail(`Slide ${i + 1}: missing answers`)
  for (const k of ['explain', 'numbers', 'matters', 'transition'] as const) {
    if (!s.notes[k] || s.notes[k].trim().length < 20) fail(`Slide ${i + 1}: speaker note "${k}" missing or too short`)
  }
})

// 2. Question coverage
const QS = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10'] as const
const agenda = slides[1]
for (const q of QS) {
  const answeredOn = slides.flatMap((s, i) => (s.answers.includes(q) ? [i + 1] : []))
  if (!answeredOn.length) fail(`No slide answers ${q}`)
  if (agenda.kind === 'tg-agenda') {
    const rows = agenda.rows.filter((r) => r.q === q)
    if (rows.length !== 1) fail(`Slide 2 must list ${q} exactly once (found ${rows.length})`)
    else if (rows[0].slides.join() !== answeredOn.join()) fail(`Slide 2 maps ${q} to ${rows[0].slides}, but it is answered on ${answeredOn}`)
  }
}

// 3. Copy rules
/** Every string in a value, optionally skipping keys. */
function strings(v: unknown, skip: Set<string> = new Set(), out: string[] = []): string[] {
  if (typeof v === 'string') out.push(v)
  else if (Array.isArray(v)) v.forEach((x) => strings(x, skip, out))
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!skip.has(k)) strings(x, skip, out)
  return out
}
const all = slides.map((s) => strings(s).join('\n')).join('\n')
const visible = slides.map((s) => strings(s, new Set(['notes'])).join('\n')).join('\n')
const dashes = all.match(/[–—]/g)
if (dashes) fail(`${dashes.length} em/en dashes found in slide content or notes`)
const banned = ['guarantee', 'zero downtime', 'seamless', 'revolutionary', 'cutting edge', 'cutting-edge', 'robust', 'leverage', 'extraordinary', 'intelligent', 'empower']
for (const w of banned) if (all.toLowerCase().includes(w)) fail(`Banned word: "${w}"`)
const outOfScope = ['Andhra Pradesh', 'APSRTC', 'four-state', 'four states', 'Stree Shakti', 'Sree Shakthi', 'Karnataka', 'Tamil Nadu', 'per-bus', 'per bus']
for (const t of outOfScope) if (all.toLowerCase().includes(t.toLowerCase())) fail(`Out of scope term: "${t}"`)
// Earlier yield model figures must not return to visible slides
for (const t of ['8.03', '23.43', '56.90', '56.91']) if (visible.includes(t)) fail(`Outdated figure on a visible slide: "${t}"`)
for (const s of slides) if ('headline' in s && s.headline.includes('*')) fail(`${s.id}: headline still uses *emphasis*`)

// Slide 6 uses the revised rates and figures
const s6 = slides[5]
if (s6.kind !== 'tg-revenue-projections') fail('Slide 06 must be tg-revenue-projections')
else {
  const s6Json = JSON.stringify({ ...s6, notes: undefined })
  for (const old of ['0.12', '0.35', '0.85']) if (s6Json.includes(old)) fail(`Slide 06 still references outdated yield "${old}"`)
  for (const req of ['25 Paise', '50 Paise', '₹1.00', '16.74', '33.47', '66.95']) {
    if (!s6Json.includes(req)) fail(`Slide 06 missing required revised figure: "${req}"`)
  }
}

// 4. Each precise figure on one content slide only
const VISIBLE_SKIP = new Set(['notes', 'id', 'kind', 'footer', 'source', 'answers', 'image', 'imageAlt', 'screen', 'cities', 'fareLabel'])
const seen = new Map<string, number[]>()
slides.forEach((s, i) => {
  if (s.kind === 'tg-cover') return
  const text = strings(s, VISIBLE_SKIP).join(' ')
  const tokens = new Set(text.match(/₹?\d[\d,]*\.\d+|₹\d[\d,]*/g) ?? [])
  for (const t of tokens) seen.set(t, [...(seen.get(t) ?? []), i + 1])
})
const s8 = slides[7]
for (const [t, where] of seen) if (where.length > 1) fail(`Figure "${t}" appears on slides ${where.join(', ')}`)

// 5. Mahalakshmi sensitivity kept out of every total
const legacyLow = roundDisplay(TGSRTC_FINANCE.minCombinedImprovementCr).toFixed(2)
const legacyHigh = roundDisplay(TGSRTC_FINANCE.maxCombinedImprovementCr).toFixed(2)
for (const t of [legacyLow, legacyHigh]) if (visible.includes(t)) fail(`Legacy combined figure ${t} (includes the Mahalakshmi sensitivity) is on a slide`)
if (s8.kind !== 'tg-gov-benefits') fail('Slide 08 must be tg-gov-benefits')
else {
  const r2 = (n: number) => Math.round(n * 100) / 100
  const sumLow = r2(s8.steps.reduce((x, st) => x + st.low, 0))
  const sumHigh = r2(s8.steps.reduce((x, st) => x + st.high, 0))
  if (sumLow !== r2(s8.total.low) || sumHigh !== r2(s8.total.high)) fail('Slide 08 waterfall steps do not sum to the total')
  if (r2(s8.total.low) !== r2(TGSRTC_GAIN.totalMinCr) || r2(s8.total.high) !== r2(TGSRTC_GAIN.totalMaxCr)) fail('Slide 08 total is not TGSRTC_GAIN')
  const sensMax = Math.max(...s8.sensitivity.bars.map((b) => b.value))
  if (s8.steps.some((st) => st.high >= sensMax * 0.99 && st.high <= sensMax * 1.01)) fail('Mahalakshmi sensitivity appears inside the waterfall')
}

// 6. Model parity
const eq = (a: number, b: number, what: string) => roundDisplay(a) !== b && fail(`${what}: expected ${b}, got ${a}`)
eq(TGSRTC_FINANCE.impliedOperatingSurplusCr, 1118.9, 'Implied surplus')
eq(TGSRTC_FINANCE.minCombinedImprovementCr, 210.61, 'Legacy combined improvement low')
eq(TGSRTC_FINANCE.maxCombinedImprovementCr, 352.79, 'Legacy combined improvement high')
eq(COMMERCIAL_SCENARIOS.conservative.annualCrExact, 16.74, 'Conservative annual')
eq(COMMERCIAL_SCENARIOS.moderate.annualCrExact, 33.47, 'Moderate annual')
eq(COMMERCIAL_SCENARIOS.aggressive.annualCrExact, 66.95, 'Aggressive annual')
eq(DERIVED_OPERATIONS.monthlyImpressionsCr, 13.76, 'Monthly impressions (Cr)')
eq(TGSRTC_GAIN.shareMinCr, 5.02, 'TGSRTC share low')
eq(TGSRTC_GAIN.shareMaxCr, 26.78, 'TGSRTC share high')
eq(TGSRTC_GAIN.totalMinCr, 50.38, 'Slide 8 total low')
eq(TGSRTC_GAIN.totalMaxCr, 115.17, 'Slide 8 total high')
eq(TGSRTC_GAIN.shareAndPaperMinCr, 10.38, 'Share and paper low')
eq(TGSRTC_GAIN.shareAndPaperMaxCr, 40.17, 'Share and paper high')
if (INVESTMENT_TOTALS.pilotMinLakh !== 35 || INVESTMENT_TOTALS.pilotMaxLakh !== 55) fail('Pilot breakdown total mismatch')
if (INVESTMENT_TOTALS.statewideMinCr !== 3.2 || INVESTMENT_TOTALS.statewideMaxCr !== 4.8) fail('Statewide breakdown total mismatch')
if (SOURCE_INPUTS.pilotDurationDays !== 60) fail('Pilot duration must be 60 days')

if (errors.length) {
  console.error('AUDIT FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}
console.log('✓ 12-slide Telangana audit PASSED')
console.log(`  - Slides: ${slides.length} in the fixed order, notes complete, Q1 to Q10 mapped on slide 2`)
console.log('  - Dashes: 0 · banned words: 0 · out of scope terms: 0')
console.log(`  - Precise figures checked for repeats: ${seen.size}, repeated: 0`)
console.log(`  - Revenue (25p / 50p / ₹1): ₹${roundDisplay(COMMERCIAL_SCENARIOS.conservative.annualCrExact)} / ₹${roundDisplay(COMMERCIAL_SCENARIOS.moderate.annualCrExact)} / ₹${roundDisplay(COMMERCIAL_SCENARIOS.aggressive.annualCrExact)} Cr`)
console.log(`  - TGSRTC gain ₹${roundDisplay(TGSRTC_GAIN.totalMinCr)} to ${roundDisplay(TGSRTC_GAIN.totalMaxCr)} Cr a year; Mahalakshmi sensitivity kept separate`)
