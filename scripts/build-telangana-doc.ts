/**
 * Generate docs/telangana-transport-proposal.md — exactly 10 slide sections matching the 10-slide Telangana
 * deck. Each section: title, main message, presenter explanation, calculations, assumptions, sources,
 * practical examples and questions officials may ask. Supporting material (budget comparison, city
 * calculations, revenue sharing, projections, pricing, confirmations, validation) follows.
 * Every number is computed from src/content/telangana/{evidence,model}.ts — nothing typed by hand.
 *
 *   npm run tg:all
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { cr, crRange, crSigned, inr, lakhs, pct, people } from '../src/content/format'
import type { SlideSpec, Source } from '../src/content/types'
import { EVIDENCE as E, TS } from '../src/content/telangana/evidence'
import {
  CITIES,
  CITY_NAME,
  CITY_TIER,
  PRICING,
  SCNS,
  SCN_NAME,
  TA,
  TG,
  WBS,
  afterTax,
  blendedRate,
  breakEvenMonth,
  coreOmCr,
  currentEarningsAnnualCr,
  ecpmOf,
  riders,
  runTG,
  sum,
  teamHeads,
  tv,
  validatorCr,
  yearly,
} from '../src/content/telangana/model'
import { telanganaSections } from '../src/content/telangana/sections'

const val = JSON.parse(readFileSync('docs/telangana-audit-validation.json', 'utf-8'))
const aud = JSON.parse(readFileSync('docs/telangana-audit-numbers.json', 'utf-8'))
const L: string[] = []
const w = (...x: string[]) => L.push(...x)
const t = (h: string[], rows: (string | number)[][]) => {
  w(`| ${h.join(' | ')} |`, `|${h.map(() => '---').join('|')}|`)
  rows.forEach((r) => w(`| ${r.map((c) => String(c).replace(/\|/g, '/')).join(' | ')} |`))
  w('')
}
const link = (s?: Source) => (s ? (s.doc.startsWith('http') ? `[${s.label ?? s.doc}](${s.doc})` : `${s.label ?? s.doc} (\`${s.doc}\`)`) : '—')
const strip = (x: string) => x.replace(/\*/g, '')
const Y = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const b = TG.base
const y5 = (x: number[]) => yearly(x)[4]
const y3 = (x: number[]) => sum(x, 36)
const pA = PRICING.A
const zero = riders().zeroShare
const CONF = 'Requires confirmation from TGSRTC'
const A = (...ids: (keyof typeof TA)[]) => ids.map((k) => `**${TA[k].id}** ${TA[k].label}: ${typeof TA[k].value === 'number' ? +(TA[k].value as number).toFixed(4) : (TA[k].value as readonly number[]).join(' / ')} ${TA[k].unit}${TA[k].confirm ? ` — *${CONF}*` : ''}`)
const pat = (r: typeof b) => afterTax(r).reduce((x, y) => x + y, 0)

w(
  '# Integrated Digital Public Transport and Revenue Growth Platform for Telangana',
  '## Proposal to TGSRTC and the Government of Telangana — presenter document for the 10-slide presentation',
  '',
  '> Proposal and forecast, December 2026. **Central objective:** help TGSRTC earn additional commercial revenue while the Mahalakshmi free-travel scheme continues unchanged. The development price is a **quotation**, not an approved procurement price. Advertising and pass revenue are **forecasts**, not secured revenue. No fare change is proposed. Every figure is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx; assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.',
  '',
  `**Presentation:** exactly ${aud.slideCount} slides (title slide 1, partnership and roadmap slide 10). Files: \`exports/transit-telangana.pptx\` and \`exports/transit-telangana.pdf\`; web version \`npm run dev\` → \`http://localhost:5173/?edition=tg\`.`,
  '',
  '**Evidence categories used on every slide:** Verified fact (official TGSRTC / Government of Telangana or an attributed published source) · Estimate (model output) · Proposal (our offer) · Confirm with TGSRTC (data gap — *Requires confirmation from TGSRTC*).',
  '',
)

