import type { QuestionId, SlideSpec } from '../types'
import {
  COMMERCIAL_SCENARIOS,
  DERIVED_OPERATIONS,
  INVESTMENT_TOTALS,
  SCENARIO_LIST,
  SOURCE_INPUTS,
  TGSRTC_FINANCE,
  TGSRTC_GAIN,
  fmtInrGrouped,
  fmtNum,
} from './blueprintModel'

/*
 * The 12 slide Government of Telangana and TGSRTC deck (HANDOVER.md v4, sections 3, 4 and 10).
 * Same 12 kinds in the order scripts/audit-telangana-12.ts checks. Content is data, layout is code.
 * Every figure is computed in blueprintModel.ts and only formatted here.
 * Copy rules: no em or en dashes, the headline states the answer, ranges read "₹35 to 55 lakh".
 * Open decisions (HANDOVER.md section 12) follow the handover defaults:
 *   A. Q4 is answered on slide 11 and Q9 on slide 10.
 *   B. The Mahalakshmi sensitivity is never inside a total (TGSRTC_GAIN), and is hatched.
 *   C. Running costs missing from the Blueprint are shown as "Requires confirmation".
 *   D. Credited stock photo until the team supplies Hyderabad photos.
 */

const cons = COMMERCIAL_SCENARIOS.conservative
const mod = COMMERCIAL_SCENARIOS.moderate
const agg = COMMERCIAL_SCENARIOS.aggressive
const g = TGSRTC_GAIN
const pb = SOURCE_INPUTS.pilotBreakdownLakh
const sw = SOURCE_INPUTS.statewideYear1BreakdownCr

const pct = (r: number) => `${Math.round(r * 100)}%`
const whole = (n: number) => Math.round(n)
const lakh = (n: number) => fmtNum(n / 1e5)
const days = SOURCE_INPUTS.pilotDurationDays
const shareRange = `${Math.round(SOURCE_INPUTS.minTgsrtcRevenueShare * 100)} to ${pct(SOURCE_INPUTS.maxTgsrtcRevenueShare)}`
const pilotBudget = `₹${INVESTMENT_TOTALS.pilotMinLakh} to ${INVESTMENT_TOTALS.pilotMaxLakh} lakh`
const paise = (inr: number) => `${Math.round(inr * 100)} paise`
const surplusPct = (TGSRTC_FINANCE.impliedOperatingSurplusCr / TGSRTC_FINANCE.annualRevenueCr) * 100
const expenditurePct = (TGSRTC_FINANCE.annualExpenditureCr / TGSRTC_FINANCE.annualRevenueCr) * 100

/** The client's ten questions in Telangana wording (docs/brief/client-questions.md). */
const QUESTIONS: Record<QuestionId, string> = {
  Q1: 'How will Transit serve children, students, adults and women?',
  Q2: 'How does the partnership work, and who pays for what?',
  Q3: 'What advertising can run, and what can it realistically earn?',
  Q4: 'How does it handle millions of journeys, thousands of buses and every depot?',
  Q5: 'How does it expand from Hyderabad across Telangana?',
  Q6: 'What are the revenue sources, and how much can they earn?',
  Q7: 'How does the government gain, through revenue and savings?',
  Q8: 'What does it cost to build and run: servers, maintenance, security, salaries, upgrades?',
  Q9: 'How are drivers, conductors, routes, timings and eligibility verified and kept current?',
  Q10: 'What are the timeline, the funding and the approvals needed?',
}

