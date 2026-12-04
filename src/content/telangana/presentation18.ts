import type { SlideSpec } from '../types'
import {
  FUNNEL_ASSUMPTIONS,
  INVESTMENT,
  MAHALAKSHMI,
  PLANNING_SCENARIOS,
  REVENUE_SHARE,
  SAVINGS_BENCHMARKS,
  TG_BASELINE,
  getSensitivityMatrix,
  getSubsidySavingsScenarios,
} from './blueprintModel'

const cons = PLANNING_SCENARIOS.conservative
const mod = PLANNING_SCENARIOS.moderate
const agg = PLANNING_SCENARIOS.aggressive
const sensitivity = getSensitivityMatrix()
const subsidyBars = getSubsidySavingsScenarios()

const fmtCr = (n: number) => `₹${n.toFixed(2)} Cr`
const fmtLakh = (n: number) => `₹${n.toFixed(2)} lakh`

export const telanganaPresentation18: SlideSpec[] = [
  /* ── SLIDE 01 — PREMIUM COVER PAGE ────────────────────────────────────────── */
  {
    kind: 'tg-cover',
    id: 'slide-01-cover',
    sectionTitle: 'Cover',
    title: 'Transit',
    subtitle: 'Integrated Public Transport Platform',
    supportingTitle: 'TGSRTC Digital Transformation & Non-Fare Revenue Blueprint',
    description:
      'Digital ticketing, verified Mahalakshmi free travel, intelligent passenger monitoring and sustainable non-fare revenue generation for Telangana.',
    image: '/images/tgsrtc-cover-bus.jpg',
    meta: [
      {
        label: 'PREPARED FOR',
        lines: ['Government of Telangana', 'Transport Department & TGSRTC'],
      },
      {
        label: 'STATEWIDE SCOPE',
        lines: [
          `${TG_BASELINE.buses.toLocaleString('en-IN')} buses`,
          `${TG_BASELINE.routes.toLocaleString('en-IN')} routes · ${TG_BASELINE.depots} depots`,
        ],
      },
      {
        label: 'COMMERCIAL MODEL',
        lines: ['Public-private partnership', 'Proposed revenue sharing'],
      },
      {
        label: 'IMPLEMENTATION',
        lines: [`${INVESTMENT.pilotDays}-day Hyderabad pilot`, 'Phased statewide expansion'],
      },
    ],
    notes: {
      explain:
        'Open by introducing Transit not as a standalone mobile app, but as a public digital transport infrastructure proposal built specifically for Telangana and TGSRTC.',
      numbers:
        'Anchor the scale immediately: 10,221 buses across 2,889 routes and 97 depots, beginning with a focused 60-day pilot in Hyderabad before any statewide decision.',
      matters:
        'Signals respect for government priorities from slide one: non-fare revenue generation, zero upfront pilot capital, and full protection of Mahalakshmi beneficiaries.',
      transition:
        'Let us walk through the ten core policy, financial, and operational questions this briefing answers.',
    },
  },

  /* ── SLIDE 02 — TEN QUESTIONS. CLEAR ANSWERS. ─────────────────────────────── */
  {
    kind: 'tg-agenda',
    id: 'slide-02-agenda',
    sectionTitle: 'Executive Agenda',
    headline: 'Ten questions.\n*Clear answers.*',
    support:
      'Structured for Transport and Finance Department leadership: citizen benefits first, commercial revenue math second, fiscal accountability and 60-day execution third.',
    items: [
      {
        num: '01',
        title: 'Target Users & Citizen Benefits',
        description: 'Tailored digital and assisted journeys for children, students, adults, and women.',
      },
      {
        num: '02',
        title: 'Government Partnership',
        description: 'Partner-funded pilot with zero upfront State capital and clear TGSRTC control.',
      },
      {
        num: '03',
        title: 'Advertising Revenue',
        description: 'Approved digital ticket and WhatsApp placements creating non-fare commercial income.',
      },
      {
        num: '04',
        title: 'Technology & Scalability',
        description: 'iTIMS-compatible core built for Telangana, replicable across future state RTCs.',
      },
      {
        num: '05',
        title: 'Telangana Statewide Expansion',
        description: 'Roll out across Telangana first, then scalable to AP, Tamil Nadu & Karnataka.',
      },
      {
        num: '06',
        title: 'Revenue Model & Financial Projections',
        description: 'Transparent 30% adoption scenarios projecting ₹8.03 Cr to ₹56.90 Cr gross annually.',
      },
      {
        num: '07',
        title: 'Government Financial Benefits',
        description: '30%–40% TGSRTC revenue share plus auditable Mahalakshmi and paper savings.',
      },
      {
        num: '08',
        title: 'Development Cost & Investment',
        description: '₹35–₹55 lakh partner-funded pilot followed by conditional statewide investment.',
      },
      {
        num: '09',
        title: 'Data Accuracy & Security',
        description: 'Role-based access, offline sync, audit trails, and strict citizen privacy safeguards.',
      },
      {
        num: '10',
        title: '60-Day Implementation Plan',
        description: 'Four-stage Hyderabad proof of concept across 200 buses with measurable review gates.',
      },
    ],
    notes: {
      explain:
        'Give Ministers and Secretaries a quick roadmap of the 15-minute briefing so they know every commercial, technical, and governance question will be answered directly.',
      numbers:
        'Point out that items 06, 07, 08, and 10 carry the core financial decisions: projected revenue ranges, TGSRTC share, ₹0 State pilot capex, and the 60-day schedule.',
      matters:
        'Demonstrates an organized, government-ready proposal rather than an informal product pitch.',
      transition:
        'First, let us see how the platform improves daily bus travel for four key citizen groups across Telangana.',
    },
  },

  /* ── SLIDE 03 — ONE PLATFORM, FOUR TAILORED JOURNEYS ──────────────────────── */
  {
    kind: 'tg-audiences',
    id: 'slide-03-audiences',
    sectionTitle: 'Citizen Journeys',
    headline: 'One platform, *four tailored journeys.*',
    audiences: [
      {
        icon: 'backpack',
        name: 'Children',
        tagline: 'Safety & parent visibility',
        accent: 'sky',
        features: [
          'Digital child travel cards.',
          'Parent boarding notifications.',
          'Live bus tracking.',
        ],
        benefit: 'Safer everyday journeys.',
      },
      {
        icon: 'graduation',
        name: 'Students',
        tagline: 'Fast digital concessions',
        accent: 'teal',
        features: [
          'Digital concession passes.',
          'Online pass renewal.',
          'Saved college routes and bus alerts.',
        ],
        benefit: 'Less waiting and easier student travel.',
      },
      {
        icon: 'briefcase',
        name: 'Adults',
        tagline: 'Cashless convenience',
        accent: 'marigold',
        features: [
          'Cashless digital ticket booking.',
          'Seat reservations on eligible services.',
          'Digital travel history.',
        ],
        benefit: 'Convenient and transparent travel.',
      },
      {
        icon: 'shield',
        name: 'Women',
        tagline: 'Verified Mahalakshmi travel',
        accent: 'rose',
        features: [
          'Verified Mahalakshmi zero-fare tickets.',
          'Simplified eligibility verification.',
          'SOS and live bus tracking.',
        ],
        benefit: 'Accessible free travel with improved accountability.',
      },
    ],
    footnote: 'Works via app, WhatsApp, or smart cards for passengers without smartphones.',
    notes: {
      explain:
        'Walk across the four cards left to right: safety telemetry for schoolchildren, queue-free renewals for students, cashless ease for daily commuters, and dignified verified access for women under Mahalakshmi.',
      numbers:
        'Highlight that one unified platform serves all four passenger segments instead of maintaining disconnected apps.',
      matters:
        'Every feature translates directly into citizen goodwill—especially reduced depot queues for students and safety/SOS assurance for women and parents.',
      transition:
        'Beyond citizen service, here is the core financial opportunity this platform unlocks for Telangana.',
    },
  },

  /* ── SLIDE 04 — THE FINANCIAL OPPORTUNITY ─────────────────────────────────── */
  {
    kind: 'tg-financial-opportunity',
    id: 'slide-04-financial-opportunity',
    sectionTitle: 'Financial Opportunity',
    headline: 'A new *financial opportunity* for Telangana.',
    intro:
      'Commercial non-fare revenue and transparent digital records without increasing passenger fares or requiring upfront government pilot capital.',
    kpis: [
      {
        value: `₹${cons.annualCr.toFixed(2)}–₹${agg.annualCr.toFixed(2)} Cr`,
        label: 'Potential annual gross commercial revenue.',
        sub: 'Commercial projection at 30% digital adoption across Conservative to Aggressive yields.',
        tag: 'Commercial Projection',
        accent: 'emerald',
      },
      {
        value: `₹${cons.tgsrtcMinCr.toFixed(2)}–₹${agg.tgsrtcMaxCr.toFixed(2)} Cr`,
        label: 'Potential annual TGSRTC commercial revenue share.',
        sub: 'Proposed 30%–40% share of gross commercial revenue, subject to contract.',
        tag: 'Proposed TGSRTC Share',
        accent: 'marigold',
      },
      {
        value: '₹165–₹264 Cr',
        label: 'Illustrative annual subsidy savings under a hypothetical 5%–8% reduction in avoidable expenditure.',
        sub: 'Sensitivity scenario on ₹3,305 Cr Mahalakshmi allocation; not a claim of measured leakage.',
        tag: 'Hypothetical Savings Scenario',
        accent: 'teal',
      },
      {
        value: '₹0',
        label: 'Proposed upfront government capital contribution for the pilot.',
        sub: `Indicative ${INVESTMENT.pilotDays}-day Hyderabad pilot (₹${INVESTMENT.pilotBudgetMinLakh}–₹${INVESTMENT.pilotBudgetMaxLakh} lakh) is 100% technology partner-funded.`,
        tag: 'Proposed Pilot Capex',
        accent: 'sky',
      },
    ],
    flowSteps: [
      { label: 'Digital Tickets', sub: 'App, WhatsApp & assisted QR', accent: 'sky' },
      { label: 'Advertising Revenue', sub: 'Approved ticket placements', accent: 'marigold' },
      { label: 'TGSRTC Revenue Share', sub: '30%–40% gross commercial share', accent: 'emerald' },
      { label: 'Financial Sustainability', sub: 'Zero fare hike · Auditable records', accent: 'teal' },
    ],
    footnote:
      'Projections assume 30% adoption; subsidy savings are illustrative scenarios pending pilot audit.',
    notes: {
      explain:
        'This is the executive summary slide for Finance and Transport officials: four numbers summarize potential revenue, TGSRTC share, illustrative fiscal protection, and zero upfront State pilot cost.',
      numbers:
        'Clearly distinguish each category: ₹8.03–₹56.90 Cr is gross projected ad revenue; ₹2.41–₹22.76 Cr is TGSRTC’s 30%–40% share; ₹165–₹264 Cr is an illustrative 5%–8% sensitivity on ₹3,305 Cr (not confirmed leakage); ₹0 is requested from government for the pilot.',
      matters:
        'Separating verified baselines, commercial projections, and hypothetical savings builds immediate credibility with Finance Department reviewers.',
      transition:
        'Let us look at the existing TGSRTC network baseline that makes this scale achievable.',
    },
  },

  /* ── SLIDE 05 — TGSRTC AT A GLANCE ────────────────────────────────────────── */
  {
    kind: 'tg-baseline',
    id: 'slide-05-baseline',
    sectionTitle: 'TGSRTC Baseline',
    headline: 'An existing network. *An extraordinary opportunity.*',
    dominantStat: {
      value: `${TG_BASELINE.dailyPassengerJourneysLakh}`,
      unit: 'lakh',
      label: 'Daily passenger journeys across Telangana',
      sub: 'Daily commuter journeys (not unique individuals) form the existing physical network Transit digitizes.',
    },
    stats: [
      {
        value: TG_BASELINE.buses.toLocaleString('en-IN'),
        label: 'Buses',
        sub: 'Statewide operating fleet',
        accent: 'marigold',
        icon: 'bus',
      },
      {
        value: TG_BASELINE.routes.toLocaleString('en-IN'),
        label: 'Routes',
        sub: 'Urban & district corridors',
        accent: 'teal',
        icon: 'route',
      },
      {
        value: `${TG_BASELINE.depots}`,
        label: 'Depots',
        sub: 'Statewide operational base',
        accent: 'sky',
        icon: 'building',
      },
      {
        value: `${TG_BASELINE.occupancyPct.toFixed(2)}%`,
        label: 'Occupancy ratio',
        sub: 'High fleet utilization across routes',
        accent: 'emerald',
        icon: 'users',
      },
      {
        value: `${TG_BASELINE.annualPassengerJourneysCr.toFixed(2)} Cr`,
        label: 'Estimated annual passenger journeys',
        sub: '61.14 lakh daily journeys × 365 days',
        accent: 'marigold',
        icon: 'trending',
      },
    ],
    support:
      "Transit builds on Telangana's existing public transportation network rather than creating an entirely new transport infrastructure.",
    image: '/images/hyderabad-commuters-bus.jpg',
    footnote:
      'Reported proposal baselines pending official TGSRTC verification (10,221 buses · 2,889 routes · 97 depots).',
    notes: {
      explain:
        'Emphasize that TGSRTC already operates one of India’s busiest public bus networks—Transit overlays a digital commercial and accountability layer onto existing buses, routes, and depots.',
      numbers:
        '61.14 lakh daily passenger journeys multiplied by 365 days equals 223.16 crore annual passenger journeys, supported by 10,221 buses, 2,889 routes, 97 depots, and 87.90% occupancy.',
      matters:
        'Government does not need to buy new buses or build new stations to unlock digital ticketing and non-fare revenue.',
      transition:
        'Given this massive daily scale, let us examine what changes operationally when moving from manual steps to Transit.',
    },
  },

  /* ── SLIDE 06 — WHY TELANGANA NEEDS TRANSIT ───────────────────────────────── */
  {
    kind: 'tg-before-after',
    id: 'slide-06-before-after',
    sectionTitle: 'Operational Case',
    headline: 'From manual processes to *intelligent public transportation.*',
    intro: 'Replacing manual paper friction with fast digital ticketing and audit-ready reporting.',
    challenges: [
      {
        title: 'Manual ticket verification.',
        detail: 'Time-intensive paper checks slow boarding at peak Hyderabad stops.',
        icon: 'clock',
      },
      {
        title: 'Physical identity checks.',
        detail: 'Repeated manual inspection creates friction for women and concession riders.',
        icon: 'users',
      },
      {
        title: 'Paper ticket expenditure.',
        detail: 'Ongoing thermal paper roll printing and distribution costs across 97 depots.',
        icon: 'ticket',
      },
      {
        title: 'Cash handling discrepancies.',
        detail: 'Loose-change delays and manual end-of-shift cash reconciliation.',
        icon: 'coins',
      },
      {
        title: 'Limited passenger-level journey analytics.',
        detail: 'Aggregate ticket counts lack route-hour origin-destination visibility.',
        icon: 'barChart',
      },
      {
        title: 'Untapped digital advertising opportunities.',
        detail: 'Zero digital ad revenue captured from millions of daily commuter journeys.',
        icon: 'megaphone',
      },
    ],
    solutions: [
      {
        title: 'Digital QR ticketing.',
        detail: 'Fast, verifiable optical QR passes issued via Transit app or WhatsApp.',
        icon: 'qr',
      },
      {
        title: 'Authorized digital eligibility verification.',
        detail: 'Government-approved verification supporting instant zero-fare validation.',
        icon: 'shield',
      },
      {
        title: 'Reduced paper dependence.',
        detail: 'Direct thermal paper savings as commuters shift to digital passes.',
        icon: 'fileCheck',
      },
      {
        title: 'Cashless payments.',
        detail: 'Direct UPI and digital settlements integrated into depot accounts.',
        icon: 'card',
      },
      {
        title: 'Real-time operational reporting.',
        detail: 'Route-level occupancy and boarding insights for depot scheduling.',
        icon: 'activity',
      },
      {
        title: 'New commercial revenue channels.',
        detail: 'Approved sponsored banners and hyperlocal offers on paid digital tickets.',
        icon: 'trending',
      },
    ],
    image: '/images/hyderabad-commuters-bus.jpg',
    footnote:
      'Designed to modernize operations and auditability; does not imply confirmed fraud.',
    notes: {
      explain:
        'Present this side-by-side comparison clearly: on the left are everyday operational friction points; on the right are practical digital upgrades that assist conductors rather than replacing them.',
      numbers:
        'Point out that paper reduction, cashless UPI settlement, and digital ad inventory all originate from the same QR workflow.',
      matters:
        'Frames modernization constructively around operational efficiency, conductor ease, and new commercial revenue—not accusations of misconduct.',
      transition:
        'Let us see how simple this 5-step experience is for a passenger and bus conductor.',
    },
  },

  /* ── SLIDE 07 — HOW TRANSIT WORKS ─────────────────────────────────────────── */
  {
    kind: 'tg-how-it-works',
    id: 'slide-07-how-it-works',
    sectionTitle: 'System Workflow',
    headline: 'A *simpler journey* for every passenger.',
    steps: [
      {
        num: '01',
        title: 'Open Transit or WhatsApp.',
        detail: 'Use app or WhatsApp chat.',
        icon: 'phone',
      },
      {
        num: '02',
        title: 'Select route and destination.',
        detail: 'Pick bus route and stop.',
        icon: 'pin',
      },
      {
        num: '03',
        title: 'Buy ticket or zero-fare pass.',
        detail: 'Pay via UPI or ₹0 pass.',
        icon: 'ticket',
      },
      {
        num: '04',
        title: 'Conductor scans QR ticket.',
        detail: 'Quick optical verification.',
        icon: 'qr',
      },
      {
        num: '05',
        title: 'Records update automatically.',
        detail: 'Feeds depot & audit logs.',
        icon: 'database',
      },
    ],
    itimsNote:
      'Proposed integration with existing compatible Android iTIMS devices.',
    nonSmartphoneNote:
      'Physical smart cards or assisted ticketing for passengers without smartphones.',
    image: '/images/hyderabad-commuters-bus.jpg',
    footnote:
      'Conceptual product interfaces shown; paid and Mahalakshmi zero-fare journeys stay clearly separate.',
    notes: {
      explain:
        'Walk through the 5 steps in under 20 seconds so every non-technical official can picture a commuter boarding a bus in Hyderabad.',
      numbers:
        'Highlight the three key operational pillars below the steps: WhatsApp access (no mandatory app download), separate Mahalakshmi zero-fare verification, and compatibility testing with existing Android iTIMS devices.',
      matters:
        'Directly reassures officials that citizens without smartphones will never be excluded and existing bus hardware is respected.',
      transition:
        'Let us look closely at how Transit protects the flagship Mahalakshmi free-travel scheme.',
    },
  },

  /* ── SLIDE 08 — MAHALAKSHMI DIGITAL TRANSFORMATION ────────────────────────── */
  {
    kind: 'tg-mahalakshmi',
    id: 'slide-08-mahalakshmi',
    sectionTitle: 'Mahalakshmi Accountability',
    headline: 'Protecting free travel. *Strengthening accountability.*',
    image: '/images/hyderabad-commuters-bus.jpg',
    stats: [
      {
        value: '34.4–35 lakh',
        label: 'Reported daily free-travel journeys',
        sub: 'Women travelling free across TGSRTC ordinary and express services',
        accent: 'rose',
      },
      {
        value: '~126.5 Cr',
        label: 'Estimated annual free-travel journeys',
        sub: 'Derived from ~34.65 lakh daily average × 365 days',
        accent: 'marigold',
      },
      {
        value: '₹3,305 Cr',
        label: 'Estimated annual scheme allocation',
        sub: 'Proposal baseline for Mahalakshmi reimbursement analysis',
        accent: 'teal',
      },
    ],
    processSteps: [
      'Eligibility Verification',
      'Zero-Fare QR Ticket',
      'Conductor Scan',
      'Verified Journey Record',
      'Reimbursement Audit',
    ],
    benefits: [
      'Transparent subsidy reimbursement.',
      'Reduced duplicate or invalid claims.',
      'Simplified verification.',
      'Auditable journey records.',
      'Protection of legitimate beneficiaries.',
    ],
    safeguardNote:
      'Eligible women without smartphones will never lose free travel—smart cards and assisted ticketing remain available, subject to government privacy approval.',
    footnote:
      'Baseline Mahalakshmi figures from Blueprint PDF pending Finance & TGSRTC verification.',
    notes: {
      explain:
        'Reassure the Minister and senior officials that Mahalakshmi continues 100% free of cost for every eligible woman—Transit simply strengthens the audit trail behind government reimbursement.',
      numbers:
        '34.4–35 lakh daily free trips (~126.5 crore trips a year) represent a ₹3,305 crore annual fiscal commitment, making verifiable trip-level records vital for Finance and Transport alignment.',
      matters:
        'Protects legitimate women beneficiaries while giving Finance Department officials transparent, auditable proof for every rupee reimbursed to TGSRTC.',
      transition:
        'Now let us examine how paid digital tickets generate new non-fare commercial revenue for TGSRTC.',
    },
  },

  /* ── SLIDE 09 — TURNING TICKETS INTO REVENUE ──────────────────────────────── */
  {
    kind: 'tg-ad-funnel',
    id: 'slide-09-ad-funnel',
    sectionTitle: 'Monetization Funnel',
    headline: 'Every digital ticket *creates commercial value.*',
    businessModel:
      'Advertisers pay to reach commuters through approved digital ticket placements, creating additional revenue without increasing passenger fares.',
    funnelSteps: [
      {
        value: `${TG_BASELINE.dailyPassengerJourneysLakh.toFixed(2)} lakh`,
        label: 'Daily passenger journeys',
        sub: 'Existing TGSRTC statewide baseline',
        accent: 'sky',
        widthPct: 100,
      },
      {
        value: `${Math.round(FUNNEL_ASSUMPTIONS.planningAdoptionPct * 100)}%`,
        label: 'Assumed digital adoption',
        sub: 'Planning baseline assumption',
        accent: 'teal',
        widthPct: 78,
      },
      {
        value: `${FUNNEL_ASSUMPTIONS.dailyDigitalSessionsLakh.toFixed(2)} lakh`,
        label: 'Daily digital ticket sessions',
        sub: `${TG_BASELINE.dailyPassengerJourneysLakh.toFixed(2)} lakh × ${Math.round(FUNNEL_ASSUMPTIONS.planningAdoptionPct * 100)}%`,
        accent: 'marigold',
        widthPct: 62,
      },
      {
        value: `${FUNNEL_ASSUMPTIONS.impressionsPerTicket.toFixed(1)}×`,
        label: 'Potential advertising impressions per ticket',
        sub: 'Booking, active pass & inspection opens',
        accent: 'rose',
        widthPct: 50,
      },
      {
        value: `${FUNNEL_ASSUMPTIONS.dailyImpressionsLakh.toFixed(2)} lakh`,
        label: 'Potential daily advertising impressions',
        sub: `${FUNNEL_ASSUMPTIONS.dailyDigitalSessionsLakh.toFixed(2)} lakh × ${FUNNEL_ASSUMPTIONS.impressionsPerTicket.toFixed(1)} impressions`,
        accent: 'emerald',
        widthPct: 74,
      },
      {
        value: `${FUNNEL_ASSUMPTIONS.monthlyImpressionsCr.toFixed(2)} Cr`,
        label: 'Potential monthly impressions',
        sub: `${FUNNEL_ASSUMPTIONS.dailyImpressionsLakh.toFixed(2)} lakh × ${TG_BASELINE.daysPerMonth} days (inventory capacity)`,
        accent: 'emerald',
        widthPct: 90,
      },
    ],
    footnote:
      '13.76 Cr is potential monthly inventory capacity, not guaranteed monetized impressions.',
    notes: {
      explain:
        'Show visually on the phone mockup where the sponsored ad lives—cleanly beneath the QR code on paid digital tickets—so it never blocks ticket scanning.',
      numbers:
        'Walk step by step down the funnel: 61.14 lakh daily journeys × 30% assumed adoption = 18.34 lakh daily digital sessions × 2.5 views = 45.86 lakh daily impressions = 13.76 crore monthly inventory impressions.',
      matters:
        'Makes it crystal clear that revenue comes from commercial advertisers, not from higher bus fares.',
      transition:
        'Advertising on the ticket screen is just one of six non-fare revenue engines built into the platform.',
    },
  },

  /* ── SLIDE 10 — SIX REVENUE GENERATION CHANNELS ───────────────────────────── */
  {
    kind: 'tg-revenue-channels',
    id: 'slide-10-revenue-channels',
    sectionTitle: 'Revenue Engines',
    headline: 'Six revenue engines. *One sustainable platform.*',
    channels: [
      {
        num: '01',
        title: 'Digital Advertising',
        icon: 'megaphone',
        accent: 'marigold',
        description: 'Sponsored banners and programmatic advertising on digital tickets.',
        whoPays: 'Brands & ad networks',
        howEarned: 'CPM / per-impression fees',
        visualTag: 'In-Ticket Banner',
      },
      {
        num: '02',
        title: 'Hyperlocal Advertising',
        icon: 'store',
        accent: 'emerald',
        description: 'Local hospitals, supermarkets, educational institutions and retailers.',
        whoPays: 'Route-corridor businesses',
        howEarned: 'Geo-targeted placements',
        visualTag: 'Corridor Pin',
      },
      {
        num: '03',
        title: 'Sponsored Offers',
        icon: 'sparkles',
        accent: 'sky',
        description: 'Approved coupons, brand campaigns and affiliate commissions.',
        whoPays: 'Consumer & retail brands',
        howEarned: 'Campaign & redemption fees',
        visualTag: 'Verified Coupon',
      },
      {
        num: '04',
        title: 'Women & SHG Marketplace',
        icon: 'shoppingBag',
        accent: 'rose',
        description: 'Contextual promotions supporting local businesses and self-help groups.',
        whoPays: 'Sponsored partners / merchants',
        howEarned: 'Curated listing & referral share',
        visualTag: 'Local Empowerment',
      },
      {
        num: '05',
        title: 'Last-Mile Partnerships',
        icon: 'route',
        accent: 'teal',
        description: 'Approved referral partnerships and transport service cross-selling.',
        whoPays: 'Mobility & service partners',
        howEarned: 'Referral & booking commissions',
        visualTag: 'First/Last Mile',
      },
      {
        num: '06',
        title: 'Corporate & Student Partnerships',
        icon: 'building',
        accent: 'marigold',
        description: 'Institutional travel programs, corporate passes and service partnerships.',
        whoPays: 'Employers & institutions',
        howEarned: 'Program & facilitation fees',
        visualTag: 'B2B / Campus',
      },
    ],
    whatsappBanner:
      'WhatsApp sponsored messages provide an additional compliant delivery channel.',
    footnote:
      'Existing ticket fares are never counted as new non-fare revenue; all ads require TGSRTC approval.',
    notes: {
      explain:
        'Present all six commercial streams uniformly, noting who pays and how revenue is generated, plus WhatsApp as an additional compliant delivery channel.',
      numbers:
        'Deliberately avoid inventing per-channel revenue splits without commercial contracts; consolidated yield scenarios are modeled next.',
      matters:
        'Channel 04 (Women & SHG Marketplace) and Channel 02 (Hyperlocal Businesses) ensure local Telangana enterprises benefit directly from commuter traffic.',
      transition:
        'Now let us translate these commercial channels into conservative, moderate, and aggressive annual revenue projections.',
    },
  },

  /* ── SLIDE 11 — ANNUAL REVENUE PROJECTIONS ────────────────────────────────── */
  {
    kind: 'tg-revenue-projections',
    id: 'slide-11-revenue-projections',
    sectionTitle: 'Revenue Projections',
    headline: '₹8.03 crore to ₹56.90 crore *in potential annual revenue.*',
    formula: 'Daily passenger journeys × Digital adoption × Revenue per ticket × 365 days',
    scenarios: [
      {
        key: 'conservative',
        label: 'Conservative',
        annualCr: fmtCr(cons.annualCr),
        revenuePerTicket: `₹${cons.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(cons.dailyLakh),
        monthlyText: fmtLakh(cons.monthlyLakh),
        accent: 'sky',
        tgsrtcShareRange: `₹${cons.tgsrtcMinCr.toFixed(2)}–₹${cons.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
      {
        key: 'moderate',
        label: 'Moderate',
        annualCr: fmtCr(mod.annualCr),
        revenuePerTicket: `₹${mod.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(mod.dailyLakh),
        monthlyText: fmtCr(mod.monthlyCr),
        accent: 'marigold',
        featured: true,
        tgsrtcShareRange: `₹${mod.tgsrtcMinCr.toFixed(2)}–₹${mod.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
      {
        key: 'aggressive',
        label: 'Aggressive',
        annualCr: fmtCr(agg.annualCr),
        revenuePerTicket: `₹${agg.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(agg.dailyLakh),
        monthlyText: fmtCr(agg.monthlyCr),
        accent: 'emerald',
        tgsrtcShareRange: `₹${agg.tgsrtcMinCr.toFixed(2)}–₹${agg.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
    ],
    footnote:
      'Assumes 30% adoption (18.34L daily sessions); actual revenue depends on ad demand & fill rates.',
    notes: {
      explain:
        'Focus ministerial attention on the highlighted Moderate scenario (₹23.43 Cr/year) as the balanced planning benchmark, bounded by Conservative (₹8.03 Cr) and Aggressive (₹56.90 Cr).',
      numbers:
        'Using 18.34 lakh daily digital sessions (30% of 61.14 lakh): at ₹0.12/ticket = ₹2.20L/day (₹66.02L/mo, ₹8.03 Cr/yr); at ₹0.35/ticket = ₹6.42L/day (₹1.93 Cr/mo, ₹23.43 Cr/yr); at ₹0.85/ticket = ₹15.59L/day (₹4.68 Cr/mo, ₹56.90 Cr/yr).',
      matters:
        'Even at modest commercial yields (₹0.12 to ₹0.35 per digital ticket), TGSRTC’s high daily volume creates a meaningful recurring revenue stream.',
      transition:
        'What happens if digital adoption starts lower at 10% or scales above 30% over time? Let us examine the adoption sensitivity.',
    },
  },

  /* ── SLIDE 12 — REVENUE GROWTH WITH DIGITAL ADOPTION ──────────────────────── */
  {
    kind: 'tg-adoption-growth',
    id: 'slide-12-adoption-growth',
    sectionTitle: 'Adoption Sensitivity',
    headline: 'Higher digital adoption. *Greater revenue potential.*',
    support: 'As more passengers adopt digital tickets, the potential commercial inventory increases.',
    rows: sensitivity.map((r) => ({
      adoptionLabel: r.adoptionLabel,
      sessionsLakh: r.sessionsLakh.toFixed(2),
      conservativeCr: r.conservativeCr,
      moderateCr: r.moderateCr,
      aggressiveCr: r.aggressiveCr,
      isBaseline: r.isPlanningBaseline,
    })),
    footnote:
      'Sensitivity analysis (not a forecast): 61.14L × adoption × yield × 365 (30% Agg = ₹56.91 Cr unrounded).',
    notes: {
      explain:
        'Show how commercial inventory scales proportionally as passengers adopt digital ticketing—while keeping 30% highlighted as the baseline planning assumption.',
      numbers:
        'At 10% adoption: ₹2.68 Cr / ₹7.81 Cr / ₹18.97 Cr. At 30%: ₹8.03 Cr / ₹23.43 Cr / ₹56.91 Cr. At 50%: ₹13.39 Cr / ₹39.05 Cr / ₹94.84 Cr. At 75%: ₹20.08 Cr / ₹58.58 Cr / ₹142.27 Cr.',
      matters:
        'Demonstrates that even at a cautious 10% adoption level during early roll-out, commercial revenue remains viable.',
      transition:
        'Next, let us look at the exact share of this gross revenue that flows directly to TGSRTC.',
    },
  },

  /* ── SLIDE 13 — HOW MUCH TGSRTC EARNS ─────────────────────────────────────── */
  {
    kind: 'tg-revenue-share',
    id: 'slide-13-revenue-share',
    sectionTitle: 'TGSRTC Revenue Share',
    headline: 'A *recurring revenue stream* for TGSRTC.',
    arrangementBadge: 'Proposed 30%–40% Gross Commercial Share to TGSRTC · Subject to Contract',
    scenarios: [
      {
        key: 'conservative',
        label: 'Conservative',
        annualCr: fmtCr(cons.annualCr),
        revenuePerTicket: `₹${cons.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(cons.dailyLakh),
        monthlyText: fmtLakh(cons.monthlyLakh),
        accent: 'sky',
        tgsrtcShareRange: `₹${cons.tgsrtcMinCr.toFixed(2)}–₹${cons.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
      {
        key: 'moderate',
        label: 'Moderate',
        annualCr: fmtCr(mod.annualCr),
        revenuePerTicket: `₹${mod.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(mod.dailyLakh),
        monthlyText: fmtCr(mod.monthlyCr),
        accent: 'marigold',
        featured: true,
        tgsrtcShareRange: `₹${mod.tgsrtcMinCr.toFixed(2)}–₹${mod.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
      {
        key: 'aggressive',
        label: 'Aggressive',
        annualCr: fmtCr(agg.annualCr),
        revenuePerTicket: `₹${agg.revenuePerTicketInr.toFixed(2)}`,
        dailyLakh: fmtLakh(agg.dailyLakh),
        monthlyText: fmtCr(agg.monthlyCr),
        accent: 'emerald',
        tgsrtcShareRange: `₹${agg.tgsrtcMinCr.toFixed(2)}–₹${agg.tgsrtcMaxCr.toFixed(2)} Cr`,
      },
    ],
    exampleSplit: {
      scenarioLabel: 'Illustrative Revenue-Sharing Example · Moderate Scenario at 35% Midpoint',
      totalCr: mod.annualCr,
      tgsrtcCr: mod.tgsrtcMidCr,
      tgsrtcPct: Math.round(REVENUE_SHARE.midpointShare * 100),
      partnerCr: mod.partnerMidCr,
      partnerPct: Math.round((1 - REVENUE_SHARE.midpointShare) * 100),
      disclaimer: 'Partner allocation is before operating expenses, ad-sales commissions & taxes',
    },
    footnote:
      'Proposed 30%–40% gross commercial share (not partner net profit); subject to formal contract.',
    notes: {
      explain:
        'Present TGSRTC’s exact annual share across all three scenarios and illustrate the split cleanly using the Moderate scenario at a 35% midpoint.',
      numbers:
        '30%–40% of ₹8.03 Cr = ₹2.41–₹3.21 Cr; of ₹23.43 Cr = ₹7.03–₹9.37 Cr (₹8.20 Cr at 35%); of ₹56.90 Cr = ₹17.07–₹22.76 Cr. The partner’s ₹15.23 Cr (65%) must fund technology, hosting, sales commissions, support, and taxes.',
      matters:
        'Gives TGSRTC a clean top-line share without taking on ad-sales overhead or operating cost risk.',
      transition:
        'Alongside new commercial revenue, let us look at how digital records help protect public expenditure.',
    },
  },

  /* ── SLIDE 14 — GOVERNMENT FINANCIAL SAVINGS ──────────────────────────────── */
  {
    kind: 'tg-gov-savings',
    id: 'slide-14-gov-savings',
    sectionTitle: 'Public Expenditure Protection',
    headline: 'Generate new revenue. *Protect public expenditure.*',
    allocationBaseCr: MAHALAKSHMI.annualAllocationCr,
    subsidyBars: subsidyBars.map((b) => ({
      pctLabel: b.pctLabel,
      savingsCr: b.savingsCr,
      highlighted: b.rate >= 0.05,
    })),
    paperSaving: {
      range: `₹${SAVINGS_BENCHMARKS.paperSavingsMinCr.toFixed(2)}–₹${SAVINGS_BENCHMARKS.paperSavingsMaxCr.toFixed(2)} Cr`,
      label: 'Paper ticket cost reduction',
      detail:
        'Illustrative annual direct thermal paper savings calculated from PDF ticket volumes, replacement rates, and unit costs.',
    },
    fareImprovement: {
      range: `₹${SAVINGS_BENCHMARKS.paidFareImprovementMinCr}–₹${SAVINGS_BENCHMARKS.paidFareImprovementMaxCr} Cr`,
      label: 'Paid fare collection improvement',
      detail:
        'Potential annual farebox improvement estimated in the Blueprint PDF; requires validation against actual paid-fare collections.',
    },
    footnote:
      'Categories are separate (not combined); actual savings must be established via audited pilot results.',
    notes: {
      explain:
        'Walk through the four separate financial levers carefully so Finance officials see zero double-counting or exaggerated claims.',
      numbers:
        'On the ₹3,305 Cr Mahalakshmi allocation: 1% = ₹33.05 Cr, 3% = ₹99.15 Cr, 5% = ₹165.25 Cr, 8% = ₹264.40 Cr (hypothetical reduction in avoidable expenditure). Paper savings = ₹5.36–₹13.39 Cr. Paid fare improvement = ₹40–₹75 Cr (pending validation).',
      matters:
        'Even a small improvement in subsidy verification or fare reconciliation far outweighs platform operating costs—and the 60-day pilot establishes real baseline data.',
      transition:
        'Now let us examine what investment is required and who funds Phase 1.',
    },
  },

  /* ── SLIDE 15 — INVESTMENT & GOVERNMENT PARTNERSHIP ───────────────────────── */
  {
    kind: 'tg-investment',
    id: 'slide-15-investment',
    sectionTitle: 'Investment & Partnership',
    headline: 'Partner-funded innovation. *Government-controlled accountability.*',
    heroZero: {
      value: '₹0',
      label: 'Proposed upfront government capital contribution for the pilot.',
      sub: `100% of the Phase 1 (${INVESTMENT.pilotDays}-day Hyderabad pilot) budget is funded by the technology partner.`,
    },
    phase1: {
      title: `Phase 1 — ${INVESTMENT.pilotDays}-Day Pilot`,
      budget: `₹${INVESTMENT.pilotBudgetMinLakh}–₹${INVESTMENT.pilotBudgetMaxLakh} Lakh`,
      funding: '100% Partner-Funded',
      items: [
        'Mobile and WhatsApp ticketing.',
        'QR validation engine.',
        'iTIMS integration.',
        'Government monitoring dashboard.',
        'Advertising platform.',
        'Security testing & field support.',
      ],
      note: 'Indicative partner budget; provisional compression from original 90-day PDF estimate.',
    },
    phase2: {
      title: 'Phase 2 — Statewide Deployment',
      budget: `₹${INVESTMENT.statewideYear1MinCr.toFixed(2)}–₹${INVESTMENT.statewideYear1MaxCr.toFixed(2)} Cr`,
      funding: 'Indicative Yr-1 · Unapproved',
      items: [
        'Enterprise cloud infrastructure.',
        'Statewide technical support.',
        'Commercial sales operations.',
        'Passenger onboarding.',
        'Depot-level deployment across 97 depots.',
      ],
      note: 'Subject to pilot evaluation and formal government commercial approval.',
    },
    responsibilities: {
      tgsrtc: [
        'Pilot depot & route access (200 buses)',
        'iTIMS compatibility coordination',
        'Ad policy & governance oversight',
      ],
      partner: [
        '100% pilot build, cloud & support',
        'Security audit & conductor training',
        'Transparent financial reporting',
      ],
    },
    footnote:
      'Original PDF ₹35–₹55 lakh budget was for 90 days; retaining it for 60 days is provisional pending review.',
    notes: {
      explain:
        'Emphasize the risk-free structure for the State: ₹0 government capital expenditure for the 60-day Hyderabad proof of concept, with full government oversight.',
      numbers:
        'Phase 1 indicative budget is ₹35–₹55 lakh (partner-funded). Phase 2 indicative Year-1 statewide investment is ₹3.20–₹4.80 Cr—explicitly unapproved and gated on pilot results.',
      matters:
        'Directly addresses Finance Department concerns: no budget lock-in, no multi-crore commitment before evidence is proven on Hyderabad buses.',
      transition:
        'Here is the day-by-day execution plan for the proposed 60-day pilot.',
    },
  },

  /* ── SLIDE 16 — 60-DAY PILOT IMPLEMENTATION ───────────────────────────────── */
  {
    kind: 'tg-pilot-60',
    id: 'slide-16-pilot-60',
    sectionTitle: '60-Day Pilot Plan',
    headline: 'From approval to *measurable results in 60 days.*',
    indicators: [
      {
        value: `${INVESTMENT.pilotDays} Days`,
        label: 'Proposed implementation period',
        sub: 'Accelerated from 90-day PDF baseline',
        accent: 'marigold',
      },
      {
        value: `${INVESTMENT.pilotBuses} Buses`,
        label: 'Proposed pilot fleet',
        sub: 'Controlled live route deployment',
        accent: 'teal',
      },
      {
        value: INVESTMENT.pilotDepotsText,
        label: 'Proposed Hyderabad locations',
        sub: 'KPHB & Dilsukhnagar depots',
        accent: 'sky',
      },
      {
        value: `₹${INVESTMENT.pilotBudgetMinLakh}–₹${INVESTMENT.pilotBudgetMaxLakh} Lakh`,
        label: 'Indicative partner-funded investment',
        sub: '₹0 government capital outlay',
        accent: 'emerald',
      },
    ],
    stages: [
      {
        days: 'Days 01–10',
        title: 'Approval & Assessment',
        accent: 'sky',
        items: [
          'Pilot MoU.',
          'Depot selection.',
          'Technical compatibility assessment.',
          'Baseline financial and operational data collection.',
        ],
      },
      {
        days: 'Days 11–25',
        title: 'Development & Integration',
        accent: 'teal',
        items: [
          'Configure digital ticketing.',
          'Integrate compatible iTIMS devices.',
          'Configure government dashboard.',
          'Complete initial security and privacy testing.',
        ],
      },
      {
        days: 'Days 26–45',
        title: 'Controlled Live Deployment',
        accent: 'marigold',
        items: [
          'Train conductors & onboard passengers.',
          'Launch QR ticketing.',
          'Activate approved advertising campaigns.',
          'Monitor revenue and operational performance.',
        ],
      },
      {
        days: 'Days 46–60',
        title: 'Evaluation & Government Review',
        accent: 'emerald',
        items: [
          'Financial reconciliation & revenue-share reporting.',
          'Passenger and conductor feedback.',
          'Security and operational review.',
          'Statewide expansion recommendation.',
        ],
      },
    ],
    locationsNote: 'Proposed Pilot Depots: KPHB & Dilsukhnagar (Hyderabad)',
    successIndicators: [
      'Digital ticket adoption',
      'QR validation reliability',
      'Actual advertising revenue',
      'Verified TGSRTC revenue share',
      'Subsidy reconciliation accuracy',
      'Passenger satisfaction',
    ],
    footnote:
      'Proposed accelerated 60-day plan subject to timely approvals, hardware access & iTIMS readiness.',
    notes: {
      explain:
        'Walk across the four crisp stages from Day 1 to Day 60, highlighting that hardware compatibility is checked in Days 01–10 before live passengers touch the system.',
      numbers:
        '60 days · 200 buses · 1–2 Hyderabad depots (KPHB and Dilsukhnagar) · ₹35–₹55 lakh partner-funded · 6 hard evaluation KPIs at Day 60.',
      matters:
        'Gives TGSRTC a disciplined, measurable gate at Day 60—no statewide scale-up happens unless all 6 pilot KPIs meet government standards.',
      transition:
        'Once the 60-day pilot succeeds, here is how Transit scales statewide with real-time government oversight.',
    },
  },

  /* ── SLIDE 17 — STATEWIDE EXPANSION & GOVERNMENT MONITORING ───────────────── */
  {
    kind: 'tg-scale-monitoring',
    id: 'slide-17-scale-monitoring',
    sectionTitle: 'Scale & Monitoring',
    headline: 'Start in Hyderabad. *Scale across Telangana.*',
    phases: ['Hyderabad', 'Greater Hyderabad', 'Major regional corridors', 'Statewide Telangana'],
    cities: [
      { name: 'Hyderabad', x: 245, y: 292, primary: true },
      { name: 'Warangal', x: 358, y: 230 },
      { name: 'Karimnagar', x: 300, y: 158 },
      { name: 'Nizamabad', x: 196, y: 152 },
      { name: 'Khammam', x: 424, y: 318 },
    ],
    coverage: `${TG_BASELINE.buses.toLocaleString('en-IN')} buses · ${TG_BASELINE.depots} depots · ${TG_BASELINE.routes.toLocaleString('en-IN')} routes`,
    multiStateScale: {
      title: 'Post-Telangana Multi-State Scalability',
      states: ['Andhra Pradesh', 'Tamil Nadu', 'Karnataka'],
      detail: 'Configurable multi-tenant core scales to other state RTCs after Telangana success—with strict state data isolation.',
    },
    dashboardMetrics: [
      {
        label: 'Daily digital ticket sessions',
        value: '18.34 lakh',
        sub: 'Illustrative @ 30% adoption',
        accent: 'sky',
      },
      {
        label: 'Advertising revenue (annualized)',
        value: '₹23.43 Cr',
        sub: 'Illustrative Moderate case',
        accent: 'marigold',
      },
      {
        label: 'TGSRTC revenue share (35%)',
        value: '₹8.20 Cr',
        sub: 'Illustrative annual share',
        accent: 'emerald',
      },
      {
        label: 'Verified Mahalakshmi journeys',
        value: '34.65 lakh/d',
        sub: 'Illustrative reconciled trips',
        accent: 'rose',
      },
      {
        label: 'Subsidy reconciliation',
        value: 'Audited',
        sub: 'Trip-level ledger sync',
        accent: 'teal',
      },
      {
        label: 'Bus occupancy',
        value: '87.90%',
        sub: 'Baseline fleet utilization',
        accent: 'marigold',
      },
      {
        label: 'Route performance',
        value: '2,889 routes',
        sub: 'Live corridor analytics',
        accent: 'sky',
      },
    ],
    securityNote:
      'Multi-tenant architecture with strict state data isolation, role-based access, offline sync, and audit logs.',
    image: '/images/hyderabad-commuters-bus.jpg',
    footnote:
      'All dashboard figures are illustrative; Telangana scales first, with core architecture ready for AP, Tamil Nadu & Karnataka.',
    notes: {
      explain:
        'Left side shows the disciplined Telangana expansion first, plus how the same modular platform scales cleanly to Andhra Pradesh, Tamil Nadu, and Karnataka after Telangana proves the model; right side shows the government command console.',
      numbers:
        'Telangana anchors the rollout: 10,221 buses, 97 depots, and 2,889 routes across Hyderabad, Warangal, Karimnagar, Nizamabad, and Khammam before multi-state replication.',
      matters:
        'Positioning Telangana as the flagship launch state gives TGSRTC full governance priority while reducing long-term shared-platform upkeep as additional states onboard.',
      transition:
        'We conclude with a clear, practical approval request to begin the 60-day Hyderabad pilot.',
    },
  },

  /* ── SLIDE 18 — FINAL PROPOSAL TO THE GOVERNMENT ──────────────────────────── */
  {
    kind: 'tg-closing',
    id: 'slide-18-closing',
    sectionTitle: 'Final Proposal',
    headline: 'A smarter journey for every citizen.\n*A stronger financial future for Telangana.*',
    highlights: [
      {
        value: `₹${cons.annualCr.toFixed(2)}–₹${agg.annualCr.toFixed(2)} Cr`,
        label: 'Potential annual gross commercial revenue.',
        accent: 'emerald',
      },
      {
        value: '30%–40%',
        label: 'Proposed TGSRTC revenue share.',
        accent: 'marigold',
      },
      {
        value: '₹0',
        label: 'Proposed upfront government pilot capital contribution.',
        accent: 'sky',
      },
      {
        value: `${INVESTMENT.pilotDays} Days`,
        label: 'Proposed pilot implementation period.',
        accent: 'teal',
      },
    ],
    approvalTitle: 'Decision Requested From Government of Telangana & TGSRTC',
    approvalRequest:
      'Approval to initiate a non-exclusive, partner-funded, 60-day proof of concept covering approximately 200 TGSRTC buses in Hyderabad.',
    supportStatement:
      'A practical opportunity to evaluate new commercial revenue, improve subsidy accountability and establish a scalable digital transport model for Telangana and future state RTCs (AP, Tamil Nadu, Karnataka).',
    brand: {
      name: 'Transit',
      tagline: 'Digital Mobility. Transparent Governance. Sustainable Revenue.',
      preparedFor: 'Prepared for the Government of Telangana & TGSRTC.',
    },
    image: '/images/tgsrtc-cover-bus.jpg',
    notes: {
      explain:
        'Close confidently and crisply by summarizing the four core numbers and reading the exact non-exclusive 60-day proof-of-concept request.',
      numbers:
        'Reiterate: ₹8.03–₹56.90 Cr potential gross annual revenue, 30%–40% TGSRTC revenue share, ₹0 upfront government capex, and 60 days on ~200 Hyderabad buses.',
      matters:
        'Non-exclusive, zero-capex, and evidence-gated—making it a low-risk, high-transparency decision for the Hon’ble Minister and TGSRTC leadership.',
      transition:
        'Thank you. We welcome your questions and guidance on selecting the pilot depots.',
    },
  },
]
