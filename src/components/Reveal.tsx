import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { useIsStatic } from '../deck/context'

const EASE = [0.16, 1, 0.3, 1] as const

type Props = {
  children: ReactNode
  /** Seconds. Use step * 0.06 for staggered lists. */
  delay?: number
  y?: number
  className?: string
  style?: CSSProperties
  as?: 'div' | 'li' | 'span'
}

/** Enter: fade + 12px rise, 0.4s. Renders the final state in print / thumbnail mode. */
export function Reveal({ children, delay = 0, y = 12, className, style, as = 'div' }: Props) {
  const isStatic = useIsStatic()
  if (isStatic) {
    const Tag = as
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }
  const M = as === 'li' ? motion.li : as === 'span' ? motion.span : motion.div
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 + delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

/** Bars grow from their axis. Final state in print / thumbnail mode. */
export function Grow({
  children,
  delay = 0,
  axis = 'x',
  className,
  style,
}: {
  children?: ReactNode
  delay?: number
  axis?: 'x' | 'y'
  className?: string
  style?: CSSProperties
}) {
  const isStatic = useIsStatic()
  if (isStatic)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  return (
    <motion.div
      className={className}
      style={{ ...style, transformOrigin: axis === 'x' ? 'left center' : 'center bottom' }}
      initial={axis === 'x' ? { scaleX: 0 } : { scaleY: 0 }}
      animate={axis === 'x' ? { scaleX: 1 } : { scaleY: 1 }}
      transition={{ duration: 0.6, delay: 0.2 + delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
