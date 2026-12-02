/**
 * Telangana edition — monthly financial model (60 months), formula-driven from disclosed inputs.
 *
 *   Observed inputs  → src/content/telangana/evidence.ts (register IDs TG-xx)
 *   Proposal inputs  → TA below (register IDs A-xx), each with a rationale
 *
 * Two contract cases:
 *   A — Telangana is the first state: TGSRTC pays for the full core build.
 *   B — the core is already built for another state: TGSRTC pays only for Telangana onboarding.
 *
 * Everything here is a forecast or a proposal, not guaranteed receipts. ₹ crore unless named.
 * GST is excluded throughout (charged on top of fees and ad sales and passed through).
 * Independently re-implemented in scripts/validate_telangana.py and as formulas in
 * docs/telangana-financial-model.xlsx; both are checked against this file.
 */
import { team } from '../team'
import { EVIDENCE as E } from './evidence'

export type Scn = 'cons' | 'base' | 'opt'
export const SCNS: Scn[] = ['cons', 'base', 'opt']
export const SCN_NAME: Record<Scn, string> = { cons: 'Conservative', base: 'Base case', opt: 'Optimistic' }
export type Case = 'A' | 'B'
type T3 = readonly [number, number, number]
const ix = (s: Scn) => (s === 'cons' ? 0 : s === 'base' ? 1 : 2)

export type Assumption = { id: string; label: string; unit: string; value: number | T3; rationale: string; confirm?: boolean }
const a = (id: string, label: string, unit: string, value: number | T3, rationale: string, confirm = false): Assumption => ({ id, label, unit, value, rationale, confirm })

