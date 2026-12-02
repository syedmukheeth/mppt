import type { Section } from '../types'
import { cr, inr } from '../format'
import { SRC, STATES, YEARS, kaScheme, licenceFor, model, stateImpl } from '../model'

const fee = (k: 'ap' | 'tg' | 'ka' | 'tn') => cr(stateImpl(k).priceCr, 2)

const q10: Section = {
  id: 'q10',
  num: '10',
  title: 'Implementation & funding',
  question:
    'What is the estimated timeline for developing the application, launching it in the first state and expanding it to the remaining three states? What funding and government approvals are required?',
  slides: [
    {
      kind: 'timeline',
      id: 'q10-timeline',
      headline: 'AP live in *15 months*; all four states within 36 months',
      months: 36,
      sources: [SRC.apValueCase, SRC.kaValueCase, SRC.tnValueCase],
      phases: [
        { name: 'Approvals & contract', start: 0, end: 2, detail: 'Work order, ad policy, MeitY hosting, DLT SMS, data-access MoU', accent: 'sky', draft: true },
        { name: 'Core build & AP pilot', start: 2, end: 12, detail: 'App, scanner, admin & MIS, payments, ad server; pilot on city routes', cost: fee('ap'), accent: 'marigold', draft: true },
        { name: 'APSRTC statewide', start: 12, end: 15, detail: `${inr(STATES.ap.fleet.value)} buses, depot training, helpdesk`, cost: `${cr(licenceFor('ap').priceCr)}/yr`, accent: 'teal', draft: true },
        { name: 'Telangana (TGSRTC)', start: 13, end: 24, detail: 'Telugu reuse, Hyderabad city services, i-TIMS link', cost: fee('tg'), accent: 'teal', draft: true },
        { name: 'Karnataka (4 RTCs)', start: 15, end: 24, detail: 'Kannada, BMTC & Namma BMTC links, Shakti card', cost: fee('ka'), accent: 'teal', draft: true },
        { name: 'Tamil Nadu (8 corporations)', start: 25, end: 36, detail: 'Tamil, town-bus eligibility, Chennai One & NCMC', cost: fee('tn'), accent: 'rose', draft: true },
      ],
      milestones: [
        { at: 10, label: 'Core ready' },
        { at: 12, label: 'Pilot certified' },
        { at: 15, label: 'APSRTC statewide' },
        { at: 24, label: 'TG & KA live' },
        { at: 36, label: 'TN live' },
      ],
      notes: 'Matches the financial model: AP earns from Year 2, TG and KA from Year 3, TN from Year 4. The v1 deck promised four states in 24 months. We now plan 36 months, because each state needs its own procurement, fare notifications for new passes and data-access agreements with its corporations, and Tamil Nadu has eight. Onboarding fees are paid against milestones in the year each state joins. The AP build is the only phase that needs upfront funding; later states are funded by their own onboarding contracts.',
    },
    {
      kind: 'cards',
      id: 'q10-approvals',
      headline: 'Four approval workstreams *run in parallel with the build*',
      intro: 'Formal administrative, fare, data and telecom clearances needed for a statewide launch.',
      sources: [SRC.mvAct, SRC.apValueCase],
      columns: 4,
      cards: [
        {
          icon: 'rupee',
          title: 'Budget & procurement',
          body: `AP implementation ${fee('ap')} (milestones) and a fixed licence of ${cr(licenceFor('ap').priceCr)} a year from go-live. No per-bus charges.`,
          value: fee('ap'),
          valueLabel: 'AP build (excl. GST)',
          draft: true,
        },
        {
          icon: 'landmark',
          title: 'Transport Department',
          bullets: ['Weekly & annual pass fare notification', 'Ad policy & 25% revenue share order', 'Depot IT, ticket machine & GPS data MoU'],
          accent: 'teal',
          source: SRC.mvAct,
        },
        {
          icon: 'cloud',
          title: 'Hosting & security',
          bullets: ['MeitY-empanelled Indian cloud', 'CERT-In empanelled security audit', 'DPDP Act 2023 privacy compliance'],
          accent: 'sky',
        },
        {
          icon: 'shield',
          title: 'Telecom & payments',
          bullets: ['DLT registration for SMS OTP', 'RBI-compliant payment aggregator', 'Escrow of ad share to department'],
          accent: 'rose',
        },
      ],
      notes: 'Fare approvals: under section 67 of the Motor Vehicles Act, 1988 the state government directs fares for stage carriages; new weekly and annual passes and any peak or off-peak differential need that notification. The ad share should be paid into a department-controlled account monthly, with an audit right over the ad server’s reports. Personal data (phone numbers, travel history, eligibility documents) falls under the Digital Personal Data Protection Act, 2023: data stays in India, is used only for ticketing and claims, and is never sold to advertisers. Ads are targeted by location and route, not by personal profile.',
    },
    {
      kind: 'table',
      id: 'q10-risks',
      headline: 'Six risks we manage *in the contract, not after it*',
      intro: 'What could go wrong, what it would cost, and the control we propose.',
      sources: [SRC.adCpm, SRC.kaShakti, SRC.mvAct],
      columns: ['Risk', 'Effect if it happens', 'Mitigation'],
      widths: [1.3, 1.8, 2.4],
      rows: [
        { cells: ['App adoption below plan', 'Less ad and pass income; government net stays negative longer', 'Conductor-assisted onboarding, offline QR, PWA without app store; licence fixed so platform still runs'] },
        { cells: ['Ad prices fall (eCPM)', `Conservative case: ads only ${cr(model.cons.adGross[YEARS - 1])} a year by Year 5`, 'Sell direct to metro advertisers; programmatic only as fill; licence does not depend on ads'] },
        { cells: ['Fare approvals delayed', 'Weekly/annual passes and peak options postponed', 'Launch with existing monthly passes; file pass notifications during the build'] },
        { cells: ['Data privacy breach', 'Legal liability under DPDP Act; loss of trust', 'Data minimisation, Indian hosting, CERT-In audits, no personal targeting'] },
        { cells: ['Reimbursement disputes', `RTC cash stress (KA: ₹${inr(kaScheme.pendingCr)} Cr pending)`, 'Trip-level digital records reconciled nightly with finance'] },
        { cells: ['Vendor lock-in', 'State cannot switch provider', 'Source-code escrow, open data exports, documented APIs, exit clause'] },
      ],
      notes: 'Compliance commitments: no tobacco, alcohol (including surrogate), betting or gambling, real-money gaming, political or predatory-lending ads; 10% of inventory reserved free for government messages; monthly ad-revenue statements to the department; data residency in India; accessibility (large text, Telugu/Kannada/Tamil voice prompts) for older and first-time users.',
    },
  ],
}

export default q10
