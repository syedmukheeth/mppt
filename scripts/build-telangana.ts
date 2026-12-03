/**
 * Telangana edition: write docs/telangana-model.json (inputs + monthly results) and
 * docs/telangana-financial-evidence-register.md.
 *
 *   npm run tg:build
 */
import { writeFileSync } from 'node:fs'
import { EVIDENCE, TS } from '../src/content/telangana/evidence'
import { CITIES, CITY_NAME, CITY_TIER, GO_LIVE, PRICING, PRICE_POINTS, TA, TG, WBS, blendedRate, cityWeight, coreOmCr, currentEarningsAnnualCr, nonLabour, riders, shareAlternatives, teamHeads, teamMonthlyCr, validatorCr } from '../src/content/telangana/model'
import { team } from '../src/content/team'

const json = {
  generated: new Date().toISOString().slice(0, 10),
  evidence: EVIDENCE,
  assumptions: TA,
  team,
  teamHeads,
  teamMonthlyCr,
  blendedRate,
  wbs: WBS,
  nonLabour: { A: nonLabour('A'), B: nonLabour('B') },
  pricePoints: PRICE_POINTS,
  pricing: PRICING,
  riders: riders(),
  cities: CITIES.map((c) => ({ key: c, name: CITY_NAME[c], tier: CITY_TIER[c], weight: cityWeight(c) })),
  coreOmCr: coreOmCr(),
  currentEarningsAnnualCr,
  shareAlternatives: { cons: shareAlternatives('cons'), base: shareAlternatives('base'), opt: shareAlternatives('opt') },
  goLive: GO_LIVE,
  validatorCr,
  results: TG,
}
writeFileSync('docs/telangana-model.json', JSON.stringify(json, null, 1))
console.log('✓ docs/telangana-model.json')

const L: string[] = []
const w = (...x: string[]) => L.push(...x)
const esc = (s: string) => s.replace(/\|/g, '/')
const link = (d: string, l?: string) => (d.startsWith('http') ? `[${esc(l ?? d)}](${d})` : `${esc(l ?? d)} (\`${d}\`)`)
const num = (x: number) => x.toLocaleString('en-IN', { maximumFractionDigits: 2 })

w(
  '# Telangana financial evidence register',
  '',
  `Generated ${json.generated} by \`scripts/build-telangana.ts\` from \`src/content/telangana/evidence.ts\` and \`src/content/telangana/model.ts\`. Every number in the Telangana edition of the deck, in \`docs/telangana-proposal.md\` and in \`docs/telangana-financial-model.xlsx\` comes from one of the rows below or is calculated from them.`,
  '',
  '**Classification:** official = published by TGSRTC or the Government of Telangana · audited = from audited accounts (none available) · provisional = official but unaudited operational data · reported = attributed figure in news media · estimate = our estimate from a stated method · assumption = proposal input requiring approval.',
  '',
  '**Verification:** verified = read on the primary or cited page during preparation · partially verified = secondary page only, or conflicting reports · unverified = could not be read or measured.',
  '',
  '> A news report is never presented as an official or audited figure. Rows marked **Requires confirmation from TGSRTC** must be confirmed before any figure built on them is used in a bid.',
  '',
  '## 1. Observed inputs',
  '',
  '| ID | Metric | Value | Unit | Period | Source | Source location | Classification | Verification | Usage |',
  '|---|---|---|---|---|---|---|---|---|---|',
)
for (const e of Object.values(EVIDENCE))
  w(`| ${e.id} | ${esc(e.metric)} | ${num(e.value)} | ${esc(e.unit)} | ${esc(e.period)} | ${link(e.source.doc, e.source.label)} | ${esc(e.location)} | ${e.classification} | ${e.verification} | ${esc(e.usage)}${e.note ? ` — **${esc(e.note)}**` : ''} |`)