/** Proposal assumptions. `confirm: true` = “Requires confirmation from TGSRTC” before use in a bid. */
export const TA = {
  months: a('A-01', 'Model horizon', 'months', 60, 'Five years of monthly cash flow'),
  daysPerMonth: a('A-02', 'Days per month', 'days', 365 / 12, 'Average month, so 12 months = 365 days exactly'),
  tripsPerRider: a('A-03', 'Trips per unique rider per day', 'trips', 2, 'Outbound + return; converts passenger trips into people', true),
  tier2Share: a('A-04', 'Tier-2 city share of non-Hyderabad trips', 'ratio', 0.15, 'Warangal, Karimnagar, Nizamabad, Khammam city services; no published split', true),
  eligHyd: a('A-05', 'Riders with a smartphone + data — Hyderabad', 'ratio', [0.6, 0.7, 0.8], 'No state figure read (MoSPI CAMS state tables could not be accessed); national internet use ~58% of 15+', true),
  eligTier2: a('A-06', 'Riders with a smartphone + data — tier-2 cities', 'ratio', [0.45, 0.55, 0.65], 'As A-05; lower than Hyderabad', true),
  eligRural: a('A-07', 'Riders with a smartphone + data — towns & rural', 'ratio', [0.3, 0.4, 0.5], 'As A-05; lowest access', true),
  capHyd: a('A-08', 'Peak adoption among eligible riders — Hyderabad', 'ratio', 0.4, 'Share of eligible riders who use the app on a given day after 36 months (base); no TGSRTC app-usage data available', true),
  capTier2: a('A-09', 'Peak adoption among eligible riders — tier-2', 'ratio', 0.3, 'As A-08', true),
  capRural: a('A-10', 'Peak adoption among eligible riders — towns & rural', 'ratio', 0.2, 'As A-08', true),
  adoptMult: a('A-11', 'Scenario multiplier on adoption', 'x', [0.6, 1, 1.3], 'Captures competition with MeeTicket/MeeSeva and integration success', true),
  rampMonths: a('A-12', 'Months from go-live to peak adoption', 'months', 36, 'Linear ramp'),
  dauToMau: a('A-13', 'Daily ÷ monthly active users', 'ratio', 0.45, 'Commuter apps are used on most working days'),
  ticketImp: a('A-14', 'Ticket-screen ad impressions per paying daily user', 'per day', [1.5, 2, 2.5], 'Ticket opened at activation and inspection (team value case: 2 views/trip)'),
  otherImp: a('A-15', 'Journey/tracking-screen impressions per daily user', 'per day', [1, 1.5, 2], 'Arrival and trip-planning screens; shown to all users'),
  psaReserve: a('A-16', 'Inventory reserved free for government messages', 'ratio', 0.1, 'Public-service policy'),
  fill: a('A-17', 'Fill rate (sold ÷ sellable)', 'ratio', [0.5, 0.65, 0.8], 'Mix of direct sales and programmatic backfill'),
  consent: a('A-18', 'Users consenting to location-based ads (DPDP Act)', 'ratio', [0.4, 0.55, 0.7], 'Non-consenting users see contextual ads only', true),
  contextual: a('A-19', 'Contextual-ad price as a share of location-based eCPM', 'ratio', 0.6, 'No personal data used'),
  ecpmHyd: a('A-20', 'Effective CPM (location-based) — Hyderabad', '₹ per 1,000', [60, 100, 150], 'Programmatic Indian banner eCPM ~$0.10–1.50 (falling in 2025); premium for direct-sold metro transit inventory', true),
  ecpmTier2: a('A-21', 'Effective CPM (location-based) — tier-2', '₹ per 1,000', [35, 60, 90], 'As A-20; fewer advertisers', true),
  ecpmRural: a('A-22', 'Effective CPM (location-based) — towns & rural', '₹ per 1,000', [15, 30, 50], 'As A-20; mostly local retail', true),
  sponsorHyd: a('A-23', 'Brand sponsorships — Hyderabad, per year from 2nd operating year', '₹ crore', [0.5, 1, 2], 'Route/stop/festival sponsorships; none secured', true),
  sponsorRest: a('A-24', 'Brand sponsorships — rest of Telangana, per year from 2nd operating year', '₹ crore', [0.25, 0.5, 1], 'As A-23', true),
  commission: a('A-25', 'Ad sales / agency commission', 'ratio', 0.15, 'Standard agency commission'),
  adServing: a('A-26', 'Ad-serving technology cost', 'ratio', 0.03, 'Ad server, verification, fraud filtering'),
  deptShare: a('A-27', 'Transport department share of gross ad revenue', 'ratio', 0.25, 'Baseline carried from the v1 proposal, unchanged'),
  cloud: a('A-28', 'Cloud, database, CDN, monitoring per MAU', '₹/MAU/month', 1.5, 'MeitY-empanelled hosting'),
  maps: a('A-29', 'Maps & location APIs per MAU', '₹/MAU/month', 0.3, ''),
  sms: a('A-30', 'SMS/OTP per MAU', '₹/MAU/month', 0.1, 'DLT-registered SMS'),
  telemetry: a('A-31', 'GPS telemetry ingestion per bus', '₹/bus/month', 40, 'Operator cost, not a fee'),
  support: a('A-32', 'Telangana helpdesk & account manager', '₹ crore/year', 0.6, ''),
  coreTeamCr: a('A-33', 'Shared maintenance team, upgrades, security, compliance, marketing (all states)', '₹ crore/year', 12 * 1.4 * 12 / 100 + 0.8 + 0.45 + 0.4 + 0.6, 'Same as the four-state model'),
  coreShare: a('A-34', 'Telangana share of the shared core', 'ratio', 0.25, 'Four states share it; standalone Telangana would bear 100% (shown separately)'),
  licenceMargin: a('A-35', 'Margin on cost-based licence', 'ratio', 0.2, 'Proposal'),
  licenceEsc: a('A-36', 'Licence escalation per year', 'ratio', 0.05, 'Proposal'),
  paperInr: a('A-37', 'Printing cost per paper ticket avoided', '₹', 0.04, 'Thermal roll cost estimate', true),
  zeroFareSec: a('A-38', 'Conductor time saved per zero-fare ticket shown as QR', 'seconds', 6, 'Not measured', true),
  milestones: a('A-39', 'Implementation payment milestones', '% at contract / core ready / go-live', 0, '20% / 40% / 40%'),
  validatorInr: a('A-40', 'QR validator per bus, if i-TIMS machines cannot scan QR', '₹/bus', 10_000, 'Outside all totals; disclosed only', true),
  tier2Offset: a('A-41', 'Tier-2 city launch after Hyderabad go-live', 'months', 6, 'Phased roll-out: Hyderabad first'),
  ruralOffset: a('A-42', 'Towns & rural launch after Hyderabad go-live', 'months', 12, 'Phased roll-out: wider TGSRTC network last'),
  passUptake: a('A-43', 'Paying app users who buy a pass in the app', 'ratio', [0.05, 0.08, 0.12], 'No TGSRTC data on digital pass penetration', true),
  passIncremental: a('A-44', 'Share of app pass sales that is new revenue (not migrated from counters, MeeSeva or MeeTicket)', 'ratio', [0.1, 0.15, 0.2], 'Most app pass sales would otherwise happen through existing channels', true),
  tier2PassFactor: a('A-45', 'Average pass value in tier-2 cities vs Hyderabad City Ordinary pass', 'x', 0.75, 'No published tier-2 pass tariff found', true),
  ruralPassFactor: a('A-46', 'Average pass value in towns & rural vs Hyderabad City Ordinary pass', 'x', 0.5, 'No published district pass tariff found', true),
  pgRate: a('A-47', 'Payment-gateway cost on incremental pass sales', 'ratio', 0.005, 'UPI person-to-merchant has zero MDR; cards ~1–2%'),
  annualPassFactor: a('A-48', 'Proposed annual pass price as a multiple of the monthly pass', 'x', 10, 'Two months free; a proposal requiring fare approval — not an approved fare'),
}
const v = (k: keyof typeof TA, s: Scn = 'base') => {
  const x = TA[k].value
  return typeof x === 'number' ? x : x[ix(s)]
}

