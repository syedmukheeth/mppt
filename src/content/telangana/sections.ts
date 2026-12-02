/**
 * Telangana edition — EXACTLY 10 slides (open with ?edition=tg). No divider, agenda, source,
 * assumption or appendix slides: detail lives in speaker notes and docs/telangana-transport-proposal.md.
 *
 * Every number comes from src/content/telangana/evidence.ts (TG-xx) or src/content/telangana/model.ts
 * (assumptions A-xx and calculations). `npm run tg:all` checks traceability, word limits and slide count.
 */
import type { Section, SectionId, SlideSpec, Source } from '../types'
import { cr, crRange, crSigned, inr, lakhs, money, pct, people } from '../format'
import { EVIDENCE as E, TS } from './evidence'
import { PRICING, SCNS, TA, TG, blendedRate, breakEvenMonth, licence, sum, tv, validatorCr, yearly } from './model'

const b = TG.A.base
const y5 = (x: number[]) => yearly(x)[4]
const lic = licence()
const pA = PRICING.A
const pB = PRICING.B
const src = (...s: Source[]) => s
const confirm = 'Requires confirmation from TGSRTC'
const tgsrtcInflowY5 = (r: typeof b) => y5(r.deptShare) + y5(r.passIncr) - y5(r.passPg)
const infra = (r: typeof b) => r.cloud.map((x, i) => x + r.maps[i] + r.sms[i] + r.telemetry[i])
const opsCost = (r: typeof b) => r.support.map((x, i) => x + r.core[i] + r.commission[i] + r.adServing[i])
const display = (r: typeof b) => r.display.hyd.map((x, i) => x + r.display.tier2[i] + r.display.rural[i])
const sponsor = (r: typeof b) => r.sponsorHyd.map((x, i) => x + r.sponsorRest[i])
const one = (id: SectionId, num: string, title: string, slide: SlideSpec): Section => ({ id, num, title, question: '', divider: false, slides: [slide] })
const optionalRate = blendedRate * 1.25
const sc = { cons: TG.A.cons, base: TG.A.base, opt: TG.A.opt }

// ── Slide 1 ─────────────────────────────────────────────────────────────────────────────
const s1 = one('opening', '01', 'Proposal', {
  kind: 'cover',
  id: 'tg-1-title',
  eyebrow: 'Proposal to the Government of Telangana & TGSRTC · December 2026',
  title: 'Integrated Digital',
  titleAccent: 'Public Transport Platform for Telangana',
  subtitle: 'Vision: one connected service for every TGSRTC passenger — tickets, passes, live buses and verified free travel — built on TGSRTC’s existing digital services.',
  meta: [
    { label: 'Prepared for', value: 'TGSRTC & Transport Department' },
    { label: 'TGSRTC scale (official)', value: `${inr(E.fleet.value)} buses · ${lakhs(E.passengers.value, 2)}/day` },
    { label: 'Status', value: 'Proposal — forecasts, not approved prices' },
    { label: 'Evidence', value: `${Object.keys(E).length} sourced inputs · ${Object.keys(TA).length} assumptions` },
  ],
  notes: `Value proposition in one line: integrate what TGSRTC already runs (MeeTicket, MeeSeva MeTicket, OPRS, UPI on i-TIMS, Gamyam) into one passenger service, add a trip-level record of Mahalakshmi journeys, and fund part of it through advertising and new pass sales. Scale figures are TGSRTC’s own: ${inr(E.fleet.value)} buses as on 31-10-2026 and ${lakhs(E.passengers.value, 2)} passengers a day (operational data up to October 2026). Every figure in this deck is official (TGSRTC or Government of Telangana), reported (attributed press figure), or a labelled assumption; the full register is docs/telangana-financial-evidence-register.md. Prices are our quotation, not an approved procurement price. Advertising and pass revenue are forecasts.`,
})

