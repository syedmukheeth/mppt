/**
 * Telangana edition (open with ?edition=tg). Every number comes from src/content/telangana/evidence.ts
 * (register IDs TG-xx) or src/content/telangana/model.ts (assumptions A-xx and calculations).
 */
import type { Section, Source } from '../types'
import { cr, crRange, crSigned, inr, lakhs, money, pct, people } from '../format'
import { EVIDENCE as E, TS } from './evidence'
import { PRICING, SCNS, TA, SCN_NAME, TG, TIERS, TIER_NAME, WBS, blendedRate, breakEvenMonth, licence, riders, standaloneLicence, sum, teamHeads, tv, validatorCr, yearly } from './model'

const base = TG.A.base
const Y = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const y5 = (x: number[]) => yearly(x)[4]
const steadyNet = (r: typeof base) => -(yearly(r.govNet)[2] + yearly(r.govNet)[3] + yearly(r.govNet)[4]) / 3
const rd = riders()
const lic = licence()
const pA = PRICING.A
const pB = PRICING.B
const verifyBE = steadyNet(base) / E.mahalaxmiBE.value
const src = (...s: Source[]) => s
const ev = (k: keyof typeof E) => E[k].source
const confirm = 'Requires confirmation from TGSRTC'
const wbsArea = (areas: string[], c: 'A' | 'B') => WBS.filter((w) => areas.includes(w.area)).reduce((x, w) => x + w.baseHours * w.complexity * (c === 'A' ? 1 : w.reuseB), 0)
const peakDau = (t: (typeof TIERS)[number]) => Math.max(...base.dau[t])
const tierY5 = (t: (typeof TIERS)[number]) => y5(base.display[t])

const opening: Section = {
  id: 'opening',
  num: '00',
  title: 'Overview',
  question: '',
  slides: [
    {
      kind: 'cover',
      id: 'tg-cover',
      eyebrow: 'Proposal · Government of Telangana & TGSRTC · December 2026',
      title: 'Transit',
      titleAccent: 'for TGSRTC',
      subtitle: 'A proposal to integrate and extend TGSRTC’s existing digital services. Every figure is traceable to a source, a disclosed calculation, or a clearly labelled commercial proposal.',
      meta: [
        { label: 'Prepared for', value: 'TGSRTC & Transport Department, Telangana' },
        { label: 'TGSRTC today (official)', value: `${inr(E.fleet.value)} buses · ${lakhs(E.passengers.value, 2)}/day` },
        { label: 'Status', value: 'Proposal & forecast — not approved prices' },
        { label: 'Evidence', value: `Register: ${Object.keys(E).length} observed inputs · ${Object.keys(TA).length} assumptions` },
      ],
      notes: 'This is the Telangana edition. It is built for questioning by TGSRTC finance, operations, IT and procurement. Three rules: official figures are labelled official; press figures are labelled reported; anything we estimate is labelled an assumption and, where it matters, “Requires confirmation from TGSRTC”. Prices are our quotation, not an approved procurement price. Advertising is a forecast, not secured revenue.',
    },
    {
      kind: 'kpis',
      id: 'tg-summary',
      headline: `On cash, the platform costs TGSRTC about *${crRange(steadyNet(TG.A.opt), steadyNet(TG.A.cons))} a year net*`,
      sources: src(TS.tgsrtc, TS.budget, TS.model),
      metrics: [
        { value: cr(pA.recommended.price, 2), label: 'quotation if Telangana is the first state (case A)', sub: `Range ${crRange(pA.floor.price, pA.upper.price, 2)} · ${inr(pA.hours)} hours`, draft: true },
        { value: cr(pB.recommended.price, 2), label: 'quotation if the core is already built (case B)', sub: `Range ${crRange(pB.floor.price, pB.upper.price, 2)} · ${inr(pB.hours)} hours`, accent: 'teal', draft: true },
        { value: cr(lic.priceCr), label: 'fixed annual licence (not per bus)', sub: `${cr(standaloneLicence.priceCr)} if no other state shares the core`, accent: 'sky', draft: true },
        { value: cr(y5(base.adGross)), label: 'advertising forecast, Year 5 (gross)', sub: `Range ${crRange(y5(TG.A.cons.adGross), y5(TG.A.opt.adGross))} · TGSRTC receives 25%`, accent: 'marigold', draft: true },
        { value: pct(verifyBE, 2), label: 'of the Mahalaxmi budget: the break-even test', sub: `Verified claims must improve by this share of ₹${inr(E.mahalaxmiBE.value)} Cr (BE 2026-27) to cover the net cost`, accent: 'rose', draft: true },
        { value: inr(Math.round(y5(base.conductorHours) / 12 / 100) * 100), label: 'conductor-hours freed per day, Year 5 (estimate)', sub: 'Not measured on TGSRTC buses — pilot must confirm', accent: 'teal', draft: true },
      ],
      notes: `The honest headline: advertising and paper savings do not cover the licence. In the base case (case A) TGSRTC pays about ${cr(steadyNet(base))} a year more than it receives once the build is paid for. The platform is justified only if it produces operational value that TGSRTC can verify: more accurate Mahalakshmi claims (the break-even test is ${pct(verifyBE, 2)} of the ₹4,305 Cr budget estimate), conductor time, and one integrated passenger app. If those cannot be demonstrated in the pilot, TGSRTC should not proceed to statewide roll-out.`,
    },
    { kind: 'agenda', id: 'tg-agenda', headline: 'Nine questions TGSRTC *will ask*', notes: 'Each section opens with the question a TGSRTC department is likely to ask.' },
  ],
}

