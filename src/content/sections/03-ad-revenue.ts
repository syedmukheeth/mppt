import type { Section } from '../types'
import { cr, lakhs, money, pct } from '../format'
import { ASSUMPTIONS, SCN, SRC, STATE_KEYS, YEARS, adFreeZeroFare, cityAds, model, tierAds } from '../model'

const y = YEARS - 1
const tiers = { cons: tierAds('cons'), base: tierAds('base'), opt: tierAds('opt') }
const cities = { cons: cityAds('cons'), base: cityAds('base'), opt: cityAds('opt') }
const apAd = (s: 'cons' | 'base' | 'opt') => model[s].states.ap.adGross[y]
const rest = (s: 'cons' | 'base' | 'opt') => model[s].adGross[y] - apAd(s) - cities[s].reduce((a, c) => a + c.annualCr, 0)
const perDau = (t: (typeof tiers.base)[number]) => (t.annualCr * 1e7) / t.dau
const tierTotal = tiers.base.reduce((a, t) => a + t.annualCr, 0)
const sponsorY5 = STATE_KEYS.reduce((a, k) => a + model.base.states[k].sponsorship[y], 0)
const cityRow = (i: number) => ({
  label: `${cities.base[i].city} (metro, ${cities.base[i].state})`,
  low: cities.cons[i].annualCr,
  base: cities.base[i].annualCr,
  high: cities.opt[i].annualCr,
})

