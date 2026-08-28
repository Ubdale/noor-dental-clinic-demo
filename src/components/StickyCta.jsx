import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { softSpring } from '../lib/motion'
import { clinic, waLink } from '../lib/clinic'

const BOOK_MESSAGE = `Assalam o Alaikum, I would like to book an appointment at ${clinic.name}.`

/** Mobile-only booking bar. Appears once the hero CTA has scrolled out of view. */
export default function StickyCta() {
  const [show, setShow] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 700))

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={softSpring}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden"
        >
          <a
            href={waLink(BOOK_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="flex h-12 items-center justify-center rounded-full bg-coral-500 font-semibold text-white"
          >
            Book on WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