const slides: SlideSpec[] = [
  /* 01 Cover */
  {
    kind: 'tg-cover',
    id: 'slide-01-cover',
    footer: 'Transit · Proposal to TGSRTC',
    answers: [],
    source: 'Source: TGSRTC Digital Transformation and Non-Fare Revenue Blueprint',
    title: 'Transit',
    line: 'Digital tickets, verified Mahalakshmi travel and advertising income for TGSRTC buses across Telangana.',
    facts: [
      { value: fmtInrGrouped(SOURCE_INPUTS.buses), label: 'TGSRTC buses the system is built for' },
      { value: `${days}`, unit: 'days', label: 'Hyderabad pilot, then a State decision' },
      { value: '₹0', label: 'Target upfront State capital, subject to funding confirmation', highlight: true },
    ],
    meta: ['Prepared for the Government of Telangana and TGSRTC', 'December 2026', 'Proposal v4'],
    image: '/images/cover.webp',
    imageAlt: 'A TGSRTC city bus on a Hyderabad street',
    imageCredit: 'Photo: Kavali Chandrakanth KCK, Wikimedia Commons, CC BY-SA 4.0',
    notes: {
      explain:
        'Introduce Transit as a digital ticketing and verification layer on the buses, routes and depots TGSRTC already runs. It is a proposal for a pilot, not a request to buy a system.',
      numbers: `TGSRTC runs ${fmtInrGrouped(SOURCE_INPUTS.buses)} buses on ${fmtInrGrouped(SOURCE_INPUTS.routes)} routes from ${SOURCE_INPUTS.depots} depots. The pilot runs ${days} days in Hyderabad. The target is ₹0 of upfront State capital, because the pilot is meant to be paid by CSR and external partners; that is subject to funding confirmation.`,
      matters:
        'Officials see from the first slide that fares do not change, Mahalakshmi stays free, and the State is not asked for capital.',
      transition: 'Here are the ten questions you asked, and where each one is answered.',
    },
  },

  /* 02 The 10 questions (all) */
  {
    kind: 'tg-agenda',
    id: 'slide-02-agenda',
    footer: 'The 10 questions',
    answers: [],
    source: 'Questions from the client brief, worded for Telangana.',
    headline: 'Each of your ten questions is answered on a named slide',
    columns: ['Q', 'Your question', 'Answered on'],
    rows: (Object.keys(QUESTIONS) as QuestionId[]).map((q) => ({ q, question: QUESTIONS[q], slides: [] })),
    note: 'The deck runs in story order: who it serves, what it earns, what it costs, how it runs, then the decision.',
    notes: {
      explain:
        'This table replaces an agenda. Officials can tick off every question as we go. The order is who and where first, then money, then cost and the pilot, because the money only makes sense once the service is clear.',
      numbers: 'No figures on this slide. Each number appears once, on the slide shown.',
      matters: 'It shows the brief has been answered in full, including scalability (slide 11) and data verification (slide 10).',
      transition: 'First, who uses Transit.',
    },
  },

  /* 03 Who it serves (Q1) */
  {
    kind: 'tg-audiences',
    id: 'slide-03-audiences',
    footer: 'Q1 · Target users',
    answers: ['Q1'],
    source: 'Phone screens are illustrative designs. Features are validated in the pilot.',
    headline: 'Children, students, adults and women each get a ticket that fits how they travel',
    riders: [
      {
        group: 'children',
        name: 'Children',
        benefit: 'A parent books on WhatsApp and gets a message when the child boards.',
        screen: {
          kind: 'whatsapp',
          titleTe: 'వాట్సాప్ టికెట్',
          title: 'WhatsApp ticket',
          request: 'Child ticket, Uppal to Habsiguda',
          reply: 'Ticket ready. We will message you when your child boards.',
          fareLabel: 'Child fare, paid by UPI',
        },
      },
      {
        group: 'students',
        name: 'Students',
        benefit: 'Renew a concession pass online instead of queuing at a pass counter.',
        screen: {
          kind: 'pass',
          titleTe: 'విద్యార్థి బస్ పాస్',
          title: 'Student route pass',
          route: '10H',
          fromTo: 'Kondapur to Secunderabad',
          validity: 'Valid to 31 January 2027',
        },
      },
      {
        group: 'adults',
        name: 'Adults',
        benefit: 'Pay by UPI and board with a QR code. No change needed.',
        screen: {
          kind: 'ticket',
          titleTe: 'టికెట్',
          title: 'QR ticket',
          route: '218',
          fromTo: 'Koti to Patancheru',
          fareLabel: 'Paid by UPI',
        },
      },
      {
        group: 'women',
        name: 'Women',
        benefit: 'Free Mahalakshmi travel, verified once and shown at every boarding.',
        screen: {
          kind: 'mahalakshmi',
          titleTe: 'మహాలక్ష్మి ఉచిత ప్రయాణం',
          title: 'Zero fare pass',
          route: '5K',
          fromTo: 'Secunderabad to Mehdipatnam',
          fareLabel: '₹0',
        },
      },
    ],
    note: 'No smartphone? A smart card or a conductor issued ticket works the same way.',
    notes: {
      explain:
        'Walk left to right. Children travel on a ticket a parent books on WhatsApp, with a boarding message. Students renew concession passes online. Adults pay by UPI and show a QR. Women show the Mahalakshmi zero fare pass, verified once at enrolment.',
      numbers:
        'No figures on this slide. Route numbers are shown only to make the screens readable; these are designs, not a live product.',
      matters:
        'One system serves every group, in Telugu and English. Nobody is excluded for not having a smartphone: smart cards and conductor issued tickets stay. Live tracking and safety alerts are proposed features, tested in the pilot.',
      transition: 'Before the new income, where TGSRTC stands today.',
    },
  },

  /* 04 TGSRTC today (Q7) */
  {
    kind: 'tg-financial-position',
    id: 'slide-04-financial-position',
    footer: 'Q7 · TGSRTC today',
    answers: ['Q7'],
    source: 'Source: Blueprint PDF pp. 2 and 4, FY 2026-27 estimates. Requires confirmation from TGSRTC.',
    headline: `TGSRTC expects revenue to cover costs in 2026-27, with an implied surplus of ${surplusPct.toFixed(1)}%`,
    bars: [
      {
        label: 'Operating revenue',
        value: fmtNum(TGSRTC_FINANCE.annualRevenueCr),
        numeric: TGSRTC_FINANCE.annualRevenueCr,
        note: 'FY 2026-27 estimate',
      },
      {
        label: 'Operating expenditure',
        value: fmtNum(TGSRTC_FINANCE.annualExpenditureCr),
        numeric: TGSRTC_FINANCE.annualExpenditureCr,
        note: `${expenditurePct.toFixed(1)}% of revenue`,
      },
    ],
    gap: {
      label: 'Implied operating surplus',
      value: fmtNum(TGSRTC_FINANCE.impliedOperatingSurplusCr),
      note: 'Revenue minus expenditure',
    },
    axisMax: 10000,
    axisStep: 2000,
    axisLabel: '₹ Cr a year',
    side: {
      title: 'What Transit changes',
      lines: [
        'Transit asks TGSRTC for no capital and charges it no fees.',
        'It adds an income line that does not touch fares, and a scanned record of every ticket.',
        `The reported FY 2025-26 surplus was ₹${fmtNum(SOURCE_INPUTS.reportedFy2526SurplusCr)} Cr. The bars are 2026-27 estimates.`,
      ],
      pointer: 'What TGSRTC gains is on slide 8.',
    },
    notes: {
      explain:
        'Two bars on one axis: revenue and expenditure. The gap between them is the implied surplus. This is context only; what Transit adds is on slide 8, kept apart so the baseline is not mixed with estimates.',
      numbers: `FY 2026-27 estimates in the Blueprint: ₹${fmtNum(TGSRTC_FINANCE.annualRevenueCr)} Cr operating revenue, ₹${fmtNum(TGSRTC_FINANCE.annualExpenditureCr)} Cr operating expenditure (${expenditurePct.toFixed(1)}% of revenue), implied surplus ₹${fmtNum(TGSRTC_FINANCE.impliedOperatingSurplusCr)} Cr (${surplusPct.toFixed(1)}%). This is distinct from the reported FY 2025-26 surplus of ₹${fmtNum(SOURCE_INPUTS.reportedFy2526SurplusCr)} Cr. The Blueprint's daily revenue figure does not reconcile with its annual estimate, so the annual estimates are used.`,
      matters:
        'Finance officials get an honest baseline before any new figure. Transit is not presented as a rescue; it adds income and evidence to an operation that already covers its costs on these estimates.',
      transition: 'Now, how a digital ticket earns money.',
    },
  },

  /* 05 How a ticket earns (Q3) */
  {
    kind: 'tg-ad-funnel',
    id: 'slide-05-ad-funnel',
    footer: 'Q3 · Advertising revenue',
    answers: ['Q3'],
    source: 'Ad views are inventory capacity, not sold impressions. Journeys are not unique users.',
    headline: 'Advertisers pay for a slot on each digital ticket, so revenue grows without raising fares',
    steps: [
      { value: lakh(SOURCE_INPUTS.dailyPassengerJourneys), unit: 'lakh a day', label: 'Passenger journeys today', widthPct: 100 },
      {
        value: fmtNum(DERIVED_OPERATIONS.dailyDigitalSessionsLakh),
        unit: 'lakh a day',
        label: `Digital tickets at ${pct(SOURCE_INPUTS.digitalAdoption)} adoption`,
        widthPct: (DERIVED_OPERATIONS.dailyDigitalSessions / SOURCE_INPUTS.dailyPassengerJourneys) * 100,
        operator: `× ${pct(SOURCE_INPUTS.digitalAdoption)}`,
      },
      {
        value: fmtNum(DERIVED_OPERATIONS.dailyImpressionsLakh),
        unit: 'lakh a day',
        label: `Ad views, ${SOURCE_INPUTS.impressionsPerTicket} per digital ticket`,
        widthPct: (DERIVED_OPERATIONS.dailyImpressions / SOURCE_INPUTS.dailyPassengerJourneys) * 100,
        operator: `× ${SOURCE_INPUTS.impressionsPerTicket}`,
      },
      {
        value: fmtNum(DERIVED_OPERATIONS.monthlyImpressionsCr),
        unit: 'crore a month',
        label: 'Ad views available to sell each month',
        widthPct: 0,
        highlight: true,
        operator: `× ${SOURCE_INPUTS.monthlyDays} days`,
      },
    ],
    scaleNote: 'Bars are to scale against daily journeys.',
    adSlot: {
      sponsor: 'Sponsored · Kukatpally',
      offer: 'Health check offer at a clinic near this stop',
      place: 'The ad sits below the QR and never covers it.',
    },
    allowed: 'Local shops, clinics, colleges, retail and government campaigns',
    notAllowed: 'Alcohol, tobacco, betting, political or predatory lending ads',
    policyNote: 'TGSRTC approves every advertiser and category in writing.',
    notes: {
      explain:
        'Revenue comes from advertisers, not passengers. Show where the ad sits on the ticket, then walk the bars: journeys, digital tickets, ad views a day, ad views a month.',
      numbers: `${lakh(SOURCE_INPUTS.dailyPassengerJourneys)} lakh journeys × ${pct(SOURCE_INPUTS.digitalAdoption)} = ${DERIVED_OPERATIONS.dailyDigitalSessionsLakh.toFixed(3)} lakh digital tickets a day (${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)}). × ${SOURCE_INPUTS.impressionsPerTicket} views (booking, active ticket, inspection) = ${DERIVED_OPERATIONS.dailyImpressionsLakh.toFixed(3)} lakh ad views a day. × ${SOURCE_INPUTS.monthlyDays} days = ${DERIVED_OPERATIONS.monthlyImpressionsCr.toFixed(4)} crore a month. That is capacity; how much sells depends on advertiser demand and fill rate.`,
      matters:
        'Fares do not change and no passenger pays for the ad. TGSRTC keeps a written veto over every advertiser and category.',
      transition: 'What is that inventory worth in rupees a year?',
    },
  },

  /* 06 What it earns a year (Q6, Q3) */
  {
    kind: 'tg-revenue-projections',
    id: 'slide-06-revenue-projections',
    footer: 'Q6, Q3 · Revenue projections',
    answers: ['Q6', 'Q3'],
    source: 'Gross revenue before partner costs and tax. Yields are presentation assumptions, validated in the pilot.',
    headline: `At ${paise(cons.yieldInr)} a ticket, Transit earns ₹${fmtNum(cons.annualCrExact)} Cr a year`,
    columns: SCENARIO_LIST.map((sc) => ({
      key: sc.key,
      yieldLabel: sc.yieldLabel,
      scenario: sc.label,
      annualCr: sc.annualCrExact,
      annualText: fmtNum(sc.annualCrExact),
      tag: sc.key === 'conservative' ? 'The figure to plan on' : 'Upside, if advertisers pay more',
      highlight: sc.key === 'conservative',
    })),
    yMax: 75,
    yStep: 25,
    yLabel: '₹ Cr a year',
    xLabel: 'Revenue per digital ticket, paid by advertisers',
    formula: 'Digital tickets a day × revenue per ticket × 365',
    sideTitle: 'How to read it',
    points: [
      'Passengers never pay this. Advertisers do.',
      'Only the rate changes, so the columns grow 1 : 2 : 4.',
      'This is gross revenue, before the partner’s costs and tax.',
      'The pilot measures the real rate before any statewide terms.',
    ],
    notes: {
      explain:
        'One chart: annual revenue at three rates per digital ticket. Plan on the lowest; the other two are upside if advertisers pay more.',
      numbers: `Exact math on ${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} digital tickets a day (${fmtInrGrouped(DERIVED_OPERATIONS.annualDigitalSessions)} a year). ${paise(cons.yieldInr)}: ₹${fmtNum(cons.dailyLakhExact)} lakh a day, ₹${fmtNum(cons.monthlyCrExact)} Cr a month, ₹${fmtNum(cons.annualCrExact)} Cr a year. ${paise(mod.yieldInr)}: ₹${fmtNum(mod.dailyLakhExact)} lakh a day, ₹${fmtNum(mod.monthlyCrExact)} Cr a month, ₹${fmtNum(mod.annualCrExact)} Cr a year. ₹1: ₹${fmtNum(agg.dailyLakhExact)} lakh a day, ₹${fmtNum(agg.monthlyCrExact)} Cr a month, ₹${fmtNum(agg.annualCrExact)} Cr a year. These rates replace the Blueprint's earlier yield assumptions.`,
      matters:
        'Statewide figures are not pilot receipts: the pilot covers about 200 buses. Commuters are never charged 25 paise, 50 paise or ₹1; advertisers pay.',
      transition: 'Where does that per ticket rate come from? Six channels.',
    },
  },

  /* 07 Other revenue sources (Q6, Q2) */
  {
    kind: 'tg-revenue-channels',
    id: 'slide-07-revenue-channels',
    footer: 'Q6, Q2 · Revenue sources',
    answers: ['Q6', 'Q2'],
    source: 'Source: Blueprint PDF p. 4. Channels are not priced separately.',
    headline: 'Six channels earn the per ticket rate, and none of them charges the passenger',
    columns: ['Channel', 'Who pays', 'How it is measured', 'Status'],
    rows: [
      { channel: 'Hyperlocal ads', icon: 'store', payer: 'Nearby clinics, shops and colleges', measure: 'Ad views and taps on the ticket', status: 'Measured in the pilot' },
      { channel: 'Sponsored offers', icon: 'sparkles', payer: 'Brands and local partners', measure: 'Coupons redeemed, opt in only', status: 'Measured in the pilot' },
      { channel: 'Women and SHG marketplace', icon: 'shoppingBag', payer: 'Women enterprises and Self Help Groups', measure: 'Listings and orders', status: 'Requires confirmation from TGSRTC', unconfirmed: true },
      { channel: 'Last mile and intercity links', icon: 'route', payer: 'Feeder operators and TGSRTC intercity services', measure: 'Bookings referred from a ticket', status: 'Requires confirmation from TGSRTC', unconfirmed: true },
      { channel: 'Corporate and campus passes', icon: 'building', payer: 'Employers and universities', measure: 'Passes bought in bulk', status: 'Measured in the pilot' },
      { channel: 'WhatsApp and Telugu audio', icon: 'message', payer: 'Sponsors, with passenger consent', measure: 'Consented messages and aired spots', status: 'Needs TGSRTC policy approval', unconfirmed: true },
    ],
    note: 'These channels make up the per ticket rate on slide 6. They are not added on top of it.',
    notes: {
      explain:
        'Six ways advertisers and partners pay, from the Blueprint. Each row says who pays and how it is counted. The last column is honest about status: three need a TGSRTC policy decision before they can run.',
      numbers:
        'No totals per channel. The Blueprint gives indicative benchmarks, not firm figures: ₹15 to 150 per affiliate conversion and ₹3 to 8 per last mile referral. They sit inside the per ticket rate on slide 6, not on top of it.',
      matters:
        'TGSRTC controls every channel. WhatsApp messages need passenger consent, and Telugu audio spots need TGSRTC sign off and never interrupt bus announcements.',
      transition: 'How much of this reaches TGSRTC, and what else does it gain?',
    },
  },

  /* 08 What TGSRTC and the government gain (Q7, Q2) */
  {
    kind: 'tg-gov-benefits',
    id: 'slide-08-gov-benefits',
    footer: 'Q7, Q2 · Government benefits and partnership',
    answers: ['Q7', 'Q2'],
    source: 'Source: Blueprint PDF p. 4. Paper and fare figures are validated in the pilot. Proposed terms, subject to contract.',
    headline: `TGSRTC gains ₹${whole(g.shareAndPaperMinCr)} to ${whole(g.shareAndPaperMaxCr)} Cr a year from its ad share and paper savings, plus ₹${g.fareMinCr} to ${g.fareMaxCr} Cr if fare collection improves`,
    steps: [
      { label: 'Ad revenue share', sub: `${shareRange} of gross ad revenue`, low: g.shareMinCr, high: g.shareMaxCr },
      { label: 'Paper ticket savings', sub: 'Fewer thermal paper rolls', low: g.paperMinCr, high: g.paperMaxCr },
      { label: 'Better paid fare collection', sub: 'Requires confirmation from TGSRTC', low: g.fareMinCr, high: g.fareMaxCr, unconfirmed: true },
    ],
    total: { label: 'Total a year', low: g.totalMinCr, high: g.totalMaxCr },
    yMax: 125,
    yStep: 25,
    yLabel: '₹ Cr a year',
    legend: 'Solid: low end. Light: up to the high end. Hatched: not yet validated.',
    termsLabel: 'Proposed partnership terms',
    terms: [
      'CSR and external partners fund the pilot; the partner pays for cloud and ad sales.',
      'TGSRTC keeps its passenger and ticket data and approves every ad.',
      `TGSRTC receives ${shareRange} of gross ad revenue, before partner costs.`,
    ],
    sensitivity: {
      tag: 'Illustrative sensitivity, not a measured saving',
      title: 'If verification removed avoidable Mahalakshmi spending',
      base: `On the ₹${fmtInrGrouped(SOURCE_INPUTS.mahalakshmiAnnualAllocationCr)} Cr annual allocation in the Blueprint. A State budget line, not TGSRTC income.`,
      bars: TGSRTC_FINANCE.subsidySensitivity.map((b) => ({ label: b.pctLabel, value: b.savingsCr, text: `₹${fmtNum(b.savingsCr)} Cr` })),
      never: 'Never added to the total.',
    },
    notes: {
      explain:
        'Left: what TGSRTC could gain each year, line by line, low end solid and high end lighter. The fare line is hatched because it is a Blueprint estimate the pilot must prove. Right, kept apart: a what-if on the Mahalakshmi allocation. It is not a saving and is never added in.',
      numbers: `Ad share: ${shareRange} of gross. The low end is 30% of the ${paise(cons.yieldInr)} case, ₹${fmtNum(g.shareMinCr)} Cr; the high end is 40% of the ₹1 case, ₹${fmtNum(g.shareMaxCr)} Cr (at ${paise(mod.yieldInr)}: ₹${fmtNum(mod.tgsrtcMinCrExact)} to ${fmtNum(mod.tgsrtcMaxCrExact)} Cr). Paper: ₹${fmtNum(g.paperMinCr)} to ${fmtNum(g.paperMaxCr)} Cr, from ${fmtNum(DERIVED_OPERATIONS.annualPassengerJourneysCr)} crore tickets a year × 30 to 50% digital × ₹0.08 to 0.12 a ticket (the Blueprint's ₹10 to 25 Cr includes unquantified logistics and waste). Fare collection: ₹${g.fareMinCr} to ${g.fareMaxCr} Cr, unvalidated. Total ₹${fmtNum(g.totalMinCr)} to ${fmtNum(g.totalMaxCr)} Cr. Mahalakshmi what-if, 1 to 8% of ₹${fmtInrGrouped(SOURCE_INPUTS.mahalakshmiAnnualAllocationCr)} Cr: ₹${fmtNum(TGSRTC_FINANCE.subsidySensitivity[0].savingsCr)} to ${fmtNum(TGSRTC_FINANCE.subsidySensitivity[3].savingsCr)} Cr. Budget in Brief 2026-27 lists a different allocation, which requires confirmation.`,
      matters:
        'Each line sits in a different ledger (commercial income, paper operating cost, farebox) and is audited separately in the pilot. The what-if belongs to the State budget, is not a claim of existing misuse, and Mahalakshmi passenger savings are not TGSRTC losses: the State reimburses those trips.',
      transition: 'What does it cost, and who pays?',
    },
  },

  /* 09 Cost and who pays (Q8, Q10) */
  {
    kind: 'tg-csr-investment',
    id: 'slide-09-csr-investment',
    footer: 'Q8, Q10 · Cost and funding',
    answers: ['Q8', 'Q10'],
    source: 'Source: Blueprint PDF p. 5. The Blueprint priced a 90 day pilot; the 60 day budget requires schedule review. No CSR sponsor is committed yet.',
    headline: `The pilot costs ${pilotBudget}, to be paid by CSR and external partners, not the State`,
    bars: [
      {
        label: `Pilot, ${days} days`,
        total: `₹${INVESTMENT_TOTALS.pilotMinLakh} to ${INVESTMENT_TOTALS.pilotMaxLakh}`,
        unit: 'lakh',
        min: INVESTMENT_TOTALS.pilotMinLakh,
        max: INVESTMENT_TOTALS.pilotMaxLakh,
        parts: [
          { label: 'App, WhatsApp and QR tickets', range: `₹${pb.appWhatsappQr[0]} to ${pb.appWhatsappQr[1]} lakh`, max: pb.appWhatsappQr[1] },
          { label: 'iTIMS link and dashboard', range: `₹${pb.itimsDashboard[0]} to ${pb.itimsDashboard[1]} lakh`, max: pb.itimsDashboard[1] },
          { label: 'Ad server, cloud and security audit', range: `₹${pb.adServerCloudSecurity[0]} to ${pb.adServerCloudSecurity[1]} lakh`, max: pb.adServerCloudSecurity[1] },
          { label: 'Onboarding and field support', range: `₹${pb.onboardingFieldSupport[0]} to ${pb.onboardingFieldSupport[1]} lakh`, max: pb.onboardingFieldSupport[1] },
        ],
      },
      {
        label: 'Statewide, year 1',
        total: `₹${fmtNum(INVESTMENT_TOTALS.statewideMinCr)} to ${fmtNum(INVESTMENT_TOTALS.statewideMaxCr)}`,
        unit: 'crore',
        min: INVESTMENT_TOTALS.statewideMinCr,
        max: INVESTMENT_TOTALS.statewideMaxCr,
        parts: [
          { label: 'Cloud servers and WhatsApp APIs', range: `₹${fmtNum(sw.cloudWhatsappApi[0])} to ${fmtNum(sw.cloudWhatsappApi[1])} Cr`, max: sw.cloudWhatsappApi[1] },
          { label: 'Regional ad sales', range: `₹${fmtNum(sw.regionalAdSales[0])} to ${fmtNum(sw.regionalAdSales[1])} Cr`, max: sw.regionalAdSales[1] },
          { label: 'Promotion and depot rollout', range: `₹${fmtNum(sw.promotionDepotSupport[0])} to ${fmtNum(sw.promotionDepotSupport[1])} Cr`, max: sw.promotionDepotSupport[1] },
        ],
      },
    ],
    unconfirmed: {
      label: 'Running costs after year 1',
      items: ['Annual maintenance', 'Team salaries', 'Upgrades'],
      status: 'Requires confirmation: not costed in the Blueprint',
    },
    govCapital: {
      value: '₹0',
      label: 'Target upfront State capital',
      condition: 'Subject to funding confirmation',
    },
    barNote: 'Each bar is drawn at its high end. The black line marks the low end.',
    csrNote:
      'CSR pays only for public benefit parts under Schedule VII. Ad servers and ad sales are paid privately, and no ad rights are given for CSR money.',
    notes: {
      explain:
        'Two bars: the pilot and the first statewide year, each split into what the money buys. On the right, the target of no upfront State capital. Below, the running costs the Blueprint does not cover yet, shown rather than left out.',
      numbers: `Pilot ${pilotBudget}: app, WhatsApp and QR ₹${pb.appWhatsappQr[0]} to ${pb.appWhatsappQr[1]} lakh; iTIMS link and dashboard ₹${pb.itimsDashboard[0]} to ${pb.itimsDashboard[1]} lakh; ad server, cloud and security ₹${pb.adServerCloudSecurity[0]} to ${pb.adServerCloudSecurity[1]} lakh; onboarding ₹${pb.onboardingFieldSupport[0]} to ${pb.onboardingFieldSupport[1]} lakh. Statewide year 1 ₹${fmtNum(INVESTMENT_TOTALS.statewideMinCr)} to ${fmtNum(INVESTMENT_TOTALS.statewideMaxCr)} Cr: cloud and APIs ₹${fmtNum(sw.cloudWhatsappApi[0])} to ${fmtNum(sw.cloudWhatsappApi[1])} Cr, ad sales ₹${fmtNum(sw.regionalAdSales[0])} to ${fmtNum(sw.regionalAdSales[1])} Cr, promotion and depot support ₹${fmtNum(sw.promotionDepotSupport[0])} to ${fmtNum(sw.promotionDepotSupport[1])} Cr. Statewide year 1 is indicative, unapproved and gated on the pilot. Maintenance, salaries and upgrades after year 1 are not in the Blueprint and need figures from the team.`,
      matters:
        'Keeping CSR money away from ad rights protects TGSRTC and any CSR donor under the Companies Act. The State is not asked for capital; that target holds only once funding is confirmed.',
      transition: 'Once funding and approvals are in place, here is the 60 day plan.',
    },
  },

  /* 10 The 60 day pilot (Q10, Q9) */
  {
    kind: 'tg-pilot-60',
    id: 'slide-10-pilot-60',
    footer: 'Q10, Q9 · Pilot plan and data verification',
    answers: ['Q10', 'Q9'],
    source: 'The schedule starts after approvals, funding, depot access and iTIMS readiness. ID method requires confirmation from TGSRTC.',
    headline: `A ${days} day Hyderabad pilot, with an approval gate at each stage, decides the statewide step`,
    days,
    phases: [
      { start: 1, end: 10, title: 'Approvals and readiness', detail: 'MoU, CSR funding, depot and iTIMS checks' },
      { start: 11, end: 25, title: 'Build and integration', detail: 'QR and WhatsApp tickets, iTIMS sync, dashboard' },
      { start: 26, end: 45, title: 'Controlled live pilot', detail: 'Staff training, passenger onboarding, ads live' },
      { start: 46, end: 60, title: 'Audit and State decision', detail: 'Revenue, savings and feedback audited' },
    ],
    gates: [
      { day: 0, label: 'Pilot approved', body: 'State government' },
      { day: 10, label: 'Build go ahead', body: 'TGSRTC' },
      { day: 25, label: 'Go live', body: 'TGSRTC and security review' },
      { day: 60, label: 'Statewide decision', body: 'State government' },
    ],
    scope: `${SOURCE_INPUTS.pilotTargetBuses} buses in 1 to 2 Hyderabad depots (proposed: KPHB and Dilsukhnagar), about ${fmtNum(SOURCE_INPUTS.pilotDailyJourneys / 1e5, 1)} lakh journeys a day.`,
    matrixTitle: 'How each record is kept accurate',
    matrix: {
      columns: ['How it is verified', 'How often it refreshes', 'Who checks it'],
      rows: [
        { item: 'Passenger eligibility', cells: ['Government approved ID check at enrolment', 'At enrolment, then as scheme rules require', 'TGSRTC scheme office'] },
        { item: 'Conductors', cells: ['Personal login on the handheld; every action logged', 'Each shift', 'Depot manager'] },
        { item: 'Drivers', cells: ['Driver ID linked to the bus and the duty roster', 'Each duty', 'Depot manager'] },
        { item: 'Routes', cells: ['Loaded from the TGSRTC route master, not typed by staff', 'When TGSRTC updates the master', 'Headquarters'] },
        { item: 'Timings', cells: ['Every scan carries the device time and bus number', 'Every scan, synced when online', 'Control room'] },
      ],
    },
    notes: {
      explain:
        'Top: four phases over 60 days, with a diamond at each approval and the body that approves it. Bottom: how each kind of record is checked, how often and by whom, which answers the data accuracy question.',
      numbers: `${days} days, ${SOURCE_INPUTS.pilotTargetBuses} buses, 1 to 2 Hyderabad depots (KPHB and Dilsukhnagar proposed), about ${fmtNum(SOURCE_INPUTS.pilotDailyJourneys / 1e5, 1)} lakh daily journeys in scope. Days 1 to 10 confirm funding and test compatible Android iTIMS handhelds before any passenger uses the system. Day 60 measures seven things: digital adoption, QR reliability, actual ad revenue, reimbursement accuracy, paper reduction, passenger satisfaction, and accessibility and safety.`,
      matters:
        'The government never commits to statewide rollout before it sees audited Hyderabad results. Tickets use a QR that changes every few seconds, so a screenshot cannot be reused. Access is role based and logged, and data handling is designed for the DPDP Act.',
      transition: 'If the pilot works, here is how it reaches the whole state.',
    },
  },

  /* 11 Statewide rollout and how it scales (Q5, Q4) */
  {
    kind: 'tg-scale-monitoring',
    id: 'slide-11-scale-monitoring',
    footer: 'Q5, Q4 · Statewide rollout and scale',
    answers: ['Q5', 'Q4'],
    source: 'Routes and depots require confirmation from TGSRTC. iTIMS compatibility is tested in the pilot.',
    headline: 'Transit starts in Hyderabad and scales to every depot in Telangana without a rebuild',
    cities: [
      { name: 'Hyderabad', lat: 17.385, lon: 78.4867, phase: 1 },
      { name: 'Warangal', lat: 17.9689, lon: 79.5941, phase: 2 },
      { name: 'Karimnagar', lat: 18.4386, lon: 79.1288, phase: 2 },
      { name: 'Nizamabad', lat: 18.6725, lon: 78.0941, phase: 2 },
      { name: 'Khammam', lat: 17.2473, lon: 80.1514, phase: 2 },
    ],
    phases: [
      { name: 'Hyderabad pilot', tone: 'forest' },
      { name: 'Regional cities', tone: 'slate' },
      { name: 'Statewide, after a State decision', tone: 'sage' },
    ],
    annotations: [
      { value: fmtInrGrouped(SOURCE_INPUTS.routes), label: 'routes' },
      { value: `${SOURCE_INPUTS.depots}`, label: 'depots' },
    ],
    flow: [
      { title: 'Passenger phone', line: 'App, WhatsApp or smart card. WhatsApp needs no install.', icon: 'phone' },
      { title: 'Conductor scan', line: 'On the iTIMS handhelds in use today. Works offline, syncs later.', icon: 'qr' },
      { title: 'Depot record', line: 'Each depot sees only its own buses, staff and tickets.', icon: 'building' },
      { title: 'TGSRTC dashboard', line: `Headquarters sees all ${SOURCE_INPUTS.depots} depots in one view.`, icon: 'barChart' },
    ],
    dashboard: {
      title: 'TGSRTC control dashboard',
      subtitle: 'Illustrative screen',
      columns: ['Depot', 'Route', 'Tickets today', 'Zero fare trips', 'Revenue'],
      rows: [['KPHB'], ['Dilsukhnagar']],
      emptyNote: 'Figures appear when the pilot goes live',
    },
    note: 'Routes, fares and scheme rules are settings, not code, so adding a depot is configuration work.',
    notes: {
      explain:
        'Left: the real Telangana boundary. Hyderabad first, then Warangal, Karimnagar, Nizamabad and Khammam, then every remaining depot, each step after a government decision. Right: one ticket from the passenger phone to the headquarters dashboard.',
      numbers: `The statewide network is ${fmtInrGrouped(SOURCE_INPUTS.routes)} routes and ${SOURCE_INPUTS.depots} depots carrying ${lakh(SOURCE_INPUTS.dailyPassengerJourneys)} lakh journeys a day at ${SOURCE_INPUTS.occupancyPct}% occupancy. The TGSRTC website lists 98 depots; the depot master list is confirmed in the pilot. The dashboard shows real column names with no invented values.`,
      matters:
        'Adding depots is configuration, not new development, so statewide rollout needs no rebuild and no new hardware. Each depot sees only its own data; headquarters sees everything.',
      transition: 'Which brings us to the one decision we ask for.',
    },
  },

  /* 12 The ask */
  {
    kind: 'tg-closing',
    id: 'slide-12-closing',
    footer: 'The decision',
    answers: [],
    source: 'Non exclusive proof of concept. Statewide rollout needs a separate government decision.',
    headline: 'One decision today; the Day 60 evidence decides the rest',
    steps: [
      { title: 'Approve', line: 'A non exclusive pilot MoU with TGSRTC' },
      { title: 'Run the pilot', line: 'Hyderabad depots, funded by CSR and partners' },
      { title: 'Decide on evidence', line: 'The State reviews the audited Day 60 report' },
    ],
    providesLabel: 'TGSRTC provides',
    provides: [
      'Access to the pilot depots and routes',
      'iTIMS handhelds for compatibility tests',
      'A written ad policy and approvals',
      'A named officer for weekly review',
    ],
    decisionLabel: 'Decision requested',
    decision: `Sanction a non exclusive ${days} day Hyderabad pilot on about ${SOURCE_INPUTS.pilotTargetBuses} TGSRTC buses.`,
    condition: 'Subject to CSR funding readiness and technical sign off.',
    contact: ['Transit', 'Prepared for the Government of Telangana and TGSRTC', 'December 2026'],
    notes: {
      explain:
        'Left: what happens after a yes, and what TGSRTC would provide. Right: the single decision we ask for today. No summary numbers here; slide 2 maps every answer.',
      numbers: `The ask: ${days} days, about ${SOURCE_INPUTS.pilotTargetBuses} buses in Hyderabad, ${pilotBudget} funded by CSR and external partners, with a target of ₹0 upfront State capital subject to funding confirmation.`,
      matters:
        'Non exclusive, no State capital, and gated on evidence. The government keeps every option open after Day 60.',
      transition: 'Thank you. We welcome your questions and your guidance on choosing the pilot depots.',
    },
  },
]

// Fill the slide 2 table from each slide's `answers`, so it always matches the deck.
for (const s of slides) {
  if (s.kind !== 'tg-agenda') continue
  s.rows = s.rows.map((r) => ({
    ...r,
    slides: slides.flatMap((x, i) => (x.answers.includes(r.q) ? [i + 1] : [])),
  }))
}

export const telanganaPresentation12: SlideSpec[] = slides
