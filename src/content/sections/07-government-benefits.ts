import type { Section } from '../types'
import { cr, crSigned, inr, lakhs, pct, people } from '../format'
import { ASSUMPTIONS, SRC, STATES, STATE_KEYS, TN_EXPANDED_SCHEME_CR, YEARS, YEAR_LABELS, apScheme, base, kaScheme, model, schemeImpact, total } from '../model'

const y = YEARS - 1
const g = base.government
const schemesTotal = STATE_KEYS.reduce((a, k) => a + STATES[k].schemeAnnualCr.value, 0)
const offsetAll = STATE_KEYS.reduce((a, k) => a + schemeImpact(k).offsetY5Cr, 0)
const ap = schemeImpact('ap')
const apPerSchemeBus = (apScheme.perDayCr * 1e7) / apScheme.schemeBuses
const passHoursMonth = (base.passHolders[y] * ASSUMPTIONS.passCounterMin.value) / 60
const yr = (s: number[]) => s.map((v) => crSigned(v))
const firstPositive = g.net.findIndex((v) => v > 0) + 1

const q07: Section = {
  id: 'q07',
  num: '07',
  title: 'Government benefits',
  question:
    'If 4.2 million people use the application, how will it benefit the government financially? How much revenue can the government generate, and how much money can it save through better transport management and reduced misuse of benefits?',
  slides: [
    {
      kind: 'table',
      id: 'q07-scheme',
      headline: `Free travel costs *${cr(schemesTotal, 0)} a year*; platform income offsets under ${pct(Math.ceil((offsetAll / schemesTotal) * 1000) / 1000, 1)}`,
      intro: 'Yearly cost of each free-travel scheme (state budget, reimbursed to RTCs) vs. what the platform raises there in Year 5.',
      sources: [SRC.apAnniv, SRC.tgScheme, SRC.kaShakti, SRC.tnBudget],
      columns: ['State · scheme', 'Annual cost (basis)', 'Per day · per bus a day', 'Per free trip', 'Ads + new passes, Year 5'],
      widths: [1.45, 1.3, 1.35, 0.85, 1.3],
      rows: STATE_KEYS.map((k) => {
        const s = STATES[k]
        const im = schemeImpact(k)
        return {
          cells: [
            `${s.name} · ${s.scheme.split(' (')[0]}`,
            `${cr(im.annualCr, 0)} (${s.schemeAnnualCr.basis})`,
            `${cr(im.perDayCr)} · ₹${inr(im.perBusDayInr)}`,
            `₹${im.perTripInr.toFixed(0)}`,
            `${cr(im.offsetY5Cr)} (${pct(im.offsetShare, 2)})`,
          ],
          highlight: k === 'ap',
          source: s.schemeAnnualCr.source,
        }
      }),
      footnote: `Reported = minister/government figure in the press. Derived = KA ₹${inr(kaScheme.totalCr)} Cr over ${kaScheme.months} months, annualised. TN expanded scheme (Oct 2026): ~${cr(TN_EXPANDED_SCHEME_CR.value, 0)} a year. Per-bus figures use the whole fleet.`,
      notes: `Three kinds of number, kept apart. (1) Actual reported figures: AP spent ₹3,095 Cr in Stree Shakti’s first year (₹8.53 Cr/day, AP government release, Aug 2026); Karnataka’s Shakti cost ₹${inr(kaScheme.totalCr)} Cr from June 2023 to July 2026, of which ₹${inr(kaScheme.pendingCr)} Cr is still unpaid to the RTCs (Minister’s reply, Council). (2) Estimated foregone fare revenue: the scheme cost is the fare value of the free trips. If the state reimburses in full and on time, the RTC loses nothing; the cost sits in the state budget. The real operator impact is delayed reimbursement (KA’s ₹5,651 Cr) and extra crowding. (3) Hypothetical: the platform’s Year-5 advertising and new pass revenue in each state, about ${pct(offsetAll / schemesTotal, 2)} of scheme cost in total. Advertising can pay for the platform; it cannot pay for free travel. Telangana's monthly figure varies by source (₹250–359 Cr). Tamil Nadu’s cost will rise with the October 2026 expansion. Per-route figures are not shown because no state publishes route-level scheme data.`,
    },
    {
      kind: 'kpis',
      id: 'q07-ap-scheme',
      headline: `Stree Shakti cost *₹3,095 Cr* in year one; the platform costs about ${pct(ap.breakEvenVerificationFirstYear, 1)} of it`,
      intro: 'As reported by the AP government. The last figure is a break-even test, not a claimed saving.',
      sources: apScheme.sources,
      metrics: [
        { value: cr(apScheme.perDayCr, 2), label: 'state subsidy per day (reported)', sub: `${inr(apScheme.journeysYear1Cr)} crore free journeys in year one`, accent: 'rose', source: SRC.apAnniv },
        { value: `₹${inr(apPerSchemeBus)}`, label: 'per scheme bus per day', sub: `${inr(apScheme.schemeBuses)} buses carry the scheme (76% of fleet)`, source: SRC.apAnniv },
        { value: `₹${ap.perTripInr.toFixed(0)}`, label: 'average value of a free trip', sub: 'Year-one spend ÷ free trips (derived)', accent: 'sky', source: SRC.apAnniv },
        { value: cr(apScheme.reimbursedToAug2026Cr, 0), label: 'released to APSRTC by Aug 2026', sub: `At ${cr(apScheme.monthlyReimbursementCr, 0)}/month (reported); launch estimate was ₹1,942 Cr/yr`, accent: 'teal', source: SRC.ap100cr },
        { value: cr(apScheme.unreleasedGapCr, 0), label: 'reported spend not yet shown as released', sub: 'Press figures; not an official arrears number', accent: 'rose', source: SRC.ap100cr },
        { value: pct(ap.breakEvenVerificationFirstYear, 2), label: 'claim-accuracy gain that covers AP’s net cost', sub: `${cr(ap.firstYearNetCostCr)} net cost in AP’s first live year (base)`, accent: 'marigold', draft: true },
      ],
      notes: `The ₹${inr(apScheme.unreleasedGapCr)} Cr figure is the reported first-year spend (₹3,095 Cr) minus the reported releases to August 2026 (₹2,160 Cr). Both are press-reported, and the release figure runs over a slightly different period, so treat it as a question to ask APSRTC finance, not as a confirmed arrear. The launch estimate (₹1,942 Cr a year) was well below the first-year actual (₹3,095 Cr), so the scheme costs about 60% more than planned. That is exactly why trip-level digital records matter. The platform does not reduce women’s free travel. It makes each free trip countable, auditable and claimable. We do not claim a leakage rate. We only show that if claims become just ${pct(ap.breakEvenVerificationFirstYear, 2)} more accurate, AP's net platform cost is covered.`,
    },
    {
      kind: 'kpis',
      id: 'q07-time',
      headline: `Digital tickets could free *${inr(Math.round(base.conductorHoursDaily[y] / 100) * 100)} conductor-hours a day* by Year 5`,
      intro: 'Projected, not measured: four states, base case, Year 5. To be confirmed in the AP pilot.',
      sources: [SRC.apValueCase],
      metrics: [
        { value: `${ASSUMPTIONS.cashTicketSec.value - ASSUMPTIONS.qrScanSec.value} sec`, label: 'saved per cash ticket replaced', sub: `${ASSUMPTIONS.cashTicketSec.value}s cash ticket vs ${ASSUMPTIONS.qrScanSec.value}s QR scan (team value case)`, accent: 'teal', source: SRC.apValueCase },
        { value: `${ASSUMPTIONS.zeroFareSavingSec.value} sec`, label: 'saved per free-travel ticket', sub: 'QR shown instead of a printed zero-fare ticket (assumption)', draft: true },
        { value: lakhs(base.digitalTripsDaily[y]), label: 'digital trips a day, Year 5', sub: `Range ${lakhs(model.cons.digitalTripsDaily[y])}–${lakhs(model.opt.digitalTripsDaily[y])}`, accent: 'marigold', draft: true },
        { value: inr(Math.round(base.conductorHoursDaily[y] / 100) * 100), label: 'conductor-hours freed a day', sub: `≈ ${inr(Math.round(base.conductorHoursDaily[y] / 8 / 10) * 10)} eight-hour shifts for crowd control & safety`, accent: 'teal', draft: true },
        { value: people(passHoursMonth), label: 'passenger-hours saved a month', sub: `${lakhs(base.passHolders[y])} app pass holders × ${ASSUMPTIONS.passCounterMin.value} min counter visit avoided`, accent: 'sky', draft: true },
        { value: cr(g.paperSaving[y]), label: 'paper tickets saved a year', sub: `At ₹${ASSUMPTIONS.paperCostPerTicketInr.value} per ticket (assumption)`, accent: 'rose', draft: true },
      ],
      notes: `How the time saving works: a conductor takes about ${ASSUMPTIONS.cashTicketSec.value} seconds to sell a cash ticket and give change, versus about ${ASSUMPTIONS.qrScanSec.value} seconds to scan a QR (both from the team’s AP value case; to be measured in the pilot). Free-travel passengers still need a zero-fare ticket today; showing a QR instead saves an assumed ${ASSUMPTIONS.zeroFareSavingSec.value} seconds. Faster boarding means shorter dwell time at stops and fewer missed fares on crowded buses. Passengers save the trip to a pass counter (${ASSUMPTIONS.passCounterMin.value} minutes assumed), avoid queues at bus stations and need less cash. Saved passenger details and UPI checkout reduce a ticket purchase to a few taps. None of these are measured results yet. The AP pilot should record boarding times before and after.`,
    },
    {
      kind: 'table',
      id: 'q07-ledger',
      headline: `Government turns net-positive in *Year ${firstPositive}*, as users pass ${(ASSUMPTIONS.registeredUsersQ7.value / 1e6).toFixed(1)} million`,
      intro: `Four states, base case, ₹ crore. ${lakhs(base.mau[y], 0)} monthly app users in Year 5.`,
      sources: [SRC.brief],
      columns: ['Line', ...YEAR_LABELS, '5-year'],
      widths: [1.7, 0.8, 0.8, 0.8, 0.8, 0.8, 0.9],
      rows: [
        { cells: ['25% advertising share', ...yr(g.adShare), crSigned(total(g.adShare))], draft: true },
        { cells: ['New pass revenue', ...yr(g.passIncr), crSigned(total(g.passIncr))], draft: true },
        { cells: ['Paper saving', ...yr(g.paperSaving), crSigned(total(g.paperSaving))], draft: true },
        { cells: ['Fees to operator', ...yr(g.fees.map((v) => -v)), crSigned(-total(g.fees))], draft: true },
        { cells: ['Payment-gateway cost', ...yr(g.pgCost.map((v) => -v)), crSigned(-total(g.pgCost))], draft: true },
        { cells: ['Net to government', ...yr(g.net), crSigned(total(g.net))], highlight: true, draft: true },
      ],
      footnote: `Conservative Year 5 ${crSigned(model.cons.government.net[y])}; optimistic ${crSigned(model.opt.government.net[y])}. Not included: better-verified free-travel claims, fuel and route savings, conductor time.`,
      notes: `Answering Q7 directly. At about 4.2 million monthly users (Year 5, base), the four governments receive ${cr(g.adShare[y])} a year as their 25% ad share and ${cr(g.passIncr[y])} of new pass revenue, against ${cr(g.fees[y])} of licence fees. That leaves ${crSigned(g.net[y])} net in that year. Over five years the base case is ${crSigned(total(g.net))} net, because the build and onboarding fees come first. Savings from reduced misuse of benefits are deliberately not booked. No state has published a leakage rate, and inventing one would not survive audit. Instead, each state slide shows the break-even test: the claim-accuracy gain needed to cover the net cost. It is a small fraction of 1% in every state. The v1 deck assumed 2–6% misuse reduction without a source; that assumption has been removed from the totals.`,
    },
  ],
}

export default q07
