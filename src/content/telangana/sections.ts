/**
 * Telangana edition — EXACTLY 10 slides (open with ?edition=tg). No divider, agenda, source,
 * assumption or appendix slides: detail lives in speaker notes and docs/telangana-transport-proposal.md.
 *
 * Central objective: help TGSRTC earn additional commercial revenue while Mahalakshmi continues.
 * Every number comes from src/content/telangana/evidence.ts (TG-xx) or src/content/telangana/model.ts
 * (assumptions A-xx and calculations). `npm run tg:all` checks traceability, word limits and slide count.
 */
import type { Section, SectionId, SlideSpec, Source } from '../types'
import { cr, crRange, crSigned, inr, lakhs, pct, people } from '../format'
import { EVIDENCE as E, TS } from './evidence'
import {
  CITIES,
  CITY_NAME,
  CITY_TIER,
  PRICING,
  SCNS,
  TA,
  TG,
  afterTax,
  blendedRate,
  breakEvenMonth,
  coreOmCr,
  currentEarningsAnnualCr,
  ecpmOf,
  riders,
  runTG,
  sum,
  tv,
  validatorCr,
  yearly,
} from './model'

const b = TG.base
const y5 = (x: number[]) => yearly(x)[4]
const pA = PRICING.A
const src = (...s: Source[]) => s
const confirm = 'Requires confirmation from TGSRTC'
const one = (id: SectionId, num: string, title: string, slide: SlideSpec): Section => ({ id, num, title, question: '', divider: false, slides: [{ legend: true, ...slide }] })
const zero = riders().zeroShare
const holders = (r: typeof b) => r.mauTotal[59] * (1 - zero) * tv('passUptake', SCN_OF.get(r) ?? 'base')
const SCN_OF = new Map(SCNS.map((s) => [TG[s], s] as const))
const tier2Launch = 13 + tv('tier2Offset')
const ruralLaunch = 13 + tv('ruralOffset')
const mkt5 = sum(b.marketingTotal)

// ── Slide 1 — Introduction and vision ─────────────────────────────────────────────────
const s1 = one('opening', '01', 'Introduction & vision', {
  kind: 'cover',
  id: 'tg-1-title',
  legend: false,
  eyebrow: 'Proposal to TGSRTC & the Government of Telangana · December 2026',
  title: 'Integrated Digital Public Transport and',
  titleAccent: 'Revenue Growth Platform for Telangana',
  subtitle: 'Objective: help TGSRTC earn additional commercial revenue — advertising, passes, partnerships — while Mahalakshmi free travel continues unchanged.',
  meta: [
    { label: 'Prepared for', value: 'TGSRTC & Transport Department' },
    { label: 'TGSRTC scale (official)', value: `${inr(E.fleet.value)} buses · ${lakhs(E.passengers.value, 2)}/day` },
    { label: 'Status', value: 'Proposal — forecasts, not guaranteed receipts' },
    { label: 'Evidence', value: `${Object.keys(E).length} sourced inputs · ${Object.keys(TA).length} assumptions` },
  ],
  notes: `Purpose: one integrated passenger platform (tickets, passes, live buses, reservations) that also opens new commercial income for TGSRTC — in-app advertising, net new pass sales, commercial partnerships and digital distribution — while the Mahalakshmi free-travel scheme continues exactly as today. Scale figures are TGSRTC’s own: ${inr(E.fleet.value)} buses as on 31-10-2026 and ${lakhs(E.passengers.value, 2)} passengers a day (operational data up to October 2026). Every figure is tagged: verified fact (official or attributed source), estimate, proposal, or “${confirm}”. The full register is docs/telangana-financial-evidence-register.md and every calculation is a formula in docs/telangana-financial-model.xlsx. The development price is a quotation, not an approved procurement price; revenue figures are forecasts.`,
})

