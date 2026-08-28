import Reveal from '../components/Reveal'

const services = [
  { title: 'Check-up & scaling', body: 'A full examination, professional cleaning and polish. The appointment most people put off for three years.', from: 'Rs 3,500' },
  { title: 'Fillings', body: 'Tooth-coloured composite fillings, matched to your shade. Usually one visit.', from: 'Rs 5,000' },
  { title: 'Root canal', body: 'Done over two visits under local anaesthetic, with a crown fitted afterwards.', from: 'Rs 18,000' },
  { title: 'Braces & aligners', body: 'Metal, ceramic or clear aligners. Free assessment before you commit to anything.', from: 'Rs 90,000' },
  { title: 'Crowns & bridges', body: 'Zirconia and porcelain, made by a Karachi lab we have used for nine years.', from: 'Rs 22,000' },
  { title: 'Children’s dentistry', body: 'Gentle first visits, fluoride and sealants. We let them sit in the chair before anything happens.', from: 'Rs 2,500' },
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Reveal.Item as="p" className="text-sm font-semibold uppercase tracking-widest text-deep-600">
            Treatments
          </Reveal.Item>
          <Reveal.Item as="h2" className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Everything a family needs, in one clinic.
          </Reveal.Item>
          <Reveal.Item as="p" className="mt-5 text-pretty leading-relaxed text-slate-600">
            Prices below are starting points. You get an exact figure in writing after
            the examination, before any treatment begins.
          </Reveal.Item>
        </Reveal>

        <Reveal className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Reveal.Item
              key={s.title}
              as="article"
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-deep-600"
            >
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600">{s.body}</p>
              <p className="mt-5 text-sm font-semibold text-deep-800">from {s.from}</p>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
