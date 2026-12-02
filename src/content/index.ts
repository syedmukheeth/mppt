import type { Section, SectionId, SlideSpec } from './types'
import opening from './sections/00-opening'
import q01 from './sections/01-target-users'
import q02 from './sections/02-government-revenue'
import q03 from './sections/03-ad-revenue'
import q04 from './sections/04-scalability'
import q05 from './sections/05-four-states'
import q06 from './sections/06-revenue-model'
import q07 from './sections/07-government-benefits'
import q08 from './sections/08-development-cost'
import q09 from './sections/09-data-accuracy'
import q10 from './sections/10-implementation'
import closing from './sections/99-closing'
import { telanganaSections } from './telangana/sections'

/** Which deck to show: four-state (default) or the Telangana edition (?edition=tg, or EDITION=tg in scripts). */
export const edition: 'four-state' | 'tg' = (() => {
  const fromUrl = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('edition') : null
  const fromEnv = typeof process !== 'undefined' ? process.env?.EDITION : undefined
  return (fromUrl ?? fromEnv) === 'tg' ? 'tg' : 'four-state'
})()

/** Deck order. Reorder or insert sections here. */
export const sections: Section[] =
  edition === 'tg' ? telanganaSections : [opening, q01, q02, q03, q04, q05, q06, q07, q08, q09, q10, closing]

export type DeckSlide = SlideSpec & { section: SectionId; sectionNum: string; sectionTitle: string }

/** Flattened slide list. Question sections get an automatic divider slide first. */
export const slides: DeckSlide[] = sections.flatMap((sec) => {
  const divider: SlideSpec[] = sec.id.startsWith('q') && sec.divider !== false
    ? [{ kind: 'divider', id: `${sec.id}-divider`, num: sec.num, title: sec.title, question: sec.question }]
    : []
  return [...divider, ...sec.slides].map((s) => ({ ...s, section: sec.id, sectionNum: sec.num, sectionTitle: sec.title }))
})