const q01: Section = {
  id: 'q01',
  num: '01',
  title: 'TGSRTC today',
  question: 'What does TGSRTC operate today, and what do its own published figures show?',
  slides: [
    {
      kind: 'kpis',
      id: 'tg-baseline',
      headline: `TGSRTC: *${inr(E.fleet.value)} buses*, ${lakhs(E.passengers.value, 2)} passengers a day`,
      intro: 'All six figures are from TGSRTC’s own website (operational data up to October 2026; provisional, not audited).',
      sources: src(TS.tgsrtc),
      metrics: [
        { value: inr(E.fleet.value), label: 'buses (6,633 own + 3,588 hired)', sub: E.fleet.period, source: ev('fleet') },
        { value: lakhs(E.passengers.value, 2), label: 'passengers per day', sub: E.passengers.period, accent: 'teal', source: ev('passengers') },
        { value: `${E.occupancy.value}%`, label: 'occupancy ratio', sub: E.occupancy.period, source: ev('occupancy') },
        { value: cr(E.dailyEarnings.value / 100, 2), label: 'average daily earnings', sub: `₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh · ${E.dailyEarnings.period}`, accent: 'marigold', source: ev('dailyEarnings') },
        { value: `₹${E.gepk.value} vs ₹${E.cpk.value}`, label: 'earnings vs cost per km', sub: 'Apr–Oct 2026; cost per km was ₹64.32 a year earlier', accent: 'rose', source: ev('cpk') },
        { value: crSigned(E.ytdLoss.value, 2), label: 'profit/loss, Apr–Oct 2026 (provisional)', sub: '−₹249.55 Cr in the same period of 2025', accent: 'rose', source: ev('ytdLoss') },
      ],
      notes: 'These are TGSRTC’s published operational indicators (website, “The Corporation”, October 2026). They are provisional monthly figures, not audited accounts. Press reports describe a ₹1,059.2 Cr surplus for FY 2025-26 (The Hans India, Aug 2026); that has not been reconciled with audited accounts and is not used in any calculation. Daily earnings: ₹2,089.13 lakh = ₹20.89 Cr.',
    },
    {
      kind: 'table',
      id: 'tg-existing',
      headline: 'TGSRTC already sells *QR tickets, passes and UPI fares* digitally',
      sources: src(TS.siasatMeeseva, TS.hansPass, TS.ttUpi, TS.gamyam),
      columns: ['Existing service', 'What it does today', 'Gap we see', 'Our proposal'],
      widths: [1.2, 2.2, 1.7, 1.4],
      rows: [
        { cells: ['MeeTicket app (Oct 2026)', `Dynamic-QR city tickets; ₹${E.weeklyPass.value} weekly pass; bus–Metro common pass (₹${inr(E.commonPass.value)}/30 days)`, 'Separate from tracking and reservations', 'Integrate (API), not replace'], source: ev('weeklyPass') },
        { cells: ['MeeSeva MeTicket Mobile (Feb 2026)', `OPRS bookings (${inr(E.oprs.value)} services); 5 monthly passes (₹${inr(E.passOrdinary.value)}–₹5,000); T-24 (${inr(E.t24Daily.value)}/day)`, 'Run by MeeSeva; no live bus location', 'Integrate (API)'], source: ev('oprs') },
        { cells: ['UPI on i-TIMS machines', `${cr(E.upi11m.value, 2)} collected in 11 months; ${lakhs(E.digitalTicketsMonth.value, 2)} digital tickets in June 2026`, 'Paper ticket still issued; no trip-level app record', 'Add QR scan on i-TIMS'], source: ev('upi11m') },
        { cells: ['Gamyam tracking app', 'Live tracking (express & above, airport buses at launch); SOS', `Rated ${E.gamyamRating.value}/5; city ordinary coverage unclear`, 'Replace data source; keep or merge app'], source: ev('gamyamRating') },
        { cells: ['Mahalakshmi zero-fare tickets', `${lakhs(E.womenPerDay.value, 0)}+ women a day; zero-fare tickets issued by conductors`, 'Claims based on ticket counts', 'Digital zero-fare QR (optional for passengers)'], source: ev('womenPerDay') },
      ],
      notes: 'We do not claim to introduce QR tickets, digital passes, a weekly pass, UPI payments or live tracking. TGSRTC already has them. What is missing is integration: tickets, passes, reservations and live location are in three separate apps run by different bodies, and free-travel claims are not recorded trip by trip in one auditable ledger. Our proposal integrates through APIs, which TGSRTC (and ESD/ITE&C for MeeSeva) must approve. T-24 tariff: ₹150 adults, ₹120 women and seniors, ₹100 children from 1 March 2026 (Telangana Today); an earlier report gives ₹130, so this requires confirmation from TGSRTC. A cut in the common pass to ₹4,000 from 8 November 2026 is reported but unconfirmed.',
    },
  ],
}

