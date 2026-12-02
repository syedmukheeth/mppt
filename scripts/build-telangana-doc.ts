/**
 * Generate docs/telangana-transport-proposal.md — exactly 10 slide sections matching the 10-slide
 * Telangana deck (content + full speaker notes + sources), followed by calculations, assumptions,
 * sources and validation results. Generated from the same model and slide data as the deck.
 *
 *   npm run tg:all
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { cr, crSigned, inr, lakhs, money, pct, people } from '../src/content/format'
import type { SlideSpec, Source } from '../src/content/types'
import { EVIDENCE as E, TS } from '../src/content/telangana/evidence'
import { PRICING, SCNS, SCN_NAME, TA, TG, TIERS, TIER_NAME, WBS, blendedRate, breakEvenMonth, licence, riders, sum, teamHeads, tv, validatorCr, yearly } from '../src/content/telangana/model'
import { telanganaSections } from '../src/content/telangana/sections'

const val = JSON.parse(readFileSync('docs/telangana-audit-validation.json', 'utf-8'))
const aud = JSON.parse(readFileSync('docs/telangana-audit-numbers.json', 'utf-8'))
const L: string[] = []
const w = (...x: string[]) => L.push(...x)
const t = (h: string[], rows: (string | number)[][]) => {
  w(`| ${h.join(' | ')} |`, `|${h.map(() => '---').join('|')}|`)
  rows.forEach((r) => w(`| ${r.map((c) => String(c).replace(/\|/g, '/')).join(' | ')} |`))
  w('')
}
const link = (s?: Source) => (s ? (s.doc.startsWith('http') ? `[${s.label ?? s.doc}](${s.doc})` : `${s.label ?? s.doc} (\`${s.doc}\`)`) : '—')
const strip = (x: string) => x.replace(/\*/g, '')
const Y = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
const b = TG.A.base

w(
  '# Integrated Digital Public Transport Platform for Telangana',
  '## Proposal to the Government of Telangana and TGSRTC — detailed notes for the 10-slide presentation',
  '',
  '> Proposal and forecast, December 2026. Prices are a **quotation**, not an approved procurement price. Advertising and pass revenue are **forecasts**, not secured revenue. No fare change is proposed. Every figure is traceable to `docs/telangana-financial-evidence-register.md` (observed inputs TG-xx; assumptions A-xx) or is calculated from them in `src/content/telangana/model.ts`, reproduced as live formulas in `docs/telangana-financial-model.xlsx` and re-implemented independently in `scripts/validate_telangana.py`.',
  '',
  `**Presentation:** exactly ${aud.slideCount} slides (title and closing included). Open \`http://localhost:5173/?edition=tg\` (\`npm run dev\`), or use \`exports/transit-telangana.pptx\` / \`.pdf\` (\`EDITION=tg npm run export:pptx\`, \`EDITION=tg npm run export:pdf\`).`,
  '',
)

// ── Exactly 10 slide sections ─────────────────────────────────────────────────────────────
const shown = (s: SlideSpec): string[] => {
  const out: string[] = []
  switch (s.kind) {
    case 'cover':
      out.push(`Eyebrow: ${s.eyebrow}`, `Title: ${s.title} ${s.titleAccent}`, `Vision: ${s.subtitle}`, ...s.meta.map((m) => `${m.label}: ${m.value}`))
      break
    case 'table':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      out.push(`Table — ${s.columns.join(' | ')}`, ...s.rows.map((r) => `  ${r.cells.join(' | ')}`))
      if (s.footnote) out.push(`Footnote: ${s.footnote}`)
      break
    case 'cards':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      s.cards.forEach((c) => out.push(`${c.title}: ${c.body ?? ''}`))
      break
    case 'kpis':
      if (s.intro) out.push(`Intro: ${s.intro}`)
      s.metrics.forEach((m) => out.push(`${m.value} — ${m.label}${m.sub ? ` (${m.sub})` : ''}`))
      break
    case 'timeline':
      s.phases.forEach((p) => out.push(`Months ${p.start}–${p.end}: ${p.name} — ${p.detail}${p.cost ? ` (${p.cost})` : ''}`))
      s.milestones.forEach((m) => out.push(`Milestone, month ${m.at}: ${m.label}`))
      break
    case 'closing':
      out.push(`Closing statement: ${strip(s.headline)}`)
      s.asks.forEach((a) => out.push(`${a.title}: ${a.detail}`))
      break
    default:
      break
  }
  return out
}
let n = 0
for (const sec of telanganaSections)
  for (const s of sec.slides) {
    n++
    const title = 'headline' in s ? strip(s.headline) : s.kind === 'cover' ? `${s.title} ${s.titleAccent}` : s.id
    w(`## Slide ${n} — ${sec.title}`, '', `**Headline:** ${title}`, '', '**On the slide:**', ...shown(s).map((x) => `- ${x}`), '', `**Speaker notes:** ${s.notes ?? ''}`, '', `**Sources:** ${(s.sources ?? []).map(link).join('; ') || 'see notes'}`, '')
  }