// ── Slide 2 ─────────────────────────────────────────────────────────────────────────────
const s2 = one('q01', '02', 'Telangana transport landscape', {
  kind: 'table',
  id: 'tg-2-landscape',
  headline: `TGSRTC carries *${lakhs(E.passengers.value, 2)} passengers a day* — its digital services are fragmented`,
  sources: src(TS.tgsrtc, TS.hansPass, TS.siasatMeeseva, TS.ttUpi),
  columns: ['Indicator', 'Figure', 'Date', 'Source'],
  widths: [1.2, 2.6, 0.9, 1.1],
  rows: [
    { cells: ['Operational scale', `${inr(E.fleet.value)} buses (6,633 own, 3,588 hired); ${E.depots.value} depots`, '31-10-2026', 'TGSRTC (official)'], source: E.fleet.source },
    { cells: ['Passenger demand', `${lakhs(E.passengers.value, 2)} passengers/day; occupancy ${E.occupancy.value}%`, 'Apr–Oct 2026', 'TGSRTC (official)'], source: E.passengers.source },
    { cells: ['Existing digital services', `MeeTicket QR tickets, ₹${E.weeklyPass.value} weekly pass; MeeSeva MeTicket (OPRS, monthly passes, T-24); UPI ${cr(E.upi11m.value, 2)} in 11 months`, 'Feb–Oct 2026', 'TGSRTC via press (reported)'], source: E.upi11m.source },
    { cells: ['Key challenge', `Cost ₹${E.cpk.value}/km vs earnings ₹${E.gepk.value}/km; ${crSigned(E.ytdLoss.value, 2)} Apr–Oct 2026`, 'Apr–Oct 2026', 'TGSRTC (official, provisional)'], highlight: true, source: E.cpk.source },
    { cells: ['Digital opportunity', 'Tickets, passes, reservations and tracking sit in separate apps; free-travel claims are not recorded trip by trip', '2026', 'Our assessment'] },
  ],
  notes: `All operational figures are from TGSRTC’s website (“The Corporation”, operational data up to October 2026; provisional, not audited). Daily earnings average ₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh (= ${cr(E.dailyEarnings.value / 100, 2)}). Cost per km rose from ₹64.32 (Apr–Oct 2025) to ₹${E.cpk.value}; the cumulative result moved from −₹249.55 Cr to ${crSigned(E.ytdLoss.value, 2)}. Existing digital services: MeeTicket (launched Oct 2026 with the bus–Metro common pass: dynamic-QR tickets and a ₹${E.weeklyPass.value} weekly pass); MeeSeva MeTicket Mobile (Feb 2026: ${inr(E.oprs.value)} OPRS services, five monthly passes ₹${inr(E.passOrdinary.value)}–₹5,000, T-24 at ${inr(E.t24Daily.value)} tickets a day); UPI on i-TIMS machines (${cr(E.upi11m.value, 2)} over 11 months, ${lakhs(E.digitalTicketsMonth.value, 2)} digital tickets in June 2026); Gamyam tracking (rated ${E.gamyamRating.value}/5). These are reported in the press from TGSRTC statements. A FY 2025-26 surplus of ₹${inr(E.fy26Surplus.value)} Cr is reported in the press but not reconciled with audited accounts — ${confirm}.`,
})