const q02: Section = {
  id: 'q02',
  num: '02',
  title: 'What we add',
  question: 'What does the platform add that TGSRTC does not already have, and what access would it need?',
  slides: [
    {
      kind: 'cards',
      id: 'tg-adds',
      headline: 'Four additions — each *subject to TGSRTC approval*',
      intro: 'Integration, not duplication. Nothing here assumes API access or approval has been given.',
      sources: src(TS.hansPass, TS.siasatMeeseva),
      columns: 4,
      cards: [
        { icon: 'phone', tag: 'Integrate', title: 'One passenger app', body: 'MeeTicket tickets, MeeSeva passes and OPRS in one place, with live bus location from GPS feeds.' },
        { icon: 'fileCheck', tag: 'Audit', title: 'Trip-level Mahalakshmi record', body: 'Optional digital zero-fare QR, scanned on board, giving a trip-by-trip ledger for reimbursement claims.', accent: 'rose' },
        { icon: 'ticket', tag: 'Operations', title: 'QR scan on i-TIMS', body: 'Conductors validate app tickets and passes on existing i-TIMS machines where they can scan QR.', accent: 'teal' },
        { icon: 'database', tag: 'Finance', title: 'Unified reconciliation', body: 'Nightly reconciliation of app, UPI and cash collections by depot and route.', accent: 'sky' },
      ],
      notes: `Whether existing i-TIMS machines can scan QR codes is unknown. If they cannot, one handheld validator per bus at ₹10,000 would cost about ${cr(validatorCr)} (outside every total in this deck). The digital zero-fare QR must remain optional: women must still be able to travel with the existing process.`,
    },
    {
      kind: 'table',
      id: 'tg-access',
      headline: 'Seven integrations need *data access TGSRTC must grant*',
      sources: src(TS.siasatMeeseva, TS.hansPass),
      columns: ['System', 'Data needed', 'Access type', 'Approval from'],
      widths: [1.3, 2.2, 1.2, 1.5],
      rows: [
        { cells: ['i-TIMS ticket machines', 'Ticket, pass and QR validation events; settlement', 'API / SDK on device', 'TGSRTC IT'] },
        { cells: ['MeeSeva MeTicket Mobile', 'OPRS bookings, monthly passes, T-24', 'Partner API', 'TGSRTC + ESD (MeeSeva), ITE&C'] },
        { cells: ['MeeTicket', 'QR tickets, weekly pass, common pass', 'Partner API', 'TGSRTC'] },
        { cells: ['Bus GPS / AIS-140', 'Live location by bus and trip', 'Data feed', 'TGSRTC / vehicle tracking vendor'] },
        { cells: ['Mahalakshmi eligibility', 'Eligibility status only (no Aadhaar storage)', 'Verification API', 'Transport Dept / TGSRTC'] },
        { cells: ['HMRL common pass', 'Pass validity', 'Partner API', 'TGSRTC + Hyderabad Metro Rail'] },
        { cells: ['Payment gateway', 'Payment confirmation and refunds', 'RBI-regulated aggregator', 'TGSRTC finance'] },
      ],
      notes: 'Integration hours in the pricing assume these interfaces exist and are documented. If any system has no API, effort and cost rise; that is part of the 15–20% delivery-risk allowance, but a missing interface could exceed it. Data ownership: TGSRTC owns all passenger, trip and financial data; the operator processes it under a data processing agreement.',
    },
  ],
}

const q03: Section = {
  id: 'q03',
  num: '03',
  title: 'Mahalakshmi',
  question: 'What is the Mahalakshmi scheme’s financial position, stated without misrepresentation?',
  slides: [
    {
      kind: 'kpis',
      id: 'tg-mahalakshmi',
      headline: `Mahalakshmi: *${(E.freeJourneys.value / 1e7).toFixed(0)} crore free tickets*, ₹${inr(E.mahalaxmiBE.value)} Cr budgeted`,
      intro: 'Passenger savings, free journeys and budgeted reimbursement are different things. None of them is a TGSRTC loss.',
      sources: src(TS.air, TS.budget),
      metrics: [
        { value: `${(E.freeJourneys.value / 1e7).toFixed(0)} crore`, label: 'zero-fare tickets issued', sub: `${E.freeJourneys.period} (TGSRTC)`, accent: 'rose', source: ev('freeJourneys') },
        { value: `${lakhs(E.womenPerDay.value, 0)}+`, label: 'women travelling free per day', sub: 'TGSRTC, March 2026', source: ev('womenPerDay') },
        { value: cr(E.mahalaxmiBE.value, 0), label: 'Mahalaxmi (RTC) budget estimate 2026-27', sub: 'Budget in Brief, p.15, Table 10 (official)', accent: 'marigold', source: ev('mahalaxmiBE') },
        { value: cr(E.passengerSavings.value, 0), label: 'travel cost saved by women (cumulative)', sub: 'A benefit to passengers — not a loss to TGSRTC', accent: 'teal', source: ev('passengerSavings') },
        { value: `₹${((E.mahalaxmiBE.value * 1e7) / (E.womenPerDay.value * 365)).toFixed(1)}`, label: 'budgeted reimbursement per free journey', sub: 'Derived: BE ÷ (35 lakh × 365); not an actual payment', accent: 'sky', draft: true },
        { value: `${E.womenShare.value}%`, label: 'women’s share of passengers', sub: 'Up from 40% before the scheme (reported)', source: ev('womenShare') },
      ],
      notes: 'How to read this. Passenger savings (₹10,000 Cr) is what women did not have to pay; it is not money TGSRTC lost, because the state reimburses TGSRTC for zero-fare tickets. The budget estimate (₹4,305 Cr for 2026-27) is the reimbursement the state has provided for, not necessarily what has been paid. The per-journey figure is derived from the budget and the reported daily ridership (two different dates), so it is indicative only. Hans India reports 320 crore free journeys up to June 2026 (newspaper figure).',
    },
    {
      kind: 'table',
      id: 'tg-reimbursement',
      headline: 'Reimbursement received and outstanding: *requires confirmation from TGSRTC*',
      sources: src(TS.etv, TS.dcDues, TS.tgsrtc, TS.hansLoss),
      columns: ['Item', 'Best available figure', 'Basis', 'Status'],
      widths: [1.5, 2.2, 1.2, 1.2],
      rows: [
        { cells: ['Reimbursement entitlement (budget)', `₹${inr(E.mahalaxmiBE.value)} Cr (BE 2026-27); ₹4,305.49 Cr allocated 2025-26`, 'Official / reported', 'Verified (BE)'], source: ev('mahalaxmiBE') },
        { cells: ['Monthly reimbursement', `₹${E.mahalaxmi2526.value} Cr per month (2025-26); other reports ~₹250 Cr`, 'Reported', confirm], source: ev('mahalaxmi2526') },
        { cells: ['Reimbursement actually received', '“₹8,000 Cr assistance” to RTC (Chief Minister, May 2026)', 'Reported', confirm] },
        { cells: ['Outstanding reimbursement', `~${E.duesMgmt.value}% paid (management) vs ~₹2,700 Cr pending (unions)`, 'Reported, conflicting', confirm], source: ev('duesMgmt') },
        { cells: ['Effect on TGSRTC results', `FY 2025-26 surplus ₹${inr(E.fy26Surplus.value)} Cr (press); Apr–Oct 2026 loss ₹575.30 Cr (TGSRTC, provisional)`, 'Reported / official', 'Not attributed to the scheme'], source: ev('ytdLoss') },
        { cells: ['Operating cost of higher ridership', `Cost per km ₹${E.cpk.value} vs ₹64.32 a year earlier`, 'Official', 'Cause not attributed'], source: ev('cpk') },
      ],
      notes: 'We do not describe Mahalakshmi as loss-making. The available evidence does not separate the scheme’s effect from fuel, wages, fleet expansion and fare changes. The platform’s relevance is narrower: a trip-level, tamper-evident record of zero-fare journeys can support full and timely reimbursement claims and reduce disputes. We do not claim a leakage rate; none is published.',
    },
  ],
}