// ── Calculations ─────────────────────────────────────────────────────────────────────────
w('---', '', '# Supporting material (not presentation slides)', '', '## A. Advertising calculation', '', '```',
  'riders/day        = passengers/day (TG-03) ÷ trips per rider (A-03); Hyderabad from TG-04',
  'eligible          = riders × smartphone-and-data share (A-05..A-07)',
  'DAU               = eligible × peak adoption (A-08..A-10) × scenario multiplier (A-11) × ramp',
  '                    ramp = min(1, months since that area launched ÷ 36); Hyderabad launches month 13, tier-2 +6, towns +12 (A-41, A-42)',
  'MAU               = DAU ÷ 0.45 (A-13)',
  'impressions/month = DAU × [ticket impressions (A-14) × (1 − Mahalakshmi share) + journey impressions (A-15)] × 365/12',
  'sold impressions  = impressions × (1 − 10% PSA reserve, A-16) × fill rate (A-17)',
  'revenue           = sold ÷ 1,000 × eCPM (A-20..A-22) × [consent (A-18) + (1 − consent) × 0.6 (A-19)]',
  'gross advertising = display + sponsorships (A-23, A-24)',
  'TGSRTC share      = 25% of gross (A-27) — baseline unchanged; operator pays 15% commission (A-25) and 3% serving (A-26)',
  '```', '')
t(['Market (base)', 'Riders/day', 'Eligible', 'Peak DAU', 'eCPM loc./contextual', 'Year-5 / month', 'Year-5 / year'], TIERS.map((k) => {
  const e = tv(k === 'hyd' ? 'eligHyd' : k === 'tier2' ? 'eligTier2' : 'eligRural')
  const ec = tv(k === 'hyd' ? 'ecpmHyd' : k === 'tier2' ? 'ecpmTier2' : 'ecpmRural')
  return [TIER_NAME[k], lakhs((riders().riders as Record<string, number>)[k], 2), pct(e, 0), people(Math.max(...b.dau[k])), `₹${ec} / ₹${Math.round(ec * tv('contextual'))}`, money(yearly(b.display[k])[4] / 12), money(yearly(b.display[k])[4])]
}))
w('## B. Pass revenue calculation', '', '```',
  'app pass sales    = MAU × (1 − Mahalakshmi share) × uptake (A-43) × pass value',
  'pass value        = City Ordinary monthly pass ₹1,400 (TG-21) × 1 (Hyderabad), × 0.75 (tier-2, A-45), × 0.5 (towns, A-46)',
  'new revenue       = app pass sales × incremental share (A-44) — the rest would be sold through counters, MeeSeva or MeeTicket',
  'TGSRTC receives   = new revenue × (1 − 0.5% gateway cost, A-47)',
  'annual pass       = proposal only: 10 × monthly (A-48), requires fare approval (MV Act 1988 s.67)',
  '```', '')
t(['Scenario', ...Y, '5-year'], SCNS.map((s) => [SCN_NAME[s], ...yearly(TG.A[s].passIncr).map((x) => cr(x, 2)), cr(sum(TG.A[s].passIncr), 2)]))

w('## C. Consolidated cash flow (case A, annual totals of the monthly model)', '')
for (const s of SCNS) {
  const r = TG.A[s]
  w(`**${SCN_NAME[s]}**`)
  t(['₹ crore', ...Y, '5-year'], [
    ['Advertising (gross)', ...yearly(r.adGross).map((x) => crSigned(x, 2)), crSigned(sum(r.adGross), 2)],
    ['25% to TGSRTC', ...yearly(r.deptShare).map((x) => crSigned(x, 2)), crSigned(sum(r.deptShare), 2)],
    ['New pass revenue to TGSRTC', ...yearly(r.passIncr).map((x) => crSigned(x, 2)), crSigned(sum(r.passIncr), 2)],
    ['Implementation fee', ...yearly(r.implFee).map((x) => crSigned(x, 2)), crSigned(sum(r.implFee), 2)],
    ['Licence', ...yearly(r.licenceFee).map((x) => crSigned(x, 2)), crSigned(sum(r.licenceFee), 2)],
    ['Operator surplus / (deficit)', ...yearly(r.opNet).map((x) => crSigned(x, 2)), crSigned(sum(r.opNet), 2)],
    ['TGSRTC net', ...yearly(r.govNet).map((x) => crSigned(x, 2)), crSigned(sum(r.govNet), 2)],
  ])
  w(`Operator break-even month: ${breakEvenMonth(r.opCum) ?? 'not within 60'} · TGSRTC cumulative positive from month: ${breakEvenMonth(r.govCum) ?? 'not within 60'}`, '')
}
w(`Case B (core already built for another state), base: TGSRTC five-year net ${crSigned(sum(TG.B.base.govNet), 2)}; operator ${crSigned(sum(TG.B.base.opNet), 2)}.`, '')

