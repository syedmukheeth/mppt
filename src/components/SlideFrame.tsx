import type { ReactNode } from 'react'
import { formatSources, useSlideMeta } from '../deck/slideMeta'
import { useDeck } from '../deck/context'
import { Backdrop } from './Backdrop'
import { DraftMark } from './DraftMark'
import { Reveal } from './Reveal'
import { Rich } from './Rich'

type Props = {
  headline: string
  intro?: string
  children: ReactNode
  backdrop?: 'a' | 'b' | 'c'
  /** Narrow headline column for side-by-side layouts */
  headlineWidth?: number
}

/** Standard shell for content slides: eyebrow → headline (the answer) → body → footer. */
export function SlideFrame({ headline, intro, children, backdrop = 'a', headlineWidth = 1540 }: Props) {
  const meta = useSlideMeta()
  const { showDraft } = useDeck()
  const sourceLine = formatSources(meta.sources) || (showDraft ? 'Draft estimate — pending source documents' : '')
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[112px] pb-[60px] pt-[84px]">
      <Backdrop variant={backdrop} />
      <header className="relative">
        <Reveal y={12}>
          <div className="eyebrow flex items-center gap-4">
            {meta.sectionNum && (
              <>
                <span className="text-marigold">{meta.sectionNum}</span>
                <span className="h-px w-10 bg-line-strong" />
              </>
            )}
            <span className="text-mute">{meta.sectionTitle}</span>
            <DraftMark draft={meta.draft} className="ml-2" />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            className="mt-7 font-display text-h1 tracking-[-0.012em] text-paper text-balance"
            style={{ maxWidth: headlineWidth }}
          >
            <Rich text={headline} />
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[1240px] text-lead text-mute text-pretty">{intro}</p>
          </Reveal>
        )}
      </header>
      <main className="relative mt-12 min-h-0 flex-1">{children}</main>
      <footer className="relative mt-8 flex items-center justify-between gap-8 font-mono text-[14px] uppercase tracking-[0.14em] text-faint">
        <span className="shrink-0 whitespace-nowrap">Transit · Integrated Public Transport Platform</span>
        <span className="min-w-0 truncate normal-case tracking-[0.04em]">{sourceLine}</span>
        <span className="shrink-0 whitespace-nowrap tnum">
          {String(meta.page).padStart(2, '0')} / {String(meta.total).padStart(2, '0')}
        </span>
      </footer>
    </div>
  )
}
