import type { DeckSlide } from './types'
import { telanganaPresentation18 } from './telangana/presentation18'

export type { DeckSlide } from './types'

/**
 * Single authoritative 18-slide presentation for Government of Telangana & TGSRTC.
 */
export const slides: DeckSlide[] = telanganaPresentation18.map((s, idx) => ({
  ...s,
  sectionNum: String(idx + 1).padStart(2, '0'),
}))
