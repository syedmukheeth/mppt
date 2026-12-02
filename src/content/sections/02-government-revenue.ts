import type { Section } from '../types'
import { cr, pct } from '../format'
import { ASSUMPTIONS, SCN, SRC, devContract as d, licenceFor, stateImpl } from '../model'

const lines = d.lines
const engineering = lines[0].cr + lines[1].cr + lines[2].cr
const infra = lines[3].cr + lines[4].cr + lines[5].cr
const field = lines[6].cr + lines[7].cr + lines[8].cr
const later = (['tg', 'ka', 'tn'] as const).map((k) => stateImpl(k).priceCr)
const lic = (['ap', 'tg', 'ka', 'tn'] as const).map((k) => licenceFor(k).priceCr)

const q02: Section = {
  id: 'q02',
  num: '02',
  title: 'Government contracts & pricing',
  question:
    'How can we generate revenue through the application? Can we receive government funding, development contracts or maintenance payments for providing services to the transport department?',
  slides: [
    {
      kind: 'cards',
      id: 'q02-structure',
      headline: 'One build fee plus *a fixed state licence* — no per-bus charges',
      intro: 'Three things the department pays for, and one it earns. Nothing is charged per bus, per ticket or per passenger.',
      sources: [SRC.v1Model],
      columns: 4,
      cards: [
        {
          icon: 'landmark',
          tag: 'One-time',
          title: 'Implementation contract',
          body: 'Build, integration, pilot, training and 12-month warranty. Milestone payments via e-procurement or GeM.',
          value: cr(d.recommendedCr, 2),
          valueLabel: `AP core build · later states from ${cr(Math.min(...later), 2)}`,
          draft: d.draft,
        },
        {
          icon: 'wrench',
          tag: 'Yearly',
          title: 'State platform licence',
          body: 'Fixed annual fee: hosting, security, helpdesk, maintenance and upgrades. 3-year term, 5% escalation.',
          value: cr(lic[0]),
          valueLabel: `AP, first year · others from ${cr(Math.min(...lic.slice(1)))}`,
          accent: 'teal',
          draft: true,
        },
        {
          icon: 'layers',
          tag: 'On request',
          title: 'Optional modules',
          body: 'NCMC cards, AIS-140 telematics, subsidy-audit analytics. Priced separately; only if the state asks.',
          value: cr(SCN.moduleCr[1]),
          valueLabel: 'per state, base-case assumption',
          accent: 'sky',
          draft: true,
        },
        {
          icon: 'handCoins',
          tag: 'Department earns',
          title: 'Advertising share',
          body: 'The operator sells advertising and carries the sales risk. The department receives a fixed share of gross ad revenue.',
          value: pct(ASSUMPTIONS.govAdShare.value, 0),
          valueLabel: 'of gross ad revenue (v1 baseline, kept)',
          accent: 'rose',
          draft: true,
        },
      ],
      notes: `What changed from v1: the per-bus SaaS fee (₹200 per bus per month, about ₹2.4 Cr a year on v1's figure of 9,978 buses, ₹2.6 Cr on APSRTC's 10,689) and the per-ticket fee are removed completely. A per-bus charge rises every time the RTC adds buses, is hard to budget, and makes the department pay more for growth. The v1 development fee (₹4–6 Cr, base ₹5 Cr) was below or close to its own build cost estimate of ₹4.27 Cr, leaving no room for delivery risk or warranty. The new structure: a one-time implementation contract priced from a bottom-up cost build-up; a fixed annual licence per state priced from that state's actual running cost plus a 20% margin (AP ${cr(lic[0])}, TG ${cr(lic[1])}, KA ${cr(lic[2])}, TN ${cr(lic[3])}); optional modules only if requested. The licence replaces a separate AMC, so there is no double charge for maintenance. All prices exclude GST.`,
    },
    {
      kind: 'table',
      id: 'q02-dev-cost',
      headline: `Minimum price *${cr(d.minimumCr, 2)}*; we recommend ${cr(d.recommendedCr, 2)} for the AP build`,
      sources: [SRC.v1Model],
      columns: ['Component', 'What it covers', '₹ Cr, excl. GST'],
      widths: [1.5, 2.4, 0.6],
      rows: [
        { cells: ['Engineering, pilot & PMO', `Team of ${d.teamHeads} (₹${(d.teamMonthlyCr * 100).toFixed(1)} lakh/month) × 8 months; pilot at half team; PMO, documents, approvals`, cr(engineering, 2)], draft: true },
        { cells: ['Infrastructure, security & integrations', 'MeitY cloud for build/pilot, CERT-In audit, payment gateway, SMS DLT, maps', cr(infra, 2)], draft: true },
        { cells: ['Devices, training & legal', '300 pilot QR validators, depot training, app stores, insurance', cr(field, 2)], draft: true },
        { cells: ['Cost basis', `Direct ${cr(d.directCr, 2)} + 15% risk + 5% warranty`, cr(d.costBasisCr, 2)], draft: true },
        { cells: ['Minimum viable price', '15% margin. Below this the contract is loss-making', cr(d.minimumCr, 2)], draft: true },
        { cells: ['Recommended price', '25% margin. Funds risk, warranty and the shared core', cr(d.recommendedCr, 2)], highlight: true, draft: true },
        { cells: ['Premium package', 'Adds NCMC, AIS-140, subsidy-audit analytics, +6 months hypercare', cr(d.premiumCr, 2)], draft: true },
      ],
      notes: `Bottom-up cost: ${d.teamHeads} people for 8 months plus a 3-month pilot, then a 15% delivery-risk contingency, a 5% warranty reserve and a margin. Prices exclude GST and statewide validator hardware (procured by the RTC or via existing ticket machines); proposal pricing that needs approval. How to explain it: we did not pick a number. We costed the team month by month, added the third-party costs, then added two buffers every government software contract needs: a 15% contingency for delivery risk (integration with RTC systems, approvals) and a 5% reserve for the 12-month warranty we must honour. That gives a cost basis of ${cr(d.costBasisCr, 2)}. A 15% margin gives the floor (${cr(d.minimumCr, 2)}) and a 25% margin the recommended price (${cr(d.recommendedCr, 2)}). The premium package adds ${cr(d.premiumAddCr, 2)} of optional scope. Team salaries are planning estimates (fully loaded Indian market rates) and should be checked against the developer's payroll. Later states pay a smaller onboarding fee because they reuse the core: TG ${cr(later[0], 2)}, KA ${cr(later[1], 2)} (4 RTCs), TN ${cr(later[2], 2)} (8 corporations).`,
    },
    {
      kind: 'table',
      id: 'q02-models',
      headline: 'A fixed state licence beats per-bus SaaS for *budgeting and audit*',
      intro: 'We compared five ways of charging. Only the fixed licence covers costs without making the department pay more as its fleet grows.',
      sources: [SRC.v1Model],
      columns: ['Model', 'How it is paid', 'For the department', 'Against', 'Verdict'],
      widths: [1.2, 1.4, 1.6, 1.6, 0.8],
      rows: [
        { cells: ['Per-bus SaaS (v1)', '₹ per bus per month', 'Simple to explain', 'Cost rises with every new bus; hard to budget', 'Removed'] },
        { cells: ['One-time contract only', 'Single build fee', 'No recurring liability', 'Nobody funds hosting, security or upgrades', 'Not viable'] },
        { cells: ['Annual state licence', 'Fixed yearly fee per state', 'Predictable; one line in the budget', 'Fee must be re-based if usage doubles', 'Recommended'], highlight: true },
        { cells: ['State platform agreement', 'Build + licence in one 3–5 year contract', 'Single procurement, fixed SLAs', 'Longer approval cycle', 'Recommended wrapper'] },
        { cells: ['Optional support & modules', 'Priced per request', 'Pay only for what is used', 'Needs change control', 'Add-on'] },
      ],
      notes: 'Recommendation for procurement: one state-level platform agreement (3 years, extendable) with two payment lines — the implementation milestones and the fixed annual licence — plus a rate card for optional modules. Counting rule in the financial model: the implementation fee is counted once, in the year it is delivered; the licence starts at go-live and already includes maintenance, so there is no separate AMC. Optional modules appear only in the year sold. This avoids double-counting development, licensing and maintenance revenue. If app usage grows far beyond plan, the licence is re-based by agreement at the 3-year renewal — never automatically per bus.',
    },
  ],
}

export default q02
