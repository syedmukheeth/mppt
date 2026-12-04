import type { SlideSpec } from '../types'
import {
  COMMERCIAL_SCENARIOS,
  DERIVED_OPERATIONS,
  INVESTMENT_TOTALS,
  SCENARIO_LIST,
  SOURCE_INPUTS,
  TGSRTC_FINANCE,
  fmtInrGrouped,
  fmtNum,
} from './blueprintModel'

const cons = COMMERCIAL_SCENARIOS.conservative
const mod = COMMERCIAL_SCENARIOS.moderate
const agg = COMMERCIAL_SCENARIOS.aggressive

const b = SOURCE_INPUTS.pilotBreakdownLakh
const sw = SOURCE_INPUTS.statewideYear1BreakdownCr

export const telanganaPresentation12: SlideSpec[] = [
  /* ── SLIDE 01 — TRANSIT COVER PAGE ────────────────────────────────────────── */
  {
    kind: 'tg-cover',
    id: 'slide-01-cover',
    sectionTitle: 'Cover',
    title: 'Transit',
    subtitle: 'Integrated Public Transport Platform',
    supportingTitle: 'TGSRTC Digital Transformation & Non-Fare Revenue Blueprint',
    description:
      'Digital public transport infrastructure for Telangana—improving subsidy accountability, non-fare revenue, and citizen convenience.',
    image: '/images/tgsrtc-cover-bus.jpg',
    meta: [
      {
        label: 'PREPARED FOR',
        lines: ['Government of Telangana & TGSRTC'],
      },
      {
        label: 'STATEWIDE NETWORK',
        lines: [
          `${fmtInrGrouped(SOURCE_INPUTS.buses)} buses · ${fmtInrGrouped(SOURCE_INPUTS.routes)} routes · ${SOURCE_INPUTS.depots} depots`,
        ],
      },
      {
        label: 'FUNDING MODEL',
        lines: ['CSR-supported pilot & commercial partners'],
      },
      {
        label: 'PILOT HORIZON',
        lines: [`${SOURCE_INPUTS.pilotDurationDays}-day Hyderabad proof of concept`],
      },
    ],
    notes: {
      explain:
        'Open by presenting Transit as a proposed digital public transportation infrastructure platform for Telangana—designed to protect public expenditure, generate new commercial non-fare revenue, and improve daily commuter services.',
      numbers:
        `Anchor on TGSRTC's statewide footprint (${fmtInrGrouped(SOURCE_INPUTS.buses)} buses, ${fmtInrGrouped(SOURCE_INPUTS.routes)} routes, ${SOURCE_INPUTS.depots} depots), starting with a proposed ${SOURCE_INPUTS.pilotDurationDays}-day Hyderabad pilot supported by CSR and external funding.`,
      matters:
        'Sets a clear, responsible tone for senior Transport and Finance officials: proposed external/CSR funding for the pilot, zero guaranteed claims, and full government governance.',
      transition:
        'Let us walk through the ten core questions every senior official asks before approving a pilot.',
    },
  },

  /* ── SLIDE 02 — PRESENTATION AGENDA ───────────────────────────────────────── */
  {
    kind: 'tg-agenda',
    id: 'slide-02-agenda',
    sectionTitle: 'Presentation Agenda',
    headline: 'Ten questions.\n*Clear answers.*',
    support:
      'Built for senior Telangana leadership: fiscal savings, non-fare revenue, CSR financing, and a 60-day Hyderabad pilot.',
    items: [
      {
        num: '01',
        title: 'Who benefits from Transit?',
        description: 'Four tailored journeys for children, students, adults, and women.',
      },
      {
        num: '02',
        title: "What is TGSRTC's financial position?",
        description: 'FY 2026–27 revenue, expenditure, and implied operating surplus.',
      },
      {
        num: '03',
        title: 'How much can Transit help save?',
        description: 'Mahalakshmi accountability, paper savings, and paid-fare recovery.',
      },
      {
        num: '04',
        title: 'How do digital tickets earn revenue?',
        description: 'Sponsored ad slots with ₹0 extra cost to passengers.',
      },
      {
        num: '05',
        title: 'What is the annual revenue potential?',
        description: `25p to ₹1 per ticket models projecting ₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr/yr.`,
      },
      {
        num: '06',
        title: 'What are the commercial channels?',
        description: 'Six revenue verticals across tickets, offers, SHGs, and WhatsApp.',
      },
      {
        num: '07',
        title: 'How does the government benefit?',
        description: 'Public expenditure protection plus a 30%–40% commercial share.',
      },
      {
        num: '08',
        title: 'How can CSR fund the pilot?',
        description: 'Eligible Schedule VII CSR separated from commercial ad operations.',
      },
      {
        num: '09',
        title: 'How will the 60-day pilot work?',
        description: 'Four-stage Hyderabad validation across 200 buses and 1–2 depots.',
      },
      {
        num: '10',
        title: 'How does Transit scale statewide?',
        description: 'Pilot-gated rollout across 97 depots with live audit dashboards.',
      },
    ],
    notes: {
      explain:
        'Provide a crisp roadmap of the 12-slide ministerial briefing so Transport and Finance leaders see how citizen service, fiscal savings, commercial revenue, and CSR pilot execution fit together.',
      numbers:
        'Point out that financial baselines and savings appear immediately on Slide 04, followed by the revised ₹0.25–₹1.00 commercial projections on Slide 06.',
      matters:
        'Respects senior officials’ time by putting financial accountability and execution clarity upfront.',
      transition:
        'First, let us see how Transit serves four major citizen groups across Telangana.',
    },
  },

  /* ── SLIDE 03 — ONE PLATFORM, FOUR TAILORED JOURNEYS ──────────────────────── */
  {
    kind: 'tg-audiences',
    id: 'slide-03-audiences',
    sectionTitle: 'Citizen Benefits',
    headline: 'One platform, *four tailored journeys.*',
    image: '/images/hyderabad-commuters-bus.jpg',
    audiences: [
      {
        icon: 'backpack',
        name: 'Children',
        tagline: 'Safe school & city travel',
        accent: 'sky',
        features: [
          'Digital travel cards',
          'Parent boarding alerts',
          'Live bus tracking',
        ],
        benefit: 'Peace of mind for parents.',
      },
      {
        icon: 'graduation',
        name: 'Students',
        tagline: 'Instant digital concessions',
        accent: 'teal',
        features: [
          'Digital concession pass',
          'One-tap online renewal',
          'Campus route lookup',
        ],
        benefit: 'Zero depot queue delays.',
      },
      {
        icon: 'briefcase',
        name: 'Adults',
        tagline: 'Fast cashless commutes',
        accent: 'marigold',
        features: [
          'QR & UPI digital tickets',
          'Seat booking on express',
          'Digital trip history',
        ],
        benefit: 'Seamless daily boarding.',
      },
      {
        icon: 'shield',
        name: 'Women',
        tagline: 'Verified Mahalakshmi rides',
        accent: 'rose',
        features: [
          'Zero-fare QR & smart card',
          'Fast eligibility verification',
          'Safety alerts & live tracking',
        ],
        benefit: 'Free travel with full audit.',
      },
    ],
    footnote:
      'Proposed features subject to 60-day pilot evaluation and government approval.',
    notes: {
      explain:
        'Walk across the four passenger groups—children, students, adults, and women—emphasizing that these are proposed features to be validated during the pilot rather than claims of existing deployment.',
      numbers:
        'Highlight how one unified platform serves all commuter segments, with non-smartphone passengers supported through assisted smart cards.',
      matters:
        'Delivers visible citizen convenience while protecting Mahalakshmi zero-fare dignity and student access.',
      transition:
        'Now let us examine TGSRTC’s existing annual revenue, expenditure, and potential savings.',
    },
  },

  /* ── SLIDE 04 — TGSRTC ANNUAL REVENUE, EXPENDITURE & POTENTIAL SAVINGS ────── */
  {
    kind: 'tg-financial-position',
    id: 'slide-04-financial-position',
    sectionTitle: 'TGSRTC Financial Position',
    headline: "Understanding TGSRTC's *financial opportunity.*",
    leftSection: {
      title: 'Existing Annual Position (FY 2026–27)',
      subtitle: 'Blueprint PDF estimates (Page 2)',
      bars: [
        {
          label: 'Annual operating revenue',
          value: `₹${fmtNum(TGSRTC_FINANCE.annualRevenueCr)} Cr`,
          numeric: TGSRTC_FINANCE.annualRevenueCr,
          accent: 'emerald',
          note: 'FY 2026–27 estimate (100%)',
        },
        {
          label: 'Annual operating expenditure',
          value: `₹${fmtNum(TGSRTC_FINANCE.annualExpenditureCr)} Cr`,
          numeric: TGSRTC_FINANCE.annualExpenditureCr,
          accent: 'orange',
          note: '88.4% of operating revenue',
        },
        {
          label: 'Implied operating surplus',
          value: `₹${fmtNum(TGSRTC_FINANCE.impliedOperatingSurplusCr)} Cr`,
          numeric: TGSRTC_FINANCE.impliedOperatingSurplusCr,
          accent: 'marigold',
          note: '11.6% implied margin',
        },
      ],
      surplusNote: `Distinct from FY 2025–26 reported operating surplus of ₹${fmtNum(SOURCE_INPUTS.reportedFy2526SurplusCr)} Cr.`,
    },
    rightSection: {
      title: 'Illustrative Impact Through Transit',
      items: [
        {
          value: `₹${fmtInrGrouped(SOURCE_INPUTS.mahalakshmiAnnualAllocationCr)} Cr`,
          label: 'Mahalakshmi annual allocation',
          sub: 'State reimbursement baseline',
          accent: 'sky',
        },
        {
          value: `₹${fmtNum(TGSRTC_FINANCE.minSubsidySavingCr)}–${fmtNum(TGSRTC_FINANCE.maxSubsidySavingCr)} Cr`,
          label: 'Subsidy expenditure savings (5%–8%)',
          sub: 'On ₹3,305 Cr scheme baseline',
          accent: 'teal',
        },
        {
          value: `₹${fmtNum(TGSRTC_FINANCE.minPaperSavingCr)}–${fmtNum(TGSRTC_FINANCE.maxPaperSavingCr)} Cr`,
          label: 'Thermal paper ticket savings',
          sub: '30%–50% digital shift · ₹0.08–₹0.12/ticket',
          accent: 'sky',
        },
        {
          value: `₹${TGSRTC_FINANCE.minFareImprovementCr}–${TGSRTC_FINANCE.maxFareImprovementCr} Cr`,
          label: 'Paid fare collection gain',
          sub: 'Cashless QR reconciliation (PDF)',
          accent: 'orange',
        },
      ],
      combinedTotal: {
        value: `₹${fmtNum(TGSRTC_FINANCE.minCombinedImprovementCr)}–${fmtNum(TGSRTC_FINANCE.maxCombinedImprovementCr)} Cr`,
        label: 'Combined illustrative improvement',
        disclaimer:
          'No overlap across categories · Excludes commercial ad revenue · Subject to pilot audit.',
      },
    },
    footnote:
      'Source: Supplied TGSRTC Blueprint, Pages 2 and 4. Estimates and hypothetical scenarios subject to official verification and pilot audit.',
    notes: {
      explain:
        'Present TGSRTC’s macro financial scale on the left and the four-part operational & fiscal improvement potential on the right, keeping commercial ad revenue completely separate.',
      numbers:
        `FY 2026–27 proposal estimates show ₹${fmtNum(TGSRTC_FINANCE.annualRevenueCr)} Cr operating revenue vs ₹${fmtNum(TGSRTC_FINANCE.annualExpenditureCr)} Cr expenditure (implied surplus ₹${fmtNum(TGSRTC_FINANCE.impliedOperatingSurplusCr)} Cr, distinct from FY 2025–26’s ₹${fmtNum(SOURCE_INPUTS.reportedFy2526SurplusCr)} Cr). Note transparently that the PDF’s daily operating revenue figure does not reconcile directly with the annual estimate, so annual estimates are shown here. On the right: ₹${fmtNum(TGSRTC_FINANCE.minSubsidySavingCr)}–${fmtNum(TGSRTC_FINANCE.maxSubsidySavingCr)} Cr (5%–8% of ₹3,305 Cr) + ₹${fmtNum(TGSRTC_FINANCE.minPaperSavingCr)}–${fmtNum(TGSRTC_FINANCE.maxPaperSavingCr)} Cr direct paper savings + ₹${TGSRTC_FINANCE.minFareImprovementCr}–${TGSRTC_FINANCE.maxFareImprovementCr} Cr paid fare improvement = ₹${fmtNum(TGSRTC_FINANCE.minCombinedImprovementCr)}–${fmtNum(TGSRTC_FINANCE.maxCombinedImprovementCr)} Cr illustrative combined improvement.`,
      matters:
        'Gives Finance and Transport leadership an honest baseline with zero inflation or overlap—showing why even modest verification gains matter significantly.',
      transition:
        'Next, let us see how digital tickets themselves create a brand-new commercial revenue engine.',
    },
  },

  /* ── SLIDE 05 — TURNING DIGITAL TICKETS INTO REVENUE ──────────────────────── */
  {
    kind: 'tg-ad-funnel',
    id: 'slide-05-ad-funnel',
    sectionTitle: 'Ticket Monetization',
    headline: 'Every digital ticket *creates a new revenue opportunity.*',
    prominentStatement: 'New non-fare revenue with ₹0 increase in bus fares.',
    funnelSteps: [
      {
        value: `${fmtNum(SOURCE_INPUTS.dailyPassengerJourneys / 1e5)} Lakh`,
        label: 'Daily passenger journeys',
        sub: 'TGSRTC baseline',
        accent: 'sky',
        widthPct: 100,
      },
      {
        value: `${Math.round(SOURCE_INPUTS.digitalAdoption * 100)}%`,
        label: 'Target digital adoption',
        sub: 'App & WhatsApp shift',
        accent: 'teal',
        widthPct: 78,
      },
      {
        value: `${fmtNum(DERIVED_OPERATIONS.dailyDigitalSessionsLakh)} Lakh`,
        label: 'Daily digital ticket sessions',
        sub: `${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} tickets/day`,
        accent: 'marigold',
        widthPct: 62,
      },
      {
        value: `${SOURCE_INPUTS.impressionsPerTicket.toFixed(1)}×`,
        label: 'Ad views per digital ticket',
        sub: 'Booking · Ride · Check',
        accent: 'rose',
        widthPct: 50,
      },
      {
        value: `${fmtNum(DERIVED_OPERATIONS.dailyImpressionsLakh)} Lakh`,
        label: 'Daily ad impression capacity',
        sub: `Exact ${DERIVED_OPERATIONS.dailyImpressionsLakh.toFixed(3)} Lakh/day`,
        accent: 'emerald',
        widthPct: 76,
      },
      {
        value: `${fmtNum(DERIVED_OPERATIONS.monthlyImpressionsCr)} Crore`,
        label: 'Monthly impression capacity',
        sub: `${DERIVED_OPERATIONS.monthlyImpressionsCr.toFixed(4)} Cr / 30 days`,
        accent: 'emerald',
        widthPct: 92,
      },
    ],
    footnote:
      'Ad impressions reflect inventory capacity, not monetized impressions; journeys are not unique users.',
    notes: {
      explain:
        'Show visually on the phone mockup how an approved local supermarket, clinic, or coaching center ad appears cleanly below the QR ticket without affecting ticket scanning or fares.',
      numbers:
        `${fmtNum(SOURCE_INPUTS.dailyPassengerJourneys / 1e5)} lakh daily journeys × 30% = ${DERIVED_OPERATIONS.dailyDigitalSessionsLakh.toFixed(3)} lakh sessions (rounded ${fmtNum(DERIVED_OPERATIONS.dailyDigitalSessionsLakh)} lakh) × 2.5 = ${DERIVED_OPERATIONS.dailyImpressionsLakh.toFixed(3)} lakh daily impressions (rounded ${fmtNum(DERIVED_OPERATIONS.dailyImpressionsLakh)} lakh) × 30 days = ${DERIVED_OPERATIONS.monthlyImpressionsCr.toFixed(4)} crore monthly impressions (rounded ${fmtNum(DERIVED_OPERATIONS.monthlyImpressionsCr)} crore).`,
      matters:
        'Makes clear to Ministers that revenue is generated by commercial advertisers paying for commuter reach—never by charging commuters extra.',
      transition:
        'Let us look at the revised annual commercial revenue projections from 25 paise to ₹1 per digital ticket.',
    },
  },

  /* ── SLIDE 06 — ANNUAL COMMERCIAL REVENUE PROJECTIONS (REVISED 25p/50p/₹1) ── */
  {
    kind: 'tg-revenue-projections',
    id: 'slide-06-revenue-projections',
    sectionTitle: 'Commercial Revenue Projections',
    headline: 'From 25 paise to ₹1 *per digital ticket.*',
    supportingHeadline: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Crore in potential annual commercial revenue.`,
    baselineSummary: `${fmtNum(SOURCE_INPUTS.dailyPassengerJourneys / 1e5)}L/day · 30% digital · ${fmtInrGrouped(DERIVED_OPERATIONS.dailyDigitalSessions)} sessions/day`,
    formula: 'Sessions/day × Rate/ticket × 365 days',
    scenarios: SCENARIO_LIST.map((sc) => ({
      key: sc.key,
      label: sc.label,
      yieldTag: sc.yieldLabel,
      annualCr: `₹${fmtNum(sc.annualCrExact)} Cr`,
      annualNumeric: sc.annualCrExact,
      dailyText: `₹${fmtNum(sc.dailyLakhExact)} Lakh`,
      monthlyText: `₹${fmtNum(sc.monthlyCrExact)} Cr`,
      accent: sc.accent,
      featured: sc.key === 'moderate',
    })),
    disclaimers: [
      'Gross commercial projections (not guaranteed profit)',
      '₹0 extra fare charged to passengers',
      'Subject to advertiser demand & fill rates',
    ],
    footnote: `Revised presentation yield assumptions (25p / 50p / ₹1) across ${fmtInrGrouped(DERIVED_OPERATIONS.annualDigitalSessions)} annual sessions (365 days).`,
    notes: {
      explain:
        'Present the three revised commercial yield scenarios clearly—Conservative (25 paise), Moderate (50 paise), and Aggressive (₹1)—highlighting the exact 1:2:4 proportional scaling.',
      numbers:
        `Using exact unrounded math on 18,34,200 daily sessions (66,94,83,000 annual sessions): Conservative (₹0.25) = ₹4.5855L/day (₹4.59L), ₹1.37565 Cr/mo (₹1.38 Cr), ₹16.737075 Cr/yr (₹16.74 Cr). Moderate (₹0.50) = ₹9.171L/day (₹9.17L), ₹2.7513 Cr/mo (₹2.75 Cr), ₹33.47415 Cr/yr (₹33.47 Cr). Aggressive (₹1.00) = ₹18.342L/day (₹18.34L), ₹5.5026 Cr/mo (₹5.50 Cr), ₹66.9483 Cr/yr (₹66.95 Cr). Note: these are revised presentation assumptions replacing the PDF’s ₹0.12/₹0.35/₹0.85 rates.`,
      matters:
        'Clearly emphasizes that commuters are never charged 25p, 50p, or ₹1—these are commercial yields paid by advertisers, and statewide projections do not represent pilot-fleet receipts.',
      transition:
        'Now let us examine the six concrete commercial channels that generate this per-ticket revenue.',
    },
  },

  /* ── SLIDE 07 — SIX REVENUE GENERATION CHANNELS ───────────────────────────── */
  {
    kind: 'tg-revenue-channels',
    id: 'slide-07-revenue-channels',
    sectionTitle: 'Commercial Revenue Verticals',
    headline: 'How Transit generates *commercial revenue.*',
    channels: [
      {
        num: '01',
        title: 'Hyperlocal Advertising',
        icon: 'store',
        accent: 'emerald',
        description: 'Nearby clinics, supermarkets, and colleges reach destination-bound riders.',
        highlight: 'Sponsored ticket placement',
        visualTag: 'Ticket Slot',
      },
      {
        num: '02',
        title: 'Sponsored Offers & Affiliates',
        icon: 'sparkles',
        accent: 'sky',
        description: 'Opt-in commuter coupons earn partner commissions on verified redemptions.',
        highlight: '₹15–₹150 / conversion (indicative)',
        visualTag: 'Opt-In Coupons',
      },
      {
        num: '03',
        title: "Women's & SHG Marketplace",
        icon: 'shoppingBag',
        accent: 'rose',
        description: 'Visibility for Telangana women enterprises and Self-Help Group products.',
        highlight: 'Supports local SHG livelihoods',
        visualTag: 'SHG Focus',
      },
      {
        num: '04',
        title: 'Last-Mile & Intercity Links',
        icon: 'route',
        accent: 'teal',
        description: 'Approved feeder connections and TGSRTC intercity ticket cross-selling.',
        highlight: '₹3–₹8 / referral (indicative)',
        visualTag: 'Mobility Links',
      },
      {
        num: '05',
        title: 'Corporate & Campus Passes',
        icon: 'building',
        accent: 'marigold',
        description: 'Bulk digital commuter passes for IT corridors, offices, and universities.',
        highlight: 'Recurring institutional volume',
        visualTag: 'Bulk Passes',
      },
      {
        num: '06',
        title: 'WhatsApp & Telugu Audio',
        icon: 'message',
        accent: 'emerald',
        description: 'Sponsored WhatsApp ticket cards and policy-approved Telugu voice spots.',
        highlight: 'Consent & TGSRTC policy gated',
        visualTag: 'WhatsApp + Audio',
      },
    ],
    complianceNote:
      'User consent required on WhatsApp; Telugu audio spots need TGSRTC sign-off and never interrupt bus announcements.',
    footnote:
      'Source: Blueprint PDF Page 4. Channels explain how per-ticket yield is achieved—not separate revenue added on top of Slide 06.',
    notes: {
      explain:
        'Present all six revenue verticals from Page 4 of the Blueprint PDF clearly, highlighting how each matches Telangana’s commuter ecosystem without inventing per-channel totals.',
      numbers:
        'Note indicative PDF benchmarks (₹15–₹150 affiliate conversion, ₹3–₹8 last-mile referral) as unguaranteed examples included inside—not added onto—the ₹16.74–₹66.95 Cr per-ticket yield model.',
      matters:
        'Gives TGSRTC policy control over every vertical, especially WhatsApp consent and non-intrusive Telugu audio governance.',
      transition:
        'Now let us bring together all four financial benefits to the Government of Telangana and TGSRTC.',
    },
  },

  /* ── SLIDE 08 — GOVERNMENT FINANCIAL SAVINGS & BENEFITS ───────────────────── */
  {
    kind: 'tg-gov-benefits',
    id: 'slide-08-gov-benefits',
    sectionTitle: 'Government Savings & Share',
    headline: 'Generate additional revenue. *Protect public expenditure.*',
    subsidySection: {
      title: '01 · Mahalakshmi Accountability',
      allocation: `₹${fmtInrGrouped(SOURCE_INPUTS.mahalakshmiAnnualAllocationCr)} Cr`,
      highlight: `₹${fmtNum(TGSRTC_FINANCE.minSubsidySavingCr)}–${fmtNum(TGSRTC_FINANCE.maxSubsidySavingCr)} Cr`,
      explain: 'Verified digital journey records improve reimbursement precision.',
      bars: TGSRTC_FINANCE.subsidySensitivity.map((b) => ({
        pctLabel: b.pctLabel,
        savingsCr: b.savingsCr,
        highlighted: b.rate >= 0.05,
      })),
    },
    paperSection: {
      title: '02 · Paper Ticket Savings',
      value: `₹${fmtNum(TGSRTC_FINANCE.minPaperSavingCr)}–${fmtNum(TGSRTC_FINANCE.maxPaperSavingCr)} Cr`,
      formulaText: `~${fmtNum(DERIVED_OPERATIONS.annualPassengerJourneysCr)} Cr tickets × 30%–50% digital`,
    },
    fareSection: {
      title: '03 · Paid Fare Recovery',
      value: `₹${TGSRTC_FINANCE.minFareImprovementCr}–${TGSRTC_FINANCE.maxFareImprovementCr} Cr`,
      explain: 'Cashless UPI & QR audit reconciliation (pending validation)',
    },
    commercialSection: {
      title: '04 · TGSRTC Commercial Share',
      highlight: `₹${fmtNum(cons.tgsrtcMinCrExact)}–₹${fmtNum(agg.tgsrtcMaxCrExact)} Cr`,
      rows: SCENARIO_LIST.map((sc) => ({
        label: `${sc.label} (${sc.yieldLabel})`,
        gross: `₹${fmtNum(sc.annualCrExact)} Cr`,
        share: `₹${fmtNum(sc.tgsrtcMinCrExact)}–₹${fmtNum(sc.tgsrtcMaxCrExact)} Cr`,
        accent: sc.accent,
      })),
      note: 'Proposed 30%–40% gross commercial share (contractual; distinct from expenditure savings).',
    },
    footnote:
      'Savings, fare gains & commercial share are separate categories—never combined into one guaranteed profit.',
    notes: {
      explain:
        'Present all four government financial levers cleanly on one structured slide, visually separating State subsidy accountability, TGSRTC paper operating savings, paid fare improvement, and the 30%–40% commercial revenue share.',
      numbers:
        `Mahalakshmi sensitivity on ₹3,305 Cr: 1% = ₹33.05 Cr, 3% = ₹99.15 Cr, 5% = ₹165.25 Cr, 8% = ₹264.40 Cr. Direct thermal paper savings: ₹5.36–₹13.39 Cr (documenting that the original PDF cites ₹10–₹25 Cr by including unquantified logistics, procurement & waste). Paid fare improvement: ₹40–₹75 Cr (pending validation). TGSRTC 30%–40% commercial share recalculated on unrounded revised yields: Conservative ₹5.02–₹6.69 Cr, Moderate ₹10.04–₹13.39 Cr, Aggressive ₹20.08–₹26.78 Cr (overall ₹5.02–₹26.78 Cr).`,
      matters:
        'Avoids double-counting or conflating State subsidy savings with TGSRTC commercial income, giving Finance officials complete confidence.',
      transition:
        'Now let us see how the 60-day Hyderabad pilot can be funded through CSR and external support.',
    },
  },

  /* ── SLIDE 09 — CSR FUNDING & INVESTMENT MODEL ────────────────────────────── */
  {
    kind: 'tg-csr-investment',
    id: 'slide-09-csr-investment',
    sectionTitle: 'CSR Funding & Investment',
    headline: 'Public benefit through *CSR-supported innovation.*',
    heroZero: {
      value: '₹0',
      label: 'Target upfront government capex',
      sub: 'Subject to CSR & external funding confirmation',
    },
    phase1: {
      title: `Phase 1 · ${SOURCE_INPUTS.pilotDurationDays}-Day Pilot Breakdown`,
      total: `₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`,
      fundingBullets: [
        'Eligible CSR funding',
        'Public-benefit partners',
        'Private commercial ad budget',
      ],
      breakdown: [
        {
          label: 'Mobile app, WhatsApp QR & offline ticket engine',
          range: `₹${b.appWhatsappQr[0]}–${b.appWhatsappQr[1]} Lakh`,
          maxLakh: b.appWhatsappQr[1],
          accent: 'emerald',
        },
        {
          label: 'iTIMS integration & government dashboard',
          range: `₹${b.itimsDashboard[0]}–${b.itimsDashboard[1]} Lakh`,
          maxLakh: b.itimsDashboard[1],
          accent: 'sky',
        },
        {
          label: 'Ad server, cloud hosting & security audit',
          range: `₹${b.adServerCloudSecurity[0]}–${b.adServerCloudSecurity[1]} Lakh`,
          maxLakh: b.adServerCloudSecurity[1],
          accent: 'orange',
        },
        {
          label: 'Passenger onboarding & field support',
          range: `₹${b.onboardingFieldSupport[0]}–${b.onboardingFieldSupport[1]} Lakh`,
          maxLakh: b.onboardingFieldSupport[1],
          accent: 'teal',
        },
      ],
    },
    csrFlow: [
      'CSR Partners',
      'Eligible Public Scope',
      '60-Day Pilot',
      'Social Impact',
    ],
    socialOutcomes: [
      'Student Access',
      "Women's Safety",
      'Digital Inclusion',
      'Smart-Card Access',
    ],
    phase2: {
      title: 'Phase 2 · Statewide Year 1',
      total: `₹${fmtNum(INVESTMENT_TOTALS.statewideMinCr)}–₹${fmtNum(INVESTMENT_TOTALS.statewideMaxCr)} Cr`,
      items: [
        {
          label: 'Enterprise cloud & WhatsApp APIs',
          range: `₹${fmtNum(sw.cloudWhatsappApi[0])}–${fmtNum(sw.cloudWhatsappApi[1])} Cr`,
        },
        {
          label: 'Regional ad sales operations',
          range: `₹${fmtNum(sw.regionalAdSales[0])}–${fmtNum(sw.regionalAdSales[1])} Cr`,
        },
        {
          label: 'Promotion & 97-depot rollout',
          range: `₹${fmtNum(sw.promotionDepotSupport[0])}–${fmtNum(sw.promotionDepotSupport[1])} Cr`,
        },
      ],
      note: 'Mixed financing: commercial revenue, private capital & eligible CSR.',
    },
    governanceNote:
      'Ad servers & sales funded privately. CSR unconfirmed; Schedule VII legal compliance with zero ad rights promised.',
    footnote:
      'Original PDF proposed 90-day partner funding; revised 60-day CSR + external budget requires schedule review.',
    notes: {
      explain:
        'Present the revised CSR-supported pilot financing model honestly and legally cleanly: separating eligible public-benefit citizen/accessibility components from commercial advertising infrastructure.',
      numbers:
        `Phase 1 (₹35–55 lakh): Mobile/WhatsApp/offline QR ₹15–22L, iTIMS & govt dashboard ₹6–10L, Ad server/cloud/security ₹9–14L, Onboarding/field support ₹5–9L. Phase 2 indicative Year 1 (₹3.20–4.80 Cr): Cloud/APIs ₹1.55–2.20 Cr, Ad sales ops ₹0.85–1.30 Cr, Promotion/depot support ₹0.80–1.30 Cr.`,
      matters:
        'Protects government and corporate CSR donors from Companies Act compliance risk by explicitly refusing to exchange commercial ad rights for CSR funds and stating no CSR sponsor is committed yet.',
      transition:
        'Once approvals and funding readiness are confirmed, here is the 60-day execution roadmap.',
    },
  },

  /* ── SLIDE 10 — 60-DAY PILOT IMPLEMENTATION ───────────────────────────────── */
  {
    kind: 'tg-pilot-60',
    id: 'slide-10-pilot-60',
    sectionTitle: '60-Day Pilot Plan',
    headline: 'From approval to *measurable outcomes in 60 days.*',
    indicators: [
      {
        value: `${SOURCE_INPUTS.pilotDurationDays} Days`,
        label: 'Pilot duration',
        sub: 'Post-approval kickoff',
        accent: 'marigold',
      },
      {
        value: `${SOURCE_INPUTS.pilotTargetBuses} Buses`,
        label: 'Pilot fleet',
        sub: 'Hyderabad zone',
        accent: 'sky',
      },
      {
        value: '1–2 Depots',
        label: 'Target sites',
        sub: 'KPHB & Dilsukhnagar',
        accent: 'teal',
      },
      {
        value: `${fmtNum(SOURCE_INPUTS.pilotDailyJourneys / 1e5, 1)} Lakh`,
        label: 'Daily journeys',
        sub: 'Pilot ridership scope',
        accent: 'rose',
      },
      {
        value: `₹${INVESTMENT_TOTALS.pilotMinLakh}–${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`,
        label: 'Pilot budget',
        sub: 'CSR & external target',
        accent: 'emerald',
      },
    ],
    stages: [
      {
        days: 'Days 01–10',
        title: 'Approvals & Readiness',
        accent: 'sky',
        items: [
          'Govt approval & pilot MoU',
          'CSR funding confirmation',
          'Depot & iTIMS readiness check',
          'Baseline financial capture',
        ],
      },
      {
        days: 'Days 11–25',
        title: 'Build & Integration',
        accent: 'teal',
        items: [
          'QR & WhatsApp ticketing',
          'Compatible iTIMS sync',
          'Govt audit dashboard',
          'Security & privacy QA',
        ],
      },
      {
        days: 'Days 26–45',
        title: 'Controlled Live Pilot',
        accent: 'marigold',
        items: [
          'Conductor & staff training',
          'Commuter QR onboarding',
          'Sponsored ticket ad go-live',
          'Daily depot monitoring',
        ],
      },
      {
        days: 'Days 46–60',
        title: 'Audit & State Decision',
        accent: 'emerald',
        items: [
          'Ad revenue verification',
          'Subsidy & paper savings audit',
          'Passenger feedback report',
          'Statewide rollout review',
        ],
      },
    ],
    locationsNote: 'Proposed Hyderabad Depots: KPHB & Dilsukhnagar',
    successIndicators: [
      'Digital adoption',
      'QR validation reliability',
      'Actual advertising revenue',
      'Reimbursement accuracy',
      'Paper ticket reduction',
      'Passenger satisfaction',
      'Accessibility & safety outcomes',
    ],
    footnote:
      '60-day schedule begins only after government approvals, CSR/external funding readiness, depot access & iTIMS readiness are satisfied.',
    notes: {
      explain:
        'Walk cleanly across the four 60-day phases, noting that Days 01–10 verify both funding readiness and iTIMS compatibility before any passenger deployment begins.',
      numbers:
        `60 days · 200 buses · 1–2 Hyderabad depots (KPHB & Dilsukhnagar) · ~1.5 lakh daily passenger journeys in pilot scope · ₹35–55 lakh indicative budget · 7 hard success indicators at Day 60.`,
      matters:
        'Ensures the government never commits to statewide rollout before seeing audited 60-day Hyderabad results.',
      transition:
        'If the 60-day pilot succeeds and government approves expansion, here is how Transit scales statewide.',
    },
  },

  /* ── SLIDE 11 — STATEWIDE EXPANSION & GOVERNMENT MONITORING ───────────────── */
  {
    kind: 'tg-scale-monitoring',
    id: 'slide-11-scale-monitoring',
    sectionTitle: 'Statewide Expansion & Monitoring',
    headline: 'Start in Hyderabad. *Scale across Telangana.*',
    phases: ['Hyderabad', 'Regional corridors', 'Statewide Telangana'],
    cities: [
      { name: 'Hyderabad', x: 245, y: 292, primary: true },
      { name: 'Warangal', x: 358, y: 230 },
      { name: 'Karimnagar', x: 300, y: 158 },
      { name: 'Nizamabad', x: 196, y: 152 },
      { name: 'Khammam', x: 424, y: 318 },
    ],
    statewideStats: [
      { value: `${fmtInrGrouped(SOURCE_INPUTS.buses)} Buses`, label: 'Statewide fleet coverage', accent: 'marigold' },
      { value: `${fmtInrGrouped(SOURCE_INPUTS.routes)} Routes`, label: 'Urban & district corridors', accent: 'teal' },
      { value: `${SOURCE_INPUTS.depots} Depots`, label: 'Full TGSRTC depot network', accent: 'sky' },
      {
        value: `${fmtNum(SOURCE_INPUTS.dailyPassengerJourneys / 1e5)} Lakh`,
        label: 'Daily passenger journeys',
        accent: 'emerald',
      },
    ],
    dashboardMetrics: [
      { label: 'Digital adoption', value: '30% (18.34L)', accent: 'sky' },
      { label: 'Commercial revenue', value: `₹${fmtNum(mod.annualCrExact)} Cr/yr`, accent: 'marigold' },
      { label: 'TGSRTC share (30–40%)', value: `₹${fmtNum(mod.tgsrtcMinCrExact)}–${fmtNum(mod.tgsrtcMaxCrExact)} Cr`, accent: 'emerald' },
      { label: 'Mahalakshmi scans', value: '34.65L/day', accent: 'rose' },
      { label: 'Subsidy audit', value: 'Audited Logs', accent: 'teal' },
      { label: 'Route occupancy', value: `${SOURCE_INPUTS.occupancyPct.toFixed(2)}%`, accent: 'marigold' },
      { label: 'Network scope', value: `${fmtInrGrouped(SOURCE_INPUTS.routes)} routes`, accent: 'sky' },
    ],
    approvalStatement:
      'Statewide expansion proceeds only after 60-day pilot verification and formal government approval.',
    footnote:
      'Dashboard figures are illustrative; statewide expansion requires pilot evaluation and government approval.',
    notes: {
      explain:
        'Show the geographic progression solely across Telangana (Hyderabad → Regional corridors → Statewide across Warangal, Karimnagar, Nizamabad, Khammam, and 97 depots) alongside the simplified government command dashboard.',
      numbers:
        `Statewide target footprint: ${fmtInrGrouped(SOURCE_INPUTS.buses)} buses, ${fmtInrGrouped(SOURCE_INPUTS.routes)} routes, ${SOURCE_INPUTS.depots} depots, and ${fmtNum(SOURCE_INPUTS.dailyPassengerJourneys / 1e5)} lakh daily passenger journeys. Dashboard metrics shown are illustrative.`,
      matters:
        'Gives Transport and Finance leadership live audit visibility while keeping statewide deployment strictly gated on pilot verification.',
      transition:
        'We conclude with our final summary and formal pilot approval request.',
    },
  },

  /* ── SLIDE 12 — FINAL PROPOSAL TO TELANGANA GOVERNMENT ────────────────────── */
  {
    kind: 'tg-closing',
    id: 'slide-12-closing',
    sectionTitle: 'Final Proposal',
    headline: 'A smarter transport system.\n*A stronger financial future for Telangana.*',
    highlights: [
      {
        value: `₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr`,
        label: 'Potential annual commercial revenue',
        accent: 'emerald',
      },
      {
        value: `₹${fmtNum(TGSRTC_FINANCE.minCombinedImprovementCr)}–₹${fmtNum(TGSRTC_FINANCE.maxCombinedImprovementCr)} Cr`,
        label: 'Illustrative savings & fare gains',
        accent: 'teal',
      },
      {
        value: `₹${INVESTMENT_TOTALS.pilotMinLakh}–₹${INVESTMENT_TOTALS.pilotMaxLakh} Lakh`,
        label: 'CSR & externally funded pilot budget',
        accent: 'marigold',
      },
      {
        value: `${SOURCE_INPUTS.pilotDurationDays} Days`,
        label: 'Hyderabad pilot implementation window',
        accent: 'sky',
      },
    ],
    zeroCapexNote: 'Target ₹0 upfront government capex (subject to funding confirmation)',
    approvalTitle: 'Approval Requested · Government of Telangana & TGSRTC',
    approvalRequest:
      'Sanction a non-exclusive 60-day Hyderabad pilot across ~200 TGSRTC buses, subject to CSR funding readiness and technical sign-off.',
    brand: {
      name: 'Transit',
      tagline: 'Digital Mobility. Transparent Governance. Sustainable Revenue.',
      preparedFor: 'Prepared for Government of Telangana & TGSRTC',
    },
    image: '/images/tgsrtc-cover-bus.jpg',
    notes: {
      explain:
        'Close cleanly with the four revised financial & pilot highlights, the conditional ₹0 State capex statement, and the exact non-exclusive 60-day Hyderabad proof-of-concept request.',
      numbers:
        `Summarize accurately: ₹${fmtNum(cons.annualCrExact)}–₹${fmtNum(agg.annualCrExact)} Cr potential gross commercial revenue (25p–₹1/ticket), ₹${fmtNum(TGSRTC_FINANCE.minCombinedImprovementCr)}–₹${fmtNum(TGSRTC_FINANCE.maxCombinedImprovementCr)} Cr illustrative combined expenditure & fare improvement (no overlap), ₹35–₹55 lakh CSR-supported/externally funded pilot budget, and 60 days across ~200 Hyderabad buses.`,
      matters:
        'Frames a financially responsible, low-risk decision for Telangana leadership: prove the numbers on 200 buses before any statewide commitment.',
      transition:
        'Thank you. We are ready for your questions and guidance on the pilot review.',
    },
  },
]
