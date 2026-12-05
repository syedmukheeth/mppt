import type { DeckSlide } from './types'
import { telanganaPresentation12 } from './telangana/presentation12'

export type { DeckSlide } from './types'

/**
 * Single authoritative 12-slide presentation for Government of Telangana & TGSRTC.
 */
export const slides: DeckSlide[] = telanganaPresentation12.map((s, idx) => ({
  ...s,
  sectionNum: String(idx + 1).padStart(2, '0'),
}))
