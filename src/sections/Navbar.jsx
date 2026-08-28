import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { softSpring } from '../lib/motion'
import { clinic, waLink } from '../lib/clinic'

const links = [
  { href: '#services', label: 'Treatments' },
  { href: '#pricing', label: 'Fees' },
  { href: '#team', label: 'Our dentists' },
  { href: '#visit', label: 'Visit us' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20))

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? 'bg-white/90 shadow-sm backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-deep-800 text-sm text-white">
              {clinic.name.charAt(0)}
            </span>
            {clinic.name}
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-600 transition-colors hover:text-deep-800"
              >
                {l.label}
              </a>
            ))}
            <motion.a
              href={waLink(`Assalam o Alaikum, I'd like to book an appointment at ${clinic.name}.`)}
              target="_blank"
              rel="noopener"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-11 items-center rounded-full bg-coral-500 px-6 text-sm font-semibold text-white"
            >
              Book on WhatsApp
            </motion.a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="relative block h-3 w-6">
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }}
                className="absolute inset-x-0 top-0 h-0.5 rounded bg-slate-900"
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }}
                className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-slate-900"
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={softSpring}
            className="overflow-hidden border-b border-slate-200 bg-white lg:hidden"
          >
            <div className="flex flex-col px-6 pb-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-slate-200 py-4 text-lg font-medium"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={waLink(`Assalam o Alaikum, I'd like to book an appointment.`)}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-coral-500 font-semibold text-white"
              >
                Book on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
