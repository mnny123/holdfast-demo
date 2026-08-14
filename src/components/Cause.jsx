import Reveal from './Reveal'
import { STATS } from '../data/products'
import E from './Editable'

// "How it works" three-step model
const STEPS = [
  {
    title: 'You buy a product',
    body: 'Pick up a bottle or stubby holder at your local liquor store, your grocer or right here.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: 'We take zero profit',
    body: 'After production and shipping costs, we keep nothing. Not a cent. That is the whole point.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 7v10M9.5 9.5c0-1 1-1.8 2.5-1.8s2.5.8 2.5 1.8-1 1.5-2.5 1.9-2.5.9-2.5 1.9 1 1.8 2.5 1.8 2.5-.8 2.5-1.8" />
        <line x1="5" y1="19" x2="19" y2="5" />
      </svg>
    ),
  },
  {
    title: 'Funds go to recovery',
    body: 'Every profit dollar funds counselling, residential programs and support services for people fighting addiction.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
]

export default function Cause() {
  return (
    <section id="cause" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Our Cause</p>
          <E k="cause-heading" as="h2" className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            Merch with a mission, sold where it matters most
          </E>
          <E k="cause-intro" as="p" className="mt-5 text-lg leading-relaxed text-orange-950/70">
            Our products sit on shelves in liquor stores and grocery stores at the exact moment of choice. Each one carries a message of hope and each sale quietly funds the services that help people struggling with alcohol and drug addiction rebuild their lives. We keep zero profit. Recovery keeps all of it.
          </E>
        </Reveal>

        {/* Impact stat cards (placeholder numbers) */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className="rounded-3xl border border-orange-100 bg-gradient-to-b from-amber-50 to-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <E k={`stat-${i}-value`} as="p" className="text-3xl font-extrabold text-orange-600 sm:text-4xl">{stat.value}</E>
              <E k={`stat-${i}-label`} as="p" className="mt-2 text-sm font-semibold text-orange-950/70">{stat.label}</E>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-orange-950/40">
          Statistics shown are placeholder figures for this demo.
        </p>

        {/* How it works */}
        <Reveal className="mt-20">
          <h3 className="text-center text-2xl font-extrabold text-orange-950">How it works</h3>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-3xl bg-amber-50/60 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600 px-3 py-1 text-sm font-extrabold text-white shadow">
                  {i + 1}
                </span>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-sm">
                  {step.icon}
                </div>
                <E k={`step-${i}-title`} as="h4" className="mt-5 text-lg font-bold text-orange-950">{step.title}</E>
                <E k={`step-${i}-body`} as="p" className="mt-2 text-sm leading-relaxed text-orange-950/70">{step.body}</E>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
