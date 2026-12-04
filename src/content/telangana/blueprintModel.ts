/**
 * Single source of truth for the 18-slide Government of Telangana & TGSRTC presentation.
 *
 * Every operational baseline, financial formula, sensitivity scenario, revenue share split,
 * illustrative subsidy saving, and investment figure is computed here from explicitly tagged inputs.
 *
 * Classification discipline:
 *   - reported_baseline : Reported proposal baseline pending official TGSRTC verification
 *   - budget_estimate   : Stated annual scheme allocation in proposal / budget context
 *   - projection        : Commercial projection under stated assumptions (not guaranteed receipts)
 *   - hypothetical      : Illustrative sensitivity / scenario analysis (not measured existing leakage)
 *   - proposed_term     : Proposed commercial / partnership term subject to contract
 */

export const TG_BASELINE = {
  dailyPassengerJourneysLakh: 61.14,
  buses: 10_221,
  routes: 2_889,
  depots: 97,
  occupancyPct: 87.9,
  daysPerYear: 365,
  daysPerMonth: 30,
  get annualPassengerJourneysCr() {
    // 61.14 lakh * 365 days = 22,316.10 lakh = 223.161 crore
    return round2((this.dailyPassengerJourneysLakh * this.daysPerYear) / 100)
  },
} as const

export const MAHALAKSHMI = {
  dailyFreeJourneysMinLakh: 34.4,
  dailyFreeJourneysMaxLakh: 35.0,
  dailyFreeJourneysMidLakh: 34.65,
  annualFreeJourneysCr: 126.5, // ~34.65 lakh * 365 = 126.47 Cr (~126.5 Cr)
  annualAllocationCr: 3_305, // Estimated annual scheme allocation per Blueprint PDF
  savingsRates: [0.01, 0.03, 0.05, 0.08] as const,
} as const

export const FUNNEL_ASSUMPTIONS = {
  planningAdoptionPct: 0.3,
  impressionsPerTicket: 2.5,
  get dailyDigitalSessionsLakh() {
    // 61.14 * 0.30 = 18.342 lakh -> 18.34 lakh
    return round2(TG_BASELINE.dailyPassengerJourneysLakh * this.planningAdoptionPct)
  },
  get dailyImpressionsLakh() {
    // 18.342 * 2.5 = 45.855 lakh -> 45.86 lakh
    return round2(TG_BASELINE.dailyPassengerJourneysLakh * this.planningAdoptionPct * this.impressionsPerTicket)
  },
  get monthlyImpressionsCr() {
    // 45.855 * 30 / 100 = 13.7565 Cr -> 13.76 Cr
    return round2((TG_BASELINE.dailyPassengerJourneysLakh * this.planningAdoptionPct * this.impressionsPerTicket * TG_BASELINE.daysPerMonth) / 100)
  },
} as const

export type ScenarioKey = 'conservative' | 'moderate' | 'aggressive'

export const YIELD_SCENARIOS: Record<
  ScenarioKey,
  {
    key: ScenarioKey
    label: string
    accent: 'sky' | 'marigold' | 'emerald'
    revenuePerTicketInr: number
    planningNote: string
  }
> = {
  conservative: {
    key: 'conservative',
    label: 'Conservative',
    accent: 'sky',
    revenuePerTicketInr: 0.12,
    planningNote: 'Low initial fill rate and entry-level local CPM yields',
  },
  moderate: {
    key: 'moderate',
    label: 'Moderate',
    accent: 'marigold',
    revenuePerTicketInr: 0.35,
    planningNote: 'Illustrative planning case — balanced direct + programmatic demand',
  },
  aggressive: {
    key: 'aggressive',
    label: 'Aggressive',
    accent: 'emerald',
    revenuePerTicketInr: 0.85,
    planningNote: 'High advertiser fill rate, hyperlocal + brand sponsorships',
  },
}

export const REVENUE_SHARE = {
  minShare: 0.3,
  midpointShare: 0.35,
  maxShare: 0.4,
} as const

export const SAVINGS_BENCHMARKS = {
  paperSavingsMinCr: 5.36,
  paperSavingsMaxCr: 13.39,
  paidFareImprovementMinCr: 40,
  paidFareImprovementMaxCr: 75,
} as const