// ── Slide 3 ─────────────────────────────────────────────────────────────────────────────
const s3 = one('q02', '03', 'Platform & passenger benefits', {
  kind: 'cards',
  id: 'tg-3-platform',
  headline: 'Five passenger benefits that *connect TGSRTC’s existing apps*',
  intro: 'Integrates MeeTicket, MeeSeva, OPRS and i-TIMS through approved APIs.',
  sources: src(TS.hansPass, TS.siasatMeeseva, TS.gigw),
  columns: 5,
  cards: [
    { icon: 'ticket', tag: 'Faster', title: 'QR ticketing', body: 'Ticket in seconds; validated on i-TIMS.' },
    { icon: 'card', tag: 'Passes', title: 'Weekly, monthly, annual', body: 'Existing passes; annual proposed for approval.', accent: 'teal' },
    { icon: 'pin', tag: 'Information', title: 'Live buses', body: 'All buses tracked; arrivals and alerts.', accent: 'sky' },
    { icon: 'rupee', tag: 'Payments', title: 'Digital payments', body: 'UPI and cards via TGSRTC’s gateway.', accent: 'marigold' },
    { icon: 'users', tag: 'Access', title: 'Accessibility', body: 'Telugu, English, Urdu; GIGW 3.0.', accent: 'rose' },
  ],
  notes: `How it complements TGSRTC services: MeeTicket already issues dynamic-QR city tickets and the ₹${E.weeklyPass.value} weekly pass; MeeSeva MeTicket already handles OPRS bookings, five monthly passes and T-24; i-TIMS machines already take UPI. We do not duplicate these. The platform brings them into one passenger app through APIs that TGSRTC (and ESD/ITE&C for MeeSeva, HMRL for the common pass) must approve — no API access is assumed. New elements: live location for all buses from GPS feeds (replacing Gamyam’s data source), QR validation of app tickets on i-TIMS (if the machines can scan QR; otherwise handhelds costing up to ${cr(validatorCr)} would be needed, outside all totals), an optional digital zero-fare QR for Mahalakshmi passengers with a trip-level record, and an annual pass proposal that needs fare approval. Ticket time: a cash ticket takes about 20 seconds versus about 2 seconds to scan a QR (team estimate, not measured on TGSRTC buses). Accessibility follows GIGW 3.0 (WCAG 2.1 AA) and the RPwD Act 2016.`,
})

// ── Slide 4 ─────────────────────────────────────────────────────────────────────────────
const s4 = one('q03', '04', 'Advertising revenue', {
  kind: 'table',
  id: 'tg-4-advertising',
  headline: `Advertising: *${crRange(y5(sc.cons.adGross), y5(sc.opt.adGross))} a year* by Year 5 (forecast)`,
  intro: `In-app banners, sponsored placements, brand partnerships. Hyderabad is ${pct(y5(b.adHyd) / y5(b.adGross), 0)} (base). No tobacco, alcohol or gambling.`,
  sources: src(TS.tgsrtc, TS.hansPass, TS.adCpm, TS.model),
  columns: ['Year 5 (forecast)', 'Conservative', 'Base', 'Optimistic'],
  widths: [2, 1, 1, 1],
  rows: [
    { cells: ['Peak monthly app users', ...SCNS.map((s) => people(Math.max(...sc[s].mauTotal)))], draft: true },
    { cells: ['Ad impressions sold / month', ...SCNS.map((s) => lakhs(sc[s].soldImp.hyd[59] + sc[s].soldImp.tier2[59] + sc[s].soldImp.rural[59], 0))], draft: true },
    { cells: ['Fill rate · Hyderabad eCPM', ...SCNS.map((s) => `${pct(tv('fill', s), 0)} · ₹${tv('ecpmHyd', s)}`)], draft: true },
    { cells: ['Hyderabad (display + sponsorship)', ...SCNS.map((s) => cr(y5(sc[s].adHyd), 2))], highlight: true, draft: true },
    { cells: ['Tier-2 cities, towns & sponsorship', ...SCNS.map((s) => cr(y5(sc[s].adRest), 2))], draft: true },
    { cells: ['Total per month · per year', ...SCNS.map((s) => `${money(y5(sc[s].adGross) / 12)} · ${cr(y5(sc[s].adGross), 2)}`)], draft: true },
  ],
  footnote: `Revenue = impressions sold ÷ 1,000 × eCPM. Users, adoption and eCPM are assumptions: ${confirm.toLowerCase()}.`,
  notes: `Method (base-case values; full formulas in the workbook). Riders = ${lakhs(E.passengers.value, 2)} trips ÷ 2. Eligible = riders with a smartphone and data: Hyderabad ${pct(tv('eligHyd'), 0)}, tier-2 ${pct(tv('eligTier2'), 0)}, towns ${pct(tv('eligRural'), 0)} (no state data could be read — ${confirm}). Active = eligible × peak adoption ${pct(tv('capHyd'), 0)}/${pct(tv('capTier2'), 0)}/${pct(tv('capRural'), 0)}, reached 36 months after each area launches (assumption — ${confirm}). Impressions: journey screens ${tv('otherImp')} a day for all users; ticket screens ${tv('ticketImp')} a day only for paying passengers — Mahalakshmi zero-fare tickets carry no ads. ${pct(tv('psaReserve'), 0)} of inventory is reserved free for government messages; fill ${pct(tv('fill'), 0)}. Only ${pct(tv('consent'), 0)} of users are assumed to consent to location-based ads under the DPDP Act; others see contextual ads at ${pct(tv('contextual'), 0)} of the price. eCPM: Hyderabad ₹${tv('ecpmHyd')}, tier-2 ₹${tv('ecpmTier2')}, towns ₹${tv('ecpmRural')} per 1,000 — assumptions; programmatic Indian banner eCPMs are roughly $0.10–1.50 (reported). Sponsorships (none secured): Hyderabad ${cr(tv('sponsorHyd'))} and rest ${cr(tv('sponsorRest'))} a year. Advertising is sold plus 18% GST (passed through, excluded). TGSRTC receives 25% of gross: ${cr(y5(b.deptShare), 2)} in Year 5 (base). Excluded categories: tobacco, alcohol (incl. surrogate), betting and gambling, real-money gaming, political, predatory lending.`,
})