const q04: Section = {
  id: 'q04',
  num: '04',
  title: 'Advertising',
  question: 'How much advertising revenue is realistic when it is built from first principles?',
  slides: [
    {
      kind: 'process',
      id: 'tg-ad-method',
      headline: 'From passengers to rupees: *five steps, each disclosed*',
      intro: 'Monthly revenue = monetised impressions ÷ 1,000 × effective CPM. Passengers are not users, and users are not impressions.',
      sources: src(TS.tgsrtc, TS.hansPass, TS.dpdp, TS.adCpm),
      steps: [
        { icon: 'users', title: 'Riders', body: `${lakhs(E.passengers.value, 2)} trips/day ÷ 2 = ${lakhs(rd.riders.hyd + rd.riders.tier2 + rd.riders.rural, 1)} people (Hyderabad ${lakhs(rd.riders.hyd, 1)}).` },
        { icon: 'phone', title: 'Eligible', body: `Smartphone + data: Hyderabad ${pct(tv('eligHyd'), 0)}, tier-2 ${pct(tv('eligTier2'), 0)}, rural ${pct(tv('eligRural'), 0)} (base; ${confirm.toLowerCase()}).` },
        { icon: 'trending', title: 'Active', body: `Peak daily use by eligible riders after 36 months: ${pct(tv('capHyd'), 0)} / ${pct(tv('capTier2'), 0)} / ${pct(tv('capRural'), 0)}.` },
        { icon: 'eye', title: 'Impressions', body: `Mahalakshmi ticket screens carry no ads (${pct(rd.zeroShare, 0)} of riders); ${pct(tv('psaReserve'), 0)} reserved for PSAs; ${pct(tv('fill'), 0)} fill.` },
        { icon: 'rupee', title: 'Revenue', body: `eCPM ₹${tv('ecpmHyd')}/${tv('ecpmTier2')}/${tv('ecpmRural')}; only ${pct(tv('consent'), 0)} consent to location ads; less ${pct(tv('commission'), 0)} commission, ${pct(tv('adServing'), 0)} serving.` },
      ],
      metrics: [
        { value: people(Math.max(...base.mauTotal)), label: 'peak monthly app users (base)', sub: `vs ${lakhs(E.passengers.value, 2)} passengers/day`, accent: 'marigold', draft: true },
        { value: pct(rd.zeroShare, 0), label: 'ticket screens kept ad-free', sub: 'Mahalakshmi passengers', accent: 'rose', draft: true },
        { value: pct(tv('consent'), 0), label: 'consent to location ads', sub: 'DPDP Act; others see contextual ads', accent: 'teal', draft: true },
        { value: '25%', label: 'of gross ad revenue to TGSRTC', sub: 'Before commission and serving costs', draft: true },
      ],
      notes: `All values shown are the base case. Contextual (non-personal) ads are priced at ${pct(tv('contextual'), 0)} of location-based eCPM. Taxes: advertising is sold plus 18% GST, which is passed through and excluded from revenue. Journey and arrival screens carry ${tv('otherImp')} impressions per user per day; paying passengers’ ticket screens add ${tv('ticketImp')}. eCPM assumptions are not observed TGSRTC rates — no transit-app rate data was found; programmatic Indian banner eCPMs are roughly $0.10–1.50 and fell in 2025.`,
    },
    {
      kind: 'table',
      id: 'tg-ad-markets',
      headline: `Hyderabad brings *${pct(y5(base.adHyd) / y5(base.adGross), 0)} of the ad forecast* (Year 5, base)`,
      sources: src(TS.hansPass, TS.tgsrtc),
      columns: ['Market', 'Riders/day → peak daily app users', 'eCPM (location · contextual)', 'Monthly, Year 5', 'Annual, Year 5'],
      widths: [1.3, 1.6, 1.4, 1, 1],
      rows: [
        ...TIERS.map((t) => ({
          cells: [TIER_NAME[t], `${lakhs((rd.riders as Record<string, number>)[t], 1)} → ${people(peakDau(t))}`, `₹${tv(t === 'hyd' ? 'ecpmHyd' : t === 'tier2' ? 'ecpmTier2' : 'ecpmRural')} · ₹${Math.round(tv(t === 'hyd' ? 'ecpmHyd' : t === 'tier2' ? 'ecpmTier2' : 'ecpmRural') * tv('contextual'))}`, money(tierY5(t) / 12), money(tierY5(t))],
          highlight: t === 'hyd',
          draft: true,
        })),
        { cells: ['Sponsorships (none secured)', `Hyderabad ${cr(tv('sponsorHyd'))}/yr; rest ${cr(tv('sponsorRest'))}/yr`, 'From 2nd operating year', money((y5(base.sponsorHyd) + y5(base.sponsorRest)) / 12), money(y5(base.sponsorHyd) + y5(base.sponsorRest))], draft: true },
        { cells: ['Total gross (forecast)', '', '', money(y5(base.adGross) / 12), cr(y5(base.adGross), 2)], draft: true },
      ],
      footnote: `Case A, base. Hyderabad riders from TGSRTC’s statement of ~25 lakh daily city passengers (reported; ${confirm.toLowerCase()}).`,
      notes: `Net to the operator after TGSRTC’s 25%, ${pct(tv('commission'), 0)} commission and ${pct(tv('adServing'), 0)} serving cost: ${cr(y5(base.adGross) * (1 - 0.25 - tv('commission') - tv('adServing')), 2)} in Year 5. TGSRTC’s 25% share: ${cr(y5(base.deptShare), 2)} in Year 5.`,
    },
    {
      kind: 'chart',
      id: 'tg-ad-scenarios',
      headline: `Year-5 advertising: *${crRange(y5(TG.A.cons.adGross), y5(TG.A.opt.adGross))}* — a forecast, not secured revenue`,
      intro: 'Conservative to optimistic; the marker is the base case (case A).',
      sources: src(TS.model),
      chart: {
        type: 'range',
        unit: '₹ Cr / year',
        draft: true,
        rows: [
          { label: 'Hyderabad', low: y5(TG.A.cons.adHyd), base: y5(base.adHyd), high: y5(TG.A.opt.adHyd) },
          { label: 'Rest of Telangana', low: y5(TG.A.cons.adRest), base: y5(base.adRest), high: y5(TG.A.opt.adRest) },
          { label: 'Total gross advertising', low: y5(TG.A.cons.adGross), base: y5(base.adGross), high: y5(TG.A.opt.adGross) },
          { label: 'TGSRTC’s 25% share', low: y5(TG.A.cons.deptShare), base: y5(base.deptShare), high: y5(TG.A.opt.deptShare) },
        ],
      },
      takeaways: [
        { value: money(y5(base.adGross) / 12), label: 'gross a month in Year 5 (base)', accent: 'marigold', draft: true },
        { value: cr(sum(base.adGross)), label: 'gross over five years (base)', sub: `${cr(sum(TG.A.cons.adGross))} – ${cr(sum(TG.A.opt.adGross))}`, accent: 'teal', draft: true },
        { value: cr(y5(base.deptShare), 2), label: `to TGSRTC in Year 5 (licence ${cr(lic.priceCr)})`, accent: 'rose', draft: true },
      ],
      notes: 'What moves the range: smartphone eligibility, adoption, consent, fill rate and eCPM. Advertising does not pay for the licence in any scenario. The forecast excludes tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political and predatory-lending advertising.',
    },
  ],
}

