/**
 * Dump every model input and output to JSON.
 *
 *   npm run model:dump          → docs/financial-model.json
 *   npm run model:dump -- --print   also prints a readable summary
 *
 * The JSON feeds scripts/build_financial_model.py (spreadsheet) and the consistency check.
 */
import { writeFileSync } from 'node:fs'
import {
  ADOPTION,
  ASSUMPTIONS,
  SCN,
  STATES,
  STATE_KEYS,
  TIERS,
  YEARS,
  apScheme,
  cityAds,
  devContract,
  kaScheme,
  licenceFor,
  model,
  passPricing,
  peakScenarios,
  premiumScope,
  ridership,
  runCostY5,
  schemeImpact,
  sensitivity,
  stateImpl,
  team,
  tierAds,
} from '../src/content/model'

const out = {
  generated: new Date().toISOString().slice(0, 10),
  assumptions: ASSUMPTIONS,
  scenarios: SCN,
  adoption: ADOPTION,
  team,
  states: Object.fromEntries(
    STATE_KEYS.map((k) => [
      k,
      {
        ...STATES[k],
        ridership: ridership(k),
        licence: licenceFor(k),
        impl: stateImpl(k),
        schemeImpact: schemeImpact(k),
      },
    ]),
  ),
  devContract,
  premiumScope,
  apScheme,
  kaScheme,
  passPricing,
  peakScenarios,
  runCostY5,
  sensitivity,
  tierAds: { cons: tierAds('cons'), base: tierAds('base'), opt: tierAds('opt') },
  cityAds: { cons: cityAds('cons'), base: cityAds('base'), opt: cityAds('opt') },
  results: model,
}
writeFileSync('docs/financial-model.json', JSON.stringify(out, null, 1))
console.log('✓ docs/financial-model.json')

if (process.argv.includes('--print')) {
  const f = (n: number, d = 2) => n.toFixed(d).padStart(9)
  for (const scn of ['cons', 'base', 'opt'] as const) {
    const m = model[scn]
    console.log(`\n=== ${scn} ===`)
    console.log('Year           ', [...Array(YEARS).keys()].map((y) => `Y${y + 1}`.padStart(9)).join(''))
    console.log('MAU (lakh)     ', m.mau.map((v) => f(v / 1e5, 1)).join(''))
    console.log('Ad gross       ', m.adGross.map((v) => f(v)).join(''))
    console.log('Pass incr      ', m.passIncr.map((v) => f(v)).join(''))
    console.log('Op revenue     ', m.operator.revenue.map((v) => f(v)).join(''))
    console.log('  impl         ', m.operator.rev.implementation.map((v) => f(v)).join(''))
    console.log('  licence      ', m.operator.rev.licence.map((v) => f(v)).join(''))
    console.log('  ads (75%)    ', m.operator.rev.adOperator.map((v) => f(v)).join(''))
    console.log('Direct cost    ', m.operator.directCost.map((v) => f(v)).join(''))
    console.log('Opex           ', m.operator.opexTotal.map((v) => f(v)).join(''))
    console.log('Op profit      ', m.operator.operatingProfit.map((v) => f(v)).join(''))
    console.log('Op margin      ', m.operator.operatingMargin.map((v) => f(v * 100, 0)).join(''))
    console.log('Gov net        ', m.government.net.map((v) => f(v)).join(''))
    console.log('Programme      ', m.programme.surplus.map((v) => f(v)).join(''))
    for (const k of STATE_KEYS) console.log(`  ${k} ad`.padEnd(15), m.states[k].adGross.map((v) => f(v)).join(''), ' govNet', m.states[k].govNet.map((v) => f(v)).join(''))
    console.log('Q7 4.2M year', m.mauCrossesQ7Year, 'breakeven', m.operator.breakEvenYear)
  }
  console.log('\nDev contract', devContract.directCr.toFixed(2), devContract.costBasisCr.toFixed(2), devContract.minimumCr, devContract.recommendedCr, devContract.premiumCr)
  for (const k of STATE_KEYS) console.log(k, 'impl', stateImpl(k), 'licence', licenceFor(k), 'scheme', schemeImpact(k))
  console.log('tiers', tierAds('base'))
  console.log('cities', cityAds('base'))
  console.log('peak', peakScenarios)
  console.log('pass', passPricing)
  console.log('sens', sensitivity)
  console.log('tiers set', TIERS)
}