// ── Slide 2 — Landscape and current financial position ───────────────────────────────
const s2 = one('q01', '02', 'Telangana landscape & financial position', {
  kind: 'table',
  dense: true,
  id: 'tg-2-landscape',
  headline: `TGSRTC runs *${inr(E.fleet.value)} buses for ${lakhs(E.passengers.value, 2)} passengers a day* — and costs exceed earnings`,
  intro: 'Official TGSRTC figures confirm the brief’s ~10,200 buses and ~6 million daily passengers.',
  sources: src(TS.tgsrtc, TS.hansLoss, TS.budget),
  columns: ['Indicator', 'Figure', 'Period', 'Source'],
  widths: [1.3, 2.8, 1, 1.3],
  rows: [
    { cat: 'fact', cells: ['Fleet & depots', `${inr(E.fleet.value)} buses (6,633 own, 3,588 hired); ${E.depots.value} depots`, '31-10-2026', 'TGSRTC (official)'], source: E.fleet.source },
    { cat: 'fact', cells: ['Passengers per day', `${lakhs(E.passengers.value, 2)} statewide; about ${lakhs(E.hydPassengers.value, 0)} in Greater Hyderabad (reported)`, 'Apr–Oct 2026', 'TGSRTC; press'], source: E.passengers.source },
    { cat: 'fact', cells: ['Earnings', `₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh a day ≈ ${cr(currentEarningsAnnualCr, 0)} a year (annualised)`, 'Apr–Oct 2026', 'TGSRTC (official)'], source: E.dailyEarnings.source },
    { cat: 'fact', cells: ['Cost vs earnings per km', `Cost ₹${E.cpk.value}/km vs earnings ₹${E.gepk.value}/km; occupancy ${E.occupancy.value}%`, 'Apr–Oct 2026', 'TGSRTC (provisional)'], highlight: true, source: E.cpk.source },
    { cat: 'fact', cells: ['Financial result', `${crSigned(E.ytdLoss.value, 2)} (Apr–Oct 2026); accumulated losses about ₹${inr(E.accumLosses.value)} Cr (reported)`, '2026', 'TGSRTC; Hans India'], source: E.ytdLoss.source },
    { cat: 'confirm', cells: ['Revenue composition', 'Split of ticket fares, Mahalakshmi reimbursement, passes and non-ticket income not published', '—', confirm] },
  ],
  notes: `Verification against the brief: the brief’s “approximately 10,200 buses” matches TGSRTC’s ${inr(E.fleet.value)} buses as on 31-10-2026 (6,633 own and 3,588 hired); “approximately 6 million passengers daily” matches TGSRTC’s ${lakhs(E.passengers.value, 2)} a day (operational data up to October 2026). Earnings: average daily earnings ₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh (= ${cr(E.dailyEarnings.value / 100, 2)} a day), annualised ${cr(currentEarningsAnnualCr, 1)} (× 365; a derived figure, not an audited annual total). Unit economics: cost per km ₹${E.cpk.value} against gross earnings per km ₹${E.gepk.value}; provisional cumulative result ${crSigned(E.ytdLoss.value, 2)} for April–October 2026. Accumulated losses of about ₹${inr(E.accumLosses.value)} Cr are reported in the press (Hans India, Aug 2026), not audited. A FY 2025-26 surplus of ₹${inr(E.fy26Surplus.value)} Cr is also reported in the press and is not reconciled with audited accounts — ${confirm}. State budget context: Telangana’s Transport Department budget estimate for 2026-27 is ₹${inr(E.tgTransportBE.value)} Cr (Budget in Brief); Mahalakshmi reimbursement ₹${inr(E.mahalaxmiBE.value)} Cr. TGSRTC has not published the split of earnings between ticket fares, Mahalakshmi reimbursement, passes and non-ticket income; we do not assume one.`,
})

// ── Slide 3 — Mahalakshmi and financial sustainability ────────────────────────────────
const s3 = one('q02', '03', 'Mahalakshmi & financial sustainability', {
  kind: 'table',
  dense: true,
  id: 'tg-3-mahalakshmi',
  headline: 'Mahalakshmi is *State-reimbursed*: free journeys are not an unrecovered TGSRTC loss',
  sources: src(TS.air, TS.budget, TS.etv, TS.dcDues),
  columns: ['Item', 'Figure', 'Status'],
  widths: [1.6, 3, 1.4],
  rows: [
    { cat: 'fact', cells: ['Value of free journeys (women’s savings)', `₹${inr(E.passengerSavings.value)} Cr since Dec 2023; ${(E.freeJourneys.value / 1e7).toFixed(0)} crore zero-fare tickets; ${lakhs(E.womenPerDay.value, 0)} women a day`, 'TGSRTC, Mar 2026 (reported)'], source: E.passengerSavings.source },
    { cat: 'fact', cells: ['Reimbursement payable by the State', `${cr(E.mahalaxmiBE.value, 0)} budget estimate 2026-27`, 'Budget in Brief (official)'], highlight: true, source: E.mahalaxmiBE.source },
    { cat: 'confirm', cells: ['Reimbursement received', `Not published; ${cr(E.mahalaxmi2526.value, 2)} a month reported for 2025-26`, confirm], source: E.mahalaxmi2526.source },
    { cat: 'confirm', cells: ['Reimbursement outstanding', `No official figure; unions allege about ${cr(E.duesUnions.value, 0)} pending (Feb 2026)`, confirm], source: E.duesUnions.source },
    { cat: 'confirm', cells: ['Additional operating cost of extra ridership', 'Not published', confirm] },
    { cat: 'confirm', cells: ['Verified net impact on TGSRTC', `Not separable from fuel, wages and fleet in the ${crSigned(E.ytdLoss.value, 2)} result`, confirm] },
  ],
  footnote: 'New commercial revenue supplements reimbursement; it never replaces it.',
  notes: `Mahalakshmi gives women free travel on TGSRTC ordinary and express buses since 9 December 2023. Keep four amounts separate: (1) the value of free journeys — ₹${inr(E.passengerSavings.value)} Cr saved by women (TGSRTC, March 2026) — is the passengers’ benefit, not money TGSRTC lost, because the State reimburses zero-fare tickets; (2) reimbursement payable — ₹${inr(E.mahalaxmiBE.value)} Cr budget estimate 2026-27 (official); (3) reimbursement received and (4) outstanding — not published: the press reports ₹${E.mahalaxmi2526.value} Cr a month for 2025-26 (other reports cite about ₹250 Cr), and RTC unions alleged about ₹${inr(E.duesUnions.value)} Cr pending in February 2026 — an allegation, not an official figure. Additional operating expenditure (extra buses, trips, crew) caused by higher ridership is not published. TGSRTC’s provisional result for April–October 2026 is ${crSigned(E.ytdLoss.value, 2)}; the scheme’s effect cannot be separated from fuel, wages and fleet costs with public data, so we neither call the scheme loss-making nor count reimbursement as platform revenue. What the platform adds: a trip-level digital record of zero-fare journeys (optional zero-fare QR) that can support complete and timely claims, plus new commercial income — ${cr(y5(b.tgInflow), 2)} to TGSRTC in Year 5 (base), about ${pct(y5(b.tgInflow) / E.mahalaxmiBE.value, 2)} of the reimbursement budget. Mahalakshmi tickets carry no advertising. ${confirm}: amounts received and outstanding, the G.O. coverage, and audited accounts.`,
})