const q05: Section = {
  id: 'q05',
  num: '05',
  title: 'Contract price',
  question: 'How was the contract price calculated, and how certain is it?',
  slides: [
    {
      kind: 'table',
      id: 'tg-hours',
      headline: `${inr(pA.hours)} hours if Telangana goes first; *${inr(pB.hours)} if the core exists*`,
      intro: `Hours by work area. Integrations are weighted ×1.4–2.0 for complexity. Blended rate ₹${inr(blendedRate)}/hour (${teamHeads}-person team, fully loaded).`,
      sources: src(TS.model),
      columns: ['Work area', 'Case A hours', 'Case B hours', 'What is included'],
      widths: [1.3, 0.8, 0.8, 2.6],
      rows: [
        { cells: ['Design & project management', inr(wbsArea(['Design', 'Manage'], 'A')), inr(wbsArea(['Design', 'Manage'], 'B')), 'Discovery, solution design, governance, reporting'], draft: true },
        { cells: ['Build', inr(wbsArea(['Build'], 'A')), inr(wbsArea(['Build'], 'B')), 'Passenger app (Telugu/English/Urdu), ticketing & QR, Mahalakshmi QR, MIS, ad controls'], draft: true },
        { cells: ['Integrations (weighted)', inr(wbsArea(['Integrate'], 'A')), inr(wbsArea(['Integrate'], 'B')), 'i-TIMS, MeeSeva, MeeTicket, OPRS, GPS, HMRL, payments, eligibility'], draft: true },
        { cells: ['Assurance & deployment', inr(wbsArea(['Assure', 'Deploy'], 'A')), inr(wbsArea(['Assure', 'Deploy'], 'B')), 'Security & DPDP, QA & load testing, DevOps & DR, documentation'], draft: true },
        { cells: ['Pilot support & hypercare', inr(wbsArea(['Support'], 'A')), inr(wbsArea(['Support'], 'B')), '3 months at half team'], draft: true },
        { cells: ['Total', inr(pA.hours), inr(pB.hours), `≈ ${pA.months.toFixed(1)} / ${pB.months.toFixed(1)} team-months`], highlight: true, draft: true },
      ],
      notes: 'Team rates are planning assumptions (₹1.0–3.0 lakh per person per month, fully loaded) and must be checked against the developer’s payroll. Case B assumes the passenger app, ticketing and MIS were already built for another state, so most build work is reused, but every Telangana integration is new. The full work breakdown (19 packages) is in docs/telangana-financial-model.xlsx, Pricing sheet.',
    },
    {
      kind: 'table',
      id: 'tg-price',
      headline: `Quotation range *${crRange(pA.floor.price, pA.upper.price, 2)}* (case A) — not an approved price`,
      sources: src(TS.model),
      columns: ['Price point', 'How it is built', 'Case A', 'Case B'],
      widths: [1.2, 2.6, 0.8, 0.8],
      rows: [
        { cells: ['Direct cost', `Labour (hours × ₹${inr(blendedRate)}) + non-labour (cloud, audit, pilot devices, training of ${E.depots.value} depots)`, cr(pA.directCr, 2), cr(pB.directCr, 2)], draft: true },
        { cells: ['Floor', '90% of hours, 10% risk, 5% warranty, 15% margin', cr(pA.floor.price, 2), cr(pB.floor.price, 2)], draft: true },
        { cells: ['Minimum viable', 'All hours, 15% risk, 5% warranty, 15% margin', cr(pA.minimum.price, 2), cr(pB.minimum.price, 2)], draft: true },
        { cells: ['Recommended quotation', 'All hours, 15% risk, 5% warranty, 25% margin', cr(pA.recommended.price, 2), cr(pB.recommended.price, 2)], highlight: true, draft: true },
        { cells: ['Upper (scope uncertainty)', '120% of hours, 20% risk, 5% warranty, 25% margin', cr(pA.upper.price, 2), cr(pB.upper.price, 2)], draft: true },
        { cells: ['Annual licence (fixed)', `Hosting, security, helpdesk, maintenance, ¼ shared core, +20%; ${cr(standaloneLicence.priceCr)} if standalone`, cr(lic.priceCr), cr(lic.priceCr)], draft: true },
      ],
      footnote: `Excludes GST and QR validator hardware (${cr(validatorCr)} if every bus needed one). Milestones: 20% on contract, 40% at core readiness, 40% at go-live.`,
      notes: 'This is our quotation. It becomes a procurement price only after TGSRTC’s procurement process (tender or nomination as the rules allow). The licence includes maintenance, so there is no separate AMC and no per-bus fee. The 12-month warranty (defect liability) is inside the contract price.',
    },
  ],
}

