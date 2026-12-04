import type { ReactNode } from 'react'
import { useSlideMeta } from '../deck/slideMeta'
import { Reveal } from './Reveal'
import { Rich } from './Rich'

/**
 * Standard 1920x1080 frame (HANDOVER.md section 8).
 * Grid: 96px side margins, 72px top, 56px bottom, 12 columns with 32px gutters.
 * Headline top left, max 9 columns (1288px). One-line mono footer:
 * question tag (left), source (middle), page (right). No eyebrow, no badges.
 */
export const GRID = { col: (1920 - 192 - 11 * 32) / 12, gutter: 32 }
export const cols = (n: number) => Math.round(n * GRID.col + (n - 1) * GRID.gutter)

type Props = {
  headline: string
  lead?: string
  children: ReactNode
  headlineCols?: number
}

export function SlideFrame({ headline, lead, children, headlineCols = 9 }: Props) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-paper px-[96px] pb-[56px] pt-[72px] text-ink">
      <header className="shrink-0">
        <Reveal>
          <h2
            className="font-display text-headline font-medium tracking-[-0.01em] text-ink text-balance"
            style={{ maxWidth: cols(headlineCols) }}
          >
            <Rich text={headline} />
          </h2>
        </Reveal>
        {lead && (
          <Reveal delay={0.06}>
            <p className="mt-5 text-lead text-ink-2 text-pretty" style={{ maxWidth: cols(9) }}>
              {lead}
            </p>
          </Reveal>
        )}
      </header>

      <main className="relative mt-12 min-h-0 flex-1">{children}</main>

      <SlideFooter />
    </div>
  )
}

export function SlideFooter({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  const meta = useSlideMeta()
  const tone = onDark ? 'text-paper/70 border-paper/20' : 'text-ink-3 border-rule'
  return (
    <footer
      className={`relative mt-8 flex shrink-0 items-baseline gap-8 border-t pt-4 font-mono text-[14px] leading-none ${tone} ${className}`}
    >
      <span className="shrink-0 uppercase tracking-[0.06em]">{meta.footer}</span>
      <span className="min-w-0 flex-1 truncate text-center" title={meta.source}>
        {meta.source}
      </span>
      <span className="shrink-0 tnum tracking-[0.06em]">
        {String(meta.page).padStart(2, '0')} / {String(meta.total).padStart(2, '0')}
      </span>
    </footer>
  )
}

/** Big number block: hairline above, number, unit, one-line label. Max 3 per slide. */
export function BigNumber({
  value,
  unit,
  label,
  size = 72,
  highlight = false,
}: {
  value: string
  unit?: string
  label: string
  size?: number
  highlight?: boolean
}) {
  return (
    <div className="border-t border-rule pt-4">
      <div className="flex items-baseline gap-3">
        <span className={`font-light leading-none tnum ${highlight ? 'text-brick' : 'text-ink'}`} style={{ fontSize: size }}>
          {value}
        </span>
        {unit && <span className="font-mono text-[24px] text-ink-3">{unit}</span>}
      </div>
      <div className="mt-2 text-small text-ink-2">{label}</div>
    </div>
  )
}
