import Reveal from '../components/Reveal'

const reviews = [
  { body: 'I had put off a root canal for two years because of what I had been quoted elsewhere. Dr. Sana gave me the full cost on the first visit and it did not move. Painless, and done in two evenings.', name: 'Farhan A.', place: 'DHA Phase 6' },
  { body: 'My daughter is seven and terrified of dentists. Dr. Hina spent the first appointment just showing her the chair and the mirror. Second visit she had a filling and did not cry.', name: 'Ayesha S.', place: 'Clifton Block 2' },
  { body: 'Evening hours are the reason I switched. I can come at 8 pm after work instead of taking half a day off. Booking over WhatsApp takes a minute.', name: 'Usman R.', place: 'Saddar' },
]

export default function Testimonials() {
  return (
    <section className="bg-slate-50 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Reveal.Item as="h2" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            What patients say.
          </Reveal.Item>
        </Reveal>
        <Reveal className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((r) => (
            <Reveal.Item key={r.name} as="figure" className="rounded-2xl bg-white p-7 ring-1 ring-slate-200">
              <div className="flex gap-0.5 text-coral-500" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="m10 15-5.9 3.1 1.1-6.6L.4 6.9l6.6-1L10 0l3 5.9 6.6 1-4.8 4.6 1.1 6.6z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 text-pretty leading-relaxed text-slate-600">{r.body}</blockquote>
              <figcaption className="mt-5 border-t border-slate-200 pt-4 text-sm">
                <span className="font-semibold">{r.name}</span>
                <span className="text-slate-400"> · {r.place}</span>
              </figcaption>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