// ── Per-slide presenter material ───────────────────────────────────────────────────────────
type Extra = { calc: string[]; assume: string[]; examples: string[]; qa: [string, string][] }
const share = (rate: number, basis: 'gross' | 'net') => runTG('base', 'A', rate, basis)
const EXTRA: Record<string, Extra> = {
  'tg-1-title': {
    calc: [`Annualised TGSRTC earnings = ₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh/day × 365 ÷ 100 = ${cr(currentEarningsAnnualCr, 1)} (derived, not audited).`],
    assume: ['None on this slide (scale figures are official TGSRTC data).'],
    examples: ['A commuter in Hyderabad sees the next bus, buys a ticket or pass and travels — the same app carries a sponsored banner that earns TGSRTC a share of the advertising.'],
    qa: [
      ['Does this replace MeeTicket, MeeSeva MeTicket or Gamyam?', 'No. It integrates them through approved APIs; nothing is replaced without TGSRTC’s decision.'],
      ['Does Mahalakshmi change?', 'No. Women continue to travel free; zero-fare tickets carry no advertising.'],
    ],
  },
  'tg-2-landscape': {
    calc: [
      `Brief vs official: ~10,200 buses vs ${inr(E.fleet.value)} (difference ${inr(E.fleet.value - 10_200)}); ~6 million passengers vs ${lakhs(E.passengers.value, 2)} (${(E.passengers.value / 1e6).toFixed(2)} million).`,
      `Earnings ₹${E.gepk.value}/km vs cost ₹${E.cpk.value}/km → gap ₹${(E.cpk.value - E.gepk.value).toFixed(2)}/km (${pct((E.cpk.value - E.gepk.value) / E.cpk.value, 1)} of cost).`,
      `Annualised earnings ${cr(currentEarningsAnnualCr, 1)} = daily average × 365.`,
    ],
    assume: ['None — official and reported figures only; revenue composition is a data gap.'],
    examples: [`On every kilometre run in April–October 2026, TGSRTC spent about ₹${(E.cpk.value - E.gepk.value).toFixed(2)} more than it earned (provisional).`],
    qa: [
      ['Is TGSRTC profitable?', `TGSRTC’s own provisional data show ${crSigned(E.ytdLoss.value, 2)} for April–October 2026. A FY 2025-26 surplus of ₹${inr(E.fy26Surplus.value)} Cr is reported in the press but is not reconciled with audited accounts — ${CONF}.`],
      ['How much of earnings is Mahalakshmi reimbursement?', `Not published. ${CONF}. We do not assume a split.`],
    ],
  },
  'tg-3-mahalakshmi': {
    calc: [
      `Zero-fare share of trips used in the model = women travelling free per day ÷ all passengers = ${inr(E.womenPerDay.value)} ÷ ${inr(E.passengers.value)} = ${pct(zero, 1)} (different dates; indicative).`,
      `Platform inflow to TGSRTC, Year 5 (base) = ${cr(y5(b.tgInflow), 2)} = ${pct(y5(b.tgInflow) / E.mahalaxmiBE.value, 2)} of the ${cr(E.mahalaxmiBE.value, 0)} reimbursement budget.`,
    ],
    assume: ['No assumption on reimbursement received, outstanding or extra operating cost — all marked “Requires confirmation from TGSRTC”.'],
    examples: ['A woman travelling free receives a zero-fare ticket; the State owes TGSRTC the reimbursement for that ticket. A trip-level digital record (optional zero-fare QR) supports a complete and timely claim. That ticket screen shows no advertising.'],
    qa: [
      ['Is ₹10,000 Cr a TGSRTC loss?', 'No. It is the value of free journeys to women (their saving). TGSRTC is reimbursed by the State for zero-fare tickets.'],
      ['How much reimbursement is outstanding?', `No official figure is public. RTC unions alleged about ₹${inr(E.duesUnions.value)} Cr pending (February 2026) — an allegation, not a verified figure. ${CONF}.`],
      ['Will advertising pay for Mahalakshmi?', `No. Year-5 platform inflow (base ${cr(y5(b.tgInflow), 2)}) is a small fraction of the ${cr(E.mahalaxmiBE.value, 0)} reimbursement; it supplements, never replaces, reimbursement.`],
    ],
  },
  'tg-4-marketing': {
    calc: [
      `Marketing, five years (base) = ${cr(sum(b.marketingTotal), 2)}: Hyderabad ${cr(sum(b.marketing.hyd), 2)}, four tier-2 cities ${cr(sum(b.marketing.warangal) + sum(b.marketing.karimnagar) + sum(b.marketing.nizamabad) + sum(b.marketing.khammam), 2)}, other towns ${cr(sum(b.marketing.other), 2)}.`,
      `Launch months: Hyderabad 13, tier-2 cities ${13 + tv('tier2Offset')}, other towns ${13 + tv('ruralOffset')} (month 1 = contract award).`,
    ],
    assume: A('mktHydLaunch', 'mktHydOngoing', 'mktCityLaunch', 'mktCityOngoing', 'mktOther', 'tier2Offset', 'ruralOffset'),
    examples: ['A QR poster inside a Hyderabad city bus links to the app; the conductor mentions it at ticket issue; colleges and IT employers share it with students and staff.'],
    qa: [
      ['How many users will you acquire?', 'We do not claim a number. Adoption in the model is an assumption; the pilot will measure downloads, active users and pass sales.'],
      ['Who pays for marketing?', `The company (${cr(sum(b.marketingTotal), 2)} over five years, base); it is not charged to TGSRTC.`],
    ],
  },
  'tg-5-advertising': {
    calc: [
      'Monetised impressions = daily users × (ticket-screen views × share of fare-paying trips + journey-screen views) × 365/12 × (1 − 10% public-service reserve) × fill rate.',
      'Display revenue (₹) = monetised impressions ÷ 1,000 × eCPM × (consent share + (1 − consent share) × 0.6).',
      `Hyderabad, Year 5 (base): ${people(b.dau.hyd[59])} daily users → ${lakhs(b.soldImp.hyd[59], 0)} monetised impressions a month → display ${cr(y5(b.display.hyd), 2)} + sponsorship ${cr(y5(b.sponsor.hyd), 2)} = ${cr(y5(b.adCity.hyd), 2)}.`,
      `All cities Year 5: gross ${cr(y5(b.adGross), 2)} − ad costs ${cr(y5(b.deductions), 2)} = net ${cr(y5(b.adNetDistributable), 2)}; range ${crRange(y5(TG.cons.adGross), y5(TG.opt.adGross), 2)}.`,
    ],
    assume: A('tripsPerRider', 'tier2Share', 'eligHyd', 'eligTier2', 'eligRural', 'capHyd', 'capTier2', 'capRural', 'adoptMult', 'dauToMau', 'ticketImp', 'otherImp', 'psaReserve', 'fill', 'consent', 'contextual', 'ecpmHyd', 'ecpmTier2', 'ecpmRural', 'sponsorHyd', 'sponsorTier2City', 'sponsorOther', 'commission', 'adServing'),
    examples: [`A Hyderabad bank buys 10 lakh monetised impressions at ₹${tv('ecpmHyd')} eCPM: 10,00,000 ÷ 1,000 × ₹${tv('ecpmHyd')} = ₹${inr(1000 * tv('ecpmHyd'))} (before the consent adjustment).`],
    qa: [
      ['Why is Hyderabad most of the revenue?', `It has the most riders (about ${lakhs(E.hydPassengers.value, 0)} trips a day, reported), the highest smartphone access and the highest assumed eCPM.`],
      ['Which advertisers are excluded?', 'Tobacco, alcohol (including surrogate), betting and gambling, real-money gaming, political and predatory lending.'],
      ['Does TGSRTC already earn advertising revenue?', 'Yes, from physical advertising tenders at bus stations; that revenue is not disclosed and is not counted here.'],
    ],
  },
  'tg-6-passes': {
    calc: [
      `App pass holders (Year 5, base) = monthly users ${people(b.mauTotal[59])} × ${pct(1 - zero, 1)} fare-paying × ${pct(tv('passUptake'), 0)} uptake = ${people(b.mauTotal[59] * (1 - zero) * tv('passUptake'))}.`,
      `Net new pass revenue = app pass sales ${cr(y5(b.passGrossTotal), 2)} × (${pct(tv('passNewShare'), 0)} − ${pct(tv('passSwitchShare'), 0)} × ${pct(tv('passSwitchDiscount'), 0)}) − ${pct(tv('pgRate'), 1)} gateway = ${cr(y5(b.tgPassNet), 2)}.`,
      `Proposed annual pass = ${tv('annualPassFactor')} × ₹${inr(E.passOrdinary.value)} = ₹${inr(E.passOrdinary.value * tv('annualPassFactor'))} (needs fare approval).`,
    ],
    assume: A('passUptake', 'passNewShare', 'passSwitchShare', 'passSwitchDiscount', 'tier2PassFactor', 'ruralPassFactor', 'pgRate', 'annualPassFactor'),
    examples: ['A daily commuter who already buys a City Ordinary pass at a counter and now buys it in the app adds no new revenue; a new commuter who starts using a pass does.'],
    qa: [
      ['How many pass subscribers are there today?', `Not published — ${CONF}.`],
      ['Is AbhiBus a confirmed partner?', 'AbhiBus’s own page calls itself an official TSRTC booking partner, but we found no public agreement, API or commission terms. We claim none; the workbook has zero-input scenarios.'],
    ],
  },
  'tg-7-crowd': {
    calc: ['No revenue or cost from crowd management is counted. Optional automatic passenger counters for pilot buses are outside all totals.'],
    assume: ['Data access and i-TIMS export capability — Requires confirmation from TGSRTC.'],
    examples: ['If ticket data show a route regularly exceeds its seated capacity between 8 and 10 am, the depot manager receives an alert to consider an extra trip.'],
    qa: [
      ['Will passengers see live crowding?', 'Only after sensors are installed and validated against manual counts; until then outputs are estimates for depot planning.'],
      ['Is personal data used?', 'No. Data are aggregated and anonymised under the DPDP Act 2023 and Rules 2025.'],
    ],
  },
  'tg-8-revenue': {
    calc: [
      `Total additional to TGSRTC, Year 5 = advertising share + net new passes: ${SCNS.map((s) => `${SCN_NAME[s]} ${cr(y5(TG[s].tgAdShare), 2)} + ${cr(y5(TG[s].tgPassNet), 2)} = ${cr(y5(TG[s].tgInflow), 2)}`).join('; ')}.`,
      `Share of current earnings (base) = ${cr(y5(b.tgInflow), 2)} ÷ ${cr(currentEarningsAnnualCr, 0)} = ${pct(y5(b.tgInflow) / currentEarningsAnnualCr, 3)}.`,
    ],
    assume: ['As slides 5 and 6.'],
    examples: [`In the base case TGSRTC would receive about ${cr(y5(b.tgInflow) / 12, 3)} a month of new money by Year 5, before paying O&M at cost.`],
    qa: [
      ['Why is ticketing ₹0?', 'No fare change is proposed and app tickets mostly replace existing sales; we do not count them as new.'],
      ['Why not count Mahalakshmi reimbursement?', 'It is a State payment for free journeys, not revenue created by the platform.'],
    ],
  },
  'tg-9-sharing': {
    calc: [
      ...([0.2, 0.25, 0.3] as const).map((r) => `${pct(r, 0)}: gross basis TGSRTC ${cr(y5(share(r, 'gross').tgAdShare), 2)} / company ${cr(y5(share(r, 'gross').coAdShare), 2)}; net basis TGSRTC ${cr(y5(share(r, 'net').tgAdShare), 2)} / company ${cr(y5(share(r, 'net').coAdShare), 2)} (Year 5, base).`),
      `One-time price: ${inr(pA.hours)} h × ₹${inr(blendedRate)}/h = ${cr(pA.labourCr, 2)} + non-labour ${cr(pA.nonLabourCr, 2)} = direct ${cr(pA.directCr, 2)}; minimum = direct × 1.20 × 1.15 = ${cr(pA.minimum.price, 2)}; recommended = direct × 1.20 × 1.25 = ${cr(pA.recommended.price, 2)}.`,
      `O&M at cost, Year 5 = infrastructure ${cr(y5(b.infra), 2)} + support ${cr(y5(b.support), 2)} + maintenance/security ${cr(y5(b.core), 2)} = ${cr(y5(b.omCharge), 2)}.`,
      `Company profit before tax, 5 years = ${crSigned(sum(b.coPbt), 2)}; after tax ${crSigned(pat(b), 2)}. TGSRTC net, 5 years = ${crSigned(sum(b.tgNet), 2)} (base).`,
    ],
    assume: A('deptShare', 'shareBasisGross', 'commission', 'adServing', 'omMarkup', 'coreOmCr', 'coreShare', 'support', 'cloud', 'maps', 'sms', 'telemetry', 'salesBD', 'taxRate'),
    examples: [`If Year-5 gross advertising is ${cr(y5(b.adGross), 2)}, TGSRTC receives 25% = ${cr(y5(b.tgAdShare), 2)} before any deduction; the company pays the 18% agency and ad-serving costs from its 75%.`],
    qa: [
      ['Why gross rather than net?', 'On gross, TGSRTC’s share cannot be reduced by the company’s selling costs; it pays TGSRTC more at every rate.'],
      ['When does TGSRTC recover its outlay?', `Not within five years in the base case (TGSRTC net ${crSigned(sum(b.tgNet), 2)}); in the optimistic case from month ${breakEvenMonth(TG.opt.tgCum) ?? '—'}. We do not claim payback in the base case.`],
      ['Is there a per-bus fee?', 'No. The per-bus SaaS fee is removed entirely. O&M is billed at actual cost.'],
    ],
  },
  'tg-10-roadmap': {
    calc: [`Hyderabad go-live month 13; tier-2 cities month ${13 + tv('tier2Offset')}; other towns month ${13 + tv('ruralOffset')}; adoption ramps over ${tv('rampMonths')} months in each area.`],
    assume: A('tier2Offset', 'ruralOffset', 'rampMonths'),
    examples: ['Go/no-go at month 12: TGSRTC reviews pilot boarding time, adoption, pass sales and zero-fare records before Hyderabad-wide launch.'],
    qa: [
      ['What do you need from TGSRTC?', 'API and data access (TGSRTC IT, MeeSeva/ESD, HMRL), agreement on the 25% gross share, confirmation of open inputs, and fare approval for any new pass.'],
      ['Can TGSRTC stop after the pilot?', 'Yes — the go/no-go decision at month 12 is TGSRTC’s.'],
    ],
  },
}

