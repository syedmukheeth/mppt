import type { Section } from '../types'
import { cr, crRange, crSigned, inr, lakhs, pct } from '../format'
import { ASSUMPTIONS, SCN, SRC, YEARS, YEAR_LABELS, base, model, passPricing, peakScenarios, sensitivity, total } from '../model'

const y = YEARS - 1
const o = base.operator
const pp = Object.fromEntries(passPricing.map((p) => [p.key, p])) as Record<string, (typeof passPricing)[number]>
const peak = Object.fromEntries(peakScenarios.map((p) => [p.city, p])) as Record<string, (typeof peakScenarios)[number]>
const trio = (f: (p: (typeof peakScenarios)[number]) => number) => `${cr(f(peak.Hyderabad))} · ${cr(f(peak.Bengaluru))} · ${cr(f(peak.Chennai))}`
const yr = (s: number[]) => s.map((v) => crSigned(v))
const pctRow = (s: number[]) => s.map((v) => pct(v, 0))

const q06: Section = {
  id: 'q06',
  num: '06',
  title: 'Revenue model',
  question:
    'What are the different sources of revenue for the application? How much can we potentially earn through government contracts, advertisements and other services?',
  slides: [
    {
      kind: 'cards',
      id: 'q06-streams',
      headline: 'Four main streams — *advertising and passes* lead the growth',
      intro: 'Who receives each stream matters: passes are RTC fare revenue, contracts and licences pay the operator, and advertising is shared 75 : 25.',
      sources: [SRC.adMarket, SRC.kaDigital],
      columns: 4,
      cards: [
        {
          icon: 'megaphone',
          tag: 'Operator 75% · Dept 25%',
          title: 'Advertising & sponsorship',
          body: 'Ticket banners, local offers, sponsorships. Metro cities earn most.',
          value: cr(base.adGross[y]),
          valueLabel: `Year 5, range ${crRange(model.cons.adGross[y], model.opt.adGross[y])}`,
          accent: 'marigold',
          draft: true,
        },
        {
          icon: 'ticket',
          tag: 'RTC fare revenue',
          title: 'Weekly, monthly & annual passes',
          body: 'Bought in-app, paid upfront. Only genuinely new revenue is counted.',
          value: cr(base.passIncr[y]),
          valueLabel: `new revenue, Year 5 · ${cr(base.passGross[y], 0)} sold digitally`,
          accent: 'rose',
          draft: true,
        },
        {
          icon: 'landmark',
          tag: 'Operator · one-time',
          title: 'Implementation contracts',
          body: 'AP core build, then onboarding for TG, KA and TN.',
          value: cr(total(o.rev.implementation), 1),
          valueLabel: 'four states, Years 1–3',
          draft: true,
        },
        {
          icon: 'wrench',
          tag: 'Operator · yearly',
          title: 'State platform licences',
          body: 'Fixed per state; includes maintenance, hosting and support.',
          value: cr(o.rev.licence[y]),
          valueLabel: 'Year 5, all four states live',
          accent: 'teal',
          draft: true,
        },
      ],
      notes: `How to read the streams. The operator (platform company) earns implementation fees, licences, optional modules and 75% of advertising. The transport department earns 25% of advertising and keeps all pass revenue, which is RTC fare revenue. The ${cr(base.passGross[y], 0)} of passes sold digitally in Year 5 is not new money: most of it would have been sold at counters anyway. We count only ${pct(SCN.passIncremental[1], 0)} (base) as genuinely new, from new or retained riders. Optional modules (${cr(total(o.rev.modules))} over five years, base) are a minor fifth stream. Peak-hour pricing is a scenario only and never added to totals. No tobacco, alcohol or gambling revenue appears anywhere.`,
    },
    {
      kind: 'table',
      id: 'q06-passes',
      headline: `Passes: *${cr(base.passIncr[y])} a year* of new RTC revenue by Year 5`,
      intro: 'Monthly passes stay at today’s approved prices. Weekly and annual passes are new proposals built from them, and need fare approval.',
      sources: [SRC.apPassTariff, SRC.tgPass, SRC.kaPass, SRC.tnPass],
      columns: ['Pass', 'Who it serves', 'Price: AP · TG · KA · TN', 'Saving for the commuter', 'For the RTC'],
      widths: [0.8, 1.5, 1.5, 1.4, 1.5],
      rows: [
        {
          cells: ['Weekly', 'Short-term workers, visitors, new users trying the bus', `₹${pp.ap.weekly} · ₹${pp.tg.weekly} · ₹${pp.ka.weekly} · ₹${pp.tn.weekly}`, 'Cheaper than daily tickets for 5+ trips a week', 'Converts occasional riders'],
          draft: true,
        },
        {
          cells: ['Monthly', 'Daily commuters, students (concession rules unchanged)', `₹${inr(pp.ap.monthly)} · ₹${inr(pp.tg.monthly)} · ₹${inr(pp.ka.monthly)} · ₹${inr(pp.tn.monthly)}`, 'Existing approved price; no counter queue', 'Paid on day 1 of the month'],
          highlight: true,
          source: SRC.tgPass,
        },
        {
          cells: ['Annual', 'Regular commuters, employers buying for staff', `₹${inr(pp.ap.annual)} · ₹${inr(pp.tg.annual)} · ₹${inr(pp.ka.annual)} · ₹${inr(pp.tn.annual)}`, `${pct(pp.ap.annualSaving, 0)} off 12 monthly passes (2 months free)`, 'A year of cash upfront; strong retention'],
          draft: true,
        },
      ],
      footnote: `Weekly = ${ASSUMPTIONS.passWeeklyFactor.value * 100}% of monthly (${pct(pp.ap.weeklyPremium, 0)} dearer per day than monthly); annual = ${ASSUMPTIONS.passAnnualFactor.value} × monthly. Base case: ${pct(SCN.passUptake[1], 0)} of paying app users hold a pass; ${pct(SCN.passIncremental[1], 0)} of that revenue is new.`,
      notes: `Reference monthly passes (existing, approved): AP Vijayawada/Visakhapatnam city ordinary ₹1,010 (APSRTC tariff of 2022, to be confirmed against today's rates); Hyderabad ordinary ₹1,400 (June 2025 revision; one report says ₹1,300); BMTC ₹1,200 (January 2025; a later report of ₹1,500 was clarified by BMTC as a wider-area pass); MTC Gold ₹1,000 (also ₹2,000 Diamond incl. AC). We do not change any approved fare. Telangana already sells a ₹600 digital weekly pass through MeeTicket (Oct 2026), so the TG weekly figure is that existing pass, not a proposal. Elsewhere the weekly and annual passes are derived from the monthly pass and need the state’s fare notification. Pricing method: a monthly pass replaces about 48 single trips (2 a day × 24 working days), so it already gives the regular commuter a large discount; the annual pass adds two free months to reward commitment; the weekly pass is priced above the monthly per-day rate so it does not cannibalise monthly sales. Revenue model: app pass holders = monthly app users × share not travelling free × ${pct(SCN.passUptake[1], 0)} uptake (base; ${pct(SCN.passUptake[0], 0)}–${pct(SCN.passUptake[2], 0)} range). In Year 5 that is ${lakhs(base.passHolders[y])} pass holders buying ${cr(base.passGross[y], 0)} a year digitally, of which ${cr(base.passIncr[y])} is counted as new. Annual passes also improve cash flow, because a year's fare arrives upfront.`,
    },
    {
      kind: 'table',
      id: 'q06-peak',
      headline: 'Peak-hour pricing: *approved differentials, not surge pricing*',
      intro: 'Any fare change needs a state notification (Motor Vehicles Act, s.67). Hypothetical figures, excluded from all totals.',
      sources: [SRC.mvAct, SRC.tgCity, SRC.kaBmtc, SRC.tnMtc],
      columns: ['Option', 'How it works', 'Hyderabad · Bengaluru · Chennai (₹/yr)', 'Feasibility'],
      widths: [1.3, 2.1, 1.6, 1.4],
      rows: [
        { cells: ['A. Off-peak digital incentive', `₹${ASSUMPTIONS.offPeakDiscountInr.value} off paid off-peak app trips to spread crowding`, `−(${trio((p) => p.incentiveCostCr)})`, 'High: a promotion, easy to approve'], draft: true },
        { cells: ['B. Approved peak differential', `₹${ASSUMPTIONS.peakPremiumInr.value} extra on paid peak trips, notified by the state`, trio((p) => p.premiumCr), 'Medium: needs fare notification'], draft: true },
        { cells: ['A + B together', 'Revenue-raising, crowd-spreading package', trio((p) => p.netCr), 'Medium: politically easier as a pair'], highlight: true, draft: true },
        { cells: ['Premium optional services', 'More AC / express buses at already-approved premium fares', 'Depends on fleet added', 'High: no change to ordinary fares'] },
      ],
      notes: `Unrestricted surge pricing (fares moving with demand in real time) is not recommended and not modelled: bus travel is an essential service. Assumptions: ${pct(ASSUMPTIONS.peakShare.value, 0)} of paid metro trips are in peaks, ${pct(ASSUMPTIONS.peakElasticity.value, 0)} of peak riders lost to option B, ${ASSUMPTIONS.fareDaysPerYear.value} days a year; free-travel passengers are unaffected. Separating proposal from policy: today’s authorised fares are flat by service type in all four states. Nothing on this slide is in force or in our revenue totals. Option B adds ₹2 to a paid peak trip in the three metro cities; women travelling free are unaffected. Paid peak trips per day: Hyderabad ${inr(peak.Hyderabad.peakTripsDaily)}, Bengaluru ${inr(peak.Bengaluru.peakTripsDaily)}, Chennai ${inr(peak.Chennai.peakTripsDaily)}. Pairing it with an off-peak incentive (option A) makes the package about spreading crowding, which is easier to defend publicly. All revenue here would belong to the RTC, not the platform operator. Our recommendation: pilot option A first (it needs no fare change), and consider B only after a public consultation.`,
    },
    {
      kind: 'chart',
      id: 'q06-projection',
      headline: `Operator revenue grows to *${cr(o.revenue[y])} a year* by Year 5`,
      intro: 'Base case. AP live from Year 2; Telangana and Karnataka Year 3; Tamil Nadu Year 4.',
      sources: [SRC.v1Model],
      chart: {
        type: 'stacked-bar',
        unit: '₹ Cr per year',
        draft: true,
        categories: YEAR_LABELS,
        series: [
          { name: 'Implementation contracts', accent: 'marigold', values: o.rev.implementation },
          { name: 'State licences', accent: 'teal', values: o.rev.licence },
          { name: 'Advertising (operator 75%)', accent: 'sky', values: o.rev.adOperator },
          { name: 'Optional modules', accent: 'rose', values: o.rev.modules },
        ],
      },
      takeaways: [
        { value: cr(total(o.revenue, 3)), label: 'three-year operator revenue', sub: `Five-year ${cr(total(o.revenue), 0)}`, accent: 'marigold', draft: true },
        { value: cr(total(o.operatingProfit), 0), label: 'five-year operating profit (pre-tax)', sub: `Conservative ${cr(total(model.cons.operator.operatingProfit), 0)} · optimistic ${cr(total(model.opt.operator.operatingProfit), 0)}`, accent: 'teal', draft: true },
        { value: pct(o.rev.adOperator[y] / o.revenue[y], 0), label: 'of Year-5 revenue from advertising', sub: 'Licences remain the stable base', draft: true },
      ],
      notes: `Year by year (base, ₹ Cr): ${o.revenue.map((v, i) => `Y${i + 1} ${cr(v)}`).join(', ')}. Implementation fees fall away after Year 3; licences and advertising carry the business from then on. The advertising line is the operator's 75% share only. The department's 25% is on the government slides, so nothing is counted twice.`,
    },
    {
      kind: 'table',
      id: 'q06-pnl',
      headline: `Operator margin *${pct(o.operatingMargin[y], 0)} by Year 5*; profitable every base-case year`,
      intro: 'Platform operator, base case, ₹ crore, before tax and excluding GST.',
      sources: [SRC.v1Model],
      columns: ['Line', ...YEAR_LABELS, '5-year'],
      widths: [1.6, 0.8, 0.8, 0.8, 0.8, 0.8, 0.9],
      rows: [
        { cells: ['Revenue', ...yr(o.revenue), cr(total(o.revenue), 0)], draft: true },
        { cells: ['Direct costs', ...yr(o.directCost.map((v) => -v)), crSigned(-total(o.directCost), 0)], draft: true },
        { cells: ['Gross margin', ...pctRow(o.grossMargin), pct(total(o.grossProfit) / total(o.revenue), 0)], draft: true },
        { cells: ['Operating expenses', ...yr(o.opexTotal.map((v) => -v)), crSigned(-total(o.opexTotal), 0)], draft: true },
        { cells: ['Operating profit', ...yr(o.operatingProfit), crSigned(total(o.operatingProfit), 0)], highlight: true, draft: true },
        { cells: ['Operating margin', ...pctRow(o.operatingMargin), pct(total(o.operatingProfit) / total(o.revenue), 0)], draft: true },
      ],
      footnote: `Break-even: Year ${o.breakEvenYear} (the AP implementation fee exceeds build cost). Conservative case dips to ${crSigned(model.cons.operator.operatingProfit[1], 2)} in Year 2.`,
      notes: `Margins are high in Years 4–5 because licences are priced at cost plus 20% and advertising has little extra cost. That is the operator’s reward for carrying the build risk, the shared core and ad-sales risk. The department can negotiate the licence margin. Year 2 is the thinnest year: the shared maintenance team and security start once AP goes live, before other states pay licences. In the conservative case Year 2 is slightly loss-making (${crSigned(model.cons.operator.operatingProfit[1], 2)}). Direct costs = onboarding delivery, cloud, maps, SMS, GPS telemetry, ad-sales commission and module delivery. Operating expenses = shared maintenance team, upgrades reserve, security, compliance, marketing and state helpdesks.`,
    },
    {
      kind: 'table',
      id: 'q06-scenarios',
      headline: 'Five-year results across scenarios: *adoption decides the outcome*',
      intro: 'Same contract prices in every scenario; adoption, ad yield and pass uptake change.',
      sources: [SRC.v1Model],
      columns: ['Measure (₹ crore)', 'Conservative', 'Base case', 'Optimistic'],
      widths: [2.2, 1, 1, 1],
      rows: [
        { cells: ['Operator revenue, 3 years', ...(['cons', 'base', 'opt'] as const).map((s) => cr(total(model[s].operator.revenue, 3)))], draft: true },
        { cells: ['Operator revenue, 5 years', ...(['cons', 'base', 'opt'] as const).map((s) => cr(total(model[s].operator.revenue), 0))], draft: true },
        { cells: ['Gross advertising, 5 years', ...(['cons', 'base', 'opt'] as const).map((s) => cr(total(model[s].adGross)))], draft: true },
        { cells: ['Government net, 5 years', ...(['cons', 'base', 'opt'] as const).map((s) => crSigned(total(model[s].government.net), 0))], draft: true },
        { cells: ['Programme surplus, 5 years', ...(['cons', 'base', 'opt'] as const).map((s) => crSigned(total(model[s].programme.surplus), 0))], highlight: true, draft: true },
        { cells: ['Year app users pass 4.2 million', ...(['cons', 'base', 'opt'] as const).map((s) => (model[s].mauCrossesQ7Year ? `Year ${model[s].mauCrossesQ7Year}` : 'Not within 5 years'))], draft: true },
      ],
      footnote: 'Programme surplus = operator profit + government net (fees cancel). Excludes savings from better-verified free-travel claims and time saved.',
      notes: `Sensitivity on the base Year-5 programme surplus (${crSigned(base.programme.surplus[y])}): ${sensitivity.map((s) => `${s.name}: ${crSigned(s.programmeLo)} to ${crSigned(s.programmeHi)}`).join('; ')}. Pass uptake and adoption move the result most; cloud and team costs matter less. One counter-intuitive result: higher adoption slightly reduces the operator's own Year-5 profit (operator ${crSigned(sensitivity[0].operatorLo)} at −25% vs ${crSigned(sensitivity[0].operatorHi)} at +25%), because a fixed licence does not grow with users while cloud cost does. That is why the licence is re-based at the 3-year renewal.`,
    },
  ],
}

export default q06
