import type { Accent } from '../content/types'

/** Literal class strings so Tailwind v4 can see every utility statically. */
export const accentText: Record<Accent, string> = {
  forest: 'text-forest',
  brick: 'text-brick',
  slate: 'text-slate',
  ochre: 'text-ochre',
  sage: 'text-sage',
}

export const accentBg: Record<Accent, string> = {
  forest: 'bg-forest',
  brick: 'bg-brick',
  slate: 'bg-slate',
  ochre: 'bg-ochre',
  sage: 'bg-sage',
}

export const accentBorder: Record<Accent, string> = {
  forest: 'border-forest',
  brick: 'border-brick',
  slate: 'border-slate',
  ochre: 'border-ochre',
  sage: 'border-sage',
}

export const hex = {
  paper: '#F6F3EC',
  paper2: '#ECE7DC',
  rule: '#D9D2C3',
  ink: '#15211D',
  ink2: '#48544F',
  ink3: '#646D68',
  forest: '#1E4A3D',
  forestDeep: '#13291F',
  brick: '#B3432A',
  slate: '#5B6E7A',
  ochre: '#C49536',
  sage: '#8FA89A',
  sand: '#D8CFBD',
  onDarkAccent: '#D9B061',
} as const