const shown = (s: SlideSpec): string[] => {
  const out: string[] = []
  switch (s.kind) {
    case 'cover':
      out.push(`Eyebrow: ${s.eyebrow}`, `Title: ${s.title} ${s.titleAccent}`, `Objective: ${s.subtitle}`, ...s.meta.map((m) => `${m.label}: ${m.value}`))
      break
    case 'table':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      out.push(`Table — ${s.columns.join(' | ')}`, ...s.rows.map((r) => `  [${r.cat ?? '—'}] ${r.cells.join(' | ')}`))
      if (s.footnote) out.push(`Footnote: ${s.footnote}`)
      break
    case 'cards':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      s.cards.forEach((c) => out.push(`[${c.cat ?? '—'}] ${c.title}: ${c.body ?? ''}${c.value ? ` — ${c.value} ${c.valueLabel ?? ''}` : ''}`))
      break
    case 'process':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      s.steps.forEach((x, i) => out.push(`${i + 1}. ${x.title}: ${x.body}`))
      break
    case 'closing':
      s.asks.forEach((a, i) => out.push(`${i + 1}. [${a.cat ?? '—'}] ${a.title}: ${a.detail}`))
      break
    default:
      break
  }
  return out
}
let n = 0
for (const sec of telanganaSections)
  for (const s of sec.slides) {
    n++
    const title = 'headline' in s ? strip(s.headline) : s.kind === 'cover' ? `${s.title} ${s.titleAccent}` : s.id
    const x = EXTRA[s.id]
    w(`## Slide ${n} — ${sec.title}`, '', `**Title / main message:** ${title}`, '', '**On the slide:**', ...shown(s).map((y) => `- ${y}`), '', `**Presenter explanation:** ${s.notes ?? ''}`, '')
    w('**Calculations:**', ...x.calc.map((c) => `- ${c}`), '', '**Assumptions:**', ...x.assume.map((c) => `- ${c}`), '')
    w(`**Sources:** ${(s.sources ?? []).map(link).join('; ') || 'see notes'}`, '', '**Practical example:**', ...x.examples.map((c) => `- ${c}`), '', '**Questions officials may ask:**', ...x.qa.map(([q, a]) => `- *${q}* — ${a}`), '')
  }

