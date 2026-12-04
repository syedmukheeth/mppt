/**
 * Centralized financial calculation system for the 12-slide Government of Telangana & TGSRTC presentation.
 *
 * All derived financial metrics use full numerical precision internally and round ONLY for display.
 * No financial calculations are hardcoded independently across slides.
 *
 * Primary source: TGSRTC_Digital_Transformation___Non-Fare_Revenue_Blueprint(2).pdf (pages 1 to 5)
 * Revised presentation parameters explicitly specified for ministerial briefing:
 *   - Yield assumptions: ₹0.25 (Conservative), ₹0.50 (Moderate), ₹1.00 (Aggressive)
 *   - Pilot timeline: 60 days (about 200 buses, 1 to 2 Hyderabad depots)
 *   - Funding model: Proposed CSR supported and externally funded pilot (target ₹0 State capex, subject to confirmation)
 */

export const SOURCE_INPUTS = {
  // Network & ridership baseline (Blueprint PDF)
  dailyPassengerJourneys: 6_114_000,
  buses: 10_221,
  routes: 2_889,
  depots: 97,
  occupancyPct: 87.9,

  // Adoption & time horizon
  digitalAdoption: 0.3,
  monthlyDays: 30,
  annualDays: 365,
  impressionsPerTicket: 2.5,

  // Revised commercial yield assumptions (₹ per digital ticket)
  conservativeYieldInr: 0.25,
  moderateYieldInr: 0.5,
  aggressiveYieldInr: 1.0,

  // TGSRTC FY 2026-27 estimates reported in supplied PDF (Page 2 & Page 4)
  annualOperatingRevenueCr: 9639.5,
  annualOperatingExpenditureCr: 8520.6,
  reportedFy2526SurplusCr: 1059.27, // Separate historical reference only

  // Mahalakshmi scheme & savings assumptions (Page 2 & Page 4)
  mahalakshmiAnnualAllocationCr: 3305,
  minSubsidyReduction: 0.05,
  maxSubsidyReduction: 0.08,
  subsidySensitivityRates: [0.01, 0.03, 0.05, 0.08] as const,

  // Paper savings assumptions
  minPaperReplacement: 0.3,
  maxPaperReplacement: 0.5,
  minPaperUnitCostInr: 0.08,
  maxPaperUnitCostInr: 0.12,
  pdfPaperSavingsRangeCr: [10, 25] as const, // Original unverified PDF estimate

  // Paid fare collection improvement (PDF estimate)
  minPaidFareImprovementCr: 40,
  maxPaidFareImprovementCr: 75,

  // Proposed TGSRTC commercial revenue share (Page 4)
  minTgsrtcRevenueShare: 0.3,
  maxTgsrtcRevenueShare: 0.4,

  // Pilot & statewide budget parameters (Page 5, revised 60-day schedule)
  pilotDurationDays: 60,
  originalPdfPilotDays: 90,
  pilotTargetBuses: 200,
  pilotDailyJourneys: 150_000,
  pilotBreakdownLakh: {
    appWhatsappQr: [15, 22] as const,
    itimsDashboard: [6, 10] as const,
    adServerCloudSecurity: [9, 14] as const,
    onboardingFieldSupport: [5, 9] as const,
  },
  statewideYear1BreakdownCr: {
    cloudWhatsappApi: [1.55, 2.2] as const,
    regionalAdSales: [0.85, 1.3] as const,
    promotionDepotSupport: [0.8, 1.3] as const,
  },
} as const

/** Standard round-half-up helper for display formatting (never used in intermediate math). */
export function roundDisplay(n: number, decimals = 2): number {
  const factor = 10 ** decimals
  return Math.round((n + Number.EPSILON) * factor) / factor
}

