import { motion, useReducedMotion } from 'motion/react'
import { spring } from '../lib/motion'
import { clinic, waLink } from '../lib/clinic'

const trust = [
  'Same-week appointments',
  'Sterilised, single-use instruments',
  'Fees quoted before treatment',
]

export default function Hero() {
  const reduce = useReducedMotion()
  const step = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { ...spring, delay: 0.08 * i },
        }

  return (
    <section id="top" className="relative overflow-hidden bg-deep-50 px-6 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-deep-100 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_0.85fr]">
        <div>
          {clinic.openBadge && (
            <motion.p
              {...step(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-deep-800 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {clinic.openBadge}
            </motion.p>
          )}

          <motion.h1
            {...step(1)}
            className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
          >
            A dentist your family can actually get an appointment with.
          </motion.h1>

          <motion.p
            {...step(2)}
            className="mt-6 max-w-prose text-pretty text-lg leading-relaxed text-slate-600"
          >
            {clinic.tagline}. Evening hours six days a week, fees agreed before we
            start, and no upselling you into treatment you do not need.
          </motion.p>

          <motion.div {...step(3)} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href={waLink(
                `Assalam o Alaikum, I'd like to book an appointment at ${clinic.name}.`,
              )}
              target="_blank"
              rel="noopener"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-coral-500 px-7 text-sm font-semibold text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm5.5 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1-1.4-1-2.6 0-1.3.6-1.9.9-2.1.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5-.3.3c-.1.1-.2.3-.1.5.1.2.6 1.1 1.4 1.8 1 .9 1.8 1.1 2 1.2.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l2 .9c.2.1.4.2.4.3.1.2.1.8-.1 1.4Z" />
              </svg>
              Book on WhatsApp
            </motion.a>
            <a
              href={`tel:+${clinic.whatsapp}`}
              className="inline-flex h-12 items-center rounded-full border border-slate-200 bg-white px-7 text-sm font-semibold text-slate-900"
            >
              Call {clinic.phoneDisplay}
            </a>
          </motion.div>

          <motion.ul {...step(4)} className="mt-10 grid gap-3 sm:grid-cols-3">
            {trust.map((t) => (
              <li key={t} className="flex items-start gap-2 text-sm text-slate-600">
                <svg
                  width="18" height="18" viewBox="0 0 20 20"
                  className="mt-0.5 shrink-0 text-deep-600" fill="currentColor" aria-hidden="true"
                >
                  <path d="M10 0a10 10 0 1 0 0 20A10 10 0 0 0 10 0Zm4.7 7.5-5.4 6a1 1 0 0 1-1.5 0L5.3 11a1 1 0 1 1 1.5-1.3l1.8 2 4.6-5.2a1 1 0 1 1 1.5 1.3Z" />
                </svg>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Placeholder card — swap for a real photo of the clinic or the dentist */}
        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } })}
          transition={{ ...spring, delay: 0.24 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-deep-800">
            <svg viewBox="0 0 320 400" className="h-full w-full text-deep-100/30" fill="none" aria-hidden="true">
              <circle cx="160" cy="140" r="58" stroke="currentColor" strokeWidth="1.5" />
              <path d="M60 400v-90a100 100 0 0 1 200 0v90" stroke="currentColor" strokeWidth="1.5" />
              <path d="M0 330h320" stroke="currentColor" strokeWidth="0.75" />
            </svg>
          </div>
          {clinic.reviews && (
            <motion.div
              {...(reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } })}
              transition={{ ...spring, delay: 0.4 }}
              className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-200 sm:-left-10"
            >
              <p className="text-3xl font-bold text-deep-800">{clinic.reviews.rating}</p>
              <p className="mt-1 text-sm text-slate-600">{clinic.reviews.count} Google reviews</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
