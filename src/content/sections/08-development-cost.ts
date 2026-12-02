import type { Section } from '../types'
import { cr, lakh, money } from '../format'
import { SRC, STATES, STATE_KEYS, YEARS, base, devContract as d, runCostY5, total, validatorCostCr } from '../model'

const L = d.lines
const y = YEARS - 1
const oneTimeSlices = [
  { name: 'Engineering team (8 months)', value: L[0].cr, accent: 'marigold' as const },
  { name: 'Pilot, hypercare & PMO', value: L[1].cr + L[2].cr, accent: 'teal' as const },
  { name: 'Cloud, security audit & APIs', value: L[3].cr + L[4].cr + L[5].cr, accent: 'sky' as const },
  { name: 'Pilot validators & training', value: L[6].cr + L[7].cr, accent: 'rose' as const },
  { name: 'Legal, app stores & misc.', value: L[8].cr, accent: 'mute' as const },
  { name: 'Risk (15%) + warranty (5%)', value: d.riskCr + d.warrantyCr, accent: 'faint' as const },
]

const grouped = [
  { name: 'Cloud hosting, database, CDN & bandwidth', scope: 'MeitY-empanelled hosting, scaled to monthly users', cr: runCostY5[0].cr },
  { name: 'Maps, SMS / OTP & GPS telemetry', scope: 'Location APIs, DLT-registered OTP, bus GPS ingestion', cr: runCostY5[1].cr + runCostY5[2].cr + runCostY5[3].cr },
  { name: 'Maintenance team & upgrades', scope: '12 engineers on the shared core; new-feature reserve', cr: runCostY5[4].cr + runCostY5[5].cr },
  { name: 'Security, compliance & administration', scope: 'SOC, WAF, CERT-In re-audit, DPDP compliance, legal, insurance', cr: runCostY5[6].cr + runCostY5[8].cr },
  { name: 'State helpdesks & account managers', scope: 'Grievance desk and an account manager per state', cr: runCostY5[7].cr },
  { name: 'Marketing, ad sales & business development', scope: 'Advertiser sales (15% of ad revenue) and government BD', cr: runCostY5[9].cr },
]
const runTotal = grouped.reduce((a, r) => a + r.cr, 0)

const q08: Section = {
  id: 'q08',
  num: '08',
  title: 'Development cost',
  question:
    'How much initial funding is required to develop the application? What will be the estimated cost of servers, maintenance, security, employee salaries and future upgrades?',
  slides: [
    {
      kind: 'chart',
      id: 'q08-initial',
      headline: `*${cr(d.costBasisCr, 2)}* to build, pilot and certify the AP launch`,
      intro: `A ${d.teamHeads}-person team for 8 months plus a 3-month pilot, with MeitY cloud, CERT-In audit, pilot validators, training, and buffers for risk and warranty.`,
      sources: [SRC.v1Model],
      chart: { type: 'donut', unit: '₹ Cr', centerLabel: 'Cost basis', slices: oneTimeSlices, draft: d.draft },
      takeaways: [
        { value: lakh(d.teamMonthlyCr, 1), label: `team cost a month (${d.teamHeads} people)`, draft: true },
        { value: cr(d.directCr, 2), label: 'direct cost before buffers', accent: 'teal', draft: true },
        { value: cr(d.recommendedCr, 2), label: 'recommended contract price', sub: `Minimum ${cr(d.minimumCr, 2)}`, accent: 'marigold', draft: true },
      ],
      notes: `This slide is the operator’s cost; the price the department pays is on the contracts slide. Team rates are fully loaded monthly costs (salary, benefits, equipment, office): ₹1.0–3.0 lakh a month by role, team total ₹${(d.teamMonthlyCr * 100).toFixed(1)} lakh a month. They are planning estimates and should be checked against the developer's actual payroll. The v1 deck estimated ₹4.27 Cr with a 12% contingency and no warranty reserve or pilot team; the revised estimate adds the pilot/hypercare team, PMO and approvals work, depot training and a 12-month warranty reserve. Not included anywhere in the model: QR validator hardware for the whole fleet. If existing ticket machines cannot scan QR codes, one ₹10,000 handheld per bus would cost the RTCs ${STATE_KEYS.map((k) => `${STATES[k].name} ${cr(validatorCostCr(k))}`).join(', ')} (one-time). Check machine capability during the pilot before budgeting this.`,
    },
    {
      kind: 'table',
      id: 'q08-run',
      headline: `Running all four states costs *${cr(runTotal)} a year* by Year 5`,
      intro: 'Base case, Year 5, all four states live. Shared costs are paid once; usage costs scale with monthly app users, not with buses.',
      sources: [SRC.v1Model],
      columns: ['Cost category', 'What it covers', '₹ / year'],
      widths: [1.5, 2.1, 0.6],
      rows: [
        ...grouped.map((r) => ({ cells: [r.name, r.scope, money(r.cr)], draft: true })),
        { cells: ['Total running cost', `Plus onboarding delivery in the year each state joins (${cr(total(base.operator.direct.implementation))} over Years 1–3)`, cr(runTotal)], highlight: true, draft: true },
      ],
      notes: `Unit costs (all assumptions): cloud ₹1.50, maps ₹0.30 and SMS ₹0.10 per monthly user per month; GPS telemetry ₹40 per bus per month (a cost we absorb, not a fee); helpdesk and account manager ₹0.6 Cr per state; shared maintenance team 12 people at ₹1.4 lakh a month. Payment-gateway charges sit with the RTC as merchant (UPI person-to-merchant has zero MDR; cards about 1–2%) and are counted on the government side at 0.5% of digital pass sales. Year-5 running cost (${cr(runTotal)}) ${runTotal <= base.operator.rev.licence[y] ? `is covered by Year-5 licence income (${cr(base.operator.rev.licence[y])}) alone. Advertising is upside on top.` : `exceeds Year-5 licence income (${cr(base.operator.rev.licence[y])}); advertising must cover the gap.`}`,
    },
  ],
}

export default q08