// ── Slide 4 — Marketing strategy and passenger growth ─────────────────────────────────
const mktHyd = tv('mktHydLaunch')
const s4 = one('q03', '04', 'Marketing & passenger growth', {
  kind: 'cards',
  id: 'tg-4-marketing',
  headline: 'Hyderabad first, then *Warangal, Karimnagar, Nizamabad and Khammam*',
  intro: 'Growth targets are measured in the pilot — no acquisition figure is assumed.',
  sources: src(TS.tgsrtc, TS.census, TS.model),
  columns: 5,
  cards: [
    { cat: 'proposal', icon: 'target', tag: 'Audience', title: 'Daily commuters', body: 'Office workers, students, women passengers, IT corridors.', value: lakhs(E.hydPassengers.value, 0), valueLabel: 'Hyderabad trips/day' },
    { cat: 'proposal', icon: 'megaphone', tag: 'Channels', title: 'On the bus first', body: 'QR posters, conductors, depots, social media, colleges, employers.', accent: 'teal', value: `${E.depots.value}`, valueLabel: 'depots reached' },
    { cat: 'proposal', icon: 'route', tag: 'Roll-out', title: 'Four more cities', body: `Six months after Hyderabad.`, accent: 'sky', value: `Month ${tier2Launch}`, valueLabel: 'tier-2 launch' },
    { cat: 'proposal', icon: 'coins', tag: 'Budget', title: 'Marketing cost', body: `Hyderabad ${cr(mktHyd)} in year one; company-funded.`, accent: 'marigold', value: cr(mkt5, 2), valueLabel: '5-year total (base)' },
    { cat: 'confirm', icon: 'trending', tag: 'Measure', title: 'Acquisition', body: 'Downloads, active users, pass sales tracked from pilot.', accent: 'rose', value: 'Pilot', valueLabel: 'baseline, not assumed' },
  ],
  notes: `Target audience: daily commuters in Greater Hyderabad (about ${lakhs(E.hydPassengers.value, 0)} trips a day, reported), students (student monthly pass ₹${E.studentPass.value}), office and IT-corridor employees, and women passengers who already travel free (zero-fare tickets carry no ads). Channels, in order of cost-effectiveness: QR posters and announcements on buses and at bus stations, conductors at ticket issue, ${E.depots.value} depots, social media in Telugu, English and Urdu, college and employer tie-ups, and referral offers. Phasing: Hyderabad at go-live (month 13 after contract), Warangal, Karimnagar, Nizamabad and Khammam from month ${tier2Launch} (populations from Census 2011: ${inr(E.popWarangal.value)}, ${inr(E.popKarimnagar.value)}, ${inr(E.popNizamabad.value)}, ${inr(E.popKhammam.value)}), other towns from month ${ruralLaunch}. Marketing budget (proposal, paid by the company, not TGSRTC): Hyderabad ${cr(tv('mktHydLaunch'))} in the first year then ${cr(tv('mktHydOngoing'))} a year; each tier-2 city ${cr(tv('mktCityLaunch'))} then ${cr(tv('mktCityOngoing'))}; other towns ${cr(tv('mktOther'))} a year; ${cr(mkt5, 2)} over five years (base). Opportunities: bus–Metro common pass users, OPRS reservation users, student pass renewals. We do not state acquisition numbers: adoption in the model is an assumption (A-08 to A-11) that the pilot must measure — ${confirm}.`,
})