// ── Slide 5 ─────────────────────────────────────────────────────────────────────────────
const s5 = one('q04', '05', 'Additional revenue', {
  kind: 'table',
  id: 'tg-5-additional',
  headline: `New pass sales could add *${cr(y5(b.passIncr), 1)} a year* to TGSRTC fare revenue`,
  intro: 'Pass revenue belongs to TGSRTC; only genuinely new sales are counted. No approved fare is changed.',
  sources: src(TS.siasatMeeseva, TS.hansPass, TS.model),
  columns: ['Opportunity', 'Pricing basis', 'Year-5 revenue', 'Status'],
  widths: [1.3, 2.2, 1.2, 1.2],
  rows: [
    { cells: ['Weekly pass', `Existing ₹${E.weeklyPass.value} (MeeTicket)`, 'In pass total', 'Existing fare'], source: E.weeklyPass.source },
    { cells: ['Monthly passes', `Existing ₹${inr(E.passOrdinary.value)}–₹5,000, five categories`, 'In pass total', 'Existing fares'], source: E.passOrdinary.source },
    { cells: ['Annual pass', `Proposed ${tv('annualPassFactor')} × monthly = ₹${inr(E.passOrdinary.value * tv('annualPassFactor'))} (City Ordinary)`, 'In pass total', 'Needs fare approval'], draft: true },
    { cells: ['New pass revenue (TGSRTC)', `${pct(tv('passUptake'), 0)} of paying users buy in-app; ${pct(tv('passIncremental'), 0)} is new`, `${cr(y5(b.passIncr), 2)} (${crRange(y5(TG.A.cons.passIncr), y5(TG.A.opt.passIncr))})`, confirm], highlight: true, draft: true },
    { cells: ['Sponsorships', `Hyderabad ${cr(tv('sponsorHyd'))}, other cities ${cr(tv('sponsorRest'))} a year`, `${cr(y5(sponsor(b)), 2)} (in ads)`, 'None secured'], draft: true },
    { cells: ['Commercial partnerships', 'Employer passes, bus–Metro pass, retail offers', 'Not quantified', 'To negotiate'] },
  ],
  notes: `Pricing methodology: existing fares are the anchor and are not changed — the ₹${E.weeklyPass.value} MeeTicket weekly pass and five monthly passes (City Ordinary ₹${inr(E.passOrdinary.value)}, Metro Express ₹1,600, Metro Deluxe ₹1,800, Green Metro Luxury AC ₹2,200, Pushpak AC ₹5,000; reported, Feb 2026). The annual pass is a proposal: ${tv('annualPassFactor')} × the monthly price (two months free), requiring a fare notification by the state (Motor Vehicles Act 1988, s.67). Revenue: app pass holders = monthly app users × share not travelling free × ${pct(tv('passUptake'), 0)} uptake (assumption); average pass value = City Ordinary ₹${inr(E.passOrdinary.value)} in Hyderabad, ×${tv('tier2PassFactor')} in tier-2 cities and ×${tv('ruralPassFactor')} in towns (assumptions). Year-5 app pass sales are ${cr(y5(b.passGross), 1)}, but most would otherwise be bought at counters, MeeSeva or MeeTicket, so only ${pct(tv('passIncremental'), 0)} (${cr(y5(b.passIncr), 2)}) is counted as new revenue to TGSRTC, less a ${pct(tv('pgRate'), 1)} payment-gateway cost. None of this is platform revenue. Commercial partnerships (employer-paid passes, bus–Metro integration with HMRL, retail offers) are opportunities only and carry no figure. No peak-hour fare change is proposed.`,
})

