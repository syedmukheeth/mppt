import type { DeckSlide } from '../content'
import { Architecture, Timeline } from '../slides/Diagrams'
import { Audiences, Cards, Chart, Kpis, Process, Split, Summary, Table } from '../slides/Content'
import { Agenda, Closing, Cover, Divider, Statement } from '../slides/Opening'
import { SlideMetaContext } from './slideMeta'

function Layout({ s }: { s: DeckSlide }) {
  switch (s.kind) {
    case 'cover':
      return <Cover s={s} />
    case 'statement':
      return <Statement s={s} />
    case 'agenda':
      return <Agenda s={s} />
    case 'divider':
      return <Divider s={s} />
    case 'audiences':
      return <Audiences s={s} />
    case 'kpis':
      return <Kpis s={s} />
    case 'cards':
      return <Cards s={s} />
    case 'chart':
      return <Chart s={s} />
    case 'architecture':
      return <Architecture s={s} />
    case 'split':
      return <Split s={s} />
    case 'table':
      return <Table s={s} />
    case 'process':
      return <Process s={s} />
    case 'timeline':
      return <Timeline s={s} />
    case 'summary':
      return <Summary s={s} />
    case 'closing':
      return <Closing s={s} />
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
        sources: slide.sources,
        draft: slide.draft,
        legend: slide.legend,
      }}
    >
      <Layout s={slide} />
    </SlideMetaContext.Provider>
  )
}