// ── Slide 5 — City-wise advertising ───────────────────────────────────────────────────
const ded = tv('commission') + tv('adServing')
const cityRow = (c: (typeof CITIES)[number]) => {
  const g = y5(b.adCity[c])
  return {
    cat: 'estimate' as const,
    highlight: c === 'hyd',
    cells: [CITY_NAME[c], people(b.mau[c][59]), people(b.dau[c][59]), lakhs(b.soldImp[c][59], 0), `₹${ecpmOf(CITY_TIER[c], 'base')}`, cr(g / 12, 3), cr(g, 2), cr(g * ded, 2), cr(g * (1 - ded), 2)],
  }
}
const s5 = one('q04', '05', 'City-wise advertising', {
  kind: 'table',
  dense: true,
  id: 'tg-5-advertising',
  headline: `Advertising: *${cr(y5(b.adGross), 2)} a year* by Year 5 (base) — Hyderabad ${pct(y5(b.adCity.hyd) / y5(b.adGross), 0)}`,
  intro: `Monetised impressions ÷ 1,000 × eCPM; fill ${pct(tv('fill'), 0)}, daily ÷ monthly users ${tv('dauToMau')}. No tobacco, alcohol or gambling ads.`,
  sources: src(TS.tgsrtc, TS.census, TS.model),
  columns: ['City (Year 5, base)', 'Monthly users', 'Daily users', 'Impressions sold/mo', 'eCPM', 'Gross/mo', 'Gross/yr', 'Ad costs', 'Net/yr'],
  widths: [1.5, 0.9, 0.9, 1, 0.6, 0.85, 0.85, 0.8, 0.85],
  rows: [
    ...CITIES.map(cityRow),
    { cat: 'estimate', highlight: true, cells: ['All cities', people(b.mauTotal[59]), people(b.dauTotal[59]), lakhs(CITIES.reduce((x, c) => x + b.soldImp[c][59], 0), 0), '—', cr(y5(b.adGross) / 12, 3), cr(y5(b.adGross), 2), cr(y5(b.deductions), 2), cr(y5(b.adNetDistributable), 2)] },
  ],
  footnote: `Range ${crRange(y5(TG.cons.adGross), y5(TG.opt.adGross), 2)} (conservative–optimistic). Users and eCPM require confirmation from TGSRTC.`,
  notes: `Method per city (base, Year 5 = month 49–60). Riders = passenger trips ÷ ${tv('tripsPerRider')}; Hyderabad ${lakhs(E.hydPassengers.value, 0)} trips a day (reported); ${pct(tv('tier2Share'), 0)} of the remaining trips are placed in the four tier-2 cities, split by Census 2011 population; the rest are other towns. Daily users = riders × smartphone access (Hyderabad ${pct(tv('eligHyd'), 0)}, tier-2 ${pct(tv('eligTier2'), 0)}, towns ${pct(tv('eligRural'), 0)}) × peak adoption (${pct(tv('capHyd'), 0)}/${pct(tv('capTier2'), 0)}/${pct(tv('capRural'), 0)}), reached 36 months after each city launches. Monthly users = daily ÷ ${tv('dauToMau')}. Impressions per daily user: ${tv('otherImp')} journey-screen views for everyone plus ${tv('ticketImp')} ticket-screen views for fare-paying passengers only (Mahalakshmi zero-fare tickets show no ads; ${pct(zero, 1)} of trips). ${pct(tv('psaReserve'), 0)} of inventory is reserved free for government messages; fill ${pct(tv('fill'), 0)}. eCPM (₹ per 1,000, location-based): Hyderabad ₹${tv('ecpmHyd')}, tier-2 ₹${tv('ecpmTier2')}, towns ₹${tv('ecpmRural')} — assumptions; only ${pct(tv('consent'), 0)} of users are assumed to consent to location-based ads under the DPDP Act, others see contextual ads at ${pct(tv('contextual'), 0)} of the price. Gross includes sponsored campaigns and local business partnerships from each city’s second year (Hyderabad ${cr(tv('sponsorHyd'))}, each tier-2 city ${cr(tv('sponsorTier2City'))}, other towns ${cr(tv('sponsorOther'))} a year; none secured; zero in the conservative case). Ad costs = agency commission ${pct(tv('commission'), 0)} + ad serving ${pct(tv('adServing'), 0)}; Net = gross − ad costs. Marketing is a separate company cost (slide 4). Excluded categories: tobacco, alcohol including surrogate, betting and gambling, real-money gaming, political and predatory lending. GST on ad sales is passed through and excluded. TGSRTC already tenders physical advertising (screens, boards, LED at bus stations); that revenue is not disclosed and is not counted here.`,
})

