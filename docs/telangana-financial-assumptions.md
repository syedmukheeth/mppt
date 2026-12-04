# Transit — Telangana Financial Assumptions & Audit Register

**Document Purpose:** Single source of truth linking every operational baseline, formula, revenue scenario, savings illustration, and investment figure in the 18-slide Government of Telangana & TGSRTC presentation (`src/content/telangana/blueprintModel.ts`).

---

## 1. Classification of Figures

Every figure in the presentation is strictly separated into one of five categories:

1. **Reported Proposal Baseline (`reported_baseline`):** Operational figures from the Blueprint PDF pending formal TGSRTC sign-off.
2. **Budget / Allocation Baseline (`budget_estimate`):** Stated annual scheme allocation used as the denominator for sensitivity analysis.
3. **Commercial Projection (`projection`):** Modeled gross revenue assuming 30% adoption and illustrative per-ticket yields (not guaranteed receipts).
4. **Hypothetical Savings Scenario (`hypothetical`):** Mathematical sensitivity percentages (1%, 3%, 5%, 8%) showing what avoided expenditure would equal if achieved (not measured existing fraud).
5. **Proposed Commercial Term (`proposed_term`):** Revenue-share split (30%–40%), ₹0 pilot State capex, and 60-day schedule subject to contract.

---

## 2. Reported TGSRTC & Mahalakshmi Baselines

| Metric | Value in Presentation | Audit & Verification Notes |
|---|---|---|
| Daily passenger journeys | **61.14 lakh / day** | Matches TGSRTC YTD Oct 2026 operational indicator (61.14 lakh passengers/day). Represents daily journeys, not unique registered users. |
| Estimated annual journeys | **223.16 crore / year** | Derived: `61.14 lakh × 365 days = 22,316.10 lakh = 223.161 crore`. |
| Buses | **10,221 buses** | Matches TGSRTC official fleet snapshot (6,633 owned + 3,588 hired). |
| Routes | **2,889 routes** | Blueprint PDF baseline; pending official TGSRTC master verification. |
| Depots | **97 depots** | Blueprint PDF baseline (TGSRTC Oct 2026 website snapshot lists 98 depots; confirm master list in pilot). |
| Occupancy ratio | **87.90%** | Matches TGSRTC YTD Oct 2026 operational indicator (87.90%). |
| Mahalakshmi daily free journeys | **34.4–35 lakh / day** | Blueprint PDF / TGSRTC reported range (~35 lakh women/day). |
| Mahalakshmi annual journeys | **~126.5 crore / year** | Derived from midpoint ~34.65 lakh × 365 = 126.47 crore. |
| Mahalakshmi annual allocation | **₹3,305 crore / year** | Blueprint PDF baseline. *(Note: Telangana Budget in Brief 2026–27 lists ₹4,305 Cr BE; audited State budget figure governs final reconciliation.)* |

---

## 3. Funnel & Advertising Inventory Formula (30% Baseline)

- **Daily passenger journeys:** `61.14 lakh`
- **Assumed digital adoption (planning baseline):** `30%`
- **Daily digital ticket sessions:** `61.14 lakh × 30% = 18.342 lakh` (rounded planning baseline: **18.34 lakh**)
- **Potential impressions per ticket:** `2.5` (booking, active ticket view, conductor inspection)
- **Potential daily advertising impressions:** `18.342 lakh × 2.5 = 45.855 lakh` → **45.86 lakh**
- **Potential monthly impressions (30-day month):** `45.855 lakh × 30 = 1,375.65 lakh` → **13.76 crore**

> **Distinction:** `13.76 crore` monthly impressions represent **potential inventory capacity**, not guaranteed monetized impressions. Actual billable impressions depend on fill rate, viewability, and ad-policy exclusions.

---

## 4. Gross Commercial Revenue Formula & Scenarios