w('', '## 2. Proposal assumptions', '', '| ID | Assumption | Conservative | Base | Optimistic | Unit | Rationale | Status |', '|---|---|---|---|---|---|---|---|')
for (const x of Object.values(TA)) {
  const vals = typeof x.value === 'number' ? ['', num(x.value), ''] : x.value.map(num)
  w(`| ${x.id} | ${esc(x.label)} | ${vals.join(' | ')} | ${esc(x.unit)} | ${esc(x.rationale)} | ${x.confirm ? '**Requires confirmation from TGSRTC**' : 'Proposal assumption'} |`)
}
const rd = riders()
w(
  '',
  '## 3. Derived figures (formula, inputs)',
  '',
  '| Figure | Value | Formula | Inputs |',
  '|---|---|---|---|',
  ...CITIES.map((c) => `| Riders/day — ${CITY_NAME[c]} | ${num(rd.riders[c])} | ${c === 'hyd' ? 'TG-04 ÷ A-03' : c === 'other' ? '(TG-03 − TG-04) × (1 − A-04) ÷ A-03' : `(TG-03 − TG-04) × A-04 × Census weight ${(cityWeight(c) * 100).toFixed(1)}% ÷ A-03`} | ${c === 'hyd' ? 'TG-04, A-03' : c === 'other' ? 'TG-03, TG-04, A-04, A-03' : 'TG-03, TG-04, A-04, TG-32–TG-35, A-03'} |`),
  `| Zero-fare share of passengers | ${(rd.zeroShare * 100).toFixed(1)}% | TG-15 ÷ TG-03 | TG-15 (Mar 2026), TG-03 (Oct 2026) — different dates |`,
  `| TGSRTC earnings, annualised | ₹${num(currentEarningsAnnualCr)} Cr | TG-05 × 365 ÷ 100 | TG-05 (Apr–Oct 2026 average); composition not published |`,
  `| Annual passenger journeys | ${num(EVIDENCE.passengers.value * 365)} | TG-03 × 365 | assumes the Apr–Oct daily average holds all year |`,
  `| Blended labour rate | ₹${num(blendedRate)}/hour | team monthly cost ₹${(teamMonthlyCr * 100).toFixed(1)} lakh ÷ (${teamHeads} × 160 h) | team table (assumption) |`,
  `| Case A hours | ${num(PRICING.A.hours)} | team capacity (21 × 8 months + half team × 3 months) distributed over the WBS | WBS (assumption) |`,
  `| Case B hours | ${num(PRICING.B.hours)} | Σ WBS hours × complexity × reuse share | WBS (assumption) |`,
  `| Telangana share of shared O&M core | ₹${num(coreOmCr())} Cr/yr | A-33 × A-34 | as listed |`,
  `| Validator hardware if needed (outside totals) | ₹${num(validatorCr)} Cr | TG-01 × A-40 | TG-01, A-40 |`,
  `| Implied budgeted reimbursement per free journey | ₹${((EVIDENCE.mahalaxmiBE.value * 1e7) / (EVIDENCE.womenPerDay.value * 365)).toFixed(1)} | TG-12 ÷ (TG-15 × 365) | budgeted, not actual |`,
  '',
  '## 4. Requires confirmation from TGSRTC',
  '',
  ...Object.values(EVIDENCE)
    .filter((e) => e.note?.includes('confirm') || e.verification !== 'verified')
    .map((e) => `- **${e.id} ${e.metric}** — ${e.note ?? e.verification}`),
  ...Object.values(TA)
    .filter((x) => x.confirm)
    .map((x) => `- **${x.id} ${x.label}** — ${x.rationale}`),
  '- **Mahalakshmi reimbursement actually received and outstanding** — no official figure found. RTC unions alleged ~₹2,700 Cr pending (Feb 2026); a “₹8,000 Cr assistance” statement attributed to the Chief Minister (May 2026) was seen only in a search summary and is not verified.',
  '- **Audited annual accounts** — none were available; FY 2025-26 surplus (₹1,059.2 Cr) is a press figure, while TGSRTC’s own page shows a provisional loss of ₹575.30 Cr for Apr–Oct 2026.',
  '- **API and data access** to i-TIMS, MeeSeva MeTicket / MeeTicket, OPRS and bus GPS feeds — not assumed; every integration requires TGSRTC (and, for MeeSeva, ESD / ITE&C) approval.',
  '',
  '## 5. Sources consulted',
  '',
  ...Object.values(TS).map((s) => `- ${link(s.doc, s.label)}`),
)
writeFileSync('docs/telangana-financial-evidence-register.md', L.join('\n') + '\n')
console.log('✓ docs/telangana-financial-evidence-register.md')
