/**
 * Number-traceability audit for the Telangana edition.
 *
 * Extracts every number shown on the Telangana slides (headlines, metrics, tables, notes) and checks
 * that each one equals — after unit conversion and display rounding — a value in the evidence
 * register, an assumption, or a model output. Anything else is listed for review.
 *
 *   npm run tg:audit            (writes docs/telangana-audit-numbers.json)
 */
import { writeFileSync } from 'node:fs'
import { telanganaSections } from '../src/content/telangana/sections'
import { EVIDENCE } from '../src/content/telangana/evidence'
import { PRICING, TA, TG, WBS, blendedRate, licence, riders, standaloneLicence, sum, teamHeads, validatorCr, yearly } from '../src/content/telangana/model'

const allow = new Set<string>()
const addNum = (x: number) => {
  if (!Number.isFinite(x)) return
  for (const v of [x, Math.abs(x), x / 100, x / 1e5, x / 1e7, x * 100, x / 12, (x * 1e7) / 1e5]) {
    for (const d of [0, 1, 2, 3]) allow.add(Math.abs(Number(v.toFixed(d))).toString())
    allow.add(Math.abs(Math.round(v / 100) * 100).toString())
    allow.add(Math.abs(Math.round(v / 10) * 10).toString())
  }
}
const walk = (o: unknown): void => {
  if (typeof o === 'number') return addNum(o)
  if (Array.isArray(o)) {
    if (o.length === 60 && typeof o[0] === 'number') {
      const yr = yearly(o as number[])
      yr.forEach(addNum)
      addNum((yr[2] + yr[3] + yr[4]) / 3)
      addNum(sum(o as number[]))
      addNum(Math.max(...(o as number[])))
      addNum(yr[4] / 12)
    }
    return o.forEach(walk)
  }
  if (o && typeof o === 'object') Object.values(o).forEach(walk)
}
walk(EVIDENCE)
walk(TA)
walk(PRICING)
walk(licence())
walk(standaloneLicence)
walk(riders())
walk(TG)
walk(WBS)
;[blendedRate, teamHeads, validatorCr, riders().zeroShare * 100].forEach(addNum)
// WBS area sums
for (const c of ['A', 'B'] as const)
  for (const g of [['Design', 'Manage'], ['Build'], ['Integrate'], ['Assure', 'Deploy'], ['Support']])
    addNum(WBS.filter((w) => g.includes(w.area)).reduce((x, w) => x + w.baseHours * w.complexity * (c === 'A' ? 1 : w.reuseB), 0))
// Structural numbers that are not financial inputs (counts of items, months on a timeline, years, legal citations)
// Numbers quoted in register rows' period / location / note text are traceable to that row
const quoted = (t?: string) => (t ?? '').match(/\d[\d,]*(?:\.\d+)?/g)?.forEach((x) => addNum(Number(x.replace(/,/g, '')))) ?? undefined
for (const e of Object.values(EVIDENCE)) [e.period, e.location, e.note, e.metric].forEach(quoted)
for (const x of Object.values(TA)) [x.rationale, x.label].forEach(quoted)
// Structural numbers only: timeline months, item counts, calendar years, statute/standard identifiers
const structural = new Set(['1', '2', '3', '4', '5', '6', '7', '9', '10', '12', '13', '18', '24', '36', '48', '60', '1988', '2016', '2023', '2025', '2026', '2027', '3.0', '2.1', '1.4', '2.0'])
const norm = (t: string) => { const x = t.replace(/,/g, ''); return x.includes('.') ? String(Number(x)) : x }

type Hit = { slide: string; token: string; context: string }
const unknown: Hit[] = []
let total = 0
const scan = (slideId: string, raw: string) => {
  const text = raw.replace(/(TG|A)-\d+/g, '')
  for (const m of text.matchAll(/(\d[\d,]*(?:\.\d+)?)/g)) {
    total++
    const tok = norm(m[1])
    if (allow.has(tok) || structural.has(m[1]) || structural.has(tok)) continue
    unknown.push({ slide: slideId, token: m[1], context: text.slice(Math.max(0, m.index! - 40), m.index! + 40) })
  }
}
const strings = (o: unknown, out: string[] = []): string[] => {
  if (typeof o === 'string') out.push(o)
  else if (Array.isArray(o)) o.forEach((x) => strings(x, out))
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== 'source' && k !== 'sources' && k !== 'id' && k !== 'icon' && k !== 'accent') strings(v, out)
  return out
}
for (const sec of telanganaSections) {
  scan(`${sec.id}-question`, sec.question)
  for (const s of sec.slides) for (const t of strings(s)) scan(s.id, t)
}
writeFileSync('docs/telangana-audit-numbers.json', JSON.stringify({ numbersScanned: total, unmatched: unknown }, null, 1))
console.log(`${total} numbers scanned on Telangana slides; ${unknown.length} not matched to the register/model:`)
for (const u of unknown) console.log(`  ${u.slide.padEnd(20)} ${u.token.padEnd(10)} …${u.context.replace(/\s+/g, ' ')}…`)
