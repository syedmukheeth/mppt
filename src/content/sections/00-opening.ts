import type { Section } from '../types'
import { cr, crRange, inr, pct } from '../format'
import { ASSUMPTIONS, SRC, STATES, STATE_KEYS, YEARS, base, devContract, headline, licenceFor, model, scale, schemeImpact } from '../model'

const schemesTotal = STATE_KEYS.reduce((a, k) => a + STATES[k].schemeAnnualCr.value, 0)
const apSchemeTest = schemeImpact('ap')

const opening: Section = {
  id: 'opening',
  num: '00',
  title: 'Overview',
  question: '',
  slides: [
    {
      kind: 'cover',
      id: 'cover',
      eyebrow: 'Proposal · Transport Department, Andhra Pradesh · December 2026',
      title: 'Transit',
      titleAccent: 'Integrated Public Transport Platform',
      subtitle:
        'Digital tickets, passes and verified free travel, paid for by advertising and a fixed state licence. Built once for Andhra Pradesh, then Telangana, Karnataka and Tamil Nadu.',
      meta: [
        { label: 'Prepared for', value: 'AP Transport Department & APSRTC' },
        { label: 'Scope', value: `4 states · ${inr(scale.fleetAll)} buses` },
        { label: 'Roll-out', value: 'APSRTC → TGSRTC & KA RTCs → TN corporations' },
        { label: 'Version', value: 'Revised proposal v2.0 (projections)' },
      ],
      notes:
        'This is the revised proposal. The platform was previously titled “Sree Shakthi”; it is now “Transit”, because it serves every passenger and every scheme, not one. Three things changed: advertising is now a main revenue stream, the per-bus SaaS fee is gone (replaced by a one-time implementation fee and a fixed annual state licence), and every number is either cited or labelled as an assumption needing your approval. All financial figures are projections, not guaranteed revenue. Prices exclude GST.',
    },
    {
      kind: 'kpis',
      id: 'executive-summary',
      headline: 'A *fixed-price platform* funded by ads, passes and a state licence',
      sources: [SRC.apAnniv, SRC.adMarket],
      metrics: [
        {
          value: cr(devContract.recommendedCr, 2),
          label: 'AP implementation contract (one-time)',
          sub: `Minimum viable price ${cr(devContract.minimumCr, 2)} · cost basis ${cr(devContract.costBasisCr, 2)}`,
          draft: devContract.draft,
        },
        {
          value: cr(licenceFor('ap').priceCr),
          label: 'AP annual platform licence',
          sub: 'Fixed per state, not per bus. Covers hosting, security, support & upgrades',
          accent: 'teal',
          draft: true,
        },
        {
          value: cr(headline.adY5),
          label: 'advertising revenue, four states, Year 5',
          sub: `Range ${crRange(headline.adY5Cons, headline.adY5Opt)} (conservative–optimistic)`,
          accent: 'marigold',
          draft: true,
        },
        {
          value: pct(ASSUMPTIONS.govAdShare.value, 0),
          label: 'of all ad revenue paid to the transport department',
          sub: `${cr(headline.govAdShare5yr)} over five years (base). Baseline kept from v1`,
          accent: 'sky',
          draft: true,
        },
        {
          value: cr(base.passIncr[YEARS - 1]),
          label: 'new RTC fare revenue from passes, Year 5',
          sub: 'Weekly, monthly & annual passes sold in-app. New revenue only, not migrated sales',
          accent: 'rose',
          draft: true,
        },
        {
          value: pct(apSchemeTest.breakEvenVerificationFirstYear, 2),
          label: 'of Stree Shakti spend: AP’s break-even test',
          sub: `If verified claims improve by this much, AP's ${cr(apSchemeTest.firstYearNetCostCr)} first-year net cost is covered`,
          accent: 'teal',
          draft: true,
        },
      ],
      notes: `Read this slide as the answer to “what does it cost and who pays”. AP pays a one-time ${cr(devContract.recommendedCr, 2)} implementation fee (the minimum we could accept is ${cr(devContract.minimumCr, 2)}) and a fixed annual licence of ${cr(licenceFor('ap').priceCr)}. There is no per-bus fee. Advertising is sold by the operator; 25% of gross ad revenue goes to the transport department. That is the 25% baseline from the earlier deck, kept unchanged. Passes are RTC fare revenue; we count only the share that is genuinely new. The last figure is a break-even test, not a claimed saving: if digital verification makes Stree Shakti claims more accurate by about ${pct(apSchemeTest.breakEvenVerificationFirstYear, 2)} of the ₹3,095 Cr spent in year one, the platform pays for itself in AP. In the conservative case, advertising in Year 5 is only ${cr(model.cons.adGross[YEARS - 1])}.`,
    },
    {
      kind: 'statement',
      id: 'challenge',
      eyebrow: 'The challenge',
      sources: [SRC.apAnniv, SRC.tgScheme, SRC.kaShakti, SRC.tnBudget],
      metric: {
        value: cr(schemesTotal, 0),
        label: 'a year on free bus travel for women, four states',
        draft: false,
        source: SRC.kaShakti,
      },
      statement: 'Free travel is now *one of the largest lines in bus finances* — and much of it is still claimed from paper tickets and counts.',
      support: `AP spent ₹3,095 Cr on Stree Shakti in its first year; Karnataka’s RTCs still await ₹5,651 Cr of Shakti reimbursement. Ticket queues, cash handling and unverified counts cost everyone time and money.`,
      notes: `The total adds the best available annual figure for each scheme: AP Stree Shakti ₹3,095 Cr (first-year spend, AP government release, Aug 2026); Telangana Mahalakshmi ₹4,305 Cr (2025-26 allocation, reported); Karnataka Shakti ₹6,676 Cr (derived: ₹20,956 Cr over June 2023 to July 2026, from the Minister’s reply in the Council, annualised); Tamil Nadu ₹3,600 Cr (2025-26 allocation, reported). Tamil Nadu’s expanded Vettri Payanam is estimated at about ₹6,000 Cr a year, which would raise the total. In Karnataka the Shakti reimbursement (about ₹18 Cr a day) is larger than paid fares (about ₹16.4 Cr a day, team value case); in AP and TN it is smaller than fare revenue, hence “one of the largest”. These are fiscal costs to the states, not losses to the RTCs, as long as reimbursement is paid in full and on time. Karnataka’s pending dues show it often is not.`,
    },
    {
      kind: 'agenda',
      id: 'agenda',
      headline: 'Ten questions. *Clear answers.*',
      notes: 'Each section opens with the department’s own question. Sections 02, 03, 06 and 07 carry the revised revenue model; 05 has a slide per state.',
    },
  ],
}

export default opening