// ── Supporting material ────────────────────────────────────────────────────────────────────
w('---', '', '# Supporting material (not presentation slides)', '')

w('## A. State budget comparison (context only; figures are not comparable line items)', '')
t(['State', 'Line', 'FY', 'Stage', '₹ crore', 'Status', 'Source'], [
  ['Telangana', 'Transport Department (establishment + schemes)', '2026-27', 'Budget estimate (BE)', inr(E.tgTransportBE.value), 'Official, verified', link(E.tgTransportBE.source)],
  ['Telangana', 'Mahalaxmi (RTC) reimbursement', '2026-27', 'Budget estimate (BE)', inr(E.mahalaxmiBE.value), 'Official, verified', link(E.mahalaxmiBE.source)],
  ['Andhra Pradesh', 'Stree Shakti free travel', '2026-27', 'Budget estimate (BE)', inr(E.apStreeShaktiBE.value), 'Reported, partially verified', link(E.apStreeShaktiBE.source)],
  ['Karnataka', 'Shakti free travel', '2026-27', 'Budget estimate (BE)', inr(E.kaShaktiBE.value), 'Reported, partially verified', link(E.kaShaktiBE.source)],
  ['Tamil Nadu', 'Transport Department (incl. ₹7,675 Cr operating subsidy)', '2026-27', 'Revised estimate (RE)', inr(E.tnTransportRE.value), 'Reported, partially verified', link(E.tnTransportRE.source)],
])
w('BE = budget estimate (planned); RE = revised estimate (mid-year revision); actuals are not yet published for 2026-27. Lines differ in scope (department totals vs a single scheme), so the table is context only and is not used in any calculation. Other-state figures appear only in this supporting document, not on the slides.', '')

