'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Seconds to wait before the reveal starts. */
  delay?: number
  as?: 'div' | 'li' | 'article' | 'figure'
}

/**
 * Fades and lifts its children into place the first time they scroll into view.
 * `data-reveal` lets the <noscript> fallback in the root layout undo the hidden state.
 */
export default function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Component = motion[as] as typeof motion.div

  return (
    <Component
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