// ── Contract pricing from hours ─────────────────────────────────────────────────────────
const HOURS_PER_MONTH = 160
export const teamHeads = team.reduce((x, r) => x + r.count, 0)
export const teamMonthlyCr = team.reduce((x, r) => x + r.count * r.monthlyLakh, 0) / 100
/** Blended fully-loaded rate (₹/hour) = team monthly cost ÷ (heads × 160 productive hours). */
export const blendedRate = (teamMonthlyCr * 1e7) / (teamHeads * HOURS_PER_MONTH)

export type WbsRow = { area: string; item: string; baseHours: number; complexity: number; reuseB: number }
/** Work breakdown (case A). reuseB = share of hours still needed in case B (core already built). */
export const WBS: WbsRow[] = [
  { area: 'Design', item: 'Discovery, requirements & solution design', baseHours: 1300, complexity: 1, reuseB: 0.5 },
  { area: 'Build', item: 'Passenger app (Android, iOS, PWA; Telugu, English, Urdu; GIGW accessibility)', baseHours: 4600, complexity: 1, reuseB: 0.15 },
  { area: 'Build', item: 'Ticketing, passes, dynamic QR & conductor validation (offline-capable)', baseHours: 3700, complexity: 1, reuseB: 0.15 },
  { area: 'Build', item: 'Mahalakshmi zero-fare digital ticket & eligibility rules', baseHours: 1300, complexity: 1, reuseB: 0.6 },
  { area: 'Integrate', item: 'i-TIMS ticket machines (QR scan, settlement)', baseHours: 600, complexity: 2, reuseB: 1 },
  { area: 'Integrate', item: 'MeeSeva MeTicket / MeeTicket (tickets, passes, T-24)', baseHours: 600, complexity: 2, reuseB: 1 },
  { area: 'Integrate', item: 'OPRS reservations', baseHours: 400, complexity: 1.5, reuseB: 1 },
  { area: 'Integrate', item: 'Bus GPS / AIS-140 feeds (replaces Gamyam data source)', baseHours: 500, complexity: 1.5, reuseB: 1 },
  { area: 'Integrate', item: 'Bus–Metro common pass (HMRL)', baseHours: 400, complexity: 1.5, reuseB: 1 },
  { area: 'Integrate', item: 'Payment gateway (UPI, cards)', baseHours: 300, complexity: 1, reuseB: 1 },
  { area: 'Integrate', item: 'Mahalakshmi smart card / identity verification', baseHours: 250, complexity: 1.4, reuseB: 1 },
  { area: 'Build', item: 'Admin, MIS & finance reconciliation', baseHours: 2300, complexity: 1, reuseB: 0.2 },
  { area: 'Build', item: 'Ad server, ad-policy controls & DPDP consent', baseHours: 1100, complexity: 1, reuseB: 0.1 },
  { area: 'Assure', item: 'Security engineering, VAPT fixes, DPDP compliance', baseHours: 1100, complexity: 1, reuseB: 0.3 },
  { area: 'Assure', item: 'QA, performance & load testing', baseHours: 2600, complexity: 1, reuseB: 0.5 },
  { area: 'Deploy', item: 'DevOps, deployment & disaster recovery', baseHours: 1100, complexity: 1, reuseB: 0.3 },
  { area: 'Deploy', item: 'Documentation & training material', baseHours: 600, complexity: 1, reuseB: 0.5 },
  { area: 'Manage', item: 'Project management & governance', baseHours: 2180, complexity: 1, reuseB: 0.5 },
  { area: 'Support', item: 'Pilot support & hypercare (3 months, half team)', baseHours: 5040, complexity: 1, reuseB: 0.5 },
]
export const wbsHours = (c: Case) => WBS.reduce((x, r) => x + r.baseHours * r.complexity * (c === 'A' ? 1 : r.reuseB), 0)