w('## B. City-wise advertising — all scenarios, Year 5', '')
for (const s of SCNS) {
  const r = TG[s]
  w(`**${SCN_NAME[s]}**`)
  t(['City', 'Riders/day', 'Monthly users', 'Daily users', 'DAU/MAU', 'Impressions sold/mo', 'Fill', 'eCPM', 'Gross/mo', 'Gross/yr', 'Ad costs (18%)', 'Net/yr'], [
    ...CITIES.map((c) => [CITY_NAME[c], people(riders().riders[c]), people(r.mau[c][59]), people(r.dau[c][59]), tv('dauToMau'), lakhs(r.soldImp[c][59], 1), pct(tv('fill', s), 0), `₹${ecpmOf(CITY_TIER[c], s)}`, cr(y5(r.adCity[c]) / 12, 3), cr(y5(r.adCity[c]), 3), cr(y5(r.adCity[c]) * (tv("commission") + tv("adServing")), 3), cr(y5(r.adCity[c]) * (1 - tv("commission") - tv("adServing")), 3)]),
    ['**All**', '', people(r.mauTotal[59]), people(r.dauTotal[59]), '', lakhs(CITIES.reduce((x, c) => x + r.soldImp[c][59], 0), 1), '', '', cr(y5(r.adGross) / 12, 3), cr(y5(r.adGross), 3), cr(y5(r.deductions), 3), cr(y5(r.adNetDistributable), 3)],
  ])
}