// ── Slide 6 ─────────────────────────────────────────────────────────────────────────────
const s6 = one('q05', '06', 'Mahalakshmi scheme', {
  kind: 'kpis',
  id: 'tg-6-mahalakshmi',
  headline: 'Mahalakshmi: women’s savings are *not TGSRTC losses* — the state reimburses',
  intro: 'Free bus travel for women since December 2023; the state reimburses TGSRTC for zero-fare tickets.',
  sources: src(TS.air, TS.budget, TS.tgsrtc),
  metrics: [
    { value: `${lakhs(E.womenPerDay.value, 0)}+`, label: 'women travel free each day', sub: 'TGSRTC, March 2026', source: E.womenPerDay.source },
    { value: cr(E.passengerSavings.value, 0), label: 'saved by women since launch', sub: 'Passenger benefit, not a loss', accent: 'teal', source: E.passengerSavings.source },
    { value: cr(E.mahalaxmiBE.value, 0), label: 'reimbursement budget, 2026-27', sub: 'Budget in Brief, p.15 (official)', accent: 'marigold', source: E.mahalaxmiBE.source },
    { value: crSigned(E.ytdLoss.value, 2), label: 'TGSRTC result, Apr–Oct 2026', sub: 'Provisional; scheme effect not separable', accent: 'rose', source: E.ytdLoss.source },
    { value: cr(tgsrtcInflowY5(b), 2), label: 'platform inflow to TGSRTC, Year 5', sub: '25% ad share + new passes (base)', accent: 'sky', draft: true },
  ],
  notes: `Mahalakshmi gives women in Telangana free travel on TGSRTC ordinary and express buses since 9 December 2023. TGSRTC reported (March 2026) more than ${(E.freeJourneys.value / 1e7).toFixed(0)} crore zero-fare tickets in about 28 months, more than ${lakhs(E.womenPerDay.value, 0)} women a day, and ₹${inr(E.passengerSavings.value)} Cr saved by women — that saving is the passengers’ benefit, not money TGSRTC lost, because the state reimburses TGSRTC for zero-fare tickets. Reimbursement: ₹${inr(E.mahalaxmiBE.value)} Cr budget estimate for 2026-27 (Budget in Brief, page 15, Table 10; official); ₹${E.mahalaxmi2526.value} Cr a month reported for 2025-26. Reimbursement actually received and outstanding: reports conflict (about ${E.duesMgmt.value}% paid per TGSRTC management; about ₹2,700 Cr pending per unions; “₹8,000 Cr assistance” per the Chief Minister, May 2026) — ${confirm}. Documented financial position: TGSRTC’s own provisional figures show ${crSigned(E.ytdLoss.value, 2)} for April–October 2026 (−₹249.55 Cr a year earlier); the press reports a FY 2025-26 surplus of ₹${inr(E.fy26Surplus.value)} Cr. The scheme’s effect cannot be separated from fuel, wages and fleet with the available data, so we do not call it loss-making. Contribution of new commercial revenue: in Year 5 (base) TGSRTC would receive ${cr(y5(b.deptShare), 2)} from its 25% advertising share and ${cr(y5(b.passIncr), 2)} of new pass revenue — about ${pct(tgsrtcInflowY5(b) / E.mahalaxmiBE.value, 2)} of the reimbursement budget. It supports sustainability at the margin; it does not replace reimbursement. A trip-level digital record of zero-fare journeys can support full and timely claims.`,
})

