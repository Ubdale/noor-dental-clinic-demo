import Reveal from '../components/Reveal'

const dentists = [
  { name: 'Dr. Sana Qureshi', role: 'BDS, FCPS — Principal Dentist', bio: 'Fourteen years in practice, nine of them in Clifton. Restorative work and root canals.' },
  { name: 'Dr. Bilal Ahmed', role: 'BDS, MSc Orthodontics', bio: 'Braces and clear aligners for teenagers and adults. Trained at Dow, then Manchester.' },
  { name: 'Dr. Hina Farooq', role: 'BDS — Paediatric Dentistry', bio: 'Sees our youngest patients. Unusually good at making a first visit boring, in the best way.' },
]

export default function Team() {
  return (
    <section id="team" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Reveal.Item as="p" className="text-sm font-semibold uppercase tracking-widest text-deep-600">
            Our dentists
          </Reveal.Item>
          <Reveal.Item as="h2" className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            You will see the same person each visit.
          </Reveal.Item>
        </Reveal>

        <Reveal className="mt-14 grid gap-8 sm:grid-cols-3">
          {dentists.map((d) => (
            <Reveal.Item key={d.name} as="article">
              {/* Placeholder portrait — replace with a real photograph */}
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-deep-100">
                <svg viewBox="0 0 200 250" className="h-full w-full text-deep-600/40" fill="none" aria-hidden="true">
                  <circle cx="100" cy="90" r="38" stroke="currentColor" strokeWidth="2" />
                  <path d="M35 250v-45a65 65 0 0 1 130 0v45" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{d.name}</h3>
              <p className="mt-1 text-sm font-medium text-deep-600">{d.role}</p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600">{d.bio}</p>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