export const nonLabour = (c: Case) => [
  { item: 'Cloud environments for build & pilot', cr: c === 'A' ? 0.35 : 0.15 },
  { item: 'CERT-In empanelled security audit', cr: 0.25 },
  { item: 'Payment gateway, SMS DLT, maps & API set-up', cr: c === 'A' ? 0.15 : 0.1 },
  { item: 'Pilot QR validators (300 × ₹10,000)', cr: 0.3 },
  { item: `Depot training (${E.depots.value} depots × ₹20,000)`, cr: (E.depots.value * 20_000) / 1e7 },
  { item: 'PMO, approvals liaison & documentation', cr: c === 'A' ? 0.2 : 0.1 },
  { item: 'Legal, app stores, insurance', cr: c === 'A' ? 0.1 : 0.05 },
]

export type PricePoint = { hoursFactor: number; risk: number; warranty: number; margin: number }
export const PRICE_POINTS: Record<'floor' | 'minimum' | 'recommended' | 'upper', PricePoint> = {
  floor: { hoursFactor: 0.9, risk: 0.1, warranty: 0.05, margin: 0.15 },
  minimum: { hoursFactor: 1, risk: 0.15, warranty: 0.05, margin: 0.15 },
  recommended: { hoursFactor: 1, risk: 0.15, warranty: 0.05, margin: 0.25 },
  upper: { hoursFactor: 1.2, risk: 0.2, warranty: 0.05, margin: 0.25 },
}
const r2 = (x: number) => Math.round(x * 100) / 100
export const pricing = (c: Case) => {
  const hours = wbsHours(c)
  const labourCr = (hours * blendedRate) / 1e7
  const nl = nonLabour(c).reduce((x, r) => x + r.cr, 0)
  const at = (p: PricePoint) => {
    const direct = (labourCr * p.hoursFactor + nl)
    return { direct, basis: direct * (1 + p.risk + p.warranty), price: r2(direct * (1 + p.risk + p.warranty) * (1 + p.margin)) }
  }
  return {
    case: c,
    hours,
    months: hours / (teamHeads * HOURS_PER_MONTH),
    labourCr,
    nonLabourCr: nl,
    directCr: labourCr + nl,
    floor: at(PRICE_POINTS.floor),
    minimum: at(PRICE_POINTS.minimum),
    recommended: at(PRICE_POINTS.recommended),
    upper: at(PRICE_POINTS.upper),
  }
}
export const PRICING = { A: pricing('A'), B: pricing('B') }

// ── Riders and users ────────────────────────────────────────────────────────────────────
export type Tier = 'hyd' | 'tier2' | 'rural'
export const TIERS: Tier[] = ['hyd', 'tier2', 'rural']
export const TIER_NAME: Record<Tier, string> = { hyd: 'Hyderabad', tier2: 'Other cities (tier-2)', rural: 'Towns & rural' }
export const riders = () => {
  const tpr = v('tripsPerRider')
  const hydTrips = E.hydPassengers.value
  const rest = E.passengers.value - hydTrips
  const tier2Trips = rest * v('tier2Share')
  return {
    trips: { hyd: hydTrips, tier2: tier2Trips, rural: rest - tier2Trips },
    riders: { hyd: hydTrips / tpr, tier2: tier2Trips / tpr, rural: (rest - tier2Trips) / tpr },
    zeroShare: E.womenPerDay.value / E.passengers.value,
  }
}
const elig = (t: Tier, s: Scn) => v(t === 'hyd' ? 'eligHyd' : t === 'tier2' ? 'eligTier2' : 'eligRural', s)
const cap = (t: Tier) => v(t === 'hyd' ? 'capHyd' : t === 'tier2' ? 'capTier2' : 'capRural')
const ecpm = (t: Tier, s: Scn) => v(t === 'hyd' ? 'ecpmHyd' : t === 'tier2' ? 'ecpmTier2' : 'ecpmRural', s)

