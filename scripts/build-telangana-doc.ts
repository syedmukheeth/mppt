/**
 * Generate docs/telangana-proposal.md (Telangana edition write-up + audit results) from the
 * Telangana model, evidence register, slides and validation outputs.
 *
 *   npm run tg:all && npm run tg:doc
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { cr, crRange, crSigned, inr, lakhs, money, pct, people } from '../src/content/format'
import type { Source } from '../src/content/types'
import { EVIDENCE as E } from '../src/content/telangana/evidence'
import { PRICING, SCNS, SCN_NAME, TA, TG, TIERS, TIER_NAME, WBS, blendedRate, breakEvenMonth, licence, riders, standaloneLicence, sum, teamHeads, tv, validatorCr, yearly } from '../src/content/telangana/model'
import { telanganaSections } from '../src/content/telangana/sections'

const val = JSON.parse(readFileSync('docs/telangana-audit-validation.json', 'utf-8'))
const nums = JSON.parse(readFileSync('docs/telangana-audit-numbers.json', 'utf-8'))
const L: string[] = []
const w = (...x: string[]) => L.push(...x)
const t = (h: string[], rows: (string | number)[][]) => {
  w(`| ${h.join(' | ')} |`, `|${h.map(() => '---').join('|')}|`)
  rows.forEach((r) => w(`| ${r.join(' | ')} |`))
  w('')
}
const link = (s?: Source) => (s ? (s.doc.startsWith('http') ? `[${s.label ?? s.doc}](${s.doc})` : `${s.label ?? s.doc}`) : '—')
const Y = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const b = TG.A.base
const y5 = (x: number[]) => yearly(x)[4]
const steadyNet = (r: typeof b) => -(yearly(r.govNet)[2] + yearly(r.govNet)[3] + yearly(r.govNet)[4]) / 3
const rd = riders()
const lic = licence()
const confirm = '**Requires confirmation from TGSRTC.**'

w(
  '# Transit for TGSRTC — Telangana edition',
  '## Proposal to the Government of Telangana and TGSRTC',
  '',
  '> **Status:** proposal and forecast, December 2026. Prices are our **quotation**, not an approved procurement price. Advertising is a **forecast**, not secured revenue. No fare change is proposed. Every number below is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx, assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, which is reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.',
  '',
  '**Presenting:** `npm run dev`, then open `http://localhost:5173/?edition=tg`. Exports: `EDITION=tg npm run export:pdf`.',
  '',
  '## 1. Summary',
  '',
  `- **Cost to TGSRTC:** quotation ${cr(PRICING.A.recommended.price, 2)} if Telangana is the first state (case A; range ${crRange(PRICING.A.floor.price, PRICING.A.upper.price, 2)}), or ${cr(PRICING.B.recommended.price, 2)} if the core is already built for another state (case B; range ${crRange(PRICING.B.floor.price, PRICING.B.upper.price, 2)}). Fixed licence ${cr(lic.priceCr)} a year (not per bus; ${cr(standaloneLicence.priceCr)} if no other state shares the core).`,
  `- **Advertising (forecast):** ${cr(y5(b.adGross), 2)} gross in Year 5, base case (conservative ${cr(y5(TG.A.cons.adGross), 2)}, optimistic ${cr(y5(TG.A.opt.adGross), 2)}). Hyderabad is ${pct(y5(b.adHyd) / y5(b.adGross), 0)} of it. TGSRTC receives 25%: ${cr(y5(b.deptShare), 2)} in Year 5.`,
  `- **Cash position for TGSRTC:** net-negative in every scenario and both cases. Base case A: ${crSigned(sum(b.govNet))} over five years; about ${cr(steadyNet(b))} a year in Years 3–5.`,
  `- **What must justify it:** operational value TGSRTC can verify — trip-level Mahalakshmi records (break-even if claim accuracy improves by ${pct(steadyNet(b) / E.mahalaxmiBE.value, 3)} of the ₹${inr(E.mahalaxmiBE.value)} Cr budget estimate), faster boarding (estimate), and one integrated passenger app. A paid pilot with agreed measurements should precede any statewide commitment.`,
  '',
  '## 2. TGSRTC today (official, provisional)',
  '',
)
t(['ID', 'Metric', 'Value', 'Period', 'Source'], (['fleet', 'passengers', 'occupancy', 'dailyEarnings', 'gepk', 'cpk', 'ytdLoss', 'depots'] as const).map((k) => [E[k].id, E[k].metric, `${E[k].value.toLocaleString('en-IN')} ${E[k].unit}`, E[k].period, link(E[k].source)]))
w(`Press reports describe a FY 2025-26 surplus of ₹${inr(E.fy26Surplus.value)} Cr and accumulated losses of about ₹5,000 Cr (The Hans India); neither has been reconciled with audited accounts, and neither is used in any calculation. ${confirm}`, '')

w('## 3. Existing services and integration analysis', '')
t(
  ['Service', 'What already exists', 'What is missing or fragmented', 'What the platform adds', 'Integrate or replace', 'Data / API access required', 'Approval'],
  [
    ['MeeTicket (Oct 2026)', `Dynamic-QR city tickets; ₹${E.weeklyPass.value} weekly pass; bus–Metro common pass ₹${inr(E.commonPass.value)}/30 days`, 'Not linked to live tracking or reservations', 'Single app view of tickets and passes with live bus location', 'Integrate', 'Ticket and pass issue/validation API', 'TGSRTC'],
    ['MeeSeva MeTicket Mobile (Feb 2026)', `OPRS (${inr(E.oprs.value)} services, 13,000 seats/day); 5 monthly passes ₹${inr(E.passOrdinary.value)}–₹5,000; T-24 (${inr(E.t24Daily.value)} tickets/day)`, 'Run inside MeeSeva; no live location', 'Unified booking + tracking', 'Integrate', 'Partner API', 'TGSRTC, ESD (MeeSeva), ITE&C'],
    ['OPRS', 'Online reservations for long-distance services', 'Separate channel', 'Reservation view in one app', 'Integrate', 'Booking API', 'TGSRTC'],
    ['Monthly passes', 'Five city categories, renewable digitally', '—', 'No new pass proposed', 'Use existing', 'Pass validation API', 'TGSRTC'],
    ['T-24 ticket', `₹${E.t24.value} adult from 1 Mar 2026 (₹120 women & seniors, ₹100 children); one report gives ₹130`, 'Tariff/scope reports conflict', 'Sold through existing channels', 'Use existing', 'Validation API', `TGSRTC — ${confirm}`],
    ['QR / UPI ticketing (i-TIMS)', `${cr(E.upi11m.value, 2)} via UPI in 11 months; ${lakhs(E.digitalTicketsMonth.value, 2)} digital tickets in June 2026`, 'Paper ticket still printed; no trip-level app record', 'QR scan of app tickets on i-TIMS', 'Integrate', 'Device SDK / API', 'TGSRTC IT'],
    ['Gamyam', `Live tracking (express and above, airport buses at launch); rated ${E.gamyamRating.value}/5`, 'Coverage of city ordinary buses unclear; reliability complaints', 'Live location for all buses from GPS feeds', 'Replace data source; keep or merge app (TGSRTC decides)', 'GPS / AIS-140 feed', 'TGSRTC'],
    ['Mahalakshmi zero-fare tickets', `${lakhs(E.womenPerDay.value, 0)}+ women/day; conductor-issued zero-fare tickets`, 'Claims rest on ticket counts', 'Optional digital zero-fare QR; trip-level ledger', 'Add (optional for passengers)', 'Eligibility check only', 'Transport Dept / TGSRTC'],
  ],
)
w('**We do not claim to introduce** QR tickets, digital passes, a weekly pass, UPI payments or live tracking — TGSRTC already provides them. The incremental value is integration and an auditable trip-level record. No API access or approval is assumed.', '')

w(
  '## 4. Mahalakshmi — kept separate',
  '',
)
t(
  ['Item', 'Figure', 'Period', 'Classification', 'What it is — and is not'],
  [
    ['Passenger savings', `₹${inr(E.passengerSavings.value)} Cr cumulative`, E.passengerSavings.period, 'reported (TGSRTC)', 'Money women did not spend. **Not a TGSRTC loss.**'],
    ['Zero-fare journeys', `${(E.freeJourneys.value / 1e7).toFixed(0)} crore tickets`, E.freeJourneys.period, 'reported (TGSRTC)', 'Volume; 320 crore to June 2026 per Hans India (newspaper)'],
    ['Reimbursement entitlement', `₹${inr(E.mahalaxmiBE.value)} Cr`, 'BE 2026-27', 'official', 'Budgeted, not necessarily paid'],
    ['Monthly reimbursement', `₹${E.mahalaxmi2526.value} Cr/month`, '2025-26', 'reported', `Other reports ~₹250 Cr. ${confirm}`],
    ['Reimbursement actually received', '“₹8,000 Cr assistance to RTC” (Chief Minister)', 'May 2026', 'reported', confirm],
    ['Outstanding reimbursement', `~${E.duesMgmt.value}% paid (management) vs ~₹2,700 Cr pending (unions)`, '2026', 'reported, conflicting', confirm],
    ['Financial impact on TGSRTC', `FY 2025-26 surplus ₹${inr(E.fy26Surplus.value)} Cr (press) · Apr–Oct 2026 loss ₹575.30 Cr (TGSRTC, provisional)`, 'as stated', 'reported / provisional', 'The scheme’s effect cannot be separated from fuel, wages, fleet and fares with the available data'],
    ['Operational cost of higher ridership', `Cost per km ₹${E.cpk.value} vs ₹64.32 a year earlier; occupancy ${E.occupancy.value}%`, 'Apr–Oct 2026', 'official', 'Cause not attributed'],
  ],
)
w('We never equate passenger savings with TGSRTC losses, never assume free tickets are unreimbursed, and do not call the scheme loss-making.', '')

w('## 5. Advertising from first principles', '', '```', 'riders/day          = passengers/day ÷ trips per rider (A-03)', 'eligible users      = riders × smartphone-and-data share (A-05..A-07)', 'daily active users  = eligible × peak adoption (A-08..A-10) × scenario multiplier (A-11) × ramp (A-12)', 'monthly active      = daily active ÷ 0.45 (A-13)', 'impressions/month   = DAU × [ticket-screen impressions × (1 − Mahalakshmi share) + journey-screen impressions] × 365/12', 'monetised           = impressions × (1 − 10% PSA reserve) × fill rate', 'revenue/month       = monetised ÷ 1,000 × eCPM × [consent + (1 − consent) × 0.6 contextual factor]', 'gross advertising   = display + sponsorships (from operating month 13)', 'TGSRTC share       = 25% of gross; operator pays 15% commission and 3% ad serving from its share', 'GST                = excluded (18% charged on top and passed through)', '```', '')
t(
  ['Market', 'Riders/day', 'Eligible (base)', 'Peak DAU (base)', 'eCPM location / contextual', 'Year-5 monthly', 'Year-5 annual'],
  TIERS.map((k) => {
    const e = tv(k === 'hyd' ? 'eligHyd' : k === 'tier2' ? 'eligTier2' : 'eligRural')
    const ec = tv(k === 'hyd' ? 'ecpmHyd' : k === 'tier2' ? 'ecpmTier2' : 'ecpmRural')
    return [TIER_NAME[k], lakhs((rd.riders as Record<string, number>)[k], 2), pct(e, 0), people(Math.max(...b.dau[k])), `₹${ec} / ₹${Math.round(ec * tv('contextual'))}`, money(y5(b.display[k]) / 12), money(y5(b.display[k]))]
  }),
)
t(['Scenario', ...Y, '5-year', 'Year-5 monthly'], SCNS.map((s) => [SCN_NAME[s], ...yearly(TG.A[s].adGross).map((x) => cr(x, 2)), cr(sum(TG.A[s].adGross), 2), money(y5(TG.A[s].adGross) / 12)]))
w('Users, passengers, impressions and paying customers are kept separate: peak monthly app users in the base case are ' + people(Math.max(...b.mauTotal)) + ', against ' + lakhs(E.passengers.value, 2) + ' passenger trips a day.', '')

w('## 6. Contract pricing from hours', '', `Blended rate ₹${inr(blendedRate)}/hour = team monthly cost ÷ (${teamHeads} people × 160 hours).`, '')
t(['Work package', 'Base hours', 'Complexity', 'Case A hours', 'Reuse (B)', 'Case B hours'], WBS.map((x) => [`${x.area}: ${x.item}`, inr(x.baseHours), x.complexity, inr(x.baseHours * x.complexity), pct(x.reuseB, 0), inr(x.baseHours * x.complexity * x.reuseB)]))
t(
  ['Price point', 'Rule', 'Case A', 'Case B'],
  [
    ['Direct cost', 'labour + non-labour', cr(PRICING.A.directCr, 2), cr(PRICING.B.directCr, 2)],
    ['Floor', '90% hours, 10% risk, 5% warranty, 15% margin', cr(PRICING.A.floor.price, 2), cr(PRICING.B.floor.price, 2)],
    ['Minimum viable', '100% hours, 15% risk, 5% warranty, 15% margin', cr(PRICING.A.minimum.price, 2), cr(PRICING.B.minimum.price, 2)],
    ['**Recommended quotation**', '100% hours, 15% risk, 5% warranty, 25% margin', `**${cr(PRICING.A.recommended.price, 2)}**`, `**${cr(PRICING.B.recommended.price, 2)}**`],
    ['Upper', '120% hours, 20% risk, 5% warranty, 25% margin', cr(PRICING.A.upper.price, 2), cr(PRICING.B.upper.price, 2)],
    ['Annual licence', 'cost-based, +20%, ¼ shared core', cr(lic.priceCr), cr(lic.priceCr)],
  ],
)
w(`Excluded: GST; QR validator hardware (${cr(validatorCr)} if every bus needed one — depends on i-TIMS QR capability, ${confirm}). This is a quotation, not an approved government procurement price.`, '')

w('## 7. Five-year cash flows (monthly model, annual totals)', '')
for (const c of ['A', 'B'] as const) {
  const r = TG[c].base
  w(`**Case ${c}, base**`)
  t(['Line (₹ Cr)', ...Y, '5-year'], [
    ['Advertising gross', ...yearly(r.adGross).map((x) => crSigned(x, 2)), crSigned(sum(r.adGross), 2)],
    ['TGSRTC: 25% share', ...yearly(r.deptShare).map((x) => crSigned(x, 2)), crSigned(sum(r.deptShare), 2)],
    ['TGSRTC: implementation', ...yearly(r.implFee).map((x) => crSigned(-x, 2)), crSigned(-sum(r.implFee), 2)],
    ['TGSRTC: licence', ...yearly(r.licenceFee).map((x) => crSigned(-x, 2)), crSigned(-sum(r.licenceFee), 2)],
    ['TGSRTC: paper saving', ...yearly(r.paper).map((x) => crSigned(x, 2)), crSigned(sum(r.paper), 2)],
    ['**TGSRTC net**', ...yearly(r.govNet).map((x) => crSigned(x, 2)), crSigned(sum(r.govNet), 2)],
    ['Operator net', ...yearly(r.opNet).map((x) => crSigned(x, 2)), crSigned(sum(r.opNet), 2)],
  ])
  w(`Operator break-even month: ${breakEvenMonth(r.opCum) ?? 'not within 60 months'}. TGSRTC break-even: ${breakEvenMonth(r.govCum) ?? 'not within 60 months'}.`, '')
}
t(['Measure', ...SCNS.map((s) => SCN_NAME[s])], [
  ['TGSRTC net, 5 years (A)', ...SCNS.map((s) => crSigned(sum(TG.A[s].govNet)))],
  ['TGSRTC net, 5 years (B)', ...SCNS.map((s) => crSigned(sum(TG.B[s].govNet)))],
  ['TGSRTC net cost a year, Years 3–5 (A)', ...SCNS.map((s) => cr(steadyNet(TG.A[s])))],
  ['As share of Mahalaxmi BE', ...SCNS.map((s) => pct(steadyNet(TG.A[s]) / E.mahalaxmiBE.value, 3))],
  ['Operator net, 5 years (A)', ...SCNS.map((s) => crSigned(sum(TG.A[s].opNet)))],
])

w(
  '## 8. Compliance and commercial feasibility',
  '',
  '- **Procurement:** Telangana procurement rules apply; IT services are typically procured through the state e-procurement platform or Telangana Technology Services, with nomination only where rules permit. The prices here are a quotation.',
  '- **Data privacy:** Digital Personal Data Protection Act 2023 and DPDP Rules 2025 (notified November 2025; most obligations after an 18-month transition, about May 2027 — confirm against the gazette). Consent for location-based ads; notices; breach reporting; data minimisation; no data sale; no Aadhaar storage.',
  '- **Cybersecurity:** CERT-In empanelled audit before go-live and annually; CERT-In incident-reporting directions.',
  '- **Advertising permissions:** requires TGSRTC approval of an ad policy. Prohibited: tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political, predatory lending. 10% of inventory free for government messages.',
  '- **Fare-setting authority:** the state government directs stage-carriage fares (Motor Vehicles Act 1988, s.67). **No peak-hour or other fare change is proposed or modelled**; any such change would need policy and regulatory approval.',
  '- **Payments:** TGSRTC’s existing gateway or an RBI-authorised payment aggregator.',
  '- **Accessibility:** GIGW 3.0 (WCAG 2.1 AA) and the Rights of Persons with Disabilities Act 2016; Telugu, English and Urdu.',
  '- **Integration permissions:** TGSRTC (i-TIMS, MeeTicket, OPRS, GPS), ESD/ITE&C (MeeSeva), HMRL (common pass). Not assumed.',
  '- **Ownership:** TGSRTC owns all data; source-code escrow; exit and transition clause.',
  '',
)

w('## 9. Mandatory financial audit — results', '')
t(['#', 'Check', 'Result'], [
  ['1', 'Verify every source', `${Object.values(E).filter((e) => e.verification === 'verified').length} of ${Object.keys(E).length} observed inputs read on the cited page; the rest are flagged partially verified / unverified in the register`],
  ['2', 'Verify every input', `${Object.keys(E).length} observed inputs and ${Object.keys(TA).length} assumptions registered with source/rationale; ${Object.values(TA).filter((x) => x.confirm).length} assumptions marked “Requires confirmation from TGSRTC”`],
  ['3', 'Recalculate every formula', `Independent Python re-implementation: worst relative difference ${val.worst.toExponential(1)} across 6 runs × 5 series × 60 months; workbook formulas recalculated and matched`],
  ['4', 'Unit conversions', 'Lakh/crore constants checked; ₹ lakh → ₹ crore conversions in the register (e.g. ₹2,089.13 lakh = ₹20.89 Cr)'],
  ['5', 'Monthly vs annual', 'Annual = sum of 12 months (workbook Checks sheet and Python check)'],
  ['6', 'Lakh and crore', 'All money formatted by one helper (`format.ts`); Indian digit grouping'],
  ['7', 'Scenario assumptions', 'Conservative ≤ base ≤ optimistic verified for advertising in both cases'],
  ['8', 'Double counting', 'Hyderabad + rest = gross; 25% share exact; fees cancel between ledgers; no pass revenue attributed to the platform'],
  ['9', 'No unsupported number on a slide', `${nums.numbersScanned} numbers scanned on the Telangana slides; ${nums.unmatched.length} not traceable to the register, an assumption or a model output`],
  ['10', 'Model agrees with presentation', 'Slides, this document and the workbook all read the same model; workbook verified against it'],
])
w('Validation detail:', '', ...val.checks.map((c: { check: string; pass: boolean; detail: string }) => `- ${c.pass ? 'PASS' : 'FAIL'} — ${c.check}${c.detail ? ` (${c.detail})` : ''}`), '')

w('## 10. Slide-by-slide content', '')
let n = 0
for (const sec of telanganaSections) {
  if (sec.id.startsWith('q')) {
    n++
    w(`### Slide ${n} — Section ${sec.num}: ${sec.title}`, '', `Question: “${sec.question}”`, '')
  }
  for (const s of sec.slides) {
    n++
    const title = 'headline' in s ? s.headline.replace(/\*/g, '') : s.kind === 'cover' ? `${s.title} ${s.titleAccent}` : s.id
    w(`### Slide ${n} — ${title}`, '')
    if ('intro' in s && s.intro) w(`*${s.intro}*`, '')
    if (s.notes) w(`**Presenter notes:** ${s.notes}`, '')
    if (s.sources?.length) w(`**Sources:** ${s.sources.map(link).join('; ')}`, '')
  }
}
writeFileSync('docs/telangana-proposal.md', L.join('\n') + '\n')
console.log(`✓ docs/telangana-proposal.md (${L.length} lines)`)
