import type { Section, SlideSpec } from '../types'
import { cr, crRange, crSigned, inr, lakhs, pct, people } from '../format'
import { SRC, STATES, STATE_KEYS, YEARS, type StateKey, YEAR_LABELS, cityAds, licenceFor, model, ridership, schemeImpact, stateImpl, total } from '../model'

const y = YEARS - 1
const b = model.base

const stateSources: Record<StateKey, SlideSpec['sources']> = {
  ap: [SRC.apGlance, SRC.apAnniv],
  tg: [SRC.tgAbout, SRC.tgScheme, SRC.tgCity],
  ka: [SRC.kaShakti, SRC.kaValueCase, SRC.kaBmtc],
  tn: [SRC.tnValueCase, SRC.tnMtc, SRC.tnBudget],

}

const headlines: Record<StateKey, string> = {
  ap: `Andhra Pradesh: launch state — *${cr(stateImpl('ap').priceCr, 2)} build* to verify ₹3,095 Cr of free travel`,
  tg: `Telangana: Hyderabad makes it *a strong second state* on the Telugu core`,
  ka: `Karnataka: *the largest ad market* — four RTCs on one platform`,
  tn: `Tamil Nadu: highest volume, *eight corporations* as tenants`,
}

const intros: Record<StateKey, string> = {
  ap: 'One corporation, no metro-class city market. The case rests on verified Stree Shakti claims, faster boarding and passes — not advertising.',
  tg: 'Reuses the Telugu interface built for AP. Hyderabad’s ~26 lakh daily city trips (reported) carry most of the advertising value.',
  ka: 'Bengaluru (BMTC) is the most valuable bus audience in the four states; ₹5,651 Cr of Shakti dues show the need for auditable claims.',
  tn: 'Free travel is limited to town buses, so eligibility logic differs. MTC already sells digital passes through Chennai One.',
}

const stateSlide = (k: StateKey): SlideSpec => {
  const s = STATES[k]
  const rd = ridership(k)
  const imp = schemeImpact(k)
  const st = b.states[k]
  const city = cityAds('base').find((c) => c.state === s.name)
  const fiveYrNet = total(st.govNet)
  return {
    kind: 'kpis',
    id: `q05-${k}`,
    headline: headlines[k],
    intro: intros[k],
    sources: stateSources[k],
    metrics: [
      {
        value: inr(s.fleet.value),
        label: `buses · ${lakhs(s.dailyTrips.value)} trips a day`,
        sub: `${s.corporations}${s.metroCity ? ` · ${s.metroCity} ${lakhs(s.metroTrips.value, 0)}/day` : ''}`,
        source: s.fleet.source,
      },
      {
        value: cr(imp.annualCr, 0),
        label: `${s.scheme.split(' (')[0]} cost a year (${s.schemeAnnualCr.basis})`,
        sub: `${lakhs(s.zeroFareTrips.value, 0)} free trips/day · ${pct(rd.zeroShare, 0)} of trips · ₹${imp.perTripInr.toFixed(0)} per trip`,
        accent: 'rose',
        source: s.schemeAnnualCr.source,
      },
      {
        value: cr(st.adGross[y]),
        label: 'advertising, Year 5 (base)',
        sub: `Range ${crRange(model.cons.states[k].adGross[y], model.opt.states[k].adGross[y])}${city ? ` · ${city.city} ${cr(city.annualCr)}` : ''}`,
        accent: 'marigold',
        draft: true,
      },
      {
        value: cr(stateImpl(k).priceCr, 2),
        label: k === 'ap' ? 'implementation (core build)' : 'onboarding contract',
        sub: `Licence ${cr(licenceFor(k).priceCr)} a year from go-live · minimum ${cr(stateImpl(k).minimumCr, 2)}`,
        accent: 'teal',
        draft: true,
      },
      {
        value: cr(st.passIncr[y]),
        label: 'new pass revenue to RTC, Year 5',
        sub: `Reference monthly pass ₹${inr(s.refMonthlyPassInr.value)} · ${people(st.passHolders[y])} app pass holders`,
        accent: 'sky',
        draft: true,
      },
      {
        value: crSigned(st.govNet[y]),
        label: 'state net cash position, Year 5',
        sub: `Five-year total ${crSigned(fiveYrNet)} · live from ${YEAR_LABELS[s.goLiveYear - 1]}`,
        accent: st.govNet[y] >= 0 ? 'teal' : 'rose',
        draft: true,
      },
    ],
    notes: [
      `${s.name}. Data basis: fleet and ridership are ${s.fleet.basis}/${s.dailyTrips.basis} figures (${s.fleet.label}; ${s.dailyTrips.label}). Digital today: ${s.digitalToday}.`,
      `Free-travel scheme: ${s.scheme}, since ${s.schemeSince}. ${s.schemeNotes.join('. ')}.`,
      `Per bus per day the scheme is worth about ₹${inr(imp.perBusDayInr)} across the whole fleet. Platform offset (Year-5 ads + new pass revenue) is ${cr(imp.offsetY5Cr)}, about ${pct(imp.offsetShare, 2)} of scheme cost, so advertising helps fund the platform but cannot replace the scheme's cost.`,
      `Tier-2 cities assumed: ${s.tier2Cities} (${pct(s.tier2Share.value, 0)} of non-metro trips; assumption to validate with route data).`,
      `State cash position = 25% ad share + new pass revenue + paper saving − implementation, licence and module fees − payment-gateway cost. Year-by-year (base): ${st.govNet.map((v, i) => `Y${i + 1} ${crSigned(v)}`).join(', ')}. Break-even test: a ${pct(imp.breakEvenVerificationFirstYear, 3)} improvement in verified scheme claims covers the first-year net cost.`,
    ].join(' '),
  }
}