w('## C. Revenue sharing — 20%, 25%, 30% on gross and net (base)', '', 'Gross basis: TGSRTC receives its share of gross collections; the company bears agency commission (15%) and ad serving (3%). Net basis: both share gross minus those deductions.', '')
t(['TGSRTC share', 'Basis', 'TGSRTC Y5', 'Company Y5', 'TGSRTC 5-yr', 'Company 5-yr', 'Company PBT 5-yr', 'Company PAT 5-yr', 'TGSRTC net 5-yr'], ([0.2, 0.25, 0.3] as const).flatMap((r) => (['gross', 'net'] as const).map((bs) => {
  const x = share(r, bs)
  return [pct(r, 0), bs, cr(y5(x.tgAdShare), 3), cr(y5(x.coAdShare), 3), cr(sum(x.tgAdShare), 3), cr(sum(x.coAdShare), 3), crSigned(sum(x.coPbt), 2), crSigned(pat(x), 2), crSigned(sum(x.tgNet), 2)]
})))

w('## D. Company revenue, costs and profit (base, 25% of gross)', '')
t(['₹ crore', ...Y, '5-year'], [
  ['Implementation fee', ...yearly(b.implFee).map((x) => cr(x, 2)), cr(sum(b.implFee), 2)],
  ['O&M charge to TGSRTC (at cost)', ...yearly(b.omCharge).map((x) => cr(x, 2)), cr(sum(b.omCharge), 2)],
  ['Company advertising share', ...yearly(b.coAdShare).map((x) => cr(x, 2)), cr(sum(b.coAdShare), 2)],
  ['**Company revenue**', ...yearly(b.coRevenue).map((x) => cr(x, 2)), cr(sum(b.coRevenue), 2)],
  ['Build (engineering) cost', ...yearly(b.buildCost).map((x) => cr(x, 2)), cr(sum(b.buildCost), 2)],
  ['Infrastructure (cloud, maps, SMS, telemetry)', ...yearly(b.infra).map((x) => cr(x, 2)), cr(sum(b.infra), 2)],
  ['Customer support', ...yearly(b.support).map((x) => cr(x, 2)), cr(sum(b.support), 2)],
  ['Maintenance, upgrades, security, compliance', ...yearly(b.core).map((x) => cr(x, 2)), cr(sum(b.core), 2)],
  ['Marketing', ...yearly(b.marketingTotal).map((x) => cr(x, 2)), cr(sum(b.marketingTotal), 2)],
  ['Advertiser sales & BD', ...yearly(b.salesBD).map((x) => cr(x, 2)), cr(sum(b.salesBD), 2)],
  ['**Profit before tax**', ...yearly(b.coPbt).map((x) => crSigned(x, 2)), crSigned(sum(b.coPbt), 2)],
  [`**Profit after tax** (${pct(tv('taxRate'), 3)} on positive years)`, ...afterTax(b).map((x) => crSigned(x, 2)), crSigned(pat(b), 2)],
])
w(`Agency commission and ad serving are deducted inside the company advertising share. Payment-gateway cost on passes (${pct(tv('pgRate'), 1)}) is borne by TGSRTC. Company break-even month: ${breakEvenMonth(b.coCum) ?? 'not within 60'}.`, '')

