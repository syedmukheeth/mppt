# Telangana proposal — pre-submission audit

**Scope:** the 10-slide deck and supporting files on branch `proposal/telangana-10-slides`, commit `4eeb104`:
`exports/transit-telangana.pptx`, `exports/transit-telangana.pdf`, `docs/telangana-transport-proposal.md`,
`docs/telangana-financial-model.xlsx`.

**Method:** every headline figure was recomputed independently from the model *inputs* in a separate script
(not the repository's own validator); the workbook formulas were recalculated; sources were re-opened; each
slide claim was checked against its evidence. **No deliverable, slide or assumption has been changed.**
Backups: local git tag `pre-audit-4eeb104` and copies in `exports/backup-4eeb104/`.

**Severity:** **Critical** = changes the financial conclusion or would not survive questioning · **Major** =
misstated claim or source, must be corrected · **Minor** = wording, presentation or clarity.
“Material” = changes a number in the financial model.

---

## 1. Executive audit summary

The arithmetic is correct. The independent recalculation reproduces every slide figure exactly
(advertising ₹3.1788 Cr in Year 5, pass revenue ₹8.321 Cr, TGSRTC five-year net −₹6.05 Cr, operator
+₹17.14 Cr), and the workbook's 3,120 monthly formulas match the model to rounding error.

The problems are in **what the numbers rest on**, not in the arithmetic:

1. **Pass revenue (₹8.3 Cr in Year 5) is not supportable as “new revenue”.** It assumes 15% of in-app pass
   sales are new money, ignores that cheaper passes can *reduce* fare revenue from existing riders, and the
   proposed annual pass (2 months free) would cut revenue from existing monthly pass holders who switch.
   Without it, TGSRTC's five-year base-case position falls from **−₹6.1 Cr to −₹26.1 Cr**, and the optimistic
   case falls from **+₹39.9 Cr to −₹20.3 Cr**. The current deck's only route to a positive TGSRTC outcome is
   this unsupported line. *(Critical, material.)*
2. **Nearly half of the advertising forecast is unsecured sponsorship.** Sponsorships are 47% of base Year-5
   gross advertising (75% of the conservative case) and rest on a flat assumption with no evidence of demand.
   *(Major, material.)*
3. **Two source attributions are wrong.** The “~80% of Mahalakshmi dues paid” figure is not in the Deccan
   Chronicle article it is attributed to, and the “$0.10–1.50” eCPM range is not in the Bidlogic article it is
   attributed to. *(Major.)*
4. **A core claim is probably wrong:** slide 2 says free-travel claims “are not recorded trip by trip”. TGSRTC
   issues a zero-fare ticket for every free journey (290 crore of them by March 2026), so trips *are* recorded.
   The platform's distinct contribution would be identity-verified records, not trip counting. *(Major.)*
5. **The licence is front-loaded:** the ₹5.7 Cr annual fee is priced on Year-5 user volumes but charged from
   the Hyderabad launch, when the platform costs about ₹2.5 Cr to run (2.3× cost in Year 2). Over five years
   the operator earns a 45% operating margin. *(Major, material — a commercial decision.)*
6. **Integration claims are stated as facts:** “validated on i-TIMS”, “through approved APIs” and “all buses
   tracked” all depend on capabilities and permissions that are not confirmed. *(Major.)*
7. **For submission, the PowerPoint is image-only** (no selectable text), and the assumption labels are hidden
   in the clean export, so readers cannot see which figures are verified and which are assumptions. *(Major.)*

**Readiness: not ready for submission.** Section 10 lists the corrections; section 11 lists what TGSRTC must
confirm. A transparently revised base case (section 7.4) is provided for approval; it has **not** been applied.

---

## 2. Advertising revenue audit (slide 4; ₹3.2 Cr gross, Year 5, base)

### 2.1 Independent recalculation (Year 5 = months 49–60, case A, base)

| Market | Riders/day | Smartphone + data | Peak adoption | DAU (month 60) | MAU (month 60) | Impressions sold (Year 5) | Effective eCPM* | Revenue |
|---|---|---|---|---|---|---|---|---|
| Hyderabad | 12,50,000 | 70% | 40% | 3,50,000 | 7,77,778 | 17.60 crore | ₹82.00 | ₹1.4432 Cr |
| Tier-2 cities | 2,71,050 | 55% | 30% | 44,723 | 99,385 | 2.17 crore | ₹49.20 | ₹0.1068 Cr |
| Towns & rural | 15,35,950 | 40% | 20% | 1,22,876 | 2,73,058 | 5.24 crore | ₹24.60 | ₹0.1288 Cr |
| **Display total** | | | | 5,17,599 | 11,50,221 | 25.01 crore | | **₹1.6788 Cr** |
| Sponsorships (Hyderabad ₹1.0 Cr + rest ₹0.5 Cr) | | | | | | | | **₹1.5000 Cr** |
| **Gross advertising** | | | | | | | | **₹3.1788 Cr** (model: ₹3.1788 Cr ✓) |

\* Effective eCPM = location eCPM × [consent 55% + 45% × 0.6 contextual factor] = 0.82 × ₹100 / ₹60 / ₹30.

Formulas: riders = trips ÷ 2; DAU = riders × eligibility × adoption × ramp; MAU = DAU ÷ 0.45;
impressions/month = DAU × [2 × (1 − 57.25% zero-fare) + 1.5] × 30.42; sold = impressions × 90% × 65%;
revenue = sold ÷ 1,000 × effective eCPM.

### 2.2 Where the ₹3.18 Cr goes (no double counting)

| Line | ₹ Cr (Y5) | Share of gross |
|---|---|---|
| TGSRTC — 25% of gross (baseline) | 0.7947 | 25% |
| Agency / sales commission (borne by operator) | 0.4768 | 15% |
| Ad-serving cost (borne by operator) | 0.0954 | 3% |
| Operator net | 1.8119 | 57% |
| **Total** | **3.1788** | **100%** ✓ |

Advertising is counted once: gross appears on slide 4; slide 7 splits it into display + sponsorship, with the
25% shown as a subset (arrow), and the operator receives the remaining 75%.

### 2.3 Findings

| # | Existing figure / claim | Finding | Evidence | Required correction | Material? |
|---|---|---|---|---|---|
| A1 | Slide 4 headline “Advertising: ₹1–9.6 Cr a year” | This is **gross** advertising, not money received. TGSRTC receives ₹0.79 Cr and the operator ₹1.81 Cr net in the base case. | §2.2 | Say “gross advertising” on the slide; show TGSRTC's 25% beside it. | No |
| A2 | Sponsorships ₹1.5 Cr/yr base (Hyderabad ₹1.0 Cr, rest ₹0.5 Cr) | 47% of base Year-5 gross; 75% of the conservative case (₹0.75 Cr of ₹1.00 Cr). No advertiser interest, rate card or comparable deal supports it. The conservative case relies *more* on sponsorship than the base. | Independent calc; assumptions A-23, A-24 | Move sponsorships out of the base case into an “upside, not secured” line until there are letters of intent. Base Y5 gross becomes ₹1.68 Cr. | **Yes** |
| A3 | User acquisition | No passenger-acquisition plan or budget is modelled; adoption simply ramps to 40%/30%/20% of eligible riders. | Model A-08–A-12 | Add an acquisition budget (or state that TGSRTC promotes the app) and flag adoption as unproven. | Yes (cost) |
| A4 | App usage by Year 5: 5.18 lakh daily users, about 10.35 lakh app trips/day | That is **16.9% of all TGSRTC trips** (61.14 lakh/day). TGSRTC's own digital ticketing reached about 64.17 lakh tickets in June 2026 (≈2.1 lakh/day, ≈3.5% of trips, if the figure is monthly). Hyderabad assumes 28% of riders use the app daily, while MeeTicket already competes. | TG-03, TG-20 | Recalibrate the base adoption against TGSRTC's current digital share, or label it clearly as a target. Requires TGSRTC data. | **Yes** |
| A5 | eCPM ₹100 / ₹60 / ₹30 (base) | No transit-app or Telangana rate data was found. The cited benchmark is misattributed (see S2). | — | Label eCPM as unverified; seek a rate card from 2–3 Hyderabad media buyers. | Possibly |
| A6 | Mahalakshmi share applied uniformly (57.25% of ticket screens ad-free) | Uses statewide figures from different dates (35 lakh women, Mar 2026 ÷ 61.14 lakh, Oct 2026). Hyderabad's share may differ. | TG-15, TG-03 | Note the date mismatch; ask TGSRTC for the Hyderabad zero-fare share. | Minor |
| A7 | The 25% baseline | It is applied to gross advertising **including sponsorships**. The original v1 baseline was applied to display advertising only (v1 had no sponsorship line). Including sponsorship is an interpretation. | v1 `model.ts` (`ads.base × 0.25`) | Confirm with the client whether the 25% covers sponsorships. Do not change it silently. | Small |
| A8 | Operating expenses of advertising | Commission (15%) and serving (3%) are deducted from the operator's 75%. Ad sales staff are also in the shared-core “marketing & BD” line, which is charged to TGSRTC through the licence (see L4). | Model | See L4. | Yes |

---

## 3. Pass revenue audit (slide 5; ₹8.3 Cr new revenue to TGSRTC, Year 5, base)

### 3.1 Exact formulas (model `src/content/telangana/model.ts`)

```
pass holders (month) = MAU × (1 − 57.25% zero-fare share) × uptake 8%            → 39,342 at month 60
pass value           = ₹1,400 City Ordinary × 1.00 (Hyderabad) / 0.75 (tier-2) / 0.50 (towns)
app pass sales (Y5)  = Σ months 49–60 of [holders × value]                         = ₹55.47 Cr
“new” revenue (Y5)   = app pass sales × 15%                                        = ₹8.32 Cr
TGSRTC receives      = new revenue × (1 − 0.5% gateway cost)                       = ₹8.28 Cr
```

### 3.2 Sensitivity (Year 5, ₹ Cr of “new” revenue, as currently modelled)

| Uptake ↓ / share counted as new → | 10% | 15% | 20% |
|---|---|---|---|
| 5% | 3.47 | 5.20 | 6.93 |
| **8% (base)** | 5.55 | **8.32** | 11.09 |
| 12% | 8.32 | 12.48 | 16.64 |

Adoption sensitivity (uptake and new share at base): lower (×0.6) ₹4.99 Cr · base ₹8.32 Cr · higher (×1.3) ₹10.82 Cr.
Pass revenue scales one-for-one with adoption, so every adoption doubt in A4 applies here too.

### 3.3 Findings

| # | Existing figure / claim | Finding | Evidence | Required correction | Material? |
|---|---|---|---|---|---|
| P1 | “New pass sales could add ₹8.3 Cr a year” (slides 5, 7, 10; ₹9.07 Cr inflow on slide 6) | **Not supportable as net new revenue.** (a) The 15% “new” share has no evidence. (b) A pass is a discount. When an existing single-ticket rider switches to a pass, TGSRTC can **lose** revenue; the model counts gross pass sales, not the net change in fare revenue. (c) TGSRTC already sells monthly passes digitally through MeeSeva MeTicket and a weekly pass through MeeTicket, so an app channel mostly moves existing sales. | TG-21, TG-22; model formula | Remove pass revenue from the base case. Show it only as an upside that depends on TGSRTC data, with the net-of-cannibalisation formula below. | **Yes — critical** |
| P2 | Annual pass “10 × monthly = ₹14,000” | Every existing monthly pass holder who switches pays ₹2,800 (16.7%) less a year. This **revenue loss** is not modelled. It needs a fare notification (MV Act s.67) and TGSRTC's pass-holder data to assess. | A-48 | State on the slide that the annual pass may reduce revenue from existing pass holders; model it only once pass data is available. | Yes |
| P3 | Pass value ₹1,400 × 1 / 0.75 / 0.5 | Only the Hyderabad City Ordinary price is evidenced. District pass tariffs (often distance-based) and student concessional passes (likely a large share of passes, at lower prices) are not reflected. | A-45, A-46 | Ask TGSRTC for pass sales by category and value. | Yes |
| P4 | Mahalakshmi effect | Correctly applied: 57.25% of riders travel free and are excluded from pass buyers. Women still buy passes for services outside the scheme (AC, Pushpak), which is not modelled — a small upside. | TG-15 | None, beyond noting it. | Minor |
| P5 | Approval status | Weekly (₹600) and monthly passes are existing fares (reported); the annual pass is correctly labelled “needs fare approval”. | Slide 5 | None. | No |

**Net-of-cannibalisation formula (for use once TGSRTC data exists):**
`net change in fare revenue = fares from genuinely new riders − Σ switchers × (previous annual fare spend − pass price) − annual-pass switchers × 2 months × monthly price`.
It needs TGSRTC's pass-holder counts by type, single-fare spend of frequent riders, and the share of new riders.

---

## 4. Mahalakshmi scheme audit (slide 6)

| Item | Deck figure | Basis | Audit status |
|---|---|---|---|
| Passenger savings | ₹10,000 Cr cumulative (Mar 2026) | TGSRTC announcement via All India Radio, 30 Mar 2026 | Correctly called a passenger benefit, **not** a TGSRTC loss ✓. A broadcaster report, not a TGSRTC document. |
| Zero-fare journeys | 290 crore tickets (to Mar 2026) | TGSRTC via AIR; 320 crore to June 2026 (Hans India, newspaper) | ✓ reported |
| Reimbursement entitlement (budget) | ₹4,305 Cr, BE 2026-27 | Budget in Brief 2026-27, p.15, Table 10 — **text extracted and verified** | ✓ official. It is a budget estimate, not the legal entitlement: the actual entitlement is zero-fare tickets × fares claimed, which is not published. |
| Monthly reimbursement | ₹358.79 Cr/month (2025-26) | ETV Bharat, 23 Jul 2025 | Secondary and over a year old; other reports cite ~₹250 Cr/month. **Requires confirmation from TGSRTC.** |
| Actual reimbursement received | “₹8,000 Cr assistance to RTC” (CM, May 2026) | Search summary only; article not opened | **Unverified.** |
| Outstanding reimbursement | “~80% paid (management) vs ~₹2,700 Cr pending (unions)” | Deccan Chronicle, 14 Feb 2026 | **Misattributed (S1):** the article contains only the unions' ₹2,700 Cr allegation; the 80% figure is not in it. |
| Incremental operating cost | Cost per km ₹67.86 vs ₹64.32 a year earlier | TGSRTC website (official, provisional) | ✓. Correctly not attributed to the scheme. |
| TGSRTC financial result | −₹575.30 Cr Apr–Oct 2026 (provisional) | TGSRTC website | ✓ official provisional. The press-reported FY26 surplus is correctly kept out of calculations. |
| Scheme start and coverage | Notes: “since 9 December 2023… ordinary and express buses” | Press reports of the G.O. (Telangana Today, Deccan Herald); covered services reported as Palle Velugu and Express | **G.O. not read.** Hyderabad city services are not confirmed in the sources found. Correct the speaker notes once confirmed. |

| # | Finding | Required correction | Material? |
|---|---|---|---|
| M1 | Slide 6 headline “the state reimburses” is correct as a mechanism, but full and timely reimbursement is not evidenced. | Change to “reimbursement mechanism; amounts received require confirmation”. | No |
| M2 | Slide 6 metric “₹9.07 Cr platform inflow to TGSRTC” includes the unsupported pass revenue (P1). Without it: ₹0.79 Cr (25% ad share). | Recompute after P1 is decided. | **Yes** |
| M3 | The outstanding-dues figure is misattributed (S1). | Cite the unions' allegation correctly; remove the 80% figure or source it. | No (notes only) |

No claim of TGSRTC losses from the scheme is made anywhere in the deck ✓.

---

## 5. Development contract audit (slide 8)

### 5.1 How the 31,920 hours were derived

The work breakdown was **calibrated to team capacity**: 21 people × 8 months + half the team × 3 months of
pilot = 199.5 person-months × 160 h = 31,920 h. The 19 work packages distribute that capacity; they are not
independent bottom-up estimates. Hours and cost by role:

| Role | People | Hours (9.5 team-months) | Rate (₹/h) | Cost (₹ lakh) |
|---|---|---|---|---|
| Product & delivery manager | 1 | 1,520 | 1,562 | 23.75 |
| Solution architect | 1 | 1,520 | 1,875 | 28.50 |
| Backend engineers | 5 | 7,600 | 1,000 | 76.00 |
| Mobile engineers | 4 | 6,080 | 938 | 57.00 |
| Web / admin engineers | 2 | 3,040 | 812 | 24.70 |
| QA & test automation | 3 | 4,560 | 625 | 28.50 |
| DevOps / SRE | 2 | 3,040 | 1,125 | 34.20 |
| Security engineer | 1 | 1,520 | 1,250 | 19.00 |
| UI/UX designer | 1 | 1,520 | 875 | 13.30 |
| Data & GIS analyst | 1 | 1,520 | 750 | 11.40 |
| **Total** | **21** | **31,920** | **991 (blended)** | **316.35 (= ₹3.1635 Cr)** |

Direct cost ₹4.7095 Cr = labour ₹3.1635 Cr + non-labour ₹1.546 Cr. Recommended price ₹7.06 Cr = direct × 1.20
(15% risk + 5% warranty) × 1.25 margin, an **effective markup of 1.50× direct cost**. Minimum ₹6.50 Cr = ×1.38.

### 5.2 Findings

| # | Existing figure | Finding | Required correction | Material? |
|---|---|---|---|---|
| C1 | 31,920 hours | A capacity plan presented as an effort estimate. Not independently validated. | Disclose this. Obtain the developer's own bottom-up estimate (or a function-point count) before quoting. | Possibly |
| C2 | Rates ₹625–1,875/hour (₹1.0–3.0 lakh/month) | Plausible for Indian IT services, but unverified: no payroll or published government rate card was checked. | Mark “requires developer payroll confirmation”. | Possibly |
| C3 | PMO & documentation ₹0.20 Cr (non-labour) **plus** 2,180 h project management **plus** a product & delivery manager | Partial duplication of project-management effort. | Remove or justify the ₹0.20 Cr line (e.g. travel and approvals liaison only). | Small (−₹0.30 Cr at recommended price) |
| C4 | 12-month warranty (5%, ₹0.24 Cr) **and** licence maintenance from go-live | Defect fixing in the first year after go-live is paid twice. | Either exclude warranty defects from the licence maintenance scope or remove the warranty reserve. | Small |
| C5 | Integrations 5,000 h, assuming documented APIs exist | Third-party vendor charges are **missing**: i-TIMS device vendor changes, MeeSeva/ESD integration fees, any HMRL charges. | Add a “third-party integration charges — to be quoted by vendors” line, or exclude it explicitly. | Yes (unknown) |
| C6 | Training ₹0.196 Cr (98 depots × ₹20,000) + 600 h of material | Not duplicated (delivery versus content) ✓. Conductor-scale training (36,718 employees) may need more. | Confirm the training scope with TGSRTC. | Possibly |
| C7 | Security, testing, deployment | Included: security engineer, CERT-In audit ₹0.25 Cr, QA 2,600 h, DevOps 1,100 h ✓. **Missing:** GIGW/STQC accessibility certification and DPDP data-protection impact assessment. | Add or exclude explicitly. | Small |
| C8 | Contingency 15%, warranty 5%, margin 25% | Applied once each ✓; the “upper” price adds +20% hours and 20% risk (a range, not double counting) ✓. | Show the effective 1.50× markup. | No |
| C9 | **₹3.82 Cr (case B)** | Achievable **only if** (a) a core has already been built and paid for under another state's contract (none is signed), (b) the IP licence allows reuse in Telangana, (c) the reuse shares (e.g. 15% of app work) hold, and (d) Telangana integrations are no harder than estimated. The licence (₹5.7 Cr) also assumes four states share the core; with two states, Telangana's share doubles. | State these conditions on slide 8 or in the notes. | Yes (conditional) |
| C10 | Case A ₹7.06 Cr (Telangana) versus ₹7.15 Cr for the AP core in the four-state deck | The same core is priced differently in the two proposals (training depot count and PMO). | Harmonise or explain if both proposals circulate. | Small |

---

## 6. Annual licence audit (slide 8; ₹5.7 Cr/year)

### 6.1 What TGSRTC receives, and how the fee is built

| Component | Basis | ₹ Cr/yr |
|---|---|---|
| Helpdesk and account manager (Telangana) | assumption A-32 | 0.6000 |
| Hosting: cloud, database, CDN, monitoring; maps; SMS/OTP | ₹1.9 per MAU per month × 11.50 lakh MAU (steady state, base) × 12 | 2.6225 |
| GPS telemetry ingestion | 10,221 buses × ₹40 × 12 | 0.4906 |
| ¼ of the shared core: maintenance team (₹2.016 Cr), upgrades (₹0.8 Cr), security incl. SOC & CERT-In re-audit (₹0.45 Cr), compliance (₹0.4 Cr), **marketing & business development (₹0.6 Cr)** | 25% × ₹4.266 Cr | 1.0665 |
| **Cost basis** | | **4.7796** |
| × 1.20 margin, rounded | | **5.7** (escalates 5% a year) |

**Included:** hosting, database, CDN, maps, SMS, GPS ingestion, maintenance, security monitoring and annual
re-audit, helpdesk, upgrades within the reserve. **Separately chargeable:** new features beyond the reserve
(rate card ₹1,239/hour), new integrations, on-site staff, validator hardware, GST, and payment-gateway fees.
There is no per-bus fee ✓.

### 6.2 Fee versus estimated operating cost (base, case A)

| Year | Licence | Platform cost (hosting, maps, SMS, GPS, helpdesk, ¼ core) | Licence ÷ cost |
|---|---|---|---|
| Year 2 (Hyderabad only) | 5.70 | 2.49 | 2.29× |
| Year 3 | 5.99 | 3.26 | 1.84× |
| Year 4 | 6.28 | 4.13 | 1.52× |
| Year 5 | 6.60 | 4.68 | 1.41× |

### 6.3 Findings

| # | Finding | Required correction | Material? |
|---|---|---|---|
| L1 | The fee is priced on steady-state (Year-5) usage across all of Telangana but charged in full from the Hyderabad launch. TGSRTC overpays in Years 2–4. | Option for approval: a phased fee at actual cost + 20% (≈ ₹2.99 / 3.91 / 4.96 / 5.62 Cr in Years 2–5). That saves TGSRTC about ₹7.1 Cr over five years and lowers the operator's surplus by the same amount. | **Yes (business-model change; needs approval)** |
| L2 | The operator also keeps 75% of advertising revenue (₹1.81 Cr net in Y5) generated from TGSRTC's passengers, while the licence already covers all costs plus 20%. Five-year operator margin: 45% (₹17.14 Cr surplus on ₹37.92 Cr revenue). | Consider crediting part of the operator's ad share against the licence. Disclose the margin. | Yes (commercial) |
| L3 | The fee assumes four states share the core (¼). With Telangana alone it is ₹9.6 Cr. | Show both on slide 8 (the standalone figure is currently in notes only). | Yes (conditional) |
| L4 | The operator's own marketing & business development (₹0.6 Cr × ¼ = ₹0.15 Cr) is inside the cost basis TGSRTC pays for. | Remove it from the licence basis (−₹0.18 Cr/yr including margin). | Small |
| L5 | Licence maintenance overlaps the contract warranty in the first year (C4). | Clarify the scope. | Small |
| L6 | No service-level agreement or penalties are stated. | Add an SLA summary (uptime, response times, credits) in the notes. | No |

---

## 7. Five-year financial model audit

### 7.1 Verification

- **Formulas:** the Monthly sheet has 3,120 formulas; its only typed numbers are the month index 1–60. Annual,
  Cash flow and Checks are 100% formulas. The workbook was recalculated with an independent engine and matches
  `model.ts` (worst relative difference 2.2 × 10⁻¹⁶ across 6 runs × 5 series × 60 months); all 12 built-in
  checks pass.
- **Independent recalculation:** reproduces Year-5 advertising (₹3.1788 Cr), pass revenue (₹8.321 Cr) and the
  5-year totals exactly.
- **Minor structural finding:** contract inputs (non-labour lines, WBS hours, rates) sit on the Pricing sheet
  rather than the Assumptions sheet. *Correction:* move them, or label the Pricing input cells as assumptions.

### 7.2 Five-year totals (case A)

| ₹ Cr | Conservative | Base | Optimistic |
|---|---|---|---|
| Operator surplus | +16.88 | +17.14 | +23.32 |
| TGSRTC net | −24.99 | −6.05 | +39.93 |
| TGSRTC net **without pass revenue** | −29.23 | −26.12 | −20.32 |
| TGSRTC net without pass revenue **or sponsorship** | −29.76 | −27.18 | −22.45 |
| Operator break-even month | 13 | 13 | 13 |
| TGSRTC break-even (cumulative) | never | never | month 37 (never without passes) |

Base operator composition: revenue ₹37.92 Cr (implementation 7.06 + licence 24.57 + 75% of ₹8.38 Cr ads 6.29);
costs ₹20.77 Cr (build 4.71 + infrastructure 7.89 + maintenance & operating 8.17). TGSRTC base: 25% ads 2.09 +
passes net 20.06 + paper 3.42 − implementation 7.06 − licence 24.57 = −6.05 ✓.

### 7.3 Findings

| # | Existing figure | Finding | Required correction | Material? |
|---|---|---|---|---|
| F1 | ₹3.92 vs ₹3.93 Cr (slide 7, TGSRTC Year 5) | Not an error: the exact components are 0.7947 + 8.2794 + 1.4520 − 6.5985 = 3.9277 → ₹3.93; the rounded components add to ₹3.92. | Add “totals may not add due to rounding” on slide 7. | No |
| F2 | Paper-ticket saving ₹1.45 Cr in Y5 (₹3.42 Cr over 5 years) | Counts every app trip at ₹0.04, including pass holders (who receive no paper ticket anyway) and trips where i-TIMS may still print a ticket after a QR scan. Overstated, and the ₹0.04 is unverified. | Restrict to single-ticket and zero-fare QR trips; confirm printing practice and roll cost with TGSRTC. | Yes (small) |
| F3 | “TGSRTC turns positive from Year 4” (stated in an earlier summary) | The *annual* net is positive in Years 4–5 only because of pass revenue; the *cumulative* never turns positive in the base case. The slides do not claim cumulative break-even ✓. | Keep wording annual-only, or remove after P1. | — |
| F4 | Revenue sharing | 25% of gross to TGSRTC; commission and serving borne by the operator from its 75% ✓; implementation and licence fees cancel between ledgers ✓. | None. | No |
| F5 | Cash flow | Implementation is paid 20% / 40% / 40% (months 1, 9, 13); build cost is spread over months 1–12; the operator dips only in Year 1 (−₹0.47 Cr) ✓. | None. | No |

### 7.4 Transparent revised base case — **proposed, not applied**

For approval: (1) pass revenue moved out of the base into an upside scenario (P1); (2) sponsorships moved out
of the base into upside (A2); (3) all other assumptions unchanged.

| ₹ Cr (case A, base) | Current deck | Revised base (proposed) |
|---|---|---|
| Gross advertising, Year 5 | 3.18 | 1.68 |
| TGSRTC 25% share, Year 5 | 0.79 | 0.42 |
| New pass revenue, Year 5 | 8.32 | upside only |
| TGSRTC net, 5 years | −6.05 | −27.18 |
| Operator surplus, 5 years | +17.14 | ≈ +14.72 |
| Licence phased at cost + 20% (option L1) | — | TGSRTC ≈ −20.1 · operator ≈ +7.6 |

The revised case is less attractive, but it is what the evidence supports. The platform's case for TGSRTC then
rests on operational and service value (integration, identity-verified free-travel records, faster boarding),
which must be measured in the pilot.

---

## 8. Source verification

| ID | Claim / figure | Source | Published | Reporting period | Location | Status |
|---|---|---|---|---|---|---|
| TG-01/02/03/05–09/28 | Fleet 10,221; 61.14 lakh/day; occupancy 87.9%; ₹2,089.13 lakh/day; ₹60.29 vs ₹67.86/km; −₹575.30 Cr; 98 depots | TGSRTC website, “The Corporation” | Page as read Dec 2026 | Up to / as on Oct 2026 | Named tables | **Verified, primary (provisional, unaudited).** Current. |
| TG-12 | Mahalaxmi (RTC) ₹4,305 Cr | Telangana Budget in Brief 2026-27 | May 2026 upload | BE 2026-27 | p.15, Table 10, row 4 | **Verified, primary** (PDF text extracted). |
| TG-14/15/16/17 | 290 crore tickets; 35 lakh+/day; ₹10,000 Cr savings; 67% women | All India Radio (TGSRTC announcement) | 30 Mar 2026 | to Mar 2026 | Article text | Verified on page; **secondary report of a TGSRTC statement.** |
| TG-13 | ₹358.79 Cr/month; ₹4,305.49 Cr (2025-26) | ETV Bharat | 23 Jul 2025 | FY 2025-26 | Article narrative | Verified on page; **secondary, 16 months old.** |
| TG-18 | “~80% paid” vs “~₹2,700 Cr pending” | Deccan Chronicle | 14 Feb 2026 | — | — | **Misattributed (S1):** only the unions' ₹2,700 Cr allegation is in the article. |
| TG-04 | Hyderabad ~25 lakh passengers/day | The Hans India (TGSRTC launch statement) | 2 Oct 2026 | Oct 2026 | Article text | Verified on page; **secondary; requires TGSRTC confirmation.** |
| TG-21/24/26 | Five monthly passes ₹1,400–₹5,000; T-24 16,830/day; 1,710 OPRS services | Siasat | 24 Feb 2026 | Feb 2026 | Article text | Verified on page; secondary. The article's launch date is internally inconsistent (“Tuesday, February 22”). |
| TG-22/25 | Weekly pass ₹600; common pass ₹8,500 | The Hans India | 2 Oct 2026 | Oct 2026 | Article text | Verified on page; secondary. A later price cut is reported but unconfirmed. |
| TG-23 | T-24 ₹150 adult | Telangana Today | 2 Mar 2026 | from 1 Mar 2026 | Article text | Verified; conflicts with Siasat (₹130). Needs TGSRTC confirmation. |
| TG-19/20 | UPI ₹505.95 Cr in 11 months; 64.17 lakh digital tickets (June 2026) | Telangana Today | 3 Jul 2026 | 11 months to ~Jun 2026 | Article text | Verified; secondary; “monthly” is implied, not stated. |
| TG-10/11 | FY26 surplus ₹1,059.2 Cr; ~₹5,000 Cr accumulated losses | The Hans India | 14 Aug 2026 | FY 2025-26 | Article text | Verified on page; **newspaper statement; not in any calculation** ✓. |
| TG-27 | Gamyam rated 2.1/5 | App Store listing | Not recorded | — | — | **Partially verified** (search summary); date unknown. |
| TG-30 | Indian banner eCPM “$0.10–1.50” | Bidlogic, Jan 2026 | — | — | — | **Misattributed (S2):** the article has no US$ figures; the range came from other blog sources found in search. |
| TG-29 | Cash ticket 20 s vs QR 2 s | Team's AP value case | Oct 2026 | — | — | **Unverified estimate;** the source PDF is not in the repository. |
| DPDP | Rules notified 14 Nov 2025; 18-month phased compliance | PIB backgrounder | 17 Nov 2025 | — | p.1 | **Verified (primary, government)** ✓. |
| Scheme G.O. | Start date; covered services | Press reports of the G.O. | Dec 2023 | — | — | **G.O. not read**; covered services reported as Palle Velugu and Express. |
| Smartphone access | 70% / 55% / 40% | MoSPI CAMS 2022-23 (state tables) | — | — | — | **Not read** (file over 10 MB). Pure assumption. |

| # | Finding | Required correction |
|---|---|---|
| S1 | TG-18 attributes “~80% paid” to an article that does not contain it. | Remove the 80% figure or find its actual source; keep the unions' ₹2,700 Cr as an *allegation*. |
| S2 | TG-30 attributes the eCPM range to an article without US$ figures. | Remove the range or cite a source that contains it; mark eCPM as an unverified assumption. |
| S3 | Most operational figures beyond TGSRTC's website are secondary press reports. | Ask TGSRTC for primary documents: pass tariff circular, MeeTicket/MeeSeva service notes, the Mahalakshmi G.O. and reimbursement statements. |

---

## 9. Technical integration risks (slides 3, 8, 9)

| # | Claim on slide | Finding | Dependency requiring TGSRTC approval | Correction |
|---|---|---|---|---|
| T1 | “QR ticketing — validated on i-TIMS” (slide 3) | No evidence that i-TIMS machines can **scan** a passenger's QR code. The reported “QR code based payments” are a UPI QR *shown by* the machine for the passenger to pay. | i-TIMS vendor, TGSRTC IT | “Validation on i-TIMS **subject to device capability**”; otherwise handhelds (up to ₹10.2 Cr, outside totals). |
| T2 | “Integrates MeeTicket, MeeSeva, OPRS and i-TIMS **through approved APIs**” (slide 3) | Implies the APIs exist and are approved. Neither is confirmed. | TGSRTC; ESD/ITE&C for MeeSeva; HMRL | “**subject to API availability and TGSRTC approval**”. |
| T3 | “All buses tracked” (slide 3) | GPS/AIS-140 coverage of the fleet (incl. 3,588 hired buses) and access to the feed are unconfirmed. Gamyam's documented coverage (2023) was express-and-above and airport buses. | TGSRTC; vehicle-tracking vendor | “Live tracking where GPS feeds are available”. |
| T4 | “Faster boarding” (slide 10); “Ticket in seconds” (slide 3) | Not measured on TGSRTC buses. | Pilot | Label “to be measured in the pilot”. |
| T5 | “UPI and cards via TGSRTC's gateway” (slide 3) | Whether TGSRTC's gateway is available to a third-party app is unconfirmed. | TGSRTC finance | “via TGSRTC's or an RBI-authorised gateway”. |
| T6 | Naming: “MeeTicket” vs “MeeSeva MeTicket” | Two different services with near-identical names in the sources. | — | Confirm exact names and owners with TGSRTC. |
| T7 | “Trip-level Mahalakshmi record” (slides 2 and 6 notes) | TGSRTC already records each free trip as a zero-fare ticket. The platform's added value is **identity-verified** journeys, not trip counting. | Transport Department (eligibility data) | Rephrase slide 2's “Digital opportunity” row and the slide 6 notes. |

---

## 10. List of corrections required (for approval — none applied)

| # | Slide / file | Correction | Severity | Material |
|---|---|---|---|---|
| 1 | 5, 6, 7, 10 + model | Move pass revenue out of the base case into an evidenced-upside scenario; add the cannibalisation and annual-pass loss caveats (P1, P2) | Critical | Yes |
| 2 | 4, 7 + model | Move unsecured sponsorships out of the base case (A2) | Major | Yes |
| 3 | 4, 5, 7 + notes | Recalibrate or clearly label adoption against TGSRTC's current digital share (A4) | Major | Yes |
| 4 | 2, 6 notes | Replace “free-travel claims are not recorded trip by trip” with the identity-verification point (T7) | Major | No |
| 5 | 3, 10 | Condition i-TIMS, API, GPS and gateway claims on confirmation; label boarding speed “to be measured” (T1–T5) | Major | No |
| 6 | Register TG-18, TG-30 + notes | Fix the two misattributed sources (S1, S2) | Major | No |
| 7 | Deliverable | Submit the text-based PDF (or a native-text PPTX); the current PPTX is images only | Major | No |
| 8 | All slides | Make the four categories visible (verified fact / estimate / proposal / requires confirmation) with a small legend and tags; the clean export currently hides assumption marks | Major | No |
| 9 | 8 + model | Decide on a phased licence at actual cost + 20% (L1) and on crediting operator ad share (L2) — business-model decisions | Major | Yes |
| 10 | 8 + model | Remove marketing/BD from the licence basis (L4); fix the warranty/licence overlap (C4); remove or justify the PMO line (C3) | Minor | Small |
| 11 | 8 | State the conditions for ₹3.82 Cr (C9) and the standalone licence (L3) on the slide | Major | Conditional |
| 12 | 8 + notes | Disclose that hours are a capacity plan and rates are unverified (C1, C2); list missing third-party charges (C5, C7) | Major | Possibly |
| 13 | 7 | Add a rounding note (F1); correct the paper-saving basis (F2) | Minor | Small |
| 14 | 4 | Label the advertising headline as gross; show TGSRTC's 25% beside it (A1) | Minor | No |
| 15 | 6 notes | Confirm the Mahalakshmi G.O. date and covered services; correct “ordinary and express” (§4) | Minor | No |
| 16 | 10 | Confirm contact names, e-mail (transitos.in) and brand (“Transit” vs “TransitOS”) before submission | Minor | No |
| 17 | Workbook | Move contract inputs to the Assumptions sheet (§7.1) | Minor | No |
| 18 | Both decks | Harmonise the core price across the Telangana and four-state proposals (C10) | Minor | Small |

All corrections keep the deck at exactly 10 slides.

---

## 11. Assumptions and data requiring confirmation from TGSRTC

**Data TGSRTC holds:**
1. Daily passengers by city: Hyderabad (reported ~25 lakh), tier-2 cities, rural.
2. Current digital ticket share by channel (UPI on i-TIMS, MeeTicket, MeeSeva) and monthly volumes.
3. Pass sales by type (city ordinary, metro express, deluxe, AC, student concession, district), holders and value per month.
4. Mahalakshmi: G.O. number and covered services; zero-fare tickets by month; reimbursement claimed, received and outstanding (official statements).
5. Audited annual accounts for FY 2024-25 and FY 2025-26.
6. i-TIMS: device model, camera/QR-scan capability, vendor, firmware update route; number of machines.
7. GPS/AIS-140 coverage by fleet type (own and hired) and feed access.
8. API availability and owners: MeeTicket, MeeSeva MeTicket (ESD/ITE&C), OPRS, payment gateway, HMRL common pass.
9. Paper-ticket roll cost and whether a printed ticket is issued after a digital payment.
10. Current T-24 and weekly-pass tariffs (conflicting reports).

**Our assumptions needing TGSRTC's view (register IDs):** smartphone access A-05–A-07; adoption A-08–A-11;
consent A-18; eCPM A-20–A-22; sponsorship A-23–A-24; pass uptake and new share A-43–A-46; tier-2 share A-04;
paper cost A-37; zero-fare QR saving A-38.

**Developer inputs needing confirmation:** team rates and hours (C1, C2), third-party integration charges (C5).

---

## 12. Final submission readiness assessment

| Area | Status |
|---|---|
| Exactly 10 slides; title and closing included | ✓ Ready |
| No per-bus SaaS fee; no tobacco, alcohol or gambling advertising | ✓ Ready |
| Arithmetic, formulas, internal consistency | ✓ Ready (independently verified) |
| Official TGSRTC and budget figures | ✓ Ready (dated, sourced) |
| Advertising forecast | ⚠ Needs correction (sponsorship, adoption, gross vs net labelling) |
| Pass revenue | ✗ Not defensible in its current form |
| Mahalakshmi treatment | ⚠ Sound framing; dues source misattributed; G.O. unread |
| Contract price | ⚠ Method transparent, but hours are a capacity plan, rates unverified, third-party charges missing |
| Licence | ⚠ Justified on cost, but front-loaded relative to actual cost; commercial decision needed |
| Technical claims | ⚠ Several stated as facts that depend on unconfirmed interfaces |
| Distinguishing facts / estimates / proposals / confirmations | ⚠ Present in notes and register, not consistently visible on slides |
| Submission format | ⚠ Image-only PPTX; submit the text PDF or a native PPTX |

**Overall: not ready for submission.** Corrections 1–8 are required before submission; 9–11 need your
commercial decision. With them applied, the proposal would be defensible, but it would show TGSRTC as a net
payer over five years (about −₹27 Cr in the revised base, or about −₹20 Cr with a phased licence), justified by
service and operational value to be proven in a pilot rather than by revenue.
