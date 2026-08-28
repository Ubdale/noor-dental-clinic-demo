import { motion, useReducedMotion } from 'motion/react'
import Reveal from '../components/Reveal'
import { clinic, waLink } from '../lib/clinic'

const BOOK_MESSAGE = `Assalam o Alaikum, I would like to book an appointment at ${clinic.name}.`

export default function Visit() {
  const reduce = useReducedMotion()

  return (
    <section id="visit" className="bg-deep-900 px-6 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal.Item as="h2" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Come and see us in Clifton.
            </Reveal.Item>
            <Reveal.Item as="p" className="mt-5 max-w-prose text-pretty leading-relaxed text-deep-100">
              Ground floor, no stairs, street parking outside. Message before you leave
              and we will hold a slot for you.
            </Reveal.Item>

            <Reveal.Item as="div" className="mt-10 flex flex-wrap gap-3">
              <motion.a
                href={waLink(BOOK_MESSAGE)}
                target="_blank"
                rel="noopener"
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="inline-flex h-12 items-center rounded-full bg-coral-500 px-7 text-sm font-semibold"
              >
                Book on WhatsApp
              </motion.a>
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center rounded-full border border-deep-600 px-7 text-sm font-semibold"
              >
                Open in Maps
              </a>
            </Reveal.Item>

            <Reveal.Item as="div" className="mt-10 space-y-1 text-sm text-deep-100">
              <p>{clinic.address}</p>
              <p>
                <a href={`tel:+${clinic.whatsapp}`} className="hover:text-white">
                  {clinic.phoneDisplay}
                </a>
                {' · '}
                <a href={`mailto:${clinic.email}`} className="hover:text-white">
                  {clinic.email}
                </a>
              </p>
            </Reveal.Item>
          </div>

          <Reveal.Item as="div">
            <div className="rounded-2xl bg-white/5 p-7 ring-1 ring-deep-600">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-deep-100">
                Opening hours
              </h3>
              <dl className="mt-6 space-y-4">
                {clinic.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex justify-between gap-6 border-b border-deep-600 pb-4 last:border-0 last:pb-0"
                  >
                    <dt className="text-deep-100">{h.days}</dt>
                    <dd className="text-right font-semibold">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal.Item>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-deep-600 pt-8 text-sm text-deep-100">
          <p className="font-semibold text-white">{clinic.name}</p>
          <p>
            © {new Date().getFullYear()} {clinic.name}
            {clinic.registration ? `. ${clinic.registration}.` : '.'}
          </p>
        </div>
      </div>
    </section>
  )
}
