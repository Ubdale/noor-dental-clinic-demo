import { motion, useReducedMotion } from 'motion/react'
import { once, rise, stagger } from '../lib/motion'

/**
 * Scroll reveal wrapper. Children marked with <Reveal.Item> stagger in.
 * Collapses to a plain, static render when the visitor prefers reduced motion.
 */
export default function Reveal({ as = 'div', className, children, delay = 0 }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Tag
      className={className}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={once}
      transition={{ delayChildren: delay }}
    >
      {children}
    </Tag>
  )
}

function Item({ as = 'div', className, children }) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  const Tag = motion[as] ?? motion.div
  return (
    <Tag className={className} variants={rise}>
      {children}
    </Tag>
  )
}

Reveal.Item = Item