// ── Slide 6 — Passes, AbhiBus and partnerships ────────────────────────────────────────
const s6 = one('q05', '06', 'Passes, AbhiBus & partnerships', {
  kind: 'table',
  dense: true,
  id: 'tg-6-passes',
  headline: `Only *net new* pass revenue counts: ${cr(y5(b.tgPassNet), 2)} a year to TGSRTC by Year 5 (base)`,
  intro: 'Existing pass buyers moving to the app are not new revenue.',
  sources: src(TS.siasatMeeseva, TS.hansPass, TS.siasatStudent, TS.abhibus, TS.siasatShops),
  columns: ['Stream', 'Today', 'Year 5 (base forecast)', 'Status'],
  widths: [1.2, 2.2, 2.1, 1.2],
  rows: [
    { cat: 'fact', cells: ['Existing passes', `City Ordinary ₹${inr(E.passOrdinary.value)}/month; student ₹${E.studentPass.value}; weekly ₹${E.weeklyPass.value}`, 'Fares unchanged', 'Existing fares'], source: E.passOrdinary.source },
    { cat: 'confirm', cells: ['Pass subscribers', 'Not published', `${people(holders(b))} app pass holders (${people(holders(TG.cons))}–${people(holders(TG.opt))})`, confirm] },
    { cat: 'estimate', highlight: true, cells: ['Net new pass revenue', `—`, `${cr(y5(b.tgPassNet), 2)} of ${cr(y5(b.passGrossTotal), 1)} app sales`, 'Forecast'] },
    { cat: 'proposal', cells: ['Annual pass (new)', '—', `${tv('annualPassFactor')} × monthly = ₹${inr(E.passOrdinary.value * tv('annualPassFactor'))} (City Ordinary)`, 'Needs fare approval'] },
    { cat: 'confirm', cells: ['AbhiBus', 'Lists itself as TSRTC booking partner; terms not public', 'Scenarios only (workbook); not in totals', 'To negotiate'], source: E.abhibus.source },
    { cat: 'confirm', cells: ['Partnerships', `${E.commercialSpaces.value} bus-stand spaces offered for lease`, 'Employer passes, retail offers — not quantified', 'Opportunity'], source: E.commercialSpaces.source },
  ],
  notes: `Existing pass categories (reported): City Ordinary ₹${inr(E.passOrdinary.value)} a month, Metro Express ₹1,600, Metro Deluxe ₹1,800, Green Metro Luxury AC ₹2,200, Pushpak AC ₹5,000; student general pass ₹${E.studentPass.value} a month; MeeTicket weekly pass ₹${E.weeklyPass.value}; T-24 day ticket ₹${E.t24.value}. Subscriber numbers and pass revenue are not published — ${confirm}. Forecast method: app pass holders = monthly app users × share not travelling free × ${pct(tv('passUptake'), 0)} uptake (assumption). App pass sales in Year 5 (${cr(y5(b.passGrossTotal), 1)}) are mostly migration from counters, MeeSeva and MeeTicket and are not new revenue. Net new revenue = app sales × (${pct(tv('passNewShare'), 0)} genuinely new buyers − ${pct(tv('passSwitchShare'), 0)} single-ticket switchers × ${pct(tv('passSwitchDiscount'), 0)} revenue lost per switcher) − ${pct(tv('pgRate'), 1)} payment-gateway cost = ${cr(y5(b.tgPassNet), 2)} in Year 5 (range ${crRange(y5(TG.cons.tgPassNet), y5(TG.opt.tgPassNet), 2)}). All pass revenue belongs to TGSRTC. New products are proposals that need fare notification under the Motor Vehicles Act 1988, s.67: an annual pass at ${tv('annualPassFactor')} × monthly, and employer-paid passes. AbhiBus: AbhiBus’s own page describes it as an official TSRTC booking partner; we found no public agreement, API or commission terms, so no partnership, API access or commission is claimed. The workbook (sheet 5) has three AbhiBus scenarios — referral, in-app booking via partner API, pass distribution — with all inputs set to zero until volumes and terms are known. Partnerships: TGSRTC has offered ${E.commercialSpaces.value} commercial spaces at bus stands for lease (existing TGSRTC income, not counted).`,
})

