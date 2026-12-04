/**
 * Writes the speaker notes for the 12-slide deck:
 *   docs/telangana-speaker-notes.md  (presenter script)
 *   exports/notes-12.json            (embedded in the PPTX by scripts/export-pptx.py)
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { slides } from '../src/content'

const titleOf = (s: (typeof slides)[number]) => ('headline' in s ? s.headline : `${s.title}: ${s.line}`)

const lines: string[] = [
  '# Transit: Government of Telangana and TGSRTC presentation',
  `## Speaker notes (${slides.length} slides, about 15 to 20 minutes)`,
  '',
  'Audience: the Hon’ble Transport Minister of Telangana, the TGSRTC Managing Director, and Transport and Finance Department officials.',
  '',
  'Generated from `src/content/telangana/presentation12.ts` by `npm run export:notes`. Do not edit by hand.',
  '',
  '---',
  '',
]

slides.forEach((s, i) => {
  const num = String(i + 1).padStart(2, '0')
  lines.push(`### Slide ${num}. ${s.footer}: ${titleOf(s)}`)
  lines.push('')
  lines.push(`- **What to explain:** ${s.notes.explain}`)
  lines.push(`- **How to explain the numbers:** ${s.notes.numbers}`)
  lines.push(`- **Why it matters to the government:** ${s.notes.matters}`)
  lines.push(`- **Transition to the next slide:** ${s.notes.transition}`)
  lines.push('')
})

mkdirSync(resolve('docs'), { recursive: true })
const out = resolve('docs', 'telangana-speaker-notes.md')
writeFileSync(out, lines.join('\n'), 'utf8')

mkdirSync(resolve('exports'), { recursive: true })
const notesJson = slides.map((s, i) => ({ slide: i + 1, footer: s.footer, headline: titleOf(s), notes: s.notes }))
writeFileSync(resolve('exports', 'notes-12.json'), JSON.stringify(notesJson, null, 2), 'utf8')
console.log(`✓ Speaker notes written: ${out} (${slides.length} slides)`)
