/** Indian-format helpers. 1 crore = 100 lakh = 1,00,00,000. All money inputs are in ₹ crore unless named otherwise. */

/** Rounds to `digits`, drops trailing zeros, uses Indian digit grouping (2,628). */
const trim = (n: number, digits: number) => n.toLocaleString('en-IN', { maximumFractionDigits: digits })

/** 4.27 → "₹4.3 Cr" */
export const cr = (crore: number, digits = 1) => `₹${trim(crore, digits)} Cr`

/** (4, 6) → "₹4–6 Cr" */
export const crRange = (lo: number, hi: number, digits = 1) => `₹${trim(lo, digits)}–${trim(hi, digits)} Cr`

/** 0.333 crore → "₹33 L" */
export const lakh = (crore: number, digits = 0) => `₹${trim(crore * 100, digits)} L`

/** Money in crore, auto-switching to lakh below ₹1 Cr. */
export const money = (crore: number, digits?: number) =>
  Math.abs(crore) < 1 ? lakh(crore) : cr(crore, digits ?? (Math.abs(crore) >= 100 ? 0 : 1))

/** 1234567 → "12,34,567" (Indian digit grouping) */
export const inr = (n: number) => Math.round(n).toLocaleString('en-IN')

/** 4_200_000 → "4.2M" */
export const millions = (n: number, digits = 1) => `${trim(n / 1_000_000, digits)}M`

/** 2_758_000_000 → "2.76B" */
export const billions = (n: number, digits = 2) => `${trim(n / 1_000_000_000, digits)}B`

/** 0.04 → "4%" */
export const pct = (ratio: number, digits = 1) => `${trim(ratio * 100, digits)}%`

/** ₹ → crore */
export const toCr = (rupees: number) => rupees / 1e7

/** 2_400_000 → "24 lakh" (people / trips) */
export const lakhs = (n: number, digits = 1) => `${trim(n / 100_000, digits)} lakh`

/** Signed crore with a true minus sign: -1.06 → "−₹1.1 Cr", 2 → "+₹2 Cr" (sign optional for positives) */
export const crSigned = (crore: number, digits = 1, plus = false) =>
  Math.abs(crore) < 0.5 * 10 ** -digits ? '—' : `${crore < 0 ? '−' : plus && crore > 0 ? '+' : ''}₹${trim(Math.abs(crore), digits)} Cr`

/** ₹ amount in rupees with Indian grouping: 11112 → "₹11,112" */
export const rupees = (n: number) => `₹${inr(n)}`

/** People/trip counts: ≥ 1 lakh → "1.9 lakh", else rounded to hundreds → "23,400" */
export const people = (n: number) => (n >= 100_000 ? lakhs(n) : inr(Math.round(n / 100) * 100))