// ── Slide 7 ─────────────────────────────────────────────────────────────────────────────
const row = (label: string, f: (r: typeof b) => number[], opts: { neg?: boolean; highlight?: boolean } = {}) => {
  const sg = (x: number) => crSigned(opts.neg ? -x : x, 2)
  return { cells: [label, ...SCNS.map((s) => sg(y5(f(sc[s])))), sg(y5(f(b)) / 12), sg(sum(f(b)))], highlight: opts.highlight, draft: true }
}
const s7 = one('q06', '07', 'Consolidated financial model', {
  kind: 'table',
  id: 'tg-7-model',
  headline: `TGSRTC net *${crSigned(sum(b.govNet), 1)} over five years* (base forecast)`,
  sources: src(TS.model, TS.tgsrtc, TS.budget),
  columns: ['₹ crore (forecast)', 'Cons. Y5', 'Base Y5', 'Opt. Y5', 'Base / month', 'Base 5-yr'],
  widths: [2.3, 0.8, 0.8, 0.8, 0.9, 0.9],
  rows: [
    row('Advertising (display)', display),
    row('Other revenue: sponsorships', sponsor),
    row('→ 25% of advertising to TGSRTC (baseline)', (r) => r.deptShare),
    row('Pass revenue, new, net of gateway (to TGSRTC)', (r) => r.passIncr.map((x, i) => x - r.passPg[i])),
    row('Paper-ticket saving (to TGSRTC)', (r) => r.paper),
    row('Implementation fee (one-time, case A)', (r) => r.implFee),
    row('Annual licence (fixed, not per bus)', (r) => r.licenceFee),
    row('Infrastructure costs', infra, { neg: true }),
    row('Maintenance & operating costs', opsCost, { neg: true }),
    row('Operator surplus / (deficit)', (r) => r.opNet, { highlight: true }),
    row('TGSRTC net position', (r) => r.govNet, { highlight: true }),
  ],
  notes: `Year 5 = the fifth year after contract award. All figures are forecasts, not guaranteed revenue. Operator five-year surplus (base): ${crSigned(sum(b.opNet), 1)}. How to read the table. Operator surplus = implementation fee + licence + 75% of advertising − build cost − infrastructure − maintenance & operating costs (including 15% ad commission and 3% ad serving). TGSRTC net = 25% of advertising + new pass revenue − payment-gateway cost + paper saving − implementation fee − licence. Fees appear on both sides and cancel in a combined view, so nothing is double-counted. The 25% is the baseline carried unchanged from the original proposal: 25% of gross advertising revenue (display + sponsorship) goes to the transport department. Infrastructure = cloud, database, CDN, maps, SMS and GPS telemetry (₹${tv('cloud')}, ₹${tv('maps')}, ₹${tv('sms')} per monthly user per month; ₹${tv('telemetry')} per bus per month). Maintenance & operating = helpdesk ${cr(tv('support'))} a year, Telangana’s ${pct(tv('coreShare'), 0)} share of the shared maintenance, security and compliance team, and ad sales costs. The one-time build cost of ${cr(pA.directCr, 2)} falls in Year 1 and is included in the operator’s five-year total. Operator break-even: month ${breakEvenMonth(b.opCum) ?? '—'}. TGSRTC turns cumulatively positive from month ${breakEvenMonth(b.govCum) ?? '— (not within 60 months)'} in the base case; conservative five-year TGSRTC net is ${crSigned(sum(TG.A.cons.govNet), 1)}, optimistic ${crSigned(sum(TG.A.opt.govNet), 1)}. Case B (core already built for another state): base five-year TGSRTC net ${crSigned(sum(TG.B.base.govNet), 1)}. Every value is a formula in docs/telangana-financial-model.xlsx and is re-computed independently by scripts/validate_telangana.py.`,
})