w('## E. Three- and five-year projections', '')
t(['Scenario', 'Advertising gross 3-yr / 5-yr', 'TGSRTC ad share 3-yr / 5-yr', 'Net new passes 3-yr / 5-yr', 'TGSRTC net 3-yr / 5-yr', 'Company PBT 3-yr / 5-yr', 'TGSRTC payback'], SCNS.map((s) => {
  const r = TG[s]
  return [SCN_NAME[s], `${cr(y3(r.adGross), 2)} / ${cr(sum(r.adGross), 2)}`, `${cr(y3(r.tgAdShare), 2)} / ${cr(sum(r.tgAdShare), 2)}`, `${cr(y3(r.tgPassNet), 2)} / ${cr(sum(r.tgPassNet), 2)}`, `${crSigned(y3(r.tgNet), 2)} / ${crSigned(sum(r.tgNet), 2)}`, `${crSigned(y3(r.coPbt), 2)} / ${crSigned(sum(r.coPbt), 2)}`, breakEvenMonth(r.tgCum) ? `month ${breakEvenMonth(r.tgCum)}` : 'not within 60 months']
}))

w('## F. One-time development price (hours-based)', '', `Blended rate = team monthly cost ÷ (${teamHeads} people × 160 h) = ₹${inr(blendedRate)}/hour.`, '')
t(['Work package', 'Hours'], [...WBS.map((x) => [`${x.area}: ${x.item}`, inr(x.baseHours * x.complexity)]), ['**Total**', `**${inr(pA.hours)}**`]])
t(['Price point', '₹ crore (excl. GST)'], [
  ['Direct cost (labour + non-labour)', cr(pA.directCr, 2)],
  ['Floor (90% hours, 10% risk, 5% warranty, 15% margin)', cr(pA.floor.price, 2)],
  ['Minimum viable (15% risk, 5% warranty, 15% margin)', cr(pA.minimum.price, 2)],
  ['Recommended (15% risk, 5% warranty, 25% margin)', cr(pA.recommended.price, 2)],
  ['Upper (120% hours, 20% risk, 25% margin)', cr(pA.upper.price, 2)],
])
w(`Continuing costs are separate from the one-time price: O&M billed at actual cost — Telangana’s ${pct(tv('coreShare'), 0)} share of the shared maintenance team (${cr(coreOmCr(), 2)} a year) plus usage-based infrastructure and support (${cr(y5(b.omCharge), 2)} in Year 5, base). Hosting is not unlimited; it scales with users. Excluded: GST; QR validator hardware (up to ${cr(validatorCr)}, only if i-TIMS machines cannot scan QR — ${CONF}). No per-bus fee in any form.`, '')

