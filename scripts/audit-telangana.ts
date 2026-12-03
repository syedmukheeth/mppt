/**
 * Audit of the 10-slide Telangana edition.
 *
 *   npm run tg:audit      (exit 1 on any failure; writes docs/telangana-audit-numbers.json)
 *
 * Checks: exact slide count (10, including title and closing) · ≤ 5 main points and ≤ 45 words of
 * explanatory text per slide · Telangana-only content · no per-bus fee · tobacco/alcohol/gambling only
 * as exclusions · every number on a slide traceable to the evidence register, an assumption or a
 * model output (after unit conversion and display rounding).
 */
import { writeFileSync } from 'node:fs'

process.env.EDITION = 'tg'
const { slides } = await import('../src/content/index')
const { telanganaSections } = await import('../src/content/telangana/sections')
const { EVIDENCE } = await import('../src/content/telangana/evidence')
const { PRICING, TA, TG, WBS, blendedRate, coreOmCr, currentEarningsAnnualCr, riders, runTG, afterTax, sum, teamHeads, validatorCr, yearly } = await import('../src/content/telangana/model')

const fails: string[] = []
const fail = (m: string) => fails.push(m)

// 1. Exact slide count -------------------------------------------------------------------------
if (slides.length !== 10) fail(`slide count is ${slides.length}, expected exactly 10`)
if (slides[0].kind !== 'cover') fail('slide 1 is not the title slide')
if (slides[9]?.kind !== 'closing') fail('slide 10 is not the closing slide (partnership & roadmap)')

// 2. Text limits ---------------------------------------------------------------------------------
type Any = Record<string, unknown>
const words = (t?: unknown) => (typeof t === 'string' ? t.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length : 0)
const limits = slides.map((s, i) => {
  const o = s as unknown as Any
  let w = words(o.intro) + words(o.subtitle) + words(o.statement) + words(o.support) + words(o.footnote)
  let points = 0
  for (const c of (o.cards as Any[]) ?? []) {
    w += words(c.body) + ((c.bullets as string[]) ?? []).reduce((x, b) => x + words(b), 0)
    points++
  }
  for (const m of (o.metrics as Any[]) ?? []) {
    w += words(m.sub)
    points++
  }
  for (const st of (o.steps as Any[]) ?? []) {
    w += words(st.body)
    points++
  }
  for (const a of (o.asks as Any[]) ?? []) {
    w += words(a.detail)
    points++
  }
  for (const p of (o.phases as Any[]) ?? []) {
    w += words(p.detail)
    points++
  }
  for (const t of (o.takeaways as Any[]) ?? []) w += words(t.sub)
  return { n: i + 1, id: s.id, kind: s.kind, words: w, points }
})
for (const l of limits) {
  if (l.words > 45) fail(`slide ${l.n} (${l.id}) has ${l.words} words of explanatory text (max 45)`)
  if (l.points > 5) fail(`slide ${l.n} (${l.id}) has ${l.points} main points (max 5)`)
}

// 3. Content rules ---------------------------------------------------------------------------------
const allText = (o: unknown, out: string[] = []): string[] => {
  if (typeof o === 'string') out.push(o)
  else if (Array.isArray(o)) o.forEach((x) => allText(x, out))
  else if (o && typeof o === 'object')
    for (const [k, v] of Object.entries(o)) if (!['source', 'sources', 'id', 'icon', 'accent', 'kind', 'section', 'sectionNum'].includes(k)) allText(v, out)
  return out
}
for (const [i, s] of slides.entries()) {
  const text = allText(s).join(' \n ')
  if (/Andhra|APSRTC|Karnataka|BMTC|KSRTC|Tamil Nadu|Chennai/i.test(text)) fail(`slide ${i + 1} mentions another state`)
  // A per-bus FEE charged to TGSRTC (per-bus costs the operator bears are allowed; negations are allowed)
  for (const m of text.matchAll(/per[- ]bus/gi)) {
    const win = text.slice(Math.max(0, m.index! - 60), m.index! + 60)
    if (/(fee|SaaS|charge|pricing)/i.test(win) && !/\b(no|not|removed|without)\b/i.test(win)) fail(`slide ${i + 1} may contain a per-bus fee: …${win}…`)
  }
  for (const m of text.matchAll(/\b(tobacco|alcohol|gambling|betting)\b/gi)) {
    const before = text.slice(Math.max(0, m.index! - 120), m.index!)
    if (!/\b(no|excluded|exclude|exclusions?|prohibited|never)\b/i.test(before)) fail(`slide ${i + 1}: “${m[1]}” not in an exclusion context`)
  }
}

