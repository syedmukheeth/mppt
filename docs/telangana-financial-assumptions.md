# Transit: Telangana Financial Assumptions & Audit Register (12-Slide Final Revision)

**Primary Source:** `TGSRTC_Digital_Transformation___Non-Fare_Revenue_Blueprint(2).pdf` (Pages 1 to 5)  
**Centralized Model:** `src/content/telangana/blueprintModel.ts`

---

## 1. Source Values & Revised Presentation Parameters

| Parameter | Value | Basis / Status |
|---|---:|---|
| Daily passenger journeys | **61,14,000** (61.14 lakh) | Reported baseline in supplied PDF |
| Statewide fleet / routes / depots | **10,221 buses · 2,889 routes · 97 depots** | Reported baseline in supplied PDF |
| Occupancy ratio | **87.90%** | Reported baseline in supplied PDF |
| Digital adoption (planning assumption) | **30%** | Assumed baseline (`18,34,200` daily sessions; `66,94,83,000` annual sessions) |
| Monthly / Annual calculation days | **30 days / 365 days** | Standardized presentation calculation basis |
| Ad impressions per digital ticket | **2.5** | Assumed inventory capacity (`45.855 lakh/day`; `13.7565 Cr/month`) |
| Revised commercial yields | **₹0.25 / ₹0.50 / ₹1.00** | **Revised presentation assumptions** (replacing PDF's original ₹0.12 / ₹0.35 / ₹0.85) |
| TGSRTC FY 2026-27 annual operating revenue | **₹9,639.50 Crore** | Proposal estimate reported in PDF (Page 2) |
| TGSRTC FY 2026-27 annual operating expenditure | **₹8,520.60 Crore** | Proposal estimate reported in PDF (Page 2) |
| Implied FY 2026-27 operating surplus | **₹1,118.90 Crore** | Calculated (`9,639.50 − 8,520.60`); distinct from reported FY 2025-26 surplus (`₹1,059.27 Cr`) |
| Mahalakshmi annual allocation | **₹3,305 Crore** | Proposal allocation baseline (Page 2) |
| Illustrative subsidy reduction range | **5% to 8%** | Hypothetical accountability sensitivity (`₹165.25 to ₹264.40 Cr`) |
| Paper replacement & unit cost | **30% to 50% · ₹0.08 to ₹0.12/ticket** | Calculated direct paper savings (`₹5.36 to ₹13.39 Cr`) |
| Paid fare collection improvement | **₹40 to ₹75 Crore** | Potential improvement estimated in PDF (requires validation) |
| Proposed TGSRTC commercial share | **30% to 40%** | Proposed contractual arrangement (not yet approved) |
| Pilot duration & target fleet | **60 days · 200 buses · 1 to 2 depots** | Revised from PDF's 90-day pilot; ~1.5 lakh daily journeys in pilot scope |

---

## 2. Commercial Revenue Calculations (25 Paise, 50 Paise, ₹1)

**Formula:**  
`Annual Gross Commercial Revenue = Daily Passenger Journeys × 30% Adoption × Yield per Digital Ticket × 365 Days`

All calculations retain full floating-point precision internally (`18,34,200` daily sessions; `66,94,83,000` annual sessions) and round only for display:

| Scenario | Yield / Ticket | Daily (Exact → Display) | Monthly 30d (Exact → Display) | Annual 365d (Exact → Display) | TGSRTC Share (30% to 40%) |
|---|---:|---:|---:|---:|---:|
| **Conservative** | ₹0.25 | ₹4.5855L → **₹4.59 lakh** | ₹1.37565 Cr → **₹1.38 crore** | ₹16.737075 Cr → **₹16.74 Crore** | **₹5.02 to ₹6.69 Crore** |
| **Moderate** | ₹0.50 | ₹9.1710L → **₹9.17 lakh** | ₹2.75130 Cr → **₹2.75 crore** | ₹33.474150 Cr → **₹33.47 Crore** | **₹10.04 to ₹13.39 Crore** |
| **Aggressive** | ₹1.00 | ₹18.3420L → **₹18.34 lakh** | ₹5.50260 Cr → **₹5.50 crore** | ₹66.948300 Cr → **₹66.95 Crore** | **₹20.08 to ₹26.78 Crore** |

*Important boundaries:*
- Revenue comes from advertisers and commercial partners, passengers are never charged an extra 25 paise, 50 paise, or ₹1.
- Projections represent statewide gross commercial revenue, not net profit or guaranteed receipts, and are not expected from the 200-bus pilot alone.

---

## 3. Government Savings & Combined Improvement Reconciliation

1. **Mahalakshmi Subsidy Accountability (`₹3,305 Cr` allocation):**  
   - `1% = ₹33.05 Cr` · `3% = ₹99.15 Cr` · `5% = ₹165.25 Cr` · `8% = ₹264.40 Cr`.  
   - Hypothetical expenditure reduction scenarios only; not proven fraud or confirmed leakage.
2. **Thermal Paper Cost Reduction:**  
   - `223.161 Cr annual tickets × 30% × ₹0.08 = ₹5.355864 Cr → ₹5.36 Cr`  
   - `223.161 Cr annual tickets × 50% × ₹0.12 = ₹13.389660 Cr → ₹13.39 Cr`  
   - *(Documented discrepancy: The original PDF cites ₹10 to ₹25 Cr by referencing unquantified procurement, logistics, and waste; this deck uses the directly calculable ₹5.36 to ₹13.39 Cr range as primary.)*
3. **Paid Fare Collection Improvement:** **₹40 to ₹75 Cr** (PDF estimate requiring audit verification).
4. **What TGSRTC gains a year (slide 8, `TGSRTC_GAIN`):**  
   - TGSRTC ad share: 30% of the 25 paise case to 40% of the ₹1 case, `₹5.02 to ₹26.78 Cr`.  
   - Plus paper savings `₹5.36 to ₹13.39 Cr` gives the headline `₹10.38 to ₹40.17 Cr` (shown as ₹10 to 40 Cr).  
   - Plus paid fare improvement `₹40 to ₹75 Cr` (hatched, unvalidated) gives the slide 8 total `₹50.38 to ₹115.17 Cr`.  
   - The Mahalakshmi sensitivity is shown beside the waterfall, hatched, and is **never** added to this total.
5. **Legacy combined figure, not shown on any slide (HANDOVER.md open decision B):**  
   - `₹165.25 + ₹5.36 + ₹40.00 = ₹210.61 Crore` to `₹264.40 + ₹13.39 + ₹75.00 = ₹352.79 Crore`.  
   - 75 to 78% of it is the hypothetical Mahalakshmi sensitivity, so it would present a hypothetical as a saving. It stays in `blueprintModel.ts` for audit parity only.

---

## 4. CSR Funding Conditions & Budget Breakdown

- **Phase 1: 60-Day Hyderabad Pilot (`₹35 to ₹55 Lakh`, Page 5):**
  - Mobile app, WhatsApp QR bot & offline QR engine: **₹15 to 22 Lakh**
  - iTIMS integration & government monitoring dashboard: **₹6 to 10 Lakh**
  - Advertising server, cloud hosting & security audit: **₹9 to 14 Lakh**
  - Passenger onboarding & field support: **₹5 to 9 Lakh**
- **Phase 2: Statewide Year 1 (`₹3.20 to ₹4.80 Crore`, Page 5):**
  - Enterprise cloud infrastructure & WhatsApp APIs: **₹1.55 to ₹2.20 Cr**
  - Regional advertising sales operations: **₹0.85 to ₹1.30 Cr**
  - Statewide promotion & depot technical support: **₹0.80 to ₹1.30 Cr**
- **CSR Governance Conditions:**
  - Target ₹0 upfront government capex is conditional on securing external/CSR funding.
  - Commercial ad servers, sales ops, and profit-generating modules must be funded separately from commercial/private sources.
  - All CSR contributions remain subject to Companies Act Schedule VII eligibility, implementing agency eligibility, corporate approvals, and legal review; no CSR donor is committed yet, and no commercial ad rights are promised in exchange for CSR.

---

## 5. Source Inconsistencies Documented

1. Original PDF rates (`₹0.12`, `₹0.35`, `₹0.85`) were revised to `₹0.25`, `₹0.50`, `₹1.00` as requested.
2. Original PDF 90-day partner-funded pilot was revised to a 60-day CSR-supported and externally funded pilot.
3. Daily operating revenue in the PDF does not reconcile directly with the annual `₹9,639.50 Cr` estimate; annual estimates are used on slide 4.
4. Calculated FY 2026-27 implied surplus (`₹1,118.90 Cr`) differs from the reported FY 2025-26 surplus (`₹1,059.27 Cr`).
5. Original PDF paper savings (`₹10 to ₹25 Cr`) exceeds directly calculable paper savings (`₹5.36 to ₹13.39 Cr`).
