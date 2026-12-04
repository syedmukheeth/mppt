import { createContext, useContext } from 'react'

export type SlideMeta = {
  /** Footer label, e.g. "Q3 · Advertising revenue" */
  footer: string
  /** Footer source line */
  source: string
  page: number
  total: number
}

export const SlideMetaContext = createContext<SlideMeta>({ footer: '', source: '', page: 1, total: 12 })
export const useSlideMeta = () => useContext(SlideMetaContext)
