import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Reveal from '../components/Reveal'
import { softSpring } from '../lib/motion'

const faqs = [
  {
    q: 'Do I need an appointment?',
    a: 'Walk-ins are welcome but you may wait. A WhatsApp message an hour ahead almost always gets you a slot the same evening.',
  },
  {
    q: 'Do you take card payments?',
    a: 'Yes — debit, credit, and bank transfer. Treatment over Rs 30,000 can be split across visits at no extra cost.',
  },
  {
    q: 'Is there parking?',
    a: 'Street parking directly outside, and the clinic is on the ground floor with no stairs.',
  },
  {
    q: 'Do you treat children?',
    a: 'Yes. Dr. Hina sees children from age three. First visits are short and nothing is done without the child being comfortable.',
  },
  {
    q: 'What if I am in pain right now?',
    a: 'Message us and say it is urgent. We keep two emergency slots free every evening.',
  },
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  return (
    <div className="border-b border-slate-200">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-semibold">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={softSpring}
          className="shrink-0 text-2xl font-light text-deep-600"
          aria-hidden="true"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={softSpring}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-pretty leading-relaxed text-slate-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Faq() {
  return (
    <section id="pricing" className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Reveal.Item as="p" className="text-sm font-semibold uppercase tracking-widest text-deep-600">
            Questions
          </Reveal.Item>
          <Reveal.Item as="h2" className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            The things people ask before booking.
          </Reveal.Item>
          <Reveal.Item as="p" className="mt-5 text-pretty leading-relaxed text-slate-600">
            Anything else, just message. You will get a real answer from the clinic, not
            an automated reply.
          </Reveal.Item>
        </Reveal>

        <Reveal>
          <Reveal.Item>
            <div className="border-t border-slate-200">
              {faqs.map((f) => (
                <Item key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </Reveal.Item>
        </Reveal>
      </div>
    </section>
  )
}