w('## D. Contract price calculation', '', `Blended rate = team monthly cost ÷ (${teamHeads} people × 160 h) = ₹${inr(blendedRate)}/hour.`, '')
t(['Work package', 'Case A hours', 'Case B hours'], [...WBS.map((x) => [`${x.area}: ${x.item}`, inr(x.baseHours * x.complexity), inr(x.baseHours * x.complexity * x.reuseB)]), ['**Total**', `**${inr(PRICING.A.hours)}**`, `**${inr(PRICING.B.hours)}**`]])
t(['Price point', 'Case A', 'Case B'], [
  ['Direct cost (labour + non-labour)', cr(PRICING.A.directCr, 2), cr(PRICING.B.directCr, 2)],
  ['Floor (90% hours, 10% risk, 5% warranty, 15% margin)', cr(PRICING.A.floor.price, 2), cr(PRICING.B.floor.price, 2)],
  ['Minimum (15% risk, 5% warranty, 15% margin)', cr(PRICING.A.minimum.price, 2), cr(PRICING.B.minimum.price, 2)],
  ['Recommended (15% risk, 5% warranty, 25% margin)', cr(PRICING.A.recommended.price, 2), cr(PRICING.B.recommended.price, 2)],
  ['Upper (120% hours, 20% risk, 25% margin)', cr(PRICING.A.upper.price, 2), cr(PRICING.B.upper.price, 2)],
  ['Annual licence (fixed, ¼ shared core, +20%)', cr(licence().priceCr), cr(licence().priceCr)],
  ['Annual licence if Telangana alone', cr(licence(1).priceCr), cr(licence(1).priceCr)],
])
w(`Excluded: GST; QR validator hardware (up to ${cr(validatorCr)}, only if i-TIMS machines cannot scan QR — requires confirmation from TGSRTC). No per-bus fee in any form.`, '')

w('## E. Assumptions requiring confirmation from TGSRTC', '', ...Object.values(TA).filter((x) => x.confirm).map((x) => `- **${x.id}** ${x.label} — ${typeof x.value === 'number' ? x.value : x.value.join(' / ')} ${x.unit}. ${x.rationale}`), ...Object.values(E).filter((e) => e.verification !== 'verified').map((e) => `- **${e.id}** ${e.metric} — ${e.verification}${e.note ? `; ${e.note}` : ''}`), '')

w('## F. Sources', '', ...Object.values(TS).map((s) => `- ${link(s)}`), '')

w('## G. Validation results', '')
t(['Check', 'Result'], [
  ['Slide count', `${aud.slideCount} (title slide 1, closing slide 10)`],
  ['Text limits', `max ${Math.max(...aud.limits.map((l: { words: number }) => l.words))} explanatory words and ${Math.max(...aud.limits.map((l: { points: number }) => l.points))} main points on any slide (limits 45 / 5)`],
  ['Number traceability', `${aud.numbersScanned} numbers scanned on the slides; ${aud.unmatched.length} not traceable`],
  ['Independent recalculation', `worst relative difference ${val.worst.toExponential(1)} (6 runs × 5 series × 60 months)`],
  ['Audit failures', aud.fails.length ? aud.fails.join('; ') : 'none'],
])
w(...val.checks.map((c: { check: string; pass: boolean; detail: string }) => `- ${c.pass ? 'PASS' : 'FAIL'} — ${c.check}${c.detail ? ` (${c.detail})` : ''}`), '')

writeFileSync('docs/telangana-transport-proposal.md', L.join('\n') + '\n')
const slideSections = L.filter((x) => /^## Slide \d+ — /.test(x)).length
console.log(`✓ docs/telangana-transport-proposal.md — ${slideSections} slide sections`)
if (slideSections !== 10) process.exit(1)