// ── Slide 7 — Crowd management and operations ─────────────────────────────────────────
const s7 = one('q06', '07', 'Crowd management & operations', {
  kind: 'process',
  id: 'tg-7-crowd',
  headline: 'Crowd estimates built from *ticket, pass and GPS data* — validated before use',
  intro: 'No real-time crowd figures are claimed until sensors are tested.',
  sources: src(TS.tgsrtc, TS.dpdp),
  steps: [
    { icon: 'database', title: 'Data needed', body: 'Tickets and passes by trip, GPS, timetables.' },
    { icon: 'server', title: 'How obtained', body: 'i-TIMS exports and APIs, with TGSRTC approval.' },
    { icon: 'bus', title: 'Integration', body: 'GPS feed; optional passenger counters on pilot buses.' },
    { icon: 'eye', title: 'Outputs', body: 'Route and hour load estimates; extra-bus alerts.' },
    { icon: 'shield', title: 'Safeguards', body: 'Aggregated data only; DPDP Act compliant.' },
  ],
  notes: `Data needed: ticket and pass issue records by trip, stop and time from i-TIMS machines (including zero-fare tickets), GPS locations of all ${inr(E.fleet.value)} buses, timetables and route master, and app trip searches (consented). How obtained: exports and documented APIs from TGSRTC IT and its vendors — none is assumed to exist yet (${confirm}). Integration: GPS feeds already used for Gamyam; automatic passenger counters (door sensors or cameras) only on pilot buses, tested against manual counts before wider use. Outputs: estimated load by route, hour and day; alerts to depot managers when estimated load exceeds a threshold; passenger-facing “likely crowded” indications only after validation. Occupancy today is ${E.occupancy.value}% (TGSRTC). Data protection: aggregated and anonymised data, DPDP Act 2023 and Rules 2025, Indian MeitY-empanelled cloud. We do not claim real-time crowd information until sensors are installed and validated.`,
})

// ── Slide 8 — Current revenue vs additional revenue ───────────────────────────────────
const add = (f: (r: typeof b) => number[]) => SCNS.map((s) => cr(y5(f(TG[s])), 2))
const s8 = one('q07', '08', 'Current vs additional revenue', {
  kind: 'table',
  dense: true,
  id: 'tg-8-revenue',
  headline: `New revenue to TGSRTC: *${cr(y5(b.tgInflow), 2)} a year* by Year 5 — ${pct(y5(b.tgInflow) / currentEarningsAnnualCr, 2)} of current earnings`,
  intro: 'Before platform charges; TGSRTC’s net position is on slide 9.',
  sources: src(TS.tgsrtc, TS.budget, TS.model),
  columns: ['Stream', 'Current (TGSRTC)', 'Add. Y5 cons.', 'Add. Y5 base', 'Add. Y5 opt.', 'Base / month'],
  widths: [1.4, 2.2, 0.85, 0.85, 0.85, 0.85],
  rows: [
    { cat: 'fact', cells: ['All earnings', `${cr(currentEarningsAnnualCr, 0)} a year (annualised)`, '—', '—', '—', '—'], source: E.dailyEarnings.source },
    { cat: 'confirm', cells: ['Ticketing', 'Not published separately', '₹0', '₹0', '₹0', 'No fare change'] },
    { cat: 'estimate', cells: ['Passes (net new)', 'Not published', ...add((r) => r.tgPassNet), cr(y5(b.tgPassNet) / 12, 3)] },
    { cat: 'estimate', cells: ['Advertising (25% of gross)', 'Physical ad tenders; not disclosed', ...add((r) => r.tgAdShare), cr(y5(b.tgAdShare) / 12, 3)] },
    { cat: 'confirm', cells: ['Partnerships & digital distribution', 'Not disclosed', 'Not quantified', 'Not quantified', 'Not quantified', '—'] },
    { cat: 'estimate', highlight: true, cells: ['Total additional to TGSRTC', 'Excludes Mahalakshmi reimbursement', ...add((r) => r.tgInflow), cr(y5(b.tgInflow) / 12, 3)] },
  ],
  footnote: `Mahalakshmi reimbursement (${cr(E.mahalaxmiBE.value, 0)} budget) is a State payment, not platform revenue.`,
  notes: `Current: TGSRTC’s average daily earnings of ₹${E.dailyEarnings.value.toLocaleString('en-IN')} lakh annualise to ${cr(currentEarningsAnnualCr, 1)}; TGSRTC does not publish how much of this is ticket fares, Mahalakshmi reimbursement, passes or non-ticket income (${confirm}). Additional (Year 5, forecast): ticketing — nothing counted, no fare change is proposed; passes — net new pass revenue after switching losses and gateway cost (slide 6); advertising — TGSRTC’s 25% of gross digital advertising collections (slide 5 and 9); partnerships (bus-stand spaces, employer passes, retail offers) and digital distribution (AbhiBus, OPRS) — not quantified because no terms or volumes are public. Total additional to TGSRTC in Year 5: ${add((r) => r.tgInflow).join(' / ')} (conservative / base / optimistic); five-year base total ${cr(sum(b.tgInflow), 2)}. This is new money before what TGSRTC pays for the platform (one-time fee and O&M at cost), shown on slide 9. Reimbursement is kept separate and is never counted as platform revenue.`,
})

