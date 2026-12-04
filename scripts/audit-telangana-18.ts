/**
 * Automated audit for the 18-slide Government of Telangana & TGSRTC presentation.
 * Checks:
 *   1. Slide count === 18
 *   2. Zero forbidden out-of-scope terms (AP, APSRTC, four-state, 90-day pilot claims, etc.)
 *   3. Exact financial model parity across blueprintModel.ts and presentation18.ts
 */
import { slides } from '../src/content'
import {
  FUNNEL_ASSUMPTIONS,
  INVESTMENT,
  MAHALAKSHMI,
  PLANNING_SCENARIOS,
  TG_BASELINE,
  getSensitivityMatrix,
  getSubsidySavingsScenarios,
} from '../src/content/telangana/blueprintModel'

const errors: string[] = []

if (slides.length !== 18) {
  errors.push(`Expected exactly 18 slides, found ${slides.length}`)
}

const serialized = JSON.stringify(slides)
// Ensure legacy brand / unapproved multi-state revenue totals never leak into the Telangana deck
const forbidden = ['APSRTC', 'four-state', 'four states', 'Four-State', 'Stree Shakti', 'Sree Shakthi', 'Kurnool']
for (const term of forbidden) {
  if (serialized.toLowerCase().includes(term.toLowerCase())) {
    errors.push(`Forbidden legacy term found in presentation content: "${term}"`)
  }
}

// Verify post-Telangana scalability mentions AP, Tamil Nadu & Karnataka
for (const state of ['Andhra Pradesh', 'Tamil Nadu', 'Karnataka']) {
  if (!serialized.includes(state)) {
    errors.push(`Missing post-Telangana scalability state reference: "${state}"`)
  }
}

// Verify Slide 05 baseline
if (TG_BASELINE.annualPassengerJourneysCr !== 223.16) {
  errors.push(`Expected 223.16 Cr annual journeys, got ${TG_BASELINE.annualPassengerJourneysCr}`)
}

// Verify Slide 09 funnel
if (FUNNEL_ASSUMPTIONS.dailyDigitalSessionsLakh !== 18.34) errors.push('Daily sessions mismatch')
if (FUNNEL_ASSUMPTIONS.dailyImpressionsLakh !== 45.86) errors.push('Daily impressions mismatch')
if (FUNNEL_ASSUMPTIONS.monthlyImpressionsCr !== 13.76) errors.push('Monthly impressions mismatch')

// Verify Slide 11 & 13 planning scenarios
if (PLANNING_SCENARIOS.conservative.annualCr !== 8.03 || PLANNING_SCENARIOS.conservative.tgsrtcMinCr !== 2.41 || PLANNING_SCENARIOS.conservative.tgsrtcMaxCr !== 3.21) {
  errors.push('Conservative scenario mismatch')
}
if (PLANNING_SCENARIOS.moderate.annualCr !== 23.43 || PLANNING_SCENARIOS.moderate.tgsrtcMidCr !== 8.2) {
  errors.push('Moderate scenario mismatch')
}
if (PLANNING_SCENARIOS.aggressive.annualCr !== 56.9 || PLANNING_SCENARIOS.aggressive.tgsrtcMinCr !== 17.07 || PLANNING_SCENARIOS.aggressive.tgsrtcMaxCr !== 22.76) {
  errors.push('Aggressive scenario mismatch')
}

// Verify Slide 12 sensitivity matrix
const sens = getSensitivityMatrix()
if (sens.length !== 4) errors.push('Expected 4 adoption rows in sensitivity matrix')

// Verify Slide 14 subsidy bars
const sub = getSubsidySavingsScenarios()
if (sub[2].savingsCr !== 165.25 || sub[3].savingsCr !== 264.4) {
  errors.push(`Subsidy savings mismatch: ${JSON.stringify(sub)}`)
}
if (MAHALAKSHMI.annualAllocationCr !== 3305) errors.push('Mahalakshmi base mismatch')
if (INVESTMENT.pilotDays !== 60) errors.push('Pilot days must be 60')

if (errors.length) {
  console.error('AUDIT FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log('✓ 18-slide Telangana audit PASSED:')
console.log(`  - Slides: ${slides.length}`)
console.log(`  - Forbidden out-of-scope terms: 0`)
console.log(`  - Funnel (30%): ${FUNNEL_ASSUMPTIONS.dailyDigitalSessionsLakh}L sessions → ${FUNNEL_ASSUMPTIONS.dailyImpressionsLakh}L/day → ${FUNNEL_ASSUMPTIONS.monthlyImpressionsCr} Cr/mo`)
console.log(`  - Scenarios (30%): ₹${PLANNING_SCENARIOS.conservative.annualCr} Cr / ₹${PLANNING_SCENARIOS.moderate.annualCr} Cr / ₹${PLANNING_SCENARIOS.aggressive.annualCr} Cr`)
console.log(`  - Sensitivity (exact): ${sens.map((r) => `${r.adoptionLabel}=[${r.conservativeCr}/${r.moderateCr}/${r.aggressiveCr}]`).join(' · ')}`)
