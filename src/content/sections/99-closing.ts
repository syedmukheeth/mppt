import type { Section } from '../types'
import { cr, crSigned, inr, lakhs, pct } from '../format'
import { ASSUMPTIONS, SRC, STATE_KEYS, STATES, YEARS, base, devContract, headline, licenceFor, scale, schemeImpact, total } from '../model'

const y = YEARS - 1
const schemesTotal = STATE_KEYS.reduce((a, k) => a + STATES[k].schemeAnnualCr.value, 0)

const closing: Section = {
  id: 'closing',
  num: '',
  title: 'Summary',
  question: '',
  slides: [
    {
      kind: 'summary',
      id: 'summary',
      headline: 'Ten questions, *answered with numbers you can audit*',
      sources: [SRC.apAnniv, SRC.kaShakti],
      rows: [
        { num: '01', topic: 'Target users', answer: 'Children, students, adults, and women travelling free with a verified QR', metric: '4 segments', source: SRC.apValueCase },
        { num: '02', topic: 'Contracts & pricing', answer: 'One-time build + fixed state licence; per-bus SaaS removed', metric: `${cr(devContract.recommendedCr, 2)} + ${cr(licenceFor('ap').priceCr)}/yr`, draft: true },
        { num: '03', topic: 'Advertising', answer: 'Ticket banners, local offers, sponsorships; metro cities earn most', metric: `${cr(headline.adY5)} Y5`, draft: true },
        { num: '04', topic: 'Scalability', answer: 'Multi-tenant core, zero-code tariffs, Indian cloud', metric: `${inr(scale.designBuses)} buses`, source: SRC.apValueCase },
        { num: '05', topic: 'Four states', answer: 'AP → TG & KA → TN; 80% shared core, state rules in admin', metric: `${inr(scale.fleetAll)} buses`, source: SRC.tgAbout },
        { num: '06', topic: 'Revenue model', answer: 'Ads (25% to dept), passes, contracts, licences; peak pricing as option only', metric: `${cr(base.operator.revenue[y])} Y5`, draft: true },
        { num: '07', topic: 'Government benefits', answer: `Free travel costs ${cr(schemesTotal, 0)}/yr; platform makes every free trip auditable`, metric: `${crSigned(base.government.net[y])} Y5`, draft: true },
        { num: '08', topic: 'Development cost', answer: `${devContract.teamHeads} people, 8 months + pilot; buffers for risk and warranty`, metric: cr(devContract.costBasisCr, 2), draft: true },
        { num: '09', topic: 'Data accuracy', answer: '3-second dynamic QR, single-device lock, nightly reconciliation', metric: '3s QR', source: SRC.apValueCase },
        { num: '10', topic: 'Implementation', answer: 'AP live in 15 months; four states in 36 months', metric: '36 months', draft: true },
      ],
      notes: `Every figure ties back to the detail slides, docs/revised-transport-department-proposal.md and docs/financial-model.xlsx. Base case unless marked. Key facts: ${lakhs(base.mau[y], 0)} monthly app users by Year 5; 25% of ${cr(total(base.adGross))} five-year advertising goes to departments (${cr(headline.govAdShare5yr)}); AP's break-even claim-accuracy gain is ${pct(schemeImpact('ap').breakEvenVerificationFirstYear, 2)} of Stree Shakti spend.`,
    },
    {
      kind: 'closing',
      id: 'closing',
      eyebrow: 'Decisions requested',
      headline: 'Four decisions to *start the AP build*',
      asks: [
        { title: `Award the AP implementation (${cr(devContract.recommendedCr, 2)})`, detail: `Milestone-based; fixed licence of ${cr(licenceFor('ap').priceCr)} a year from go-live; no per-bus fee` },
        { title: `Approve the ad policy and ${pct(ASSUMPTIONS.govAdShare.value, 0)} share`, detail: 'Prohibited categories, 10% free PSA inventory, monthly statements' },
        { title: 'Notify weekly and annual passes', detail: 'Monthly passes unchanged; new passes priced from approved monthly fares' },
        { title: 'Sign the data-access MoU and name a nodal officer', detail: 'Ticket machines, GPS feeds, Stree Shakti claim records for the pilot' },
      ],
      contact: [
        { label: 'Executive Lead', value: 'Lokesh · TransitOS Strategy' },
        { label: 'Platform Architecture', value: 'Saad · Systems Engineering' },
        { label: 'Email', value: 'leadership@transitos.in' },
        { label: 'Status', value: 'Proposal v2.0 · December 2026 · projections, not guarantees' },
      ],
      notes: 'Close on decisions, not features. The first three can be taken by the Transport Department; the fourth needs APSRTC. Assumptions needing your approval are listed in section 20 of the proposal document.',
    },
  ],
}

export default closing
