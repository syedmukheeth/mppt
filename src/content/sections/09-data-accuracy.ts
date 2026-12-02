import type { Section } from '../types'

const q09: Section = {
  id: 'q09',
  num: '09',
  title: 'Data accuracy',
  question:
    'How accurate will our data be regarding bus drivers, conductors, routes, timings and passenger eligibility? How will we collect, verify and regularly update this information to ensure reliability?',
  slides: [
    {
      kind: 'process',
      id: 'q09-pipeline',
      headline: 'Cryptographic fraud prevention & *automated field telemetry*',
      intro: 'A multi-tier verification pipeline that stops counterfeit tickets, synchronizes live vehicle GPS, and audits every rupee.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
      ],
      steps: [
        { icon: 'database', title: 'Collect', body: 'Ingest feeds from AIS-140 on-bus GPS, depot ETIM machines, and DigiLocker/e-KYC.' },
        { icon: 'ticket', title: 'Cryptographic token', body: 'Dynamic QR refreshes every 3s, bound to a single device session to stop slip sharing.' },
        { icon: 'fileCheck', title: 'Sub-2s scan', body: 'Optical conductor scanner gives green confirmation or red alert on duplicate scans.' },
        { icon: 'scale', title: 'Nightly MIS', body: 'Automated nightly reconciliation of route-level fare collections and passenger trip sheets.' },
        { icon: 'wrench', title: 'Zero-code admin', body: 'Centralized web console updates tariffs and routes instantly with immutable audit logs.' },
      ],
      metrics: [
        { value: '3 sec', label: 'dynamic QR refresh rate', sub: 'Prevents screenshot forwarding & reuse', accent: 'marigold', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 } },
        { value: '<2 sec', label: 'optical validation speed', sub: 'Instant duplicate scan detection', accent: 'teal', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
        { value: '1 device', label: 'session lock enforcement', sub: 'Single login per passenger account', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 } },
        { value: 'Nightly', label: 'automated Excel MIS', sub: 'Exportable depot revenue registers', accent: 'rose', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 } },
      ],
      notes: 'Every ticket booking, QR scan, GPS ping and passenger grievance is timestamped and geotagged. This eliminates manual waybill reconciliation and ensures data accuracy across the entire fleet.',
    },
    {
      kind: 'table',
      id: 'q09-by-type',
      headline: 'Empirical data integrity *across all five operational domains*',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
      ],
      columns: ['Domain', 'Data Source', 'Verification & Fraud Controls', 'Refresh Cadence', 'Reliability Benchmark'],
      widths: [1.1, 1.3, 2.0, 0.9, 0.9],
      rows: [
        { cells: ['Conductors & drivers', 'Depot roster & crew ETIM', 'Biometric / employee ID login; automated shift settlement', 'Shift change', '100% matched'], draft: true },
        { cells: ['Routes, stops & fares', 'Central web admin', 'Zero-code admin updates; published instantly with audit history', 'Real-time update', 'Zero-variance'], highlight: true, draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
        { cells: ['Vehicle GPS & ETA', 'AIS-140 on-bus tracking', 'Ingested directly from bus tracking units; removes phone dependency', 'Every 10 seconds', 'Continuous live'], draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 } },
        { cells: ['Passenger eligibility', 'e-KYC & passenger profile', 'Cryptographic QR refreshing every 3s; single-device session lock', 'Dynamic per trip', '100% auditable'], draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 } },
        { cells: ['Financial revenue MIS', 'Digital payment gateway', 'Trip, seat, and QR cryptographically bound; nightly Excel export', 'Instant settlement', '100% reconciled'], draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
      ],
      notes: 'The platform binds every payment cryptographically to a specific trip, seat, and dynamic QR boarding event, providing the State Finance Department with tamper-proof records for subsidy reimbursement.',
    },
  ],
}

export default q09