// ── Slide 8 ─────────────────────────────────────────────────────────────────────────────
const s8 = one('q07', '08', 'Development contract', {
  kind: 'table',
  id: 'tg-8-contract',
  headline: `Recommended implementation fee *${cr(pA.recommended.price, 2)}*; minimum ${cr(pA.minimum.price, 2)}`,
  intro: `Deliverables: passenger app, QR validation, Mahalakshmi digital record, MIS, seven integrations, training for ${E.depots.value} depots, 12-month warranty. No per-bus fee.`,
  sources: src(TS.model),
  columns: ['Item', 'How it is calculated', '₹ Cr (excl. GST)'],
  widths: [1.6, 2.8, 0.9],
  rows: [
    { cells: ['Development cost', `${inr(pA.hours)} hours × ₹${inr(blendedRate)}/hour + ${cr(pA.nonLabourCr, 2)} non-labour`, cr(pA.directCr, 2)], draft: true },
    { cells: ['Minimum price', 'Cost + 15% delivery risk + 5% warranty + 15% margin', cr(pA.minimum.price, 2)], draft: true },
    { cells: ['Recommended implementation fee', `Same with 25% margin; range ${crRange(pA.floor.price, pA.upper.price, 2)}`, cr(pA.recommended.price, 2)], highlight: true, draft: true },
    { cells: ['If the core is already built elsewhere', `${inr(pB.hours)} hours; Telangana integrations in full`, cr(pB.recommended.price, 2)], draft: true },
    { cells: ['Annual licence', 'Hosting, security, helpdesk, maintenance, upgrades + 20%', `${cr(lic.priceCr)} / year`], draft: true },
    { cells: ['Optional support beyond licence', `Rate card ₹${inr(optionalRate)}/hour (blended rate + 25%)`, 'On request'], draft: true },
  ],
  notes: `Development cost is calculated, not chosen: a 19-package work breakdown (design, build, seven integrations weighted ×1.4–2.0 for complexity, security and DPDP compliance, QA and load testing, DevOps, documentation, project management, and three months of pilot support) totals ${inr(pA.hours)} hours if Telangana is the first state. The blended rate of ₹${inr(blendedRate)}/hour is the 21-person team’s fully loaded monthly cost divided by 160 productive hours per person; team rates are planning assumptions to be checked against the developer’s payroll. Non-labour (${cr(pA.nonLabourCr, 2)}): cloud for build and pilot, CERT-In empanelled audit, payment/SMS/maps set-up, 300 pilot validators, training for ${E.depots.value} depots at ₹20,000 each, PMO and legal. Price points: floor ${cr(pA.floor.price, 2)} (90% of hours, 10% risk), minimum ${cr(pA.minimum.price, 2)}, recommended ${cr(pA.recommended.price, 2)}, upper ${cr(pA.upper.price, 2)} (120% of hours, 20% risk). Milestones: 20% on contract, 40% at core readiness, 40% at go-live. The licence (${cr(lic.priceCr)} a year, 5% annual escalation) is cost-based and replaces any AMC; ${cr(licence(1).priceCr)} if no other state shares the core. The per-bus SaaS model has been removed completely. Optional support (extra depots, on-site staff, new features) is billed at the rate card. Excludes GST and QR validator hardware (up to ${cr(validatorCr)} if i-TIMS machines cannot scan QR — ${confirm}). This is a quotation, not an approved procurement price.`,
})

