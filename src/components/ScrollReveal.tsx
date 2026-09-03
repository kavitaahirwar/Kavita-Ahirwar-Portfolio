import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealTag = 'div' | 'li' | 'article'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
  as?: RevealTag
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
  as = 'div',
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motion[as]

  if (reduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