const yearRows = (r: typeof base) => [
  { cells: ['Advertising, gross (forecast)', ...yearly(r.adGross).map((x) => crSigned(x, 2)), crSigned(sum(r.adGross), 2)], draft: true },
  { cells: ['TGSRTC: 25% ad share', ...yearly(r.deptShare).map((x) => crSigned(x, 2)), crSigned(sum(r.deptShare), 2)], draft: true },
  { cells: ['TGSRTC: implementation fees', ...yearly(r.implFee).map((x) => crSigned(-x, 2)), crSigned(-sum(r.implFee), 2)], draft: true },
  { cells: ['TGSRTC: licence fees', ...yearly(r.licenceFee).map((x) => crSigned(-x, 2)), crSigned(-sum(r.licenceFee), 2)], draft: true },
  { cells: ['TGSRTC net cash (incl. paper saving)', ...yearly(r.govNet).map((x) => crSigned(x, 2)), crSigned(sum(r.govNet), 2)], highlight: true, draft: true },
  { cells: ['Operator net cash', ...yearly(r.opNet).map((x) => crSigned(x, 2)), crSigned(sum(r.opNet), 2)], draft: true },
]

const q06: Section = {
  id: 'q06',
  num: '06',
  title: 'Five-year model',
  question: 'What are the five-year cash flows for TGSRTC and for the operator?',
  slides: [
    {
      kind: 'table',
      id: 'tg-cash-a',
      headline: `TGSRTC pays *${crSigned(sum(base.govNet))}* net over five years (case A, base)`,
      intro: 'Annual totals are sums of the monthly model. ₹ crore. Operational savings are not cash and are excluded.',
      sources: src(TS.model),
      columns: ['Line', ...Y, '5-year'],
      widths: [1.9, 0.8, 0.8, 0.8, 0.8, 0.8, 0.9],
      rows: yearRows(base),
      notes: `Monthly totals are checked against annual totals automatically (Checks sheet). Operator break-even: month ${breakEvenMonth(base.opCum) ?? '—'}. TGSRTC does not break even within 60 months in any scenario on a cash basis (${SCNS.map((s) => `${SCN_NAME[s]}: ${crSigned(sum(TG.A[s].govNet))}`).join('; ')}). Case B (core already built): ${SCNS.map((s) => `${SCN_NAME[s]} ${crSigned(sum(TG.B[s].govNet))}`).join('; ')}.`,
    },
    {
      kind: 'table',
      id: 'tg-scenarios',
      headline: 'Every scenario leaves TGSRTC *net-negative on cash* — the value must be operational',
      sources: src(TS.model, TS.budget),
      columns: ['Measure', 'Conservative', 'Base case', 'Optimistic'],
      widths: [2.4, 1, 1, 1],
      rows: [
        { cells: ['Advertising, gross, 5 years', ...SCNS.map((s) => cr(sum(TG.A[s].adGross)))], draft: true },
        { cells: ['Peak monthly app users', ...SCNS.map((s) => people(Math.max(...TG.A[s].mauTotal)))], draft: true },
        { cells: ['TGSRTC net, 5 years — case A', ...SCNS.map((s) => crSigned(sum(TG.A[s].govNet)))], highlight: true, draft: true },
        { cells: ['TGSRTC net, 5 years — case B', ...SCNS.map((s) => crSigned(sum(TG.B[s].govNet)))], draft: true },
        { cells: ['TGSRTC net cost a year, Years 3–5 (case A)', ...SCNS.map((s) => cr(steadyNet(TG.A[s])))], draft: true },
        { cells: ['…as a share of the Mahalaxmi budget', ...SCNS.map((s) => pct(steadyNet(TG.A[s]) / E.mahalaxmiBE.value, 3))], draft: true },
      ],
      notes: 'Reading the last row: if trip-level digital records improve the accuracy of Mahalakshmi claims, or reduce disputed amounts, by this share of the ₹4,305 Cr budget estimate, the platform pays for itself in cash. This is a break-even threshold, not a forecast saving. No pass revenue is credited to the platform, because TGSRTC already sells digital passes.',
    },
  ],
}