// ── Slide 9 ─────────────────────────────────────────────────────────────────────────────
const tier2Launch = 13 + tv('tier2Offset')
const ruralLaunch = 13 + tv('ruralOffset')
const s9 = one('q08', '09', 'Implementation & scalability', {
  kind: 'timeline',
  id: 'tg-9-roadmap',
  headline: 'Pilot first, then *Hyderabad, other cities, statewide*',
  months: 36,
  sources: src(TS.model, TS.tgsrtc),
  phases: [
    { name: '1. Build & initial pilot', start: 0, end: 12, detail: 'Integrations; pilot on selected routes', cost: cr(pA.recommended.price, 2), accent: 'marigold', draft: true },
    { name: '2. Hyderabad roll-out', start: 12, end: tier2Launch - 1, detail: `City services, ~${lakhs(E.hydPassengers.value, 0)} trips/day`, cost: `${cr(lic.priceCr)}/yr`, accent: 'teal', draft: true },
    { name: '3. Other Telangana cities', start: tier2Launch - 1, end: ruralLaunch - 1, detail: 'Warangal, Karimnagar, Nizamabad, Khammam', accent: 'sky', draft: true },
    { name: '4. Wider TGSRTC integration', start: ruralLaunch - 1, end: 36, detail: 'District services, OPRS, HMRL pass', accent: 'rose', draft: true },
  ],
  milestones: [
    { at: 12, label: 'Go / no-go' },
    { at: tier2Launch, label: 'Cities live' },
    { at: ruralLaunch, label: 'Statewide' },
  ],
  notes: `Month 1 is contract award (procurement time before it is not shown). Phase 1 (months 1–12): discovery and API confirmation, core build, integrations with i-TIMS, MeeSeva MeTicket, MeeTicket, OPRS, GPS feeds, HMRL and the payment gateway, then a pilot on selected routes measuring boarding time, adoption and claim records; TGSRTC decides go/no-go at month 12. Phase 2: Hyderabad from month 13. Phase 3: tier-2 cities from month ${tier2Launch}. Phase 4: district and rural services from month ${ruralLaunch}. Adoption is assumed to ramp over 36 months in each area. Technical requirements: documented APIs and data access (not assumed), i-TIMS QR capability (${confirm}), MeitY-empanelled Indian cloud, CERT-In audit, DPDP Act compliance, DLT-registered SMS. Scalability: sized for ${inr(E.fleet.value)} buses and ${lakhs(E.passengers.value, 2)} daily trips; auto-scaling cloud with load testing before each phase; Telangana runs as one tenant with depots, routes and passes configured in admin, not code.`,
})

// ── Slide 10 ────────────────────────────────────────────────────────────────────────────
const s10 = one('closing', '10', 'Partnership & next steps', {
  kind: 'closing',
  id: 'tg-10-conclusion',
  eyebrow: 'Government partnership',
  headline: 'Pilot first, *scale on evidence*',
  asks: [
    { title: 'Revenue potential', detail: `${cr(y5(b.adGross), 1)} ads and ${cr(y5(b.passIncr), 1)} new passes a year by Year 5 (base forecast).` },
    { title: 'Passengers & operations', detail: 'One app for tickets, passes, live buses; faster boarding.' },
    { title: 'Financial sustainability', detail: `TGSRTC net ${crSigned(sum(b.govNet), 1)} over five years (base); fixed licence, no per-bus fee.` },
    { title: 'Next steps', detail: 'Confirm open inputs; approve a paid pilot; name data owners.' },
  ],
  contact: [
    { label: 'Executive Lead', value: 'Lokesh · TransitOS Strategy' },
    { label: 'Platform Architecture', value: 'Saad · Systems Engineering' },
    { label: 'Email', value: 'leadership@transitos.in' },
    { label: 'Status', value: 'Proposal · December 2026' },
  ],
  notes: `Closing statement: we propose a measured partnership — a paid pilot with agreed measurements before any statewide commitment. Summary (base case, forecasts): advertising ${cr(y5(b.adGross), 2)} gross in Year 5 (range ${crRange(y5(TG.A.cons.adGross), y5(TG.A.opt.adGross))}); new pass revenue to TGSRTC ${cr(y5(b.passIncr), 2)} (range ${crRange(y5(TG.A.cons.passIncr), y5(TG.A.opt.passIncr))}); TGSRTC five-year net ${crSigned(sum(b.govNet), 1)} (conservative ${crSigned(sum(TG.A.cons.govNet), 1)}, optimistic ${crSigned(sum(TG.A.opt.govNet), 1)}). Operational improvement: about ${inr(Math.round(y5(b.conductorHours) / 12 / 100) * 100)} conductor-hours a day could be freed by Year 5 if digital tickets replace cash tickets (estimate, to be measured in the pilot). Requested partnership: (1) confirm the open inputs — Hyderabad ridership, smartphone access, Mahalakshmi reimbursement status, audited accounts, i-TIMS QR capability, API availability; (2) approve a paid discovery phase and pilot; (3) nominate owners for data access at TGSRTC IT, MeeSeva (ESD/ITE&C) and HMRL.`,
})

export const telanganaSections: Section[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10]
