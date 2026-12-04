/**
 * Automated audit for the 12-slide Government of Telangana & TGSRTC presentation.
 * Checks:
 *   1. Slide count === 12 and exact slide order matches specification
 *   2. Zero outdated yield figures (₹0.12 / ₹0.35 / ₹0.85 / ₹8.03 / ₹23.43 / ₹56.90)
 *   3. Zero AP / APSRTC / four-state / Stree Shakti references
 *   4. Exact centralized calculation parity (₹16.74 / ₹33.47 / ₹66.95 Cr; ₹210.61–₹352.79 Cr; 60-day pilot)
 */
import { slides } from '../src/content'
import {
  COMMERCIAL_SCENARIOS,
  DERIVED_OPERATIONS,
  INVESTMENT_TOTALS,
  SOURCE_INPUTS,
  TGSRTC_FINANCE,
  roundDisplay,
} from '../src/content/telangana/blueprintModel'

const errors: string[] = []

if (slides.length !== 12) {
  errors.push(`Expected exactly 12 slides, found ${slides.length}`)
}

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
  if (s.kind !== expectedKinds[i]) {
    errors.push(`Slide ${i + 1} expected kind "${expectedKinds[i]}", found "${s.kind}"`)
  }
})

const serializedVisible = JSON.stringify(slides.map(({ notes: _notes, ...rest }) => rest))
const forbidden = [
  'Andhra Pradesh',
  'APSRTC',
  'four-state',
  'four states',
  'Stree Shakti',
  'Sree Shakthi',
  'Karnataka',
  'Tamil Nadu',
  '₹0.35',
  '8.03',
  '23.43',
  '56.90',
  '56.91',
]
for (const term of forbidden) {
  if (serializedVisible.toLowerCase().includes(term.toLowerCase())) {
    errors.push(`Outdated or out-of-scope term found on visible slides: "${term}"`)
  }
}

// Verify Slide 06 strictly uses 25 Paise, 50 Paise, ₹1.00 and ₹16.74 / ₹33.47 / ₹66.95
const s6 = slides[5]
if (s6.kind !== 'tg-revenue-projections') {
  errors.push('Slide 06 must be tg-revenue-projections')
} else {
  const s6Json = JSON.stringify({ ...s6, notes: undefined })
  for (const oldRate of ['0.12', '0.35', '0.85']) {
    if (s6Json.includes(oldRate)) errors.push(`Slide 06 still references outdated yield "${oldRate}"`)
  }
  for (const req of ['25 Paise', '50 Paise', '₹1.00', '16.74', '33.47', '66.95']) {
    if (!s6Json.includes(req)) errors.push(`Slide 06 missing required revised figure: "${req}"`)
  }
}

// Verify centralized calculations
if (roundDisplay(TGSRTC_FINANCE.impliedOperatingSurplusCr) !== 1118.9) {
  errors.push(`Implied surplus mismatch: ${TGSRTC_FINANCE.impliedOperatingSurplusCr}`)
}
if (roundDisplay(TGSRTC_FINANCE.minCombinedImprovementCr) !== 210.61 || roundDisplay(TGSRTC_FINANCE.maxCombinedImprovementCr) !== 352.79) {
  errors.push(`Combined improvement mismatch: ${TGSRTC_FINANCE.minCombinedImprovementCr} - ${TGSRTC_FINANCE.maxCombinedImprovementCr}`)
}
if (roundDisplay(COMMERCIAL_SCENARIOS.conservative.annualCrExact) !== 16.74) {
  errors.push(`Conservative annual Cr mismatch: ${COMMERCIAL_SCENARIOS.conservative.annualCrExact}`)
}
if (roundDisplay(COMMERCIAL_SCENARIOS.moderate.annualCrExact) !== 33.47) {
  errors.push(`Moderate annual Cr mismatch: ${COMMERCIAL_SCENARIOS.moderate.annualCrExact}`)
}
if (roundDisplay(COMMERCIAL_SCENARIOS.aggressive.annualCrExact) !== 66.95) {
  errors.push(`Aggressive annual Cr mismatch: ${COMMERCIAL_SCENARIOS.aggressive.annualCrExact}`)
}
if (roundDisplay(DERIVED_OPERATIONS.monthlyImpressionsCr) !== 13.76) {
  errors.push(`Monthly impressions mismatch: ${DERIVED_OPERATIONS.monthlyImpressionsCr}`)
}
if (INVESTMENT_TOTALS.pilotMinLakh !== 35 || INVESTMENT_TOTALS.pilotMaxLakh !== 55) {
  errors.push('Pilot breakdown total mismatch')
}
if (INVESTMENT_TOTALS.statewideMinCr !== 3.2 || INVESTMENT_TOTALS.statewideMaxCr !== 4.8) {
  errors.push('Statewide breakdown total mismatch')
}
if (SOURCE_INPUTS.pilotDurationDays !== 60) {
  errors.push('Pilot duration must be 60 days')
}

if (errors.length) {
  console.error('AUDIT FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log('✓ 12-slide Telangana audit PASSED:')
console.log(`  - Slides: ${slides.length} (exact requested order verified)`)
console.log(`  - Outdated/out-of-scope terms: 0`)
console.log(`  - FY26-27 Position: Rev ₹9,639.50 Cr / Exp ₹8,520.60 Cr / Implied Surplus ₹${roundDisplay(TGSRTC_FINANCE.impliedOperatingSurplusCr)} Cr`)
console.log(`  - Combined Illustrative Improvement: ₹${roundDisplay(TGSRTC_FINANCE.minCombinedImprovementCr)}–₹${roundDisplay(TGSRTC_FINANCE.maxCombinedImprovementCr)} Cr`)
console.log(`  - Revised Commercial Scenarios (25p/50p/₹1): ₹${roundDisplay(COMMERCIAL_SCENARIOS.conservative.annualCrExact)} Cr / ₹${roundDisplay(COMMERCIAL_SCENARIOS.moderate.annualCrExact)} Cr / ₹${roundDisplay(COMMERCIAL_SCENARIOS.aggressive.annualCrExact)} Cr`)
console.log(`  - Pilot: ${SOURCE_INPUTS.pilotDurationDays} days · ${SOURCE_INPUTS.pilotTargetBuses} buses · ₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} Lakh (CSR + external funding)`)
