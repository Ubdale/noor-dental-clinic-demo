export const spring = { type: 'spring', stiffness: 300, damping: 30 }
export const softSpring = { type: 'spring', stiffness: 180, damping: 26 }

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: spring },
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

/** Viewport config used for every scroll reveal on the page. */
export const once = { once: true, amount: 0.35 }