export function fmtNum(n: number, decimals = 2): string {
  return roundDisplay(n, decimals).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function fmtInrGrouped(n: number): string {
  return Math.round(n).toLocaleString('en-IN')
}

// ── Derived Operational & Funnel Metrics ───────────────────────────────────────
export const DERIVED_OPERATIONS = {
  annualPassengerJourneys: SOURCE_INPUTS.dailyPassengerJourneys * SOURCE_INPUTS.annualDays, // 2,23,16,10,000 (223.16 Cr)
  get annualPassengerJourneysCr() {
    return this.annualPassengerJourneys / 1e7
  },
  dailyDigitalSessions: SOURCE_INPUTS.dailyPassengerJourneys * SOURCE_INPUTS.digitalAdoption, // 18,34,200 (18.342 lakh)
  get dailyDigitalSessionsLakh() {
    return this.dailyDigitalSessions / 1e5
  },
  get annualDigitalSessions() {
    return this.dailyDigitalSessions * SOURCE_INPUTS.annualDays // 66,94,83,000
  },
  get dailyImpressions() {
    return this.dailyDigitalSessions * SOURCE_INPUTS.impressionsPerTicket // 45,85,500 (45.855 lakh)
  },
  get dailyImpressionsLakh() {
    return this.dailyImpressions / 1e5
  },
  get monthlyImpressions() {
    return this.dailyImpressions * SOURCE_INPUTS.monthlyDays // 13,75,65,000 (13.7565 Cr)
  },
  get monthlyImpressionsCr() {
    return this.monthlyImpressions / 1e7
  },
} as const

// ── TGSRTC Financial Position & Potential Savings (Slide 04 & Slide 08) ────────
export const TGSRTC_FINANCE = {
  annualRevenueCr: SOURCE_INPUTS.annualOperatingRevenueCr, // 9639.50
  annualExpenditureCr: SOURCE_INPUTS.annualOperatingExpenditureCr, // 8520.60
  impliedOperatingSurplusCr:
    SOURCE_INPUTS.annualOperatingRevenueCr - SOURCE_INPUTS.annualOperatingExpenditureCr, // 1118.90

  subsidySensitivity: SOURCE_INPUTS.subsidySensitivityRates.map((rate) => ({
    rate,
    pctLabel: `${Math.round(rate * 100)}%`,
    savingsCr: SOURCE_INPUTS.mahalakshmiAnnualAllocationCr * rate,
  })),

  minSubsidySavingCr: SOURCE_INPUTS.mahalakshmiAnnualAllocationCr * SOURCE_INPUTS.minSubsidyReduction, // 165.25
  maxSubsidySavingCr: SOURCE_INPUTS.mahalakshmiAnnualAllocationCr * SOURCE_INPUTS.maxSubsidyReduction, // 264.40

  // Calculated direct paper savings = annual journeys × replacement × unit cost
  minPaperSavingCr:
    (DERIVED_OPERATIONS.annualPassengerJourneys *
      SOURCE_INPUTS.minPaperReplacement *
      SOURCE_INPUTS.minPaperUnitCostInr) /
    1e7, // 5.355864 -> 5.36 Cr
  maxPaperSavingCr:
    (DERIVED_OPERATIONS.annualPassengerJourneys *
      SOURCE_INPUTS.maxPaperReplacement *
      SOURCE_INPUTS.maxPaperUnitCostInr) /
    1e7, // 13.38966 -> 13.39 Cr

  minFareImprovementCr: SOURCE_INPUTS.minPaidFareImprovementCr, // 40
  maxFareImprovementCr: SOURCE_INPUTS.maxPaidFareImprovementCr, // 75

  // Legacy combined figure from PR #4. It INCLUDES the hypothetical Mahalakshmi sensitivity, so it is
  // never shown on a slide (HANDOVER.md open decision B). Kept for audit parity and the assumptions doc.
  // Slides use TGSRTC_GAIN below, which keeps the sensitivity apart.
  get minCombinedImprovementCr() {
    return this.minSubsidySavingCr + this.minPaperSavingCr + this.minFareImprovementCr // 210.605864 -> 210.61 Cr
  },
  get maxCombinedImprovementCr() {
    return this.maxSubsidySavingCr + this.maxPaperSavingCr + this.maxFareImprovementCr // 352.78966 -> 352.79 Cr
  },
} as const

// ── Revised Commercial Revenue Scenarios (Slide 06, Slide 08, Slide 12) ────────
export type ScenarioKey = 'conservative' | 'moderate' | 'aggressive'

export function computeScenario(key: ScenarioKey, label: string, yieldInr: number) {
  const dailyInr = DERIVED_OPERATIONS.dailyDigitalSessions * yieldInr
  const monthlyInr = dailyInr * SOURCE_INPUTS.monthlyDays
  const annualInr = dailyInr * SOURCE_INPUTS.annualDays

  const annualCrExact = annualInr / 1e7
  const tgsrtcMinCrExact = annualCrExact * SOURCE_INPUTS.minTgsrtcRevenueShare
  const tgsrtcMaxCrExact = annualCrExact * SOURCE_INPUTS.maxTgsrtcRevenueShare

  return {
    key,
    label,
    yieldInr,
    yieldLabel: yieldInr >= 1 ? `₹${yieldInr.toFixed(2)}` : `${Math.round(yieldInr * 100)} Paise`,
    dailyLakhExact: dailyInr / 1e5,
    monthlyCrExact: monthlyInr / 1e7,
    annualCrExact,
    tgsrtcMinCrExact,
    tgsrtcMaxCrExact,
  }
}

export const COMMERCIAL_SCENARIOS = {
  conservative: computeScenario('conservative', 'Conservative', SOURCE_INPUTS.conservativeYieldInr),
  moderate: computeScenario('moderate', 'Moderate', SOURCE_INPUTS.moderateYieldInr),
  aggressive: computeScenario('aggressive', 'Aggressive', SOURCE_INPUTS.aggressiveYieldInr),
} as const

export const SCENARIO_LIST = [
  COMMERCIAL_SCENARIOS.conservative,
  COMMERCIAL_SCENARIOS.moderate,
  COMMERCIAL_SCENARIOS.aggressive,
] as const

// ── Pilot & Statewide Investment Totals (Slide 09 & Slide 10) ──────────────────
export const INVESTMENT_TOTALS = {
  pilotMinLakh:
    SOURCE_INPUTS.pilotBreakdownLakh.appWhatsappQr[0] +
    SOURCE_INPUTS.pilotBreakdownLakh.itimsDashboard[0] +
    SOURCE_INPUTS.pilotBreakdownLakh.adServerCloudSecurity[0] +
    SOURCE_INPUTS.pilotBreakdownLakh.onboardingFieldSupport[0], // 35
  pilotMaxLakh:
    SOURCE_INPUTS.pilotBreakdownLakh.appWhatsappQr[1] +
    SOURCE_INPUTS.pilotBreakdownLakh.itimsDashboard[1] +
    SOURCE_INPUTS.pilotBreakdownLakh.adServerCloudSecurity[1] +
    SOURCE_INPUTS.pilotBreakdownLakh.onboardingFieldSupport[1], // 55

  statewideMinCr:
    SOURCE_INPUTS.statewideYear1BreakdownCr.cloudWhatsappApi[0] +
    SOURCE_INPUTS.statewideYear1BreakdownCr.regionalAdSales[0] +
    SOURCE_INPUTS.statewideYear1BreakdownCr.promotionDepotSupport[0], // 3.20
  statewideMaxCr:
    SOURCE_INPUTS.statewideYear1BreakdownCr.cloudWhatsappApi[1] +
    SOURCE_INPUTS.statewideYear1BreakdownCr.regionalAdSales[1] +
    SOURCE_INPUTS.statewideYear1BreakdownCr.promotionDepotSupport[1], // 4.80
} as const

// ── What TGSRTC gains a year (Slide 08 range waterfall) ─────────────────────────
// Decision B: the Mahalakshmi sensitivity is NOT part of any total. It is shown on its own, hatched.
// Revenue share low end = 30% of the 25 paise case; high end = 40% of the ₹1 case.
export const TGSRTC_GAIN = {
  shareMinCr: COMMERCIAL_SCENARIOS.conservative.tgsrtcMinCrExact, // 5.02
  shareMaxCr: COMMERCIAL_SCENARIOS.aggressive.tgsrtcMaxCrExact, // 26.78
  paperMinCr: TGSRTC_FINANCE.minPaperSavingCr, // 5.36
  paperMaxCr: TGSRTC_FINANCE.maxPaperSavingCr, // 13.39
  fareMinCr: TGSRTC_FINANCE.minFareImprovementCr, // 40 (Blueprint estimate, unvalidated)
  fareMaxCr: TGSRTC_FINANCE.maxFareImprovementCr, // 75
  get shareAndPaperMinCr() {
    return this.shareMinCr + this.paperMinCr // 10.38
  },
  get shareAndPaperMaxCr() {
    return this.shareMaxCr + this.paperMaxCr // 40.17
  },
  get totalMinCr() {
    return this.shareAndPaperMinCr + this.fareMinCr // 50.38
  },
  get totalMaxCr() {
    return this.shareAndPaperMaxCr + this.fareMaxCr // 115.17
  },
} as const
