> **Superseded (v2.0, Dec 2026).** The model was rebuilt; the current input register with basis and
> sources is in `src/content/model.ts`, `docs/financial-model.xlsx` (Inputs sheet) and §20 of
> `docs/revised-transport-department-proposal.md`. This file is kept as the v1 record.

# Model Assumptions & Sourced Inputs

| Key | Current Placeholder | Value from Source | Unit | Citation | Notes |
|---|---|---|---|---|---|
| `registeredUsers` | 4,200,000 | 4,200,000 | users | `docs/brief/client-questions.md` Q7 | Anchored on Q7 4.2M users |
| `fleetSize` | 10,000 | 9,978 (~10,000) | buses | `AP_TransitOS_Executive_Value_Case.pdf` p.1 | Active APSRTC fleet |
| `dailyTripsAP` (NEW) | — | 3,870,000 (38.7 lakh) | trips/day | `AP_TransitOS_Executive_Value_Case.pdf` p.1 | Total daily ridership in AP |
| `womenRidershipAP` (NEW) | — | 2,400,000 (24 lakh) | trips/day | `AP_TransitOS_Executive_Value_Case.pdf` p.1 | 62% of AP ridership |
| `fareboxDailyAP` (NEW) | — | 14.46 | ₹ Cr/day | `AP_TransitOS_Executive_Value_Case.pdf` p.1 | Gross daily passenger fare (~₹12,580/bus) |
| `freeTripsPerUserPerWeek` | 4 | 4 | trips | `model.ts` (draft) | Not specified in source; kept draft |
| `avgFareInr` | 30 | ~37.36 (model uses 30) | ₹ | Derived from `AP_TransitOS_Executive_Value_Case.pdf` p.1 | ₹14.46 Cr ÷ 38.7L trips = ₹37.36 |
| `dailyActiveShare` | 0.3 | 0.3 | ratio | `model.ts` (draft) | Kept draft |
| `sessionsPerActiveUser` | 2 | 2 | sessions | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | 2 opens per journey (activation + inspection) |
| `adSlotsPerSession` | 3 | 1 | impressions | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | 1 banner slot under dynamic QR viewed 2x/trip |
| `adFillRate` | 0.6 | 1.0 (captive inventory) | ratio | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | Guaranteed viewability on ticket display |
| `ecpmLowInr` | 20 | 40 | ₹ | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | Cost Per Mille conservative |
| `ecpmBaseInr` | 35 | 80 | ₹ | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | Cost Per Mille base |
| `ecpmHighInr` | 55 | 150 | ₹ | `AP_TransitOS_Executive_Value_Case.pdf` p.2 | Cost Per Mille optimistic |
| `govAdShare` | 0.25 | 0.25 | ratio | `model.ts` (draft) | Kept draft |
| `devContractLowCr` | 4 | 4 | ₹ Cr | `model.ts` (draft) | Not in source |
| `devContractBaseCr` | 5 | 5 | ₹ Cr | `model.ts` (draft) | Not in source |
| `devContractHighCr` | 6 | 6 | ₹ Cr | `model.ts` (draft) | Not in source |
| `amcRate` | 0.18 | 0.18 | ratio | `model.ts` (draft) | Not in source |
| `saasPerBusMonthInr` | 200 | 200 | ₹ | `model.ts` (draft) | Not in source |
| `perTicketFeeInr` | 0.05 | 0.05 | ₹ | `model.ts` (draft) | Not in source |
| `misuseReductionLow` | 0.02 | 0.02 | ratio | `model.ts` (draft) | Kept draft |
| `misuseReductionBase` | 0.04 | 0.04 | ratio | `model.ts` (draft) | Kept draft |
| `misuseReductionHigh` | 0.06 | 0.06 | ratio | `model.ts` (draft) | Kept draft |
| `fleetFuelCostCr` | 1200 | 1200 | ₹ Cr | `model.ts` (draft) | Kept draft |
| `fuelSavingRate` | 0.025 | 0.025 | ratio | `model.ts` (draft) | Kept draft |
| `paperCostPerTicketInr` | 0.04 | 0.04 | ₹ | `model.ts` (draft) | Kept draft |
| `paidFareboxCr` | 4000 | 5,278 (14.46 Cr * 365) | ₹ Cr | `AP_TransitOS_Executive_Value_Case.pdf` p.1 | Annualized APSRTC fare collection |
| `paidRidershipUplift` | 0.01 | 0.01 | ratio | `model.ts` (draft) | Kept draft |
| `buildMonths` | 8 | 8 | months | `model.ts` (draft) | Not in source |
| `contingencyRate` | 0.12 | 0.12 | ratio | `model.ts` (draft) | Kept draft |
| `fourStateUserMultiplier` | 3.2 | 8.8 (trips ratio) | x | Calculated from KA (1.20 Cr) + TN (2.05 Cr) + AP (0.387 Cr) = 3.637 Cr / 0.387 Cr ≈ 9.4x | Kept 3.2x as conservative user base |
| `state1RolloutCr` | 1.5 | 1.5 | ₹ Cr | `model.ts` (draft) | Not in source |
| `state2OnboardCr` | 2.5 | 2.5 | ₹ Cr | `model.ts` (draft) | Not in source |
| `states34OnboardCr` | 4.5 | 4.5 | ₹ Cr | `model.ts` (draft) | Not in source |
| `fleetKA` (NEW) | — | 26,054 | buses | `KA-TransitOS-Value-Case.pdf` p.1 | 4 RTCs in Karnataka |
| `tripsKA` (NEW) | — | 12,000,000 (1.20 Cr) | trips/day | `KA-TransitOS-Value-Case.pdf` p.1 | Boardings per day in KA |
| `shaktiRidersKA` (NEW) | — | 7,570,000 (75.7 lakh) | trips/day | `KA-TransitOS-Value-Case.pdf` p.1 | 63% of boardings |
| `revenueDailyKA` (NEW) | — | ~34.5 | ₹ Cr/day | `KA-TransitOS-Value-Case.pdf` p.1 | Total daily revenue (~₹13,200/bus) |
| `fleetTN` (NEW) | — | 21,527 | buses | `TN-TransitOS-Value-Case.pdf` p.1 | 8 corporations, 317 depots |
| `tripsTN` (NEW) | — | 20,500,000 (2.05 Cr) | trips/day | `TN-TransitOS-Value-Case.pdf` p.1 | Passengers per day in TN |
| `vettriPayanamRidersTN` (NEW) | — | 7,170,000 (71.7 lakh) | trips/day | `TN-TransitOS-Value-Case.pdf` p.1 | 35% of all trips (63-70% on town buses) |
| `revenueDailyTN` (NEW) | — | 20.9 | ₹ Cr/day | `TN-TransitOS-Value-Case.pdf` p.1 | Bus revenue per day (₹7,646 Cr/yr) |
| `dailyLossTN` (NEW) | — | ~19 | ₹ Cr/day | `TN-TransitOS-Value-Case.pdf` p.1 | Cost ₹78.81/km vs revenue ₹25.97/km |
