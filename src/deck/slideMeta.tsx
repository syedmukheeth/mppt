import { createContext, useContext } from 'react'
import type { Source } from '../content/types'

export type SlideMeta = {
  sectionNum: string
  sectionTitle: string
  page: number
  total: number
  sources?: Source[]
  draft?: boolean
  legend?: boolean
}

export const SlideMetaContext = createContext<SlideMeta>({ sectionNum: '', sectionTitle: '', page: 1, total: 1 })
export const useSlideMeta = () => useContext(SlideMetaContext)

export const formatSources = (sources?: Source[]) =>
  sources?.length
    ? 'Source: ' +
      sources.map((s) => `${s.label ?? s.doc.replace(/^docs\/(source|brief)\//, '')}${s.page ? ` p.${s.page}` : ''}`).join(' · ')
    : ''