/** Fixed annual licence (first year), cost-based, using base-case MAU at full adoption. NOT per bus. */
export const licence = (coreShare = v('coreShare')) => {
  const rd = riders()
  const mau = TIERS.reduce((x, t) => x + (rd.riders[t] * elig(t, 'base') * cap(t)) / v('dauToMau'), 0)
  const variable = (mau * (v('cloud') + v('maps') + v('sms')) * 12) / 1e7
  const telemetry = (E.fleet.value * v('telemetry') * 12) / 1e7
  const cost = v('support') + variable + telemetry + v('coreTeamCr') * coreShare
  return { steadyMau: mau, variableCr: variable, telemetryCr: telemetry, costCr: cost, priceCr: Math.round(cost * (1 + v('licenceMargin')) * 10) / 10 }
}

// ── Monthly engine ──────────────────────────────────────────────────────────────────────
export const GO_LIVE: Record<Case, number> = { A: 13, B: 10 }
const MILESTONES: Record<Case, { month: number; share: number }[]> = {
  A: [{ month: 1, share: 0.2 }, { month: 9, share: 0.4 }, { month: 13, share: 0.4 }],
  B: [{ month: 1, share: 0.2 }, { month: 6, share: 0.4 }, { month: 10, share: 0.4 }],
}
type S = number[]
const z = (): S => Array.from({ length: 60 }, () => 0)