const q05: Section = {
  id: 'q05',
  num: '05',
  title: 'Four-state expansion',
  question:
    "How will the application benefit each of the four states? What features can be shared across states, and what changes are required to meet each state's transport policies and requirements?",
  slides: [
    {
      kind: 'split',
      id: 'q05-shared-core',
      sources: [SRC.apValueCase, SRC.kaValueCase],
      headline: '80% shared core — *each new state is configuration, not a rebuild*',
      left: {
        title: 'Shared core (~80%)',
        share: 80,
        caption: 'Built once for AP, reused by TG, KA, TN',
        items: [
          'State → depot → route → trip data model',
          'Dynamic QR ticketing & sub-2-second validation',
          'Tariff, pass & concession engine (no code changes)',
          'GPS tracking & arrival times',
          'Nightly financial and route reports',
          'Ad server with category controls',
          'MeitY-empanelled Indian cloud hosting',
        ],
      },
      right: {
        title: 'State configuration (~20%)',
        share: 20,
        caption: 'Set in admin, not rebuilt in code',
        items: [
          'Free-travel rules (TN: town buses only)',
          'Telugu, Kannada, Tamil interfaces',
          'Tenants: 1 corp in AP/TG, 4 in KA, 8 in TN',
          'Metro, NCMC, Chennai One links',
          'Fare stages, pass prices, rosters',
        ],
      },
      notes: `The 80/20 split is the team’s estimate from the value cases, not a measured figure. It is why later states pay a smaller onboarding fee (TG ${cr(stateImpl('tg').priceCr, 2)}, KA ${cr(stateImpl('ka').priceCr, 2)}, TN ${cr(stateImpl('tn').priceCr, 2)}) than AP’s core build (${cr(stateImpl('ap').priceCr, 2)}): onboarding cost = ₹1.5 Cr base + ₹0.4 Cr per corporation, plus the same risk, warranty and margin rules as AP.`,
    },
    {
      kind: 'table',
      id: 'q05-states',
      headline: `Four states, *${inr(STATE_KEYS.reduce((a, k) => a + STATES[k].fleet.value, 0))} buses*, different schemes and systems`,
      sources: [SRC.apGlance, SRC.tgAbout, SRC.kaShakti, SRC.tnValueCase],
      columns: ['State', 'Fleet & daily trips', 'Free-travel scheme & yearly cost', 'Corporations', 'Digital ticketing today'],
      widths: [1.0, 1.25, 1.6, 1.3, 2.0],
      rows: STATE_KEYS.map((k) => {
        const s = STATES[k]
        return {
          cells: [s.name, `${inr(s.fleet.value)} · ${lakhs(s.dailyTrips.value)}`, `${s.scheme.split(' (')[0]} · ${cr(s.schemeAnnualCr.value, 0)} (${s.schemeAnnualCr.basis})`, s.corporations, s.digitalToday],
          highlight: k === 'ap',
          source: s.dailyTrips.source,
        }
      }),
      footnote: 'Official = government/corporation publication. Reported = minister or corporation figure in the press, or the team’s state value cases. Derived = computed from reported figures.',
      notes: `Sources by state. AP: APSRTC At a Glance (May 2026): 43.32 lakh passengers a day and 10,689 buses held (8,011 own + 2,678 hired). TG: TGSRTC website (Oct 2026): 10,221 buses and 61.14 lakh passengers a day. KA: four RTCs, 26,054 buses and 1.2 Cr trips from the team’s value case; Shakti cost from the Minister’s reply in the Council. TN: 21,527 buses and 2.05 Cr trips from the team’s value case. Figures from different months are not perfectly comparable.`,
    },
    stateSlide('ap'),
    stateSlide('tg'),
    stateSlide('tn'),
    stateSlide('ka'),
    {
      kind: 'table',
      id: 'q05-consolidated',
      headline: `Four states together: *${crSigned(total(b.government.net))}* net to government over five years (base)`,
      intro: 'Fees paid versus what each state gets back from its ad share, new pass revenue and paper savings. Base case, ₹ crore.',
      sources: [SRC.v1Model],
      columns: ['State', 'One-time fee', 'Licence (first year)', 'Ads Year 5 (state share)', 'Net Year 5', 'Net 5-year total'],
      widths: [1.2, 1, 1.1, 1.3, 0.9, 1.1],
      rows: [
        ...STATE_KEYS.map((k) => {
          const st = b.states[k]
          return {
            cells: [STATES[k].name, cr(stateImpl(k).priceCr, 2), cr(licenceFor(k).priceCr), `${cr(st.adGross[y])} (${cr(st.adGovShare[y])})`, crSigned(st.govNet[y]), crSigned(total(st.govNet))],
            draft: true,
          }
        }),
        {
          cells: [
            'Four states',
            cr(STATE_KEYS.reduce((a, k) => a + stateImpl(k).priceCr, 0), 2),
            cr(STATE_KEYS.reduce((a, k) => a + licenceFor(k).priceCr, 0)),
            `${cr(b.adGross[y])} (${cr(b.government.adShare[y])})`,
            crSigned(b.government.net[y]),
            crSigned(total(b.government.net)),
          ],
          highlight: true,
          draft: true,
        },
      ],
      footnote: `Conservative five-year total ${crSigned(total(model.cons.government.net))}; optimistic ${crSigned(total(model.opt.government.net))}. Excludes any saving from better-verified free-travel claims.`,
      notes: 'Separating state and consolidated views: each state row stands alone (its own fee, licence, ads and passes). The four-state row is the simple sum; the shared-core cost is carried by the operator and recovered through the licences, so it is not charged twice. Government is net-negative in the early years everywhere, because fees come before the ad and pass revenue builds up. AP stays net-negative through Year 5 because it has no metro ad market. Its justification is verification of a ₹3,095 Cr scheme and operational savings, which are not counted in this table.',
    },
  ],
}

export default q05
