/**
 * Slide content schema.
 *
 * Content lives in src/content/sections/*.ts and is pure data — layouts in src/slides/
 * render it. To change what the deck SAYS, edit content. To change how it LOOKS, edit
 * slides/components. Never hardcode copy inside a layout component.
 *
 * Traceability rule: every figure either carries a `source` (from docs/source/) or is
 * marked `draft: true`. `npm run audit:content` lists everything still in draft.
 */
import type { IconName } from '../components/Icon'

export type Accent = 'marigold' | 'teal' | 'sky' | 'rose'

/** Citation back to a document in docs/source/. */
export type Source = { doc: string; page?: string | number; note?: string; /** Short human label for the slide footer (used instead of doc when set) */ label?: string }

/** Evidence category shown as a visible tag (Telangana edition): verified fact, estimate, proposal, requires TGSRTC confirmation. */
export type Category = 'fact' | 'estimate' | 'proposal' | 'confirm'

export type Traceable = {
  cat?: Category
  /** true = not yet confirmed by a source document. Rendered with a DRAFT mark in review mode. */
  draft?: boolean
  source?: Source
}

export type Metric = Traceable & {
  /** Display value, e.g. "₹105 Cr", "4.2M", "99.9%" */
  value: string
  label: string
  sub?: string
  accent?: Accent
  /** Optional animated count-up: numeric target + prefix/suffix/decimals */
  count?: { to: number; prefix?: string; suffix?: string; decimals?: number }
}

export type Card = Traceable & {
  icon?: IconName
  title: string
  body?: string
  bullets?: string[]
  /** Big figure at the bottom of the card, e.g. "₹4–6 Cr" */
  value?: string
  valueLabel?: string
  tag?: string
  accent?: Accent
}

export type Audience = Traceable & {
  icon: IconName
  name: string
  tagline: string
  features: string[]
  benefit: string
  accent: Accent
}

export type ChartSpec =
  | (Traceable & {
      type: 'stacked-bar'
      unit: string
      categories: string[]
      series: { name: string; accent: Accent; values: number[] }[]
    })
  | (Traceable & {
      type: 'range'
      unit: string
      /** conservative / base / optimistic per row */
      rows: { label: string; low: number; base: number; high: number; note?: string }[]
    })
  | (Traceable & {
      type: 'donut'
      unit: string
      centerLabel: string
      slices: { name: string; value: number; accent: Accent | 'faint' | 'mute' }[]
    })
  | (Traceable & {
      type: 'bars'
      unit: string
      rows: { label: string; value: number; accent?: Accent; note?: string }[]
    })

export type SectionId =
  | 'opening'
  | 'q01'
  | 'q02'
  | 'q03'
  | 'q04'
  | 'q05'
  | 'q06'
  | 'q07'
  | 'q08'
  | 'q09'
  | 'q10'
  | 'closing'

type Base = {
  id: string
  /** Set automatically from the section file — do not set by hand. */
  section?: SectionId
  /** Speaker notes (press N while presenting). Put detail here, not on the slide. */
  notes?: string
  /** Sources for the slide as a whole (shown in the footer). */
  sources?: Source[]
  /** Whole slide is unverified. */
  draft?: boolean
  /** Show the four-category evidence legend in the slide header. */
  legend?: boolean
}

/** Headlines support *emphasis* — wrapped text renders in italic marigold serif. */
export type SlideSpec =
  | (Base & {
      kind: 'cover'
      eyebrow: string
      title: string
      titleAccent: string
      subtitle: string
      meta: { label: string; value: string }[]
    })
  | (Base & { kind: 'statement'; eyebrow: string; metric: Metric; statement: string; support?: string })
  | (Base & { kind: 'agenda'; headline: string })
  | (Base & { kind: 'divider'; num: string; title: string; question: string })
  | (Base & { kind: 'audiences'; headline: string; intro?: string; audiences: Audience[] })
  | (Base & { kind: 'kpis'; headline: string; intro?: string; metrics: Metric[]; footnote?: string })
  | (Base & { kind: 'cards'; headline: string; intro?: string; cards: Card[]; columns?: 2 | 3 | 4 | 5 })
  | (Base & {
      kind: 'chart'
      headline: string
      intro?: string
      chart: ChartSpec
      takeaways: Metric[]
      footnote?: string
    })
  | (Base & {
      kind: 'architecture'
      headline: string
      layers: { name: string; caption: string; items: string[]; accent: Accent }[]
      side: Metric[]
    })
  | (Base & {
      kind: 'split'
      headline: string
      intro?: string
      left: { title: string; share: number; caption: string; items: string[] }
      right: { title: string; share: number; caption: string; items: string[] }
    })
  | (Base & {
      kind: 'table'
      headline: string
      intro?: string
      columns: string[]
      /** Relative column widths, e.g. [1.2, 2, 2, 1] */
      widths?: number[]
      rows: (Traceable & { cells: string[]; highlight?: boolean })[]
      footnote?: string
      /** Smaller headline and tighter rows for data-heavy slides; category tags get their own column */
      dense?: boolean
    })
  | (Base & {
      kind: 'process'
      headline: string
      intro?: string
      steps: { icon: IconName; title: string; body: string }[]
      metrics?: Metric[]
    })
  | (Base & {
      kind: 'timeline'
      headline: string
      months: number
      phases: (Traceable & {
        name: string
        start: number
        end: number
        detail: string
        cost?: string
        accent: Accent
      })[]
      milestones: { at: number; label: string }[]
      footnote?: string
    })
  | (Base & {
      kind: 'summary'
      headline: string
      rows: (Traceable & { num: string; topic: string; answer: string; metric: string })[]
    })
  | (Base & {
      kind: 'closing'
      eyebrow: string
      headline: string
      asks: (Traceable & { title: string; detail: string })[]
      contact: { label: string; value: string }[]
    })

export type SlideKind = SlideSpec['kind']

export type Section = {
  id: SectionId
  num: string
  title: string
  /** The client's question, shortened only if it would not fit — keep intent. */
  question: string
  slides: SlideSpec[]
  /** false = no automatic divider slide (fixed-length decks such as the 10-slide Telangana edition) */
  divider?: boolean
}
