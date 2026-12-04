import type { IconName } from '../components/Icon'

/** Ivory and Forest data colours. Brick is the single highlight per slide. */
export type Accent = 'forest' | 'brick' | 'slate' | 'ochre' | 'sage'

/** The client's ten questions (docs/brief/client-questions.md), in Telangana wording. */
export type QuestionId = 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Q5' | 'Q6' | 'Q7' | 'Q8' | 'Q9' | 'Q10'

export type SpeakerNotes = {
  explain: string
  numbers: string
  matters: string
  transition: string
}

type Base = {
  id: string
  /** Footer label, e.g. "Q3 · Advertising revenue" */
  footer: string
  /** Questions this slide answers (footer and the slide 2 table) */
  answers: QuestionId[]
  /** Footer source line */
  source: string
  notes: SpeakerNotes
}

export type RiderGroup = 'children' | 'students' | 'adults' | 'women'

/** What a phone screen shows. Route numbers and names are illustrative product copy, not model figures. */
export type PhoneScreen =
  | { kind: 'mahalakshmi'; titleTe: string; title: string; route: string; fromTo: string; fareLabel: string }
  | { kind: 'pass'; titleTe: string; title: string; route: string; fromTo: string; validity: string }
  | { kind: 'ticket'; titleTe: string; title: string; route: string; fromTo: string; fareLabel: string }
  | { kind: 'whatsapp'; titleTe: string; title: string; request: string; reply: string; fareLabel: string }

export type Rider = {
  group: RiderGroup
  name: string
  benefit: string
  screen: PhoneScreen
}

export type CityPoint = { name: string; lat: number; lon: number; phase: 1 | 2 }

export type SlideSpec =
  | (Base & {
      kind: 'tg-cover'
      title: string
      line: string
      facts: { value: string; unit?: string; label: string; highlight?: boolean }[]
      meta: string[]
      image: string
      imageAlt: string
      imageCredit: string
    })
  | (Base & {
      kind: 'tg-agenda'
      headline: string
      columns: [string, string, string]
      /** `slides` is filled from every slide's `answers`, so the table cannot drift from the deck. */
      rows: { q: QuestionId; question: string; slides: number[] }[]
      note: string
    })
  | (Base & {
      kind: 'tg-audiences'
      headline: string
      riders: Rider[]
      note: string
    })
  | (Base & {
      kind: 'tg-financial-position'
      headline: string
      bars: { label: string; value: string; numeric: number; note: string }[]
      gap: { label: string; value: string; note: string }
      axisMax: number
      axisStep: number
      axisLabel: string
      side: { title: string; lines: string[]; pointer: string }
    })
  | (Base & {
      kind: 'tg-ad-funnel'
      headline: string
      steps: { value: string; unit: string; label: string; widthPct: number; operator?: string; highlight?: boolean }[]
      scaleNote: string
      adSlot: { sponsor: string; offer: string; place: string }
      allowed: string
      notAllowed: string
      policyNote: string
    })
  | (Base & {
      kind: 'tg-revenue-projections'
      headline: string
      columns: { key: string; yieldLabel: string; scenario: string; annualCr: number; annualText: string; tag: string; highlight?: boolean }[]
      yMax: number
      yStep: number
      yLabel: string
      xLabel: string
      formula: string
      sideTitle: string
      points: string[]
    })
  | (Base & {
      kind: 'tg-revenue-channels'
      headline: string
      columns: [string, string, string, string]
      rows: { channel: string; icon: IconName; payer: string; measure: string; status: string; unconfirmed?: boolean }[]
      note: string
    })
  | (Base & {
      kind: 'tg-gov-benefits'
      headline: string
      steps: { label: string; sub: string; low: number; high: number; unconfirmed?: boolean }[]
      total: { label: string; low: number; high: number }
      yMax: number
      yStep: number
      yLabel: string
      legend: string
      termsLabel: string
      terms: string[]
      sensitivity: {
        tag: string
        title: string
        base: string
        bars: { label: string; value: number; text: string }[]
        never: string
      }
    })
  | (Base & {
      kind: 'tg-csr-investment'
      headline: string
      bars: {
        label: string
        total: string
        unit: string
        min: number
        max: number
        parts: { label: string; range: string; max: number }[]
      }[]
      unconfirmed: { label: string; items: string[]; status: string }
      govCapital: { value: string; label: string; condition: string }
      barNote: string
      csrNote: string
    })
  | (Base & {
      kind: 'tg-pilot-60'
      headline: string
      days: number
      phases: { start: number; end: number; title: string; detail: string }[]
      gates: { day: number; label: string; body: string }[]
      scope: string
      matrixTitle: string
      matrix: { columns: [string, string, string]; rows: { item: string; cells: [string, string, string] }[] }
    })
  | (Base & {
      kind: 'tg-scale-monitoring'
      headline: string
      cities: CityPoint[]
      phases: { name: string; tone: 'forest' | 'slate' | 'sage' }[]
      annotations: { value: string; label: string }[]
      flow: { title: string; line: string; icon: IconName }[]
      dashboard: { title: string; subtitle: string; columns: string[]; rows: string[][]; emptyNote: string }
      note: string
    })
  | (Base & {
      kind: 'tg-closing'
      headline: string
      steps: { title: string; line: string }[]
      providesLabel: string
      provides: string[]
      decisionLabel: string
      decision: string
      condition: string
      contact: string[]
    })

export type SlideKind = SlideSpec['kind']
export type DeckSlide = SlideSpec