// ── Slide 9 — Revenue sharing, one-time investment and profitability ─────────────────
const RATES = [0.2, 0.25, 0.3] as const
const alt = (rate: number, basis: 'gross' | 'net') => runTG('base', 'A', rate, basis)
const R = Object.fromEntries(RATES.map((x) => [x, { g: alt(x, 'gross'), n: alt(x, 'net') }])) as Record<(typeof RATES)[number], { g: typeof b; n: typeof b }>
const per = (f: (x: { g: typeof b; n: typeof b }) => string) => RATES.map((x) => f(R[x]))
const patOf = (r: typeof b) => afterTax(r).reduce((x, y) => x + y, 0)
const coBE = breakEvenMonth(b.coCum)
const tgBE = breakEvenMonth(b.tgCum)
const s9 = one('q08', '09', 'Revenue sharing & one-time investment', {
  kind: 'table',
  dense: true,
  id: 'tg-9-sharing',
  headline: `Recommended: *25% of gross advertising* to TGSRTC; one-time fee ${cr(pA.recommended.price, 2)}, no per-bus fee`,
  sources: src(TS.model, TS.tax),
  columns: ['Year 5 (base) unless stated', '20%', '25% (recommended)', '30%'],
  widths: [2.4, 1, 1, 1],
  rows: [
    { cat: 'estimate', cells: ['Advertising gross → minus 18% deductions → net distributable', ...per(() => `₹${y5(b.adGross).toFixed(2)} → ${y5(b.adNetDistributable).toFixed(2)} Cr`)] },
    { cat: 'proposal', highlight: true, cells: ['TGSRTC share — on gross collections', ...per((x) => cr(y5(x.g.tgAdShare), 2))] },
    { cat: 'proposal', cells: ['TGSRTC share — on net (after deductions)', ...per((x) => cr(y5(x.n.tgAdShare), 2))] },
    { cat: 'estimate', cells: ['Company advertising share (gross basis)', ...per((x) => cr(y5(x.g.coAdShare), 2))] },
    { cat: 'estimate', cells: ['Company profit after tax, 5 years (gross basis)', ...per((x) => crSigned(patOf(x.g), 2))] },
    { cat: 'estimate', cells: ['TGSRTC net after fees, 5 years (gross basis)', ...per((x) => crSigned(sum(x.g.tgNet), 2))] },
    { cat: 'proposal', cells: ['One-time development fee (minimum viable)', ...per(() => `${cr(pA.recommended.price, 2)} (${cr(pA.minimum.price, 2)})`)] },
    { cat: 'proposal', cells: ['O&M charged to TGSRTC at cost', ...per(() => `${cr(y5(b.omCharge), 2)} a year`)] },
  ],
  footnote: `Payback (base): company month ${coBE ?? '—'}; TGSRTC ${tgBE ? `month ${tgBE}` : 'not within five years'}. Pass revenue stays 100% with TGSRTC.`,
  notes: `Definitions. Gross advertising collections = all digital ad and sponsorship billings (excluding GST). Agreed deductions = agency commission ${pct(tv('commission'), 0)} + ad-serving technology ${pct(tv('adServing'), 0)}. Net distributable = gross − deductions. On a gross basis TGSRTC receives its share of gross and the company bears the deductions; on a net basis both share net. Gross basis pays TGSRTC more at every rate and is recommended (25%, the original baseline). Year-5 base: gross ${cr(y5(b.adGross), 2)}, deductions ${cr(y5(b.deductions), 2)}, net distributable ${cr(y5(b.adNetDistributable), 2)}; TGSRTC 25% of gross ${cr(y5(b.tgAdShare), 2)}; company ${cr(y5(b.coAdShare), 2)}. Pass revenue to TGSRTC ${cr(y5(b.tgPassNet), 2)} (not shared). Company costs in Year 5: infrastructure (cloud, maps, SMS, GPS telemetry) ${cr(y5(b.infra), 2)}, customer support ${cr(y5(b.support), 2)}, maintenance, upgrades, security and compliance ${cr(y5(b.core), 2)} — all three recovered from TGSRTC at cost as the O&M charge (${cr(y5(b.omCharge), 2)}, no margin); marketing ${cr(y5(b.marketingTotal), 2)}; advertiser sales and business development ${cr(y5(b.salesBD), 2)}; payment-gateway cost on passes ${pct(tv('pgRate'), 1)} is borne by TGSRTC. Company profit before tax over five years ${crSigned(sum(b.coPbt), 2)}, after tax (s.115BAA, ${pct(tv('taxRate'), 3)}) ${crSigned(patOf(b), 2)}. One-time investment: ${inr(pA.hours)} hours (19-package work breakdown) × ₹${inr(blendedRate)}/hour blended team cost = ${cr(pA.labourCr, 2)} + non-labour ${cr(pA.nonLabourCr, 2)} = direct cost ${cr(pA.directCr, 2)}; minimum viable price ${cr(pA.minimum.price, 2)} (+15% delivery risk, +5% warranty, +15% margin); recommended ${cr(pA.recommended.price, 2)} (25% margin); range ${crRange(pA.floor.price, pA.upper.price, 2)}. Paid 20% at contract, 40% at core readiness, 40% at go-live. The per-bus SaaS fee is removed entirely. Continuing O&M is billed at actual cost (Telangana’s ${pct(tv('coreShare'), 0)} share of a ${cr(tv('coreOmCr'), 2)} shared maintenance team = ${cr(coreOmCr(), 2)} a year, plus usage-based infrastructure); hosting is not unlimited — it scales with users. Excludes GST and QR validators (up to ${cr(validatorCr)} if i-TIMS machines cannot scan QR — ${confirm}). TGSRTC five-year net (base, 25% gross): ${crSigned(sum(b.tgNet), 2)}; conservative ${crSigned(sum(TG.cons.tgNet), 2)}, optimistic ${crSigned(sum(TG.opt.tgNet), 2)} (payback month ${breakEvenMonth(TG.opt.tgCum) ?? '—'}). Payback for TGSRTC is therefore not claimed in the base case.`,
})