export function runTG(s: Scn, c: Case = 'A') {
  const N = v('months')
  const D = v('daysPerMonth')
  const rd = riders()
  const p = PRICING[c]
  const lic = licence().priceCr
  const goLive = GO_LIVE[c]
  const buildMonths = goLive - 1
  const out = {
    op: z(),
    dau: { hyd: z(), tier2: z(), rural: z() } as Record<Tier, S>,
    mau: { hyd: z(), tier2: z(), rural: z() } as Record<Tier, S>,
    soldImp: { hyd: z(), tier2: z(), rural: z() } as Record<Tier, S>,
    display: { hyd: z(), tier2: z(), rural: z() } as Record<Tier, S>,
    sponsorHyd: z(),
    sponsorRest: z(),
    adGross: z(),
    adHyd: z(),
    adRest: z(),
    deptShare: z(),
    commission: z(),
    adServing: z(),
    implFee: z(),
    licenceFee: z(),
    buildCost: z(),
    cloud: z(),
    maps: z(),
    sms: z(),
    telemetry: z(),
    support: z(),
    core: z(),
    paper: z(),
    passGross: z(),
    passIncr: z(),
    passPg: z(),
    trips: z(),
    conductorHours: z(),
    mauTotal: z(),
    dauTotal: z(),
    opRevenue: z(),
    opCost: z(),
    opNet: z(),
    opCum: z(),
    govNet: z(),
    govCum: z(),
  }
  for (let m = 1; m <= N; m++) {
    const i = m - 1
    for (const ms of MILESTONES[c]) if (ms.month === m) out.implFee[i] += p.recommended.price * ms.share
    if (m <= buildMonths) out.buildCost[i] = p.directCr / buildMonths
    const op = m >= goLive ? m - goLive + 1 : 0
    out.op[i] = op
    if (op) {
      for (const t of TIERS) {
        // Phased roll-out: Hyderabad at go-live, tier-2 cities and towns later (A-41, A-42)
        const tierLaunch = goLive + (t === 'hyd' ? 0 : t === 'tier2' ? v('tier2Offset') : v('ruralOffset'))
        const opT = m >= tierLaunch ? m - tierLaunch + 1 : 0
        const ramp = Math.min(1, opT / v('rampMonths'))
        const dau = rd.riders[t] * elig(t, s) * cap(t) * v('adoptMult', s) * ramp
        const mau = dau / v('dauToMau')
        const imp = dau * (v('ticketImp', s) * (1 - rd.zeroShare) + v('otherImp', s)) * D
        const sold = imp * (1 - v('psaReserve')) * v('fill', s)
        const price = ecpm(t, s) * (v('consent', s) + (1 - v('consent', s)) * v('contextual'))
        out.dau[t][i] = dau
        out.mau[t][i] = mau
        out.soldImp[t][i] = sold
        out.display[t][i] = (sold / 1000) * price / 1e7
        const passValue = E.passOrdinary.value * (t === 'hyd' ? 1 : t === 'tier2' ? v('tier2PassFactor') : v('ruralPassFactor'))
        out.passGross[i] += (mau * (1 - rd.zeroShare) * v('passUptake', s) * passValue) / 1e7
      }
      if (op >= 13) out.sponsorHyd[i] = v('sponsorHyd', s) / 12
      if (op >= 13 + v('tier2Offset')) out.sponsorRest[i] = v('sponsorRest', s) / 12
      out.passIncr[i] = out.passGross[i] * v('passIncremental', s)
      out.passPg[i] = out.passIncr[i] * v('pgRate')
      out.mauTotal[i] = TIERS.reduce((x, t) => x + out.mau[t][i], 0)
      out.dauTotal[i] = TIERS.reduce((x, t) => x + out.dau[t][i], 0)
      out.licenceFee[i] = (lic / 12) * (1 + v('licenceEsc')) ** Math.floor((op - 1) / 12)
      out.cloud[i] = (out.mauTotal[i] * v('cloud')) / 1e7
      out.maps[i] = (out.mauTotal[i] * v('maps')) / 1e7
      out.sms[i] = (out.mauTotal[i] * v('sms')) / 1e7
      out.telemetry[i] = (E.fleet.value * v('telemetry')) / 1e7
      out.support[i] = v('support') / 12
      out.core[i] = (v('coreTeamCr') * v('coreShare')) / 12
      const trips = out.dauTotal[i] * v('tripsPerRider')
      out.trips[i] = trips
      out.paper[i] = (trips * D * v('paperInr')) / 1e7
      out.conductorHours[i] = (trips * (1 - rd.zeroShare) * E.cashSec.value + trips * rd.zeroShare * v('zeroFareSec')) / 3600
    }
    out.adHyd[i] = out.display.hyd[i] + out.sponsorHyd[i]
    out.adRest[i] = out.display.tier2[i] + out.display.rural[i] + out.sponsorRest[i]
    out.adGross[i] = out.adHyd[i] + out.adRest[i]
    out.deptShare[i] = out.adGross[i] * v('deptShare')
    out.commission[i] = out.adGross[i] * v('commission')
    out.adServing[i] = out.adGross[i] * v('adServing')
    out.opRevenue[i] = out.implFee[i] + out.licenceFee[i] + out.adGross[i] - out.deptShare[i]
    out.opCost[i] =
      out.buildCost[i] + out.cloud[i] + out.maps[i] + out.sms[i] + out.telemetry[i] + out.support[i] + out.core[i] + out.commission[i] + out.adServing[i]
    out.opNet[i] = out.opRevenue[i] - out.opCost[i]
    out.opCum[i] = (i ? out.opCum[i - 1] : 0) + out.opNet[i]
    out.govNet[i] = out.deptShare[i] + out.passIncr[i] - out.passPg[i] + out.paper[i] - out.implFee[i] - out.licenceFee[i]
    out.govCum[i] = (i ? out.govCum[i - 1] : 0) + out.govNet[i]
  }
  return out
}
export type TGResult = ReturnType<typeof runTG>

/** Sum a monthly series into 5 years. */
export const yearly = (x: number[]) => [0, 1, 2, 3, 4].map((y) => x.slice(y * 12, y * 12 + 12).reduce((p, q) => p + q, 0))
export const sum = (x: number[], n = 60) => x.slice(0, n).reduce((p, q) => p + q, 0)
/** First month from which the cumulative series stays ≥ 0; null if never within the horizon. */
export const breakEvenMonth = (cum: number[]) => {
  for (let i = 0; i < cum.length; i++) if (cum.slice(i).every((x) => x >= 0)) return i + 1
  return null
}

export const TG = {
  A: { cons: runTG('cons', 'A'), base: runTG('base', 'A'), opt: runTG('opt', 'A') },
  B: { cons: runTG('cons', 'B'), base: runTG('base', 'B'), opt: runTG('opt', 'B') },
}

/** Telangana-only (no other state shares the core): licence and operator view. */
export const standaloneLicence = licence(1)

/** Validator hardware that TGSRTC may need (outside all totals). */
export const validatorCr = (E.fleet.value * v('validatorInr')) / 1e7

export const tv = v
