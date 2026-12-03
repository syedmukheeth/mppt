import type { ReactNode } from 'react'
import { formatSources, useSlideMeta } from '../deck/slideMeta'
import { useDeck } from '../deck/context'
import { Backdrop } from './Backdrop'
import { DraftMark } from './DraftMark'
import { Reveal } from './Reveal'
import { Rich } from './Rich'
import { CatLegend } from './CatTag'

type Props = {
  headline: string
  intro?: string
  children: ReactNode
  backdrop?: 'a' | 'b' | 'c'
  /** Narrow headline column for side-by-side layouts */
  headlineWidth?: number
  /** Smaller headline and spacing for data-heavy slides */
  dense?: boolean
}

/** Standard shell for content slides: eyebrow → headline (the answer) → body → footer. */
export function SlideFrame({ headline, intro, children, backdrop = 'a', headlineWidth = 1540, dense = false }: Props) {
  const meta = useSlideMeta()
  const { showDraft } = useDeck()
  const sourceLine = formatSources(meta.sources) || (showDraft ? 'Draft estimate — pending source documents' : '')
  return (
    <div className={`relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[112px] pb-[60px] ${dense ? 'pt-[64px]' : 'pt-[84px]'}`}>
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
            {meta.legend && (
              <span className="ml-auto normal-case tracking-normal">
                <CatLegend />
              </span>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            className={`${dense ? 'mt-5 text-h2' : 'mt-7 text-h1'} font-display tracking-[-0.012em] text-paper text-balance`}
            style={{ maxWidth: headlineWidth }}
          >
            <Rich text={headline} />
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12}>
            <p className={`${dense ? 'mt-4 text-[26px] leading-snug' : 'mt-6 text-lead'} max-w-[1400px] text-mute text-pretty`}>{intro}</p>
          </Reveal>
        )}
      </header>
      <main className={`relative ${dense ? 'mt-8' : 'mt-12'} min-h-0 flex-1`}>{children}</main>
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
