import type { Section } from '../types'
import { inr } from '../format'
import { scale } from '../model'

const q04: Section = {
  id: 'q04',
  num: '04',
  title: 'Scalability',
  question:
    'How can we develop the application to support millions of users, thousands of buses and multiple transport corporations without performance issues?',
  slides: [
    {
      kind: 'architecture',
      id: 'q04-architecture',
      headline: 'Five-tier multi-tenant core, *tested on Kurnool city routes*',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 5 },
      ],
      layers: [
        { name: 'Commuter layer', caption: 'Lightweight PWA · No app store dependency', accent: 'marigold', items: ['Telugu / Kannada / Tamil PWA', 'Dynamic QR generation', 'Concession auto-rates', 'Offline-first display'] },
        { name: 'Field telemetry', caption: 'Depots, conductors & bus hardware', accent: 'sky', items: ['Conductor optical scan (<2s)', 'AIS-140 direct GPS feeds', 'Depot dispatch console', 'Driver 1-tap breakdown'] },
        { name: 'Enterprise core', caption: 'Zero-code tariff engine & multitenancy', accent: 'teal', items: ['Multi-tenant isolation', 'Central fare & rule admin', 'Cryptographic token refresh (3s)', 'IST-synced scheduling'] },
        { name: 'Data intelligence', caption: 'Automated MIS & governance feeds', accent: 'sky', items: ['Nightly Excel MIS', 'Corridor load-factor analytics', 'Subsidy audit ledger', 'Origin-destination density'] },
        { name: 'Sovereign hosting', caption: 'MeitY-empaneled Indian cloud infrastructure', accent: 'rose', items: ['MeitY data residency', 'Auto-scaling Kubernetes', 'Carrier-grade SMS OTP', 'CERT-In audited security'] },
      ],
      side: [
        { value: '30M', count: { to: scale.designUsers / 1_000_000, suffix: 'M' }, label: 'users designed for', draft: false },
        { value: '7.5 lakh', label: 'peak concurrent sessions', draft: false },
        { value: inr(scale.designBuses), label: 'buses across 4 states', accent: 'teal', draft: false },
        { value: inr(scale.gpsEventsPerSec), label: `telemetry events / sec (every ${scale.gpsIntervalSec}s)`, draft: false },
        { value: scale.uptime, label: 'uptime SLA target', accent: 'marigold', draft: false },
        { value: `<${scale.p95Ms}ms`, label: 'p95 API response', draft: false },
      ],
      notes:
        'The team reports testing on 16 city lines and 134 stops in Kurnool (AP value case); statewide load testing is still to be done. Multi-tenancy allows 4 RTCs in Karnataka and 8 corporations in Tamil Nadu to operate as distinct tenants on a shared national core.',
    },
    {
      kind: 'cards',
      id: 'q04-principles',
      headline: 'Four architectural safeguards *protect uptime at state scale*',
      intro: 'Engineered for uninterrupted field reliability across rural depots and crowded metropolitan terminals.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 5 },
      ],
      columns: 4,
      cards: [
        {
          icon: 'layers',
          title: 'Hierarchical multi-tenancy',
          body: 'Native State → District → Depot → Route → Trip hierarchy. Depots and officers see only their jurisdiction, while HQ holds statewide views.',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        },
        {
          icon: 'wrench',
          title: 'Zero-code tariff engine',
          body: 'Fare revisions, concession slabs, refund rules and pass types are updated centrally in web admin without code deployments or app updates.',
          accent: 'marigold',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        },
        {
          icon: 'ticket',
          title: 'Dynamic cryptographic QR',
          body: 'QR tokens refresh every 3 seconds bound to a single device session. Scans validate in <2 seconds with instant green/red optical signals.',
          accent: 'sky',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        },
        {
          icon: 'cloud',
          title: 'MeitY sovereign hosting',
          body: 'Auto-scaling infrastructure deployed in MeitY-empaneled Indian data centers, to be load-tested at 1.2–2.05 Cr boardings a day before each state launch.',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        },
      ],
      notes: 'Hardware telemetry can ingest AIS-140 GPS streams directly from on-bus vehicle tracking units, eliminating dependency on drivers keeping personal smartphones powered.',
    },
  ],
}

export default q04