export const INVESTMENT = {
  pilotUpfrontGovtCr: 0,
  pilotBudgetMinLakh: 35,
  pilotBudgetMaxLakh: 55,
  pilotDays: 60,
  originalPdfPilotDays: 90,
  pilotBuses: 200,
  pilotDepotsText: '1–2 Depots',
  pilotLocations: ['KPHB', 'Dilsukhnagar'],
  statewideYear1MinCr: 3.2,
  statewideYear1MaxCr: 4.8,
} as const

function round2(n: number) {
  return Math.round(n * 100) / 100
}

/**
 * Planning baseline projections at 30% adoption (18.34 lakh daily digital sessions).
 * Matches the verified Slide 11 & Slide 13 baseline figures:
 *   Conservative: ₹2.20L/day · ₹66.02L/mo · ₹8.03 Cr/yr (TGSRTC 30–40%: ₹2.41–₹3.21 Cr)
 *   Moderate:     ₹6.42L/day · ₹1.93 Cr/mo · ₹23.43 Cr/yr (TGSRTC 30–40%: ₹7.03–₹9.37 Cr; 35%: ₹8.20 Cr)
 *   Aggressive:   ₹15.59L/day · ₹4.68 Cr/mo · ₹56.90 Cr/yr (TGSRTC 30–40%: ₹17.07–₹22.76 Cr)
 */
export function getPlanningScenarioMetrics(key: ScenarioKey) {
  const s = YIELD_SCENARIOS[key]
  const sessionsLakh = FUNNEL_ASSUMPTIONS.dailyDigitalSessionsLakh // 18.34 lakh
  const dailyLakh = round2(sessionsLakh * s.revenuePerTicketInr)
  const monthlyLakh = round2(sessionsLakh * s.revenuePerTicketInr * TG_BASELINE.daysPerMonth)
  const monthlyCr = round2(monthlyLakh / 100)
  const annualCr = round2((sessionsLakh * s.revenuePerTicketInr * TG_BASELINE.daysPerYear) / 100)
  const tgsrtcMinCr = round2(annualCr * REVENUE_SHARE.minShare)
  const tgsrtcMidCr = round2(annualCr * REVENUE_SHARE.midpointShare)
  const tgsrtcMaxCr = round2(annualCr * REVENUE_SHARE.maxShare)
  const partnerMidCr = round2(annualCr - tgsrtcMidCr)

  return {
    ...s,
    sessionsLakh,
    dailyLakh,
    monthlyLakh,
    monthlyCr,
    annualCr,
    tgsrtcMinCr,
    tgsrtcMidCr,
    tgsrtcMaxCr,
    partnerMidCr,
  }
}

export const PLANNING_SCENARIOS = {
  conservative: getPlanningScenarioMetrics('conservative'),
  moderate: getPlanningScenarioMetrics('moderate'),
  aggressive: getPlanningScenarioMetrics('aggressive'),
} as const

/**
 * Sensitivity analysis computed directly from the exact underlying formula:
 * Annual Gross Revenue (₹ Cr) = 61.14 lakh × adoption × revenue_per_ticket × 365 / 100
 */
export const ADOPTION_LEVELS = [0.1, 0.3, 0.5, 0.75] as const

export function getSensitivityMatrix() {
  return ADOPTION_LEVELS.map((adoption) => {
    const exactSessionsLakh = TG_BASELINE.dailyPassengerJourneysLakh * adoption
    const calcAnnualCr = (rpt: number) => round2((exactSessionsLakh * rpt * TG_BASELINE.daysPerYear) / 100)
    return {
      adoption,
      adoptionLabel: `${Math.round(adoption * 100)}%`,
      isPlanningBaseline: adoption === FUNNEL_ASSUMPTIONS.planningAdoptionPct,
      sessionsLakh: round2(exactSessionsLakh),
      conservativeCr: calcAnnualCr(YIELD_SCENARIOS.conservative.revenuePerTicketInr),
      moderateCr: calcAnnualCr(YIELD_SCENARIOS.moderate.revenuePerTicketInr),
      aggressiveCr: calcAnnualCr(YIELD_SCENARIOS.aggressive.revenuePerTicketInr),
    }
  })
}

export function getSubsidySavingsScenarios() {
  return MAHALAKSHMI.savingsRates.map((rate) => ({
    rate,
    pctLabel: `${Math.round(rate * 100)}%`,
    savingsCr: round2(MAHALAKSHMI.annualAllocationCr * rate),
  }))
}