const q07: Section = {
  id: 'q07',
  num: '07',
  title: 'Compliance & approvals',
  question: 'Which approvals, laws and standards apply, and what is assumed?',
  slides: [
    {
      kind: 'table',
      id: 'tg-compliance-1',
      headline: 'Procurement, data and security: *nothing is assumed approved*',
      sources: src(TS.dpdp),
      columns: ['Area', 'Requirement', 'Our position'],
      widths: [1.1, 2.4, 2.2],
      rows: [
        { cells: ['Procurement', 'Telangana procurement rules; e-procurement or nomination where permitted', 'Prices are a quotation until procured; we will bid through the route TGSRTC chooses'] },
        { cells: ['Data protection', 'Digital Personal Data Protection Act 2023; DPDP Rules 2025 (core duties apply from about May 2027)', 'Consent for location ads; notices; breach reporting; data minimisation; no sale of data'] },
        { cells: ['Cybersecurity', 'CERT-In empanelled audit; CERT-In incident-reporting directions', 'Audit before go-live and yearly; included in price and licence'] },
        { cells: ['Ownership', 'Public data and records', 'TGSRTC owns all data; source-code escrow; exit and transition clause'] },
        { cells: ['Accessibility', 'GIGW 3.0 (WCAG 2.1 AA); Rights of Persons with Disabilities Act 2016', 'Built into the passenger app; Telugu, English, Urdu'] },
      ],
      notes: 'Dates for the DPDP Rules follow the November 2025 notification (18-month transition for most obligations); confirm against the gazette before contracting.',
    },
    {
      kind: 'table',
      id: 'tg-compliance-2',
      headline: 'Fares, advertising and payments need *TGSRTC and government decisions*',
      sources: src(TS.mvAct),
      columns: ['Area', 'Requirement', 'Our position'],
      widths: [1.1, 2.4, 2.2],
      rows: [
        { cells: ['Fares', 'State government directs stage-carriage fares (Motor Vehicles Act 1988, s.67)', 'No fare change proposed; peak-hour pricing is not modelled and needs policy and regulatory approval'] },
        { cells: ['Advertising', 'TGSRTC approval of an ad policy and of advertising in its app', 'Prohibited: tobacco, alcohol, betting, gambling, political, predatory lending; 10% free PSAs'] },
        { cells: ['Payments', 'RBI-regulated payment aggregator; UPI rules', 'Use TGSRTC’s existing gateway or an RBI-authorised aggregator'] },
        { cells: ['Integration permissions', 'TGSRTC, ESD/ITE&C (MeeSeva), HMRL', 'Pricing assumes documented APIs; changes go through change control'] },
      ],
      notes: 'Peak-hour fare increases cannot be introduced by TGSRTC or the operator without the necessary policy and regulatory approvals, and none are proposed or included in any figure.',
    },
  ],
}

