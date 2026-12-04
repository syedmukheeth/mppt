import type { IconName } from '../components/Icon'

export type Accent = 'marigold' | 'emerald' | 'teal' | 'sky' | 'rose'

export type Source = {
  doc: string
  page?: string | number
  note?: string
  label?: string
}

export type SpeakerNotes = {
  explain: string
  numbers: string
  matters: string
  transition: string
}

export type AgendaEntry = {
  num: string
  title: string
  description: string
}

export type AudienceCard = {
  icon: IconName
  name: string
  tagline: string
  accent: Accent
  features: string[]
  benefit: string
}

export type FinancialKpi = {
  value: string
  label: string
  sub: string
  tag: string
  accent: Accent
}

export type RevenueChannel = {
  num: string
  title: string
  icon: IconName
  accent: Accent
  description: string
  whoPays: string
  howEarned: string
  visualTag: string
}

export type ScenarioCard = {
  key: 'conservative' | 'moderate' | 'aggressive'
  label: string
  annualCr: string
  revenuePerTicket: string
  dailyLakh: string
  monthlyText: string
  accent: Accent
  featured?: boolean
  tgsrtcShareRange: string
}

export type SensitivityRow = {
  adoptionLabel: string
  sessionsLakh: string
  conservativeCr: number
  moderateCr: number
  aggressiveCr: number
  isBaseline?: boolean
}

export type TimelineStage = {
  days: string
  title: string
  accent: Accent
  items: string[]
}

export type SlideSpec =
  | {
      kind: 'tg-cover'
      id: string
      sectionTitle: string
      title: string
      subtitle: string
      supportingTitle: string
      description: string
      image: string
      meta: { label: string; lines: string[] }[]
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-agenda'
      id: string
      sectionTitle: string
      headline: string
      support: string
      items: AgendaEntry[]
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-audiences'
      id: string
      sectionTitle: string
      headline: string
      audiences: AudienceCard[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-financial-opportunity'
      id: string
      sectionTitle: string
      headline: string
      intro: string
      kpis: FinancialKpi[]
      flowSteps: { label: string; sub: string; accent: Accent }[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-baseline'
      id: string
      sectionTitle: string
      headline: string
      support: string
      dominantStat: { value: string; unit: string; label: string; sub: string }
      stats: { value: string; label: string; sub: string; accent: Accent; icon: IconName }[]
      image: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-before-after'
      id: string
      sectionTitle: string
      headline: string
      intro: string
      challenges: { title: string; detail: string; icon: IconName }[]
      solutions: { title: string; detail: string; icon: IconName }[]
      image: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-how-it-works'
      id: string
      sectionTitle: string
      headline: string
      steps: { num: string; title: string; detail: string; icon: IconName }[]
      itimsNote: string
      nonSmartphoneNote: string
      image: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-mahalakshmi'
      id: string
      sectionTitle: string
      headline: string
      stats: { value: string; label: string; sub: string; accent: Accent }[]
      processSteps: string[]
      benefits: string[]
      safeguardNote: string
      image: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-ad-funnel'
      id: string
      sectionTitle: string
      headline: string
      businessModel: string
      funnelSteps: { value: string; label: string; sub: string; accent: Accent; widthPct: number }[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-revenue-channels'
      id: string
      sectionTitle: string
      headline: string
      whatsappBanner: string
      channels: RevenueChannel[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-revenue-projections'
      id: string
      sectionTitle: string
      headline: string
      formula: string
      scenarios: ScenarioCard[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-adoption-growth'
      id: string
      sectionTitle: string
      headline: string
      support: string
      rows: SensitivityRow[]
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-revenue-share'
      id: string
      sectionTitle: string
      headline: string
      arrangementBadge: string
      scenarios: ScenarioCard[]
      exampleSplit: {
        scenarioLabel: string
        totalCr: number
        tgsrtcCr: number
        tgsrtcPct: number
        partnerCr: number
        partnerPct: number
        disclaimer: string
      }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-gov-savings'
      id: string
      sectionTitle: string
      headline: string
      allocationBaseCr: number
      subsidyBars: { pctLabel: string; savingsCr: number; highlighted?: boolean }[]
      paperSaving: { range: string; label: string; detail: string }
      fareImprovement: { range: string; label: string; detail: string }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-investment'
      id: string
      sectionTitle: string
      headline: string
      heroZero: { value: string; label: string; sub: string }
      phase1: { title: string; budget: string; funding: string; items: string[]; note: string }
      phase2: { title: string; budget: string; funding: string; items: string[]; note: string }
      responsibilities: { tgsrtc: string[]; partner: string[] }
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-pilot-60'
      id: string
      sectionTitle: string
      headline: string
      indicators: { value: string; label: string; sub: string; accent: Accent }[]
      stages: TimelineStage[]
      successIndicators: string[]
      locationsNote: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-scale-monitoring'
      id: string
      sectionTitle: string
      headline: string
      phases: string[]
      cities: { name: string; x: number; y: number; primary?: boolean }[]
      coverage: string
      multiStateScale: { title: string; states: string[]; detail: string }
      dashboardMetrics: { label: string; value: string; sub: string; accent: Accent }[]
      securityNote: string
      image: string
      footnote: string
      notes: SpeakerNotes
    }
  | {
      kind: 'tg-closing'
      id: string
      sectionTitle: string
      headline: string
      highlights: { value: string; label: string; accent: Accent }[]
      approvalTitle: string
      approvalRequest: string
      supportStatement: string
      brand: { name: string; tagline: string; preparedFor: string }
      image: string
      notes: SpeakerNotes
    }

export type SlideKind = SlideSpec['kind']
export type DeckSlide = SlideSpec & { sectionNum: string }

export type SectionId = 'opening' | 'q01' | 'q02' | 'q03' | 'q04' | 'q05' | 'q06' | 'q07' | 'q08' | 'q09' | 'q10' | 'closing'
