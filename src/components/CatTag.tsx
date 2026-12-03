import type { Category } from '../content/types'

/** The four evidence categories shown on government-facing slides. */
export const CATEGORIES: { key: Category; label: string; className: string }[] = [
  { key: 'fact', label: 'Verified fact', className: 'border-teal/60 text-teal' },
  { key: 'estimate', label: 'Estimate', className: 'border-sky/60 text-sky' },
  { key: 'proposal', label: 'Proposal', className: 'border-marigold/60 text-marigold' },
  { key: 'confirm', label: 'Confirm with TGSRTC', className: 'border-rose/60 text-rose' },
]
const byKey = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]))

/** Small pill marking a row, card or figure with its evidence category. Always visible (also in print). */
export function CatTag({ cat, className = '' }: { cat?: Category; className?: string }) {
  if (!cat) return null
  const c = byKey[cat]
  return (
    <span className={`ml-3 inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-[2px] align-middle font-mono text-[12px] uppercase tracking-[0.08em] ${c.className} ${className}`}>
      {c.label}
    </span>
  )
}

/** Legend of the four categories, shown at the top right of content slides that use tags. */
export function CatLegend() {
  return (
    <div className="flex items-center gap-2">
      {CATEGORIES.map((c) => (
        <span key={c.key} className={`inline-flex items-center rounded-full border px-2.5 py-[2px] font-mono text-[12px] uppercase tracking-[0.08em] ${c.className}`}>
          {c.label}
        </span>
      ))}
    </div>
  )
}