const q08: Section = {
  id: 'q08',
  num: '08',
  title: 'Confirmations & risks',
  question: 'What must TGSRTC confirm before any figure is relied on, and what could go wrong?',
  slides: [
    {
      kind: 'table',
      id: 'tg-confirm',
      headline: 'Six inputs *require confirmation from TGSRTC*',
      sources: src(TS.hansPass, TS.dcDues, TS.cams),
      columns: ['Input', 'What we used', 'Why it matters'],
      widths: [1.4, 2.2, 2.2],
      rows: [
        { cells: ['Hyderabad daily passengers', `~${lakhs(E.hydPassengers.value, 0)} (reported launch statement)`, 'Drives most of the ad forecast'] },
        { cells: ['Smartphone access by area', `${pct(tv('eligHyd'), 0)} / ${pct(tv('eligTier2'), 0)} / ${pct(tv('eligRural'), 0)} (assumption)`, 'Caps every user figure'] },
        { cells: ['Mahalakshmi reimbursement received & due', 'Conflicting reports', 'Context for the verification case'] },
        { cells: ['Audited annual accounts', 'Not available; provisional monthly data used', 'Finance slides rely on provisional figures'] },
        { cells: ['QR capability of i-TIMS machines', 'Unknown', `Up to ${cr(validatorCr)} of hardware outside all totals`] },
        { cells: ['API availability (MeeSeva, MeeTicket, i-TIMS, GPS)', 'Assumed documented', 'Integration hours and risk'] },
      ],
      notes: 'The full list, with register IDs, is in docs/telangana-financial-evidence-register.md, section 4.',
    },
    {
      kind: 'table',
      id: 'tg-risks',
      headline: 'Six risks, *each with a control*',
      sources: src(TS.model),
      columns: ['Risk', 'Effect', 'Control'],
      widths: [1.4, 2, 2.4],
      rows: [
        { cells: ['Low adoption (competes with MeeTicket)', `Conservative ads only ${cr(y5(TG.A.cons.adGross))} in Year 5`, 'Integrate rather than compete; go/no-go after pilot'] },
        { cells: ['Ad demand or prices below plan', 'TGSRTC share smaller', 'Licence does not depend on ads; direct sales in Hyderabad'] },
        { cells: ['APIs unavailable or late', 'Cost and time overrun', 'Discovery phase confirms interfaces before build price is fixed'] },
        { cells: ['Data breach', 'DPDP liability, loss of trust', 'Data minimisation, CERT-In audit, India-only hosting'] },
        { cells: ['Benefits not demonstrated', 'Net cost without return', 'Pilot KPIs: boarding time, claim accuracy, adoption'] },
        { cells: ['Vendor lock-in', 'TGSRTC cannot switch', 'Escrow, open data export, exit clause'] },
      ],
      notes: 'Recommended safeguard: a paid pilot on a limited set of Hyderabad and district routes, with agreed measurements, before any statewide commitment.',
    },
  ],
}

const q09: Section = {
  id: 'q09',
  num: '09',
  title: 'Implementation',
  question: 'What is the timeline from contract to statewide service, and where are the decision points?',
  slides: [
    {
      kind: 'timeline',
      id: 'tg-timeline',
      headline: 'Pilot results decide *statewide roll-out* (case A)',
      months: 24,
      sources: src(TS.model),
      phases: [
        { name: 'Discovery & API confirmation', start: 0, end: 2, detail: 'Confirm interfaces, data access, ad policy, DPDP design', accent: 'sky', draft: true },
        { name: 'Core build', start: 2, end: 9, detail: 'App, QR validation, Mahalakshmi QR, MIS, integrations', cost: `${cr(pA.recommended.price * 0.6, 2)} by M9`, accent: 'marigold', draft: true },
        { name: 'Pilot (selected routes)', start: 9, end: 12, detail: 'Measure boarding time, adoption, claim records', accent: 'marigold', draft: true },
        { name: 'Go / no-go decision', start: 12, end: 13, detail: 'TGSRTC reviews pilot KPIs', accent: 'rose', draft: true },
        { name: 'Statewide roll-out', start: 13, end: 18, detail: `${inr(E.depots.value)} depots, training, helpdesk`, cost: `${cr(pA.recommended.price * 0.4, 2)} at go-live`, accent: 'teal', draft: true },
        { name: 'Adoption ramp & licence', start: 13, end: 24, detail: 'Peak adoption assumed at month 48', cost: `${cr(lic.priceCr)}/yr`, accent: 'teal', draft: true },
      ],
      milestones: [
        { at: 2, label: 'Interfaces confirmed' },
        { at: 9, label: 'Core ready' },
        { at: 12, label: 'Pilot report' },
        { at: 13, label: 'Go-live' },
      ],
      notes: 'Month 1 is contract award. Pre-contract procurement time is not shown. In case B (core already built) go-live is month 10.',
    },
  ],
}

const closing: Section = {
  id: 'closing',
  num: '',
  title: 'Decisions',
  question: '',
  slides: [
    {
      kind: 'closing',
      id: 'tg-closing',
      eyebrow: 'Decisions requested',
      headline: 'Three decisions to *start a pilot*',
      asks: [
        { title: 'Confirm the six open inputs', detail: 'Hyderabad ridership, smartphone access, reimbursement status, accounts, i-TIMS QR capability, API availability' },
        { title: 'Approve a discovery phase and pilot', detail: 'Paid discovery confirms interfaces before the build price is fixed' },
        { title: 'Nominate owners for data access', detail: 'TGSRTC IT, MeeSeva (ESD/ITE&C), HMRL for the common pass' },
      ],
      contact: [
        { label: 'Executive Lead', value: 'Lokesh · TransitOS Strategy' },
        { label: 'Platform Architecture', value: 'Saad · Systems Engineering' },
        { label: 'Email', value: 'leadership@transitos.in' },
        { label: 'Status', value: 'Proposal · December 2026 · forecasts, not guarantees' },
      ],
      notes: 'Close on decisions TGSRTC can take now, none of which commits it to statewide spend.',
    },
  ],
}

export const telanganaSections: Section[] = [opening, q01, q02, q03, q04, q05, q06, q07, q08, q09, closing]