w('## G. Items requiring confirmation from TGSRTC', '', ...Object.values(TA).filter((x) => x.confirm).map((x) => `- **${x.id}** ${x.label} — ${typeof x.value === 'number' ? +x.value.toFixed(4) : x.value.join(' / ')} ${x.unit}. ${x.rationale}`), ...Object.values(E).filter((e) => e.verification !== 'verified').map((e) => `- **${e.id}** ${e.metric} — ${e.verification}${e.note ? `; ${e.note}` : ''}`), '- Revenue composition (ticket fares, Mahalakshmi reimbursement, passes, non-ticket income); pass subscribers and pass revenue; existing advertising revenue; Mahalakshmi reimbursement received and outstanding; additional operating cost of extra ridership; audited accounts; API availability; i-TIMS QR capability; GPS coverage; AbhiBus terms.', '')

w('## H. Sources', '', ...Object.values(TS).map((s) => `- ${link(s)}`), '')

w('## I. Validation results', '')
t(['Check', 'Result'], [
  ['Slide count', `${aud.slideCount} (title slide 1, partnership and roadmap slide 10)`],
  ['Text limits', `max ${Math.max(...aud.limits.map((l: { words: number }) => l.words))} explanatory words and ${Math.max(...aud.limits.map((l: { points: number }) => l.points))} main points on any slide (limits 45 / 5)`],
  ['Number traceability', `${aud.numbersScanned} numbers scanned on the slides; ${aud.unmatched.length} not traceable`],
  ['Independent recalculation', `worst relative difference ${val.worst.toExponential(1)} (3 scenarios × 14 series + 6 cities × 60 months)`],
  ['Audit failures', aud.fails.length ? aud.fails.join('; ') : 'none'],
])
w(...val.checks.map((c: { check: string; pass: boolean; detail: string }) => `- ${c.pass ? 'PASS' : 'FAIL'} — ${c.check}${c.detail ? ` (${c.detail})` : ''}`), '')

writeFileSync('docs/telangana-transport-proposal.md', L.join('\n') + '\n')
const slideSections = L.filter((x) => /^## Slide \d+ — /.test(x)).length
console.log(`✓ docs/telangana-transport-proposal.md — ${slideSections} slide sections`)
if (slideSections !== 10 || Object.keys(EXTRA).length !== 10) process.exit(1)
