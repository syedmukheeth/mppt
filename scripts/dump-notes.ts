/** Write exports/slide-notes.json (id, title, notes per slide) for scripts/export-pptx.py. */
import { mkdirSync, writeFileSync } from 'node:fs'
import { slides } from '../src/content'

const title = (s: (typeof slides)[number]) =>
  ('headline' in s ? s.headline : s.kind === 'cover' ? `${s.title} — ${s.titleAccent}` : s.kind === 'divider' ? `${s.num} · ${s.title}` : s.kind === 'statement' ? s.statement : (s as { id: string }).id).replace(/\*/g, '')

mkdirSync('exports', { recursive: true })
writeFileSync(
  'exports/slide-notes.json',
  JSON.stringify(
    slides.map((s) => ({
      id: s.id,
      title: title(s),
      notes: [s.notes ?? (s.kind === 'divider' ? s.question : ''), s.sources?.length ? `Sources: ${s.sources.map((x) => `${x.label ?? x.doc} — ${x.doc}`).join('; ')}` : '']
        .filter(Boolean)
        .join('\n\n'),
    })),
    null,
    1,
  ),
)
console.log(`✓ exports/slide-notes.json (${slides.length} slides)`)
