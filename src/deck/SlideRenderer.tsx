import type { DeckSlide } from '../content'
import {
  TgAdFunnel,
  TgAdoptionGrowth,
  TgFinancialOpportunity,
  TgGovSavings,
  TgRevenueChannels,
  TgRevenueProjections,
  TgRevenueShare,
} from '../slides/TelanganaFinancials'
import { TgInvestment, TgPilot60 } from '../slides/TelanganaImplementation'
import { TgAgenda, TgAudiences, TgClosing, TgCover } from '../slides/TelanganaOpening'
import { TgBaseline, TgBeforeAfter, TgHowItWorks, TgMahalakshmi, TgScaleMonitoring } from '../slides/TelanganaOperations'
import { SlideMetaContext } from './slideMeta'

function Layout({ s }: { s: DeckSlide }) {
  switch (s.kind) {
    case 'tg-cover':
      return <TgCover s={s} />
    case 'tg-agenda':
      return <TgAgenda s={s} />
    case 'tg-audiences':
      return <TgAudiences s={s} />
    case 'tg-financial-opportunity':
      return <TgFinancialOpportunity s={s} />
    case 'tg-baseline':
      return <TgBaseline s={s} />
    case 'tg-before-after':
      return <TgBeforeAfter s={s} />
    case 'tg-how-it-works':
      return <TgHowItWorks s={s} />
    case 'tg-mahalakshmi':
      return <TgMahalakshmi s={s} />
    case 'tg-ad-funnel':
      return <TgAdFunnel s={s} />
    case 'tg-revenue-channels':
      return <TgRevenueChannels s={s} />
    case 'tg-revenue-projections':
      return <TgRevenueProjections s={s} />
    case 'tg-adoption-growth':
      return <TgAdoptionGrowth s={s} />
    case 'tg-revenue-share':
      return <TgRevenueShare s={s} />
    case 'tg-gov-savings':
      return <TgGovSavings s={s} />
    case 'tg-investment':
      return <TgInvestment s={s} />
    case 'tg-pilot-60':
      return <TgPilot60 s={s} />
    case 'tg-scale-monitoring':
      return <TgScaleMonitoring s={s} />
    case 'tg-closing':
      return <TgClosing s={s} />
  }
}

/** Renders one slide on the 1920x1080 canvas with its section/page meta. */
export function SlideRenderer({ slide, page, total }: { slide: DeckSlide; page: number; total: number }) {
  return (
    <SlideMetaContext.Provider
      value={{
        sectionNum: slide.sectionNum,
        sectionTitle: slide.sectionTitle,
        page,
        total,
      }}
    >
      <Layout s={slide} />
    </SlideMetaContext.Provider>
  )
}