**Core Formula:**
$$\text{Annual Gross Revenue (₹ Cr)} = \frac{\text{Daily Journeys (lakh)} \times \text{Adoption} \times \text{Revenue per Digital Ticket (₹)} \times 365}{100}$$

### 4.1 Planning Baseline (30% Adoption = 18.34 Lakh Sessions/Day)

| Scenario | Yield / Ticket | Daily Revenue | Monthly Revenue (30 days) | Annual Gross Revenue | TGSRTC Share (30%–40%) |
|---|---:|---:|---:|---:|---:|
| **Conservative** | ₹0.12 | ₹2.20 lakh | ₹66.02 lakh | **₹8.03 Cr** | **₹2.41–₹3.21 Cr** |
| **Moderate** *(Planning Case)* | ₹0.35 | ₹6.42 lakh | ₹1.93 Cr | **₹23.43 Cr** | **₹7.03–₹9.37 Cr** *(₹8.20 Cr @ 35%)* |
| **Aggressive** | ₹0.85 | ₹15.59 lakh | ₹4.68 Cr | **₹56.90 Cr** | **₹17.07–₹22.76 Cr** |

### 4.2 Adoption Sensitivity Matrix (Exact Unrounded Formula `61.14 × Adoption × Yield × 365 / 100`)

| Digital Adoption | Exact Daily Sessions | Conservative (₹0.12) | Moderate (₹0.35) | Aggressive (₹0.85) |
|---|---:|---:|---:|---:|
| **10%** | 6.11 lakh | ₹2.68 Cr | ₹7.81 Cr | ₹18.97 Cr |
| **30%** *(Baseline)* | 18.34 lakh | ₹8.03 Cr | ₹23.43 Cr | ₹56.91 Cr *(₹56.90 Cr using 18.34L)* |
| **50%** | 30.57 lakh | ₹13.39 Cr | ₹39.05 Cr | ₹94.84 Cr |
| **75%** | 45.86 lakh | ₹20.08 Cr | ₹58.58 Cr | ₹142.27 Cr |

*Note on rounding reconciliation:* Using the exact unrounded `61.14 × 0.75 = 45.855` gives ₹20.08 Cr (Cons) and ₹142.27 Cr (Agg) vs. ₹20.09 Cr / ₹142.26 Cr from rounded intermediate multipliers; Slide 12 uses the exact recalculated formula and documents this transparently.

---

## 5. Savings & Cost Improvement Benchmarks (Separate Categories)

| Category | Ledger | Stated Range / Figures | Basis & Condition |
|---|---|---|---|
| **Subsidy Accountability** | State Fiscal Expenditure | 1% = **₹33.05 Cr** · 3% = **₹99.15 Cr** · 5% = **₹165.25 Cr** · 8% = **₹264.40 Cr** | Hypothetical % reduction in avoidable expenditure on ₹3,305 Cr allocation. Not measured fraud. |
| **Paper Ticket Reduction** | TGSRTC Operating Cost | **₹5.36–₹13.39 Cr / year** | Illustrative direct thermal paper savings from Blueprint PDF ticket volumes & unit costs. |
| **Paid Fare Improvement** | TGSRTC Farebox | **₹40–₹75 Cr / year** | Potential improvement estimated in Blueprint PDF; requires validation against actual paid collections. |

---

## 6. Investment & Pilot Assumptions

- **Government Upfront Pilot Capex:** **₹0**
- **Phase 1 — 60-Day Hyderabad Pilot:** **₹35–₹55 lakh** (100% technology partner-funded), covering ~200 buses across 1–2 depots (proposed: KPHB & Dilsukhnagar).
  - *Schedule Adjustment Note:* Original Blueprint PDF priced ₹35–₹55 lakh for a 90-day pilot; retaining this budget for an accelerated 60-day schedule is provisional and requires feasibility confirmation.
- **Phase 2 — Statewide Deployment (Year 1 Indicative):** **₹3.20–₹4.80 crore** (unapproved; gated on 60-day pilot outcomes).
