import Reveal from '../components/Reveal'

const steps = [
  { n: '1', title: 'Message us', body: 'Send a WhatsApp with what is bothering you. We reply the same day, usually within an hour.' },
  { n: '2', title: 'Come in for an exam', body: 'A proper look, an X-ray if needed, and a written quote. Rs 1,000, waived if you go ahead.' },
  { n: '3', title: 'Agree the plan', body: 'You see the cost and the number of visits before anything starts. Nothing is added later.' },
  { n: '4', title: 'Get it done', body: 'Evening slots so you do not lose a working day. Follow-up check included.' },
]

export default function Process() {
  return (
    <section className="bg-deep-900 px-6 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Reveal.Item as="p" className="text-sm font-semibold uppercase tracking-widest text-deep-100">
            How it works
          </Reveal.Item>
          <Reveal.Item as="h2" className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            No surprises, at any stage.
          </Reveal.Item>
        </Reveal>

        <Reveal className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <Reveal.Item key={s.n} as="div" className="border-t border-deep-600 pt-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral-500 text-sm font-bold">
                {s.n}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-deep-100">{s.body}</p>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
