import type { Section } from '../types'

const q01: Section = {
  id: 'q01',
  num: '01',
  title: 'Target users',
  question:
    'How will the application serve children, students, adults and women? What specific features and benefits will each category receive?',
  slides: [
    {
      kind: 'audiences',
      id: 'q01-audiences',
      draft: false,
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 },
      ],
      headline: 'One platform, *four tailored journeys*',
      audiences: [
        {
          icon: 'backpack',
          name: 'Children',
          tagline: 'Parental safety telemetry',
          accent: 'sky',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
          features: [
            'Dedicated child & student transit smart card',
            'Instant boarding alert to parents on bus scan',
            'Live bus telemetry and arrival tracking',
            'Family pass: up to 4 board under 1 QR',
          ],
          benefit: 'Automated concession rates + instant parental boarding peace of mind.',
        },
        {
          icon: 'graduation',
          name: 'Students',
          tagline: 'Concession pass & route hub',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 4 },
          features: [
            'Digital route-locked student concession pass',
            'Online pass renewal without depot queues',
            'Saved routes & one-tap travel hub',
            'Real-time delay & substitution alerts',
          ],
          benefit: 'Instant pass renewal without spending hours standing in depot queues.',
        },
        {
          icon: 'briefcase',
          name: 'Adults',
          tagline: 'Cashless & guaranteed seats',
          accent: 'marigold',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
          features: [
            'Digital smartphone booking before boarding',
            '10-min payment hold on long-distance seats',
            'Rapid unreserved boarding on city routes',
            'Unique reference ID grievance tracking',
          ],
          benefit: 'Exact zero-variance fare settlement with zero change disputes.',
        },
        {
          icon: 'shield',
          name: 'Women',
          tagline: 'Verified free travel (Stree Shakti)',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
          features: [
            'Instant sub-2-second optical QR validation',
            'Zero-fare travel automatically logged to account',
            'Replaces paper token & manual ID checks',
            'Works seamlessly across ordinary town buses',
          ],
          benefit: 'Every free trip logged digitally, giving verifiable subsidy claims.',
        },
      ],
      notes:
        'Features are drawn directly from the value cases. Women travelling under Stree Shakti take about 24 lakh trips a day in AP (55% of APSRTC’s 43.3 lakh daily passengers, May 2026; the team value case cites 62%) and 63% in KA (75.7L trips/day). The digital pass eliminates slip wastage and gives finance departments auditable records.',
    },
    {
      kind: 'kpis',
      id: 'q01-impact',
      headline: 'Empirical time savings and *frictionless transit on day one*',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
      ],
      metrics: [
        {
          value: '24 lakh',
          label: 'Stree Shakti free trips daily (AP)',
          sub: 'About 55% of APSRTC daily passengers',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
        },
        {
          value: '<2 sec',
          label: 'optical QR scan vs 20s cash ticket',
          sub: 'Instant green signal conﬁrms validity',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        },
        {
          value: '48,000 h',
          label: 'citizen stop-waiting time saved daily',
          sub: '5 min saved per app trip at 15% adoption',
          accent: 'marigold',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        },
        {
          value: '500 h',
          label: 'conductor hours freed per 1L digital tickets',
          sub: 'Reallocated to passenger safety & assistance',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        },
      ],
      notes: 'Time savings are calculated directly from the AP Value Case model: 15% digital adoption saving 5 minutes waiting per trip = ~48,000 productive citizen hours returned every day.',
    },
  ],
}

export default q01