// ── Slide 10 — Partnership and implementation roadmap ─────────────────────────────────
const s10 = one('closing', '10', 'Partnership & roadmap', {
  kind: 'closing',
  id: 'tg-10-roadmap',
  eyebrow: 'Government partnership & implementation roadmap',
  headline: 'Start with a *Hyderabad pilot*; scale statewide on evidence',
  asks: [
    { cat: 'proposal', title: `Hyderabad pilot (months 1–${tier2Launch - 1})`, detail: 'Build, integrate, launch; go/no-go at month 12.' },
    { cat: 'proposal', title: `Four cities (month ${tier2Launch})`, detail: 'Warangal, Karimnagar, Nizamabad, Khammam.' },
    { cat: 'proposal', title: `Wider integration (month ${ruralLaunch})`, detail: 'OPRS, MeeSeva, Metro common pass, other towns.' },
    { cat: 'proposal', title: 'Statewide operation', detail: `All ${E.depots.value} depots; annual performance review.` },
    { cat: 'confirm', title: 'Approvals & data sharing', detail: 'API access, revenue-share terms, reimbursement data.' },
  ],
  contact: [
    { label: 'Executive Lead', value: 'Lokesh · TransitOS Strategy' },
    { label: 'Platform Architecture', value: 'Saad · Systems Engineering' },
    { label: 'Email', value: 'leadership@transitos.in' },
    { label: 'Status', value: 'Proposal · December 2026' },
  ],
  notes: `Roadmap (month 1 = contract award). Phase 1 — Hyderabad pilot: discovery and API confirmation, core build, integrations with i-TIMS, MeeTicket, MeeSeva MeTicket, OPRS, GPS feeds and the payment gateway; pilot on selected Hyderabad routes measuring boarding time, adoption, pass sales and zero-fare records; TGSRTC go/no-go at month 12; Hyderabad go-live month 13. Phase 2 — Warangal, Karimnagar, Nizamabad and Khammam from month ${tier2Launch}. Phase 3 — wider TGSRTC integration from month ${ruralLaunch}: other towns and district services, OPRS reservations, the bus–Metro common pass with HMRL, and AbhiBus distribution if terms are agreed. Phase 4 — statewide operation across all ${E.depots.value} depots with an annual review of the revenue share and O&M cost. Approvals and data sharing requested: (1) documented API and data access from TGSRTC IT, MeeSeva (ESD/ITE&C) and HMRL; (2) agreement on the 25% gross advertising share and the ad-content policy; (3) confirmation of open inputs — Hyderabad ridership, pass subscribers and revenue, smartphone access, i-TIMS QR capability, Mahalakshmi reimbursement received and outstanding, audited accounts; (4) fare approval for any new pass product. Expected outcome (base forecast, Year 5): ${cr(y5(b.adGross), 2)} advertising, of which ${cr(y5(b.tgAdShare), 2)} to TGSRTC, plus ${cr(y5(b.tgPassNet), 2)} net new pass revenue; ranges and the TGSRTC net position are on slides 8 and 9.`,
})

export const telanganaSections: Section[] = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10]