// 4. Number traceability ---------------------------------------------------------------------------
const allow = new Set<string>()
const addNum = (x: number) => {
  if (!Number.isFinite(x)) return
  for (const v of [x, Math.abs(x), x / 100, x / 1e5, x / 1e7, x * 100, x / 12]) {
    for (const d of [0, 1, 2, 3]) allow.add(String(Math.abs(Number(v.toFixed(d)))))
    allow.add(String(Math.abs(Math.round(v / 100) * 100)))
  }
}
const walk = (o: unknown): void => {
  if (typeof o === 'number') return addNum(o)
  if (Array.isArray(o)) {
    if (o.length === 60 && typeof o[0] === 'number') {
      const a = o as number[]
      const yr = yearly(a)
      yr.forEach(addNum)
      addNum(sum(a))
      addNum(Math.max(...a))
      addNum(yr[4] / 12)
      addNum(a[59])
    }
    return o.forEach(walk)
  }
  if (o && typeof o === 'object') Object.values(o).forEach(walk)
}
;[EVIDENCE, TA, PRICING, riders(), TG, WBS].forEach(walk)
;[blendedRate, teamHeads, validatorCr, riders().zeroShare * 100, coreOmCr(), currentEarningsAnnualCr, EVIDENCE.dailyEarnings.value / 100].forEach(addNum)
// Composite lines shown on slides (derived from model series)
const ded = (TA.commission.value as number) + (TA.adServing.value as number)
const zero = riders().zeroShare
for (const s of ['cons', 'base', 'opt'] as const) {
  const r = TG[s]
  const y5 = (x: number[]) => yearly(x)[4]
  for (const c of Object.keys(r.adCity) as (keyof typeof r.adCity)[]) {
    addNum(y5(r.adCity[c]) * ded)
    addNum(y5(r.adCity[c]) * (1 - ded))
    addNum((y5(r.adCity[c]) / y5(r.adGross)) * 100)
  }
  addNum(Object.values(r.soldImp).reduce((x, a) => x + a[59], 0))
  const up = (TA.passUptake.value as readonly number[])[s === 'cons' ? 0 : s === 'base' ? 1 : 2]
  addNum(r.mauTotal[59] * (1 - zero) * up)
  addNum((y5(r.tgInflow) / currentEarningsAnnualCr) * 100)
  addNum((y5(r.tgInflow) / EVIDENCE.mahalaxmiBE.value) * 100)
}
for (const rate of [0.2, 0.25, 0.3])
  for (const basis of ['gross', 'net'] as const) {
    const r = runTG('base', 'A', rate, basis)
    walk([r.tgAdShare, r.coAdShare, r.tgNet, r.coPbt])
    addNum(afterTax(r).reduce((x, y) => x + y, 0))
  }
addNum(afterTax(TG.base).reduce((x, y) => x + y, 0))
addNum(ded * 100)
addNum(EVIDENCE.passOrdinary.value * (TA.annualPassFactor.value as number))
const quoted = (t?: string) => (t ?? '').match(/\d[\d,]*(?:\.\d+)?/g)?.forEach((x) => addNum(Number(x.replace(/,/g, ''))))
for (const e of Object.values(EVIDENCE)) [e.period, e.location, e.note, e.metric].forEach(quoted)
for (const x of Object.values(TA)) [x.rationale, x.label].forEach(quoted)
// Structural numbers only: slide/phase numbers, timeline months, item counts, years, standards
const structural = new Set(['1', '2', '3', '4', '5', '6', '7', '9', '10', '12', '13', '18', '19', '24', '25', '36', '1988', '2016', '2023', '2025', '2026', '2027', '3.0', '2.1', '1.4', '2.0'])
const norm = (t: string) => {
  const x = t.replace(/,/g, '')
  return x.includes('.') ? String(Number(x)) : x
}
const unmatched: { slide: number; token: string; context: string }[] = []
let scanned = 0
for (const [i, s] of slides.entries())
  for (const raw of allText(s)) {
    const text = raw.replace(/\b(TG|A)-\d+/g, '').replace(/docs\/[\w./-]+/g, '').replace(/scripts\/[\w./-]+/g, '')
    for (const m of text.matchAll(/(\d[\d,]*(?:\.\d+)?)/g)) {
      scanned++
      const tok = norm(m[1])
      if (allow.has(tok) || structural.has(m[1]) || structural.has(tok)) continue
      unmatched.push({ slide: i + 1, token: m[1], context: text.slice(Math.max(0, m.index! - 40), m.index! + 40) })
    }
  }
if (unmatched.length) fail(`${unmatched.length} numbers not traceable`)

writeFileSync(
  'docs/telangana-audit-numbers.json',
  JSON.stringify({ slideCount: slides.length, sections: telanganaSections.length, limits, numbersScanned: scanned, unmatched, fails }, null, 1),
)
console.log(`Slides: ${slides.length} (title: ${slides[0].kind}, closing: ${slides[9]?.kind})`)
for (const l of limits) console.log(`  slide ${String(l.n).padStart(2)} ${l.id.padEnd(20)} words ${String(l.words).padStart(2)}  points ${l.points}`)
console.log(`${scanned} numbers scanned; ${unmatched.length} not traceable`)
for (const u of unmatched) console.log(`  slide ${u.slide}: ${u.token} …${u.context.replace(/\s+/g, ' ')}…`)
if (fails.length) {
  console.log('FAIL:\n  ' + fails.join('\n  '))
  process.exit(1)
}
console.log('PASS: 10 slides, text limits, Telangana-only, no per-bus fee, exclusions only, all numbers traceable')
