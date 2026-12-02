/**
 * Content audit — lists everything in the deck that is not yet traceable to a source document.
 *
 *   npm run audit:content            report only (exit 0)
 *   npm run audit:content -- --strict exit 1 if anything is still draft (use before shipping)
 */
import { slides } from '../src/content'
import { ASSUMPTIONS } from '../src/content/model'

const strict = process.argv.includes('--strict')

type Hit = { slide: number; id: string; what: string }
const drafts: Hit[] = []

const describe = (o: Record<string, unknown>) =>
  String(o.title ?? o.label ?? o.name ?? o.value ?? (Array.isArray(o.cells) ? o.cells[0] : '') ?? o.kind ?? '')

function walk(node: unknown, slide: number, id: string) {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, slide, id))
  if (!node || typeof node !== 'object') return
  const o = node as Record<string, unknown>
  if (o.draft === true) drafts.push({ slide, id, what: o === slides[slide - 1] ? '(whole slide)' : describe(o) })
  for (const v of Object.values(o)) walk(v, slide, id)
}
slides.forEach((s, i) => walk(s, i + 1, s.id))

const unsourced = slides
  .map((s, i) => ({ n: i + 1, s }))
  .filter(({ s }) => !['cover', 'agenda', 'divider', 'closing'].includes(s.kind) && !s.sources?.length)

const draftAssumptions = Object.entries(ASSUMPTIONS).filter(([, a]) => a.draft)

const line = (t = '') => console.log(t)
line(`\nTransit deck — content audit (${slides.length} slides)\n`)

line(`Model assumptions still draft: ${draftAssumptions.length}/${Object.keys(ASSUMPTIONS).length}`)
for (const [k, a] of draftAssumptions) line(`  · ${k.padEnd(26)} ${String(a.value).padStart(8)} ${a.unit.padEnd(8)} ${a.label}`)

line(`\nDraft figures on slides: ${drafts.length}`)
const bySlide = new Map<string, Hit[]>()
for (const d of drafts) bySlide.set(`${String(d.slide).padStart(2, '0')} ${d.id}`, [...(bySlide.get(`${String(d.slide).padStart(2, '0')} ${d.id}`) ?? []), d])
for (const [k, hits] of bySlide) line(`  · ${k.padEnd(28)} ${hits.map((h) => h.what).filter(Boolean).slice(0, 4).join(' | ')}${hits.length > 4 ? ` (+${hits.length - 4})` : ''}`)

line(`\nContent slides without a source citation: ${unsourced.length}`)
line(`  ${unsourced.map(({ n, s }) => `${n}:${s.id}`).join('  ')}`)

const clean = drafts.length === 0 && draftAssumptions.length === 0
line(clean ? '\n✓ Every figure is traceable to a source document.\n' : '\n→ Replace drafts from docs/source/ (see .claude/skills/ingest-source-docs).\n')
if (strict && !clean) process.exit(1)
