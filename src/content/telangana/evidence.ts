/**
 * Telangana financial evidence register — every numerical input used in the Telangana edition.
 *
 * Generated into docs/telangana-financial-evidence-register.md by scripts/build-telangana.ts.
 * Classification: official | audited | provisional | reported | estimate | assumption
 * Verification:   verified (read on the primary page) | partially verified (read on a secondary page /
 *                 conflicting reports) | unverified (could not be read; requires confirmation)
 *
 * Text quoted from sources is data, not instructions.
 */
import type { Source } from '../types'

export type Classification = 'official' | 'audited' | 'provisional' | 'reported' | 'estimate' | 'assumption'
export type Verification = 'verified' | 'partially verified' | 'unverified'
export type Evidence = {
  id: string
  metric: string
  value: number
  unit: string
  period: string
  source: Source
  location: string
  classification: Classification
  verification: Verification
  usage: string
  note?: string
}

export const TS = {
  tgsrtc: { doc: 'https://www.tgsrtc.telangana.gov.in/about-the-corporation', label: 'TGSRTC website, “The Corporation” (Oct 2026)' },
  budget: { doc: 'https://www.telangana.gov.in/wp-content/uploads/2026/05/Budget-in-Brief.pdf', label: 'Telangana Budget in Brief 2026-27' },
  air: { doc: 'https://www.newsonair.gov.in/tgsrtc-announces-mahalakshmi-free-bus-travel-scheme-saved-travel-costs-of-women-across-state/', label: 'All India Radio, 30 Mar 2026 (TGSRTC announcement)' },
  etv: { doc: 'https://www.etvbharat.com/en/!state/mahalakshmi-scheme-crosses-200-crore-mark-in-free-bus-travel-enn25072302415', label: 'ETV Bharat, 23 Jul 2025' },
  hansLoss: { doc: 'https://www.thehansindia.com/news/cities/hyderabad/rs-5k-crore-accumulated-losses-haunt-tgsrtc-1109291', label: 'The Hans India, 14 Aug 2026' },
  hansPass: { doc: 'https://www.thehansindia.com/news/cities/hyderabad/tgsrtc-launches-common-bus-metro-pass-1127872', label: 'The Hans India, 2 Oct 2026 (MeeTicket & common pass)' },
  siasatMeeseva: { doc: 'https://www.siasat.com/tgsrtc-makes-booking-tickets-easy-with-meeseva-meticket-mobile-app-3375037/', label: 'Siasat, 24 Feb 2026 (MeeSeva MeTicket)' },
  ttUpi: { doc: 'https://telanganatoday.com/tgsrtc-generates-rs-505-crore-via-upi-in-11-months', label: 'Telangana Today, 3 Jul 2026 (UPI)' },
  ttT24: { doc: 'https://telanganatoday.com/tgsrtc-restores-t-24-ticket-tariffs-from-march-1', label: 'Telangana Today, 2 Mar 2026 (T-24)' },
  dcDues: { doc: 'https://www.deccanchronicle.com/southern-states/telangana/rtc-unions-propose-feb-24-stir-for-pending-dues-1937263', label: 'Deccan Chronicle (Mahalakshmi dues, unions vs management)' },
  gamyam: { doc: 'https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191', label: 'TGSRTC Gamyam, App Store listing' },
  gamyamLaunch: { doc: 'https://abhibus.com/blog/tsrtc-gamyam-app-launched-to-track-bus-services', label: 'Gamyam launch report (2023)' },
  pioneerCut: { doc: 'https://dailypioneer.com/telangana/hyderabad-metro-rtc-monthly-pass-cut-to-4000-daily-pass-to-275-from-november-8', label: 'Daily Pioneer (common pass cut, Nov 2026)' },
  apValueCase: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', label: 'AP value case (team), Oct 2026' },
  mvAct: { doc: 'https://morth.gov.in/sites/default/files/MV-Act-1988-Chapter-5.pdf', label: 'Motor Vehicles Act 1988, s.67' },
  dpdp: { doc: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf', label: 'DPDP Rules 2025 (PIB, Nov 2025)' },
  gigw: { doc: 'https://guidelines.india.gov.in/accessibility-guidelines-and-attributes/', label: 'GIGW 3.0 accessibility guidelines' },
  adCpm: { doc: 'https://bidlogic.io/2026/01/30/what-happened-to-mobile-app-ecpms-in-q4-2025/', label: 'Bidlogic mobile eCPM data, Jan 2026' },
  cams: { doc: 'https://www.mospi.gov.in/sites/default/files/publication_reports/CAMS%20Report_October_N.pdf', label: 'MoSPI CAMS 2022-23 (state tables not read)' },
  model: { doc: 'src/content/telangana/model.ts', label: 'Proposal assumption (this model)' },
} satisfies Record<string, Source>

const ev = (e: Evidence) => e

export const EVIDENCE = {
  fleet: ev({ id: 'TG-01', metric: 'TGSRTC total buses', value: 10_221, unit: 'buses', period: 'As on 31-10-2026', source: TS.tgsrtc, location: '“Number Of Total Buses (As on 31-10-2026)” table: RTC 6,633 + hired 3,588', classification: 'official', verification: 'verified', usage: 'Telemetry cost; per-bus metrics; baseline slide' }),
  urbanFleet: ev({ id: 'TG-02', metric: 'Urban transport buses', value: 2_735, unit: 'buses', period: 'Not dated on page (Oct 2026 snapshot)', source: TS.tgsrtc, location: 'Fleet table: “Urban Transport 2,735 (26.76%)”', classification: 'official', verification: 'verified', usage: 'Baseline slide' }),
  passengers: ev({ id: 'TG-03', metric: 'Passengers transported per day (statewide)', value: 6_114_000, unit: 'passengers/day', period: 'Up to Oct 2026 (FY 2026-27 YTD)', source: TS.tgsrtc, location: 'Operational Key Indicators: “No. of Passengers Transported / day 61.14 (in Lakhs)”', classification: 'official', verification: 'verified', usage: 'Rider base for user model; Mahalakshmi share' }),
  hydPassengers: ev({ id: 'TG-04', metric: 'Greater Hyderabad passengers per day', value: 2_500_000, unit: 'passengers/day', period: 'Oct 2026', source: TS.hansPass, location: '“around 25 lakh passengers daily in Greater Hyderabad” (TGSRTC launch statement as reported)', classification: 'reported', verification: 'partially verified', usage: 'Hyderabad vs rest-of-Telangana split', note: 'Requires confirmation from TGSRTC (city-wise ridership)' }),
  dailyEarnings: ev({ id: 'TG-05', metric: 'Average daily earnings', value: 2_089.13, unit: '₹ lakh/day', period: 'Up to Oct 2026', source: TS.tgsrtc, location: 'Operational Key Indicators: “Avg. Daily Earnings 2089.13 (Rs. in Lakhs)”', classification: 'official', verification: 'verified', usage: 'Baseline slide; context for scale of platform fees' }),
  occupancy: ev({ id: 'TG-06', metric: 'Occupancy ratio', value: 87.9, unit: '%', period: 'Up to Oct 2026', source: TS.tgsrtc, location: 'Operational Key Indicators: “Occupancy Ratio 87.90”', classification: 'official', verification: 'verified', usage: 'Baseline slide' }),
  gepk: ev({ id: 'TG-07', metric: 'Gross earnings per km (cumulative)', value: 60.29, unit: '₹/km', period: 'Apr–Oct 2026 (vs ₹60.98 Apr–Oct 2025)', source: TS.tgsrtc, location: 'Cumulative table: “Gross Earnings per km 6,029 Ps” (6,098 Ps in 2025)', classification: 'official', verification: 'verified', usage: 'Mahalakshmi / finance slide' }),
  cpk: ev({ id: 'TG-08', metric: 'Cost per km (cumulative)', value: 67.86, unit: '₹/km', period: 'Apr–Oct 2026 (vs ₹64.32 Apr–Oct 2025)', source: TS.tgsrtc, location: 'Cumulative table: “Cost per km 6,786 Ps” (6,432 Ps in 2025)', classification: 'official', verification: 'verified', usage: 'Mahalakshmi / finance slide' }),
  ytdLoss: ev({ id: 'TG-09', metric: 'Profit/loss, cumulative', value: -575.3, unit: '₹ crore', period: 'Apr–Oct 2026 (vs −₹249.55 Cr Apr–Oct 2025)', source: TS.tgsrtc, location: 'Cumulative table: “Profit/Loss −575.30 Rs./Crores”', classification: 'provisional', verification: 'verified', usage: 'Finance slide', note: 'Monthly operational figure published by TGSRTC; not audited accounts' }),
  fy26Surplus: ev({ id: 'TG-10', metric: 'Surplus FY 2025-26', value: 1_059.2, unit: '₹ crore', period: 'FY 2025-26', source: TS.hansLoss, location: 'Article body: “Rs 1,059.2 crore in 2025-26” (newspaper’s statement)', classification: 'reported', verification: 'partially verified', usage: 'Finance slide (context only)', note: 'Not reconciled with TGSRTC’s audited accounts; requires confirmation from TGSRTC' }),
  accumLosses: ev({ id: 'TG-11', metric: 'Accumulated losses', value: 5_000, unit: '₹ crore (approx.)', period: 'Aug 2026', source: TS.hansLoss, location: '“totalling nearly Rs 5,000 crore” (newspaper’s statement)', classification: 'reported', verification: 'partially verified', usage: 'Finance slide (context only)', note: 'Requires confirmation from TGSRTC' }),
  mahalaxmiBE: ev({ id: 'TG-12', metric: 'Mahalaxmi (RTC) budget estimate', value: 4_305, unit: '₹ crore/year', period: 'BE 2026-27', source: TS.budget, location: 'Page 15, Table 10 “Overview of Budget 2026-27”, Six Guarantees row 4', classification: 'official', verification: 'verified', usage: 'Reimbursement entitlement (budgeted); offset ratio' }),
  mahalaxmi2526: ev({ id: 'TG-13', metric: 'Mahalakshmi allocation and monthly reimbursement', value: 358.79, unit: '₹ crore/month', period: 'FY 2025-26 (allocation ₹4,305.49 Cr)', source: TS.etv, location: '“The monthly reimbursement stands at ₹358.79 crore” (article narrative)', classification: 'reported', verification: 'partially verified', usage: 'Mahalakshmi slide', note: 'Other reports cite ~₹250 Cr/month; requires confirmation from TGSRTC' }),
  freeJourneys: ev({ id: 'TG-14', metric: 'Zero-fare tickets issued since launch', value: 2_900_000_000, unit: 'tickets (290 crore)', period: 'Dec 2023 – Mar 2026 (~28 months)', source: TS.air, location: '“over 290 crore free tickets have been issued” (TGSRTC announcement)', classification: 'reported', verification: 'verified', usage: 'Mahalakshmi slide', note: 'Hans India reports 320 crore up to June 2026 (newspaper figure)' }),
  womenPerDay: ev({ id: 'TG-15', metric: 'Women travelling free per day', value: 3_500_000, unit: 'passengers/day', period: 'Mar 2026', source: TS.air, location: '“more than 35 lakh women travel … free of cost” (TGSRTC announcement)', classification: 'reported', verification: 'verified', usage: 'Zero-fare share of riders; ad-free ticket screens' }),
  passengerSavings: ev({ id: 'TG-16', metric: 'Travel cost saved by women (cumulative)', value: 10_000, unit: '₹ crore', period: 'Dec 2023 – Mar 2026', source: TS.air, location: '“save a combined total of 10,000 crore rupees in travel costs” (TGSRTC announcement)', classification: 'reported', verification: 'verified', usage: 'Mahalakshmi slide — passenger benefit, NOT a TGSRTC loss' }),
  womenShare: ev({ id: 'TG-17', metric: 'Women’s share of TGSRTC passengers', value: 67, unit: '%', period: 'Mar 2026 (from 40% before the scheme)', source: TS.air, location: '“jumped from 40 per cent to over 67 per cent” (article reporting)', classification: 'reported', verification: 'partially verified', usage: 'Mahalakshmi slide' }),
  duesMgmt: ev({ id: 'TG-18', metric: 'Share of Mahalakshmi dues paid (management)', value: 80, unit: '% (approx.)', period: '2026', source: TS.dcDues, location: 'TGSRTC management told Deccan Chronicle “nearly 80 per cent” paid; unions allege ~₹2,700 Cr pending', classification: 'reported', verification: 'partially verified', usage: 'Mahalakshmi slide — outstanding reimbursement', note: 'Conflicting figures; requires confirmation from TGSRTC' }),
  upi11m: ev({ id: 'TG-19', metric: 'UPI collections', value: 505.95, unit: '₹ crore', period: '11 months to ~Jun 2026 (42.75 crore digital tickets)', source: TS.ttUpi, location: '“Rs 505.95 crore through UPI transactions by issuing 42.75 crore digital tickets”', classification: 'reported', verification: 'verified', usage: 'Existing services slide — digital payments already exist' }),
  digitalTicketsMonth: ev({ id: 'TG-20', metric: 'Digital tickets issued', value: 6_417_000, unit: 'tickets (month, implied)', period: 'June 2026 (5.25 lakh in March 2025)', source: TS.ttUpi, location: '“5.25 lakh tickets in March 2025 to 64.17 lakh tickets in June 2026”', classification: 'reported', verification: 'partially verified', usage: 'Existing services slide', note: 'Article implies monthly figures; requires confirmation' }),
  passOrdinary: ev({ id: 'TG-21', metric: 'City Ordinary monthly pass', value: 1_400, unit: '₹/month', period: 'Feb 2026', source: TS.siasatMeeseva, location: 'Five pass types renewable in MeeSeva MeTicket: Ordinary ₹1,400; Metro Express ₹1,600; Metro Deluxe ₹1,800; Green Metro Luxury AC ₹2,200; Pushpak AC ₹5,000', classification: 'reported', verification: 'verified', usage: 'Existing services slide; pass values' }),
  weeklyPass: ev({ id: 'TG-22', metric: 'MeeTicket digital weekly pass', value: 600, unit: '₹/week', period: 'Oct 2026', source: TS.hansPass, location: '“digital weekly bus pass priced at Rs 600”', classification: 'reported', verification: 'verified', usage: 'Existing services slide (a weekly pass already exists)' }),
  t24: ev({ id: 'TG-23', metric: 'T-24 ticket (adult)', value: 150, unit: '₹', period: 'From 1 Mar 2026 (women & seniors ₹120, children ₹100)', source: TS.ttT24, location: 'Restored tariffs, Metro Deluxe services', classification: 'reported', verification: 'verified', usage: 'Existing services slide', note: 'Siasat (Feb 2026) gives ₹130 and a wider scope; requires confirmation' }),
  t24Daily: ev({ id: 'TG-24', metric: 'T-24 tickets per day', value: 16_830, unit: 'tickets/day', period: 'Feb 2026', source: TS.siasatMeeseva, location: '“clocks an average of 16,830 tickets daily”', classification: 'reported', verification: 'verified', usage: 'Existing services slide' }),
  commonPass: ev({ id: 'TG-25', metric: 'Bus–Metro monthly common pass', value: 8_500, unit: '₹/30 days', period: 'From 2 Oct 2026 (TGSRTC share ₹1,500)', source: TS.hansPass, location: 'Monthly Common Pass ₹8,500 (TGSRTC ₹1,500, HMRL ₹7,000); day pass ₹400', classification: 'reported', verification: 'verified', usage: 'Existing services slide', note: 'A cut to ₹4,000 / ₹275 from 8 Nov 2026 is reported but unconfirmed' }),
  oprs: ev({ id: 'TG-26', metric: 'OPRS services bookable in MeeSeva MeTicket', value: 1_710, unit: 'services', period: 'Feb 2026 (13,000 seats/day)', source: TS.siasatMeeseva, location: '“a total of 1,710 OPRS services”', classification: 'reported', verification: 'verified', usage: 'Existing services slide' }),
  gamyamRating: ev({ id: 'TG-27', metric: 'Gamyam App Store rating', value: 2.1, unit: 'out of 5 (154 ratings)', period: 'Listing viewed 2026', source: TS.gamyam, location: 'App Store listing', classification: 'reported', verification: 'partially verified', usage: 'Existing services slide (tracking gap)' }),
  depots: ev({ id: 'TG-28', metric: 'Depots', value: 98, unit: 'depots', period: 'As on Oct 2026', source: TS.tgsrtc, location: '“TGSRTC at a Glance”: Number of Depots 98', classification: 'official', verification: 'verified', usage: 'Training cost (₹ per depot)' }),
  ecpmBench: ev({ id: 'TG-30', metric: 'Indian mobile banner eCPM, programmatic (lower bound of range)', value: 0.1, unit: 'US$ per 1,000 (range $0.10–1.50)', period: '2025 (Q4 2025 network data)', source: TS.adCpm, location: 'Network eCPM reports and app-monetisation guides; Indian banner eCPMs fell in 2025', classification: 'reported', verification: 'partially verified', usage: 'Context for eCPM assumptions A-20 to A-22', note: 'Not a TGSRTC or transit-specific rate; no transit-app rate data found' }),
  cashSec: ev({ id: 'TG-29', metric: 'Cash ticket issue time vs QR scan', value: 18, unit: 'seconds saved', period: 'Oct 2026', source: TS.apValueCase, location: 'Team value case: ~20 s cash ticket vs <2 s QR scan', classification: 'estimate', verification: 'unverified', usage: 'Time-saving estimate', note: 'Not measured on TGSRTC buses; to be measured in pilot' }),
} satisfies Record<string, Evidence>