const q03: Section = {
  id: 'q03',
  num: '03',
  title: 'Advertising revenue',
  question:
    'How can we generate income through advertisements? What types of advertisements can we display, and how much revenue can we realistically expect?',
  slides: [
    {
      kind: 'cards',
      id: 'q03-formats',
      headline: 'Ad formats built for a public service: *useful, local, and vetted*',
      intro: 'One banner under the ticket QR, plus sponsorships and local offers. Ten percent of inventory is reserved free for government messages.',
      sources: [SRC.apValueCase, SRC.kaValueCase, SRC.adMarket],
      columns: 5,
      cards: [
        {
          icon: 'ticket',
          tag: 'Core slot',
          title: 'Ticket & pass banner',
          body: 'Below the QR on every ticket and pass. Seen at activation and at inspection.',
          accent: 'marigold',
          source: SRC.apValueCase,
        },
        {
          icon: 'pin',
          tag: 'Location-based',
          title: 'Local offers',
          body: 'Shops, clinics and colleges near a stop or route, shown on journey and arrival screens.',
          accent: 'teal',
        },
        {
          icon: 'handshake',
          tag: 'Premium',
          title: 'Sponsorships',
          body: 'Route, stop and festival sponsorships (Dasara, pilgrimage seasons); brand partnerships in metros.',
          accent: 'sky',
          source: SRC.kaValueCase,
        },
        {
          icon: 'megaphone',
          tag: 'Free · 10%',
          title: 'Government PSAs',
          body: 'Health, safety and scheme messages at zero media cost to the department.',
          accent: 'rose',
          source: SRC.apValueCase,
        },
        {
          icon: 'ban',
          tag: 'Never shown',
          title: 'Prohibited',
          bullets: ['Tobacco & alcohol (incl. surrogate)', 'Betting, lottery, real-money gaming', 'Political or religious campaigns', 'Predatory loans, adult content'],
          accent: 'rose',
        },
      ],
      notes: `Advertising is designed around a public service. The banner sits below the QR, so it never hides ticket information. A department-approved ad policy will list allowed categories; tobacco, alcohol (including surrogate brands), betting and gambling, real-money gaming, political or religious campaigns, predatory lending and adult content are excluded outright. No revenue in the model comes from any of these. ${pct(ASSUMPTIONS.psaReserve.value, 0)} of inventory is held back for government public-service messages. Context: Indian digital advertising was about ₹94,700 Cr in 2025, 63% of all advertising (FICCI-EY, March 2026). Our Year-5 base case is ${cr(model.base.adGross[y])}, a tiny fraction of that market. The sale relies on location targeting and a captive commuter audience, not on volume alone.`,
    },
    {
      kind: 'table',
      id: 'q03-tiers',
      headline: `Metro users are worth *${Math.round(perDau(tiers.base[0]) / perDau(tiers.base[2]))}× a rural user* to advertisers`,
      intro: `Four states combined, Year 5, base case. Revenue = daily users × ${SCN.impressionsPerDau[1]} ads a day × 365 × 90% sellable × fill × eCPM ÷ 1,000.`,
      sources: [SRC.adCpm, SRC.adMarket, SRC.bmtcAds],
      columns: ['Category', 'App users (monthly · daily)', 'Ads per user · fill · eCPM', 'Advertiser demand', '₹ per month · per year'],
      widths: [1.15, 1.35, 1.35, 1.05, 1.3],
      rows: [
        ...tiers.base.map((t) => ({
          cells: [
            t.label,
            `${lakhs(t.mau)} · ${lakhs(t.dau)}`,
            `${t.impressionsPerDau} · ${pct(t.fill, 0)} · ₹${t.ecpm}`,
            t.demand === 'High' ? 'High: national brands, dense audience' : t.demand === 'Medium' ? 'Medium: regional brands, colleges' : 'Low: local retail, seasonal',
            `${money(t.monthlyCr)} · ${cr(t.annualCr)}`,
          ],
          highlight: t.tier === 'metro',
          draft: true,
        })),
        {
          cells: ['Display total', `${lakhs(tiers.base.reduce((a, t) => a + t.mau, 0))} · ${lakhs(tiers.base.reduce((a, t) => a + t.dau, 0))}`, 'Plus sponsorships', `${cr(sponsorY5)} a year`, `${money(tierTotal / 12)} · ${cr(tierTotal)}`],
          draft: true,
        },
      ],
      footnote: `Conservative: ${SCN.impressionsPerDau[0]} ads, ${pct(SCN.fillRate[0], 0)} fill, eCPM ₹${SCN.ecpmMetro[0]}/${SCN.ecpmTier2[0]}/${SCN.ecpmRural[0]}. Optimistic: ${SCN.impressionsPerDau[2]} ads, ${pct(SCN.fillRate[2], 0)} fill, ₹${SCN.ecpmMetro[2]}/${SCN.ecpmTier2[2]}/${SCN.ecpmRural[2]}. All are assumptions.`,
      notes: `Why cities differ: Bengaluru, Hyderabad and Chennai have dense, higher-income audiences and many national advertisers, so they command higher prices. Tier-2 cities attract regional brands and colleges. Rural services mostly attract local retail. Effective CPM (price per 1,000 ads shown) assumptions: metro ₹${SCN.ecpmMetro[1]}, tier-2 ₹${SCN.ecpmTier2[1]}, rural ₹${SCN.ecpmRural[1]} (base). The v1 deck used ₹40–150 from a rate card. Programmatic network data puts Indian banner eCPMs much lower (about $0.10–1.50, and falling in 2025), so we assume a mix of direct-sold and programmatic inventory. The fill rate (share of available slots actually sold) is ${pct(SCN.fillRate[1], 0)} in the base case; v1 assumed 100%, which is not realistic. Users come from official ridership: daily trips ÷ 2 trips per rider = daily riders; times the adoption ramp (metro reaches 32%, tier-2 24%, rural 12% of riders in the 5th year after launch).`,
    },
    {
      kind: 'chart',
      id: 'q03-revenue',
      headline: `Year 5: *${cr(model.base.adGross[y])} a year* from advertising, four states`,
      intro: 'Display ads plus sponsorships, by market, Year 5. Bars show conservative to optimistic; the marker is the base case.',
      sources: [SRC.tgCity, SRC.kaBmtc, SRC.tnMtc, SRC.apGlance],
      chart: {
        type: 'range',
        unit: '₹ Cr / year',
        draft: true,
        rows: [
          cityRow(1),
          cityRow(0),
          cityRow(2),
          { label: 'Andhra Pradesh (tier-2 & rural, no metro)', low: apAd('cons'), base: apAd('base'), high: apAd('opt') },
          { label: 'TG, KA, TN outside the metros', low: rest('cons'), base: rest('base'), high: rest('opt') },
        ],
      },
      takeaways: [
        { value: cr(model.base.adGross[y]), label: 'gross ad revenue, Year 5 (base)', sub: `Range ${cr(model.cons.adGross[y])} – ${cr(model.opt.adGross[y])}`, accent: 'marigold', draft: true },
        { value: cr(model.base.adGross[y] * ASSUMPTIONS.govAdShare.value), label: 'to transport departments (25%)', sub: 'Year 5, base case', accent: 'teal', draft: true },
        { value: cr(adFreeZeroFare('base')), label: 'if free-travel tickets stay ad-free', sub: 'Policy choice: PSAs only on zero-fare screens', accent: 'rose', draft: true },
      ],
      notes: `Bengaluru is the single largest market, then Hyderabad and Chennai. Andhra Pradesh has no metro-class bus market, so its ad revenue is modest (${cr(apAd('base'))} in Year 5, base). AP's case rests on verification and efficiency, not advertising. Advertising should not be oversold: in the conservative case the four-state total is only ${cr(model.cons.adGross[y])} in Year 5. Policy choice: if free-travel (zero-fare) ticket screens show only government messages, base-case Year-5 revenue falls from ${cr(model.base.adGross[y])} to ${cr(adFreeZeroFare('base'))}. Monthly equivalent of the base case: ${money(model.base.adGross[y] / 12)}.`,
    },
  ],
}

export default q03
