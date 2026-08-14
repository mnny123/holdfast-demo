import Reveal from './Reveal'
import E from './Editable'

/**
 * Case study section (section 5 on the home page). PLACEHOLDER content:
 * Sunrise House, the numbers and the quote are all invented for the demo.
 */
const RESULTS = [
  { value: '18', label: 'Residential beds funded' },
  { value: '240', label: 'Residents supported so far' },
  { value: '71%', label: 'Program completion rate' },
]

export default function CaseStudy() {
  return (
    <section id="case-study" className="bg-gradient-to-b from-white via-amber-50 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Case Study</p>
          <E k="case-heading" as="h2" className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            How stubby holders built Sunrise House
          </E>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center">
          {/* The story */}
          <Reveal>
            <div className="space-y-4 leading-relaxed text-orange-950/70">
              <E k="case-para-1" as="p">
                In 2025 we set ourselves a goal that sounded ridiculous. Fund an entire residential recovery program with drink holders. Twelve months and roughly 40,000 stubby holders later, Sunrise House opened its doors in regional Victoria.
              </E>
              <E k="case-para-2" as="p">
                Sunrise House is an 18 bed residential program for people recovering from alcohol and drug addiction. Every bed, every counselling session and every meal served there traces back to everyday purchases made at liquor stores, grocery stores and this website.
              </E>
              <p>
                It works because the margin on merch is real and we keep none
                of it. Your <a href="#products" className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 transition hover:decoration-orange-600">next bottle or holder</a> is
                already part of the next project and our{' '}
                <a href="#impact" className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 transition hover:decoration-orange-600">impact breakdown</a>{' '}
                shows exactly where each dollar lands.
              </p>
            </div>
            <p className="mt-4 text-xs text-orange-950/40">
              Sunrise House is placeholder content invented for this demo.
            </p>
          </Reveal>

          {/* Results and quote */}
          <Reveal delay={120}>
            <div className="grid grid-cols-3 gap-3">
              {RESULTS.map((stat, i) => (
                <div key={stat.label} className="rounded-2xl border border-orange-100 bg-white p-4 text-center shadow-sm">
                  <E k={`case-stat-${i}-value`} as="p" className="text-2xl font-extrabold text-orange-600 sm:text-3xl">{stat.value}</E>
                  <E k={`case-stat-${i}-label`} as="p" className="mt-1 text-xs font-semibold text-orange-950/60">{stat.label}</E>
                </div>
              ))}
            </div>
            <figure className="mt-6 rounded-3xl bg-orange-950 p-8 text-orange-50 shadow-xl">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber-400" fill="currentColor" aria-hidden="true">
                <path d="M10 7H6a4 4 0 0 0-4 4v6h7v-6H5.5A2.5 2.5 0 0 1 8 8.5V7zm12 0h-4a4 4 0 0 0-4 4v6h7v-6h-3.5A2.5 2.5 0 0 1 20 8.5V7z" />
              </svg>
              <E k="case-quote" as="blockquote" className="mt-4 text-lg leading-relaxed">
                People laugh when they hear a stubby holder paid for their bed. Then they stop laughing and start crying. It matters that the help came from something so ordinary.
              </E>
              <figcaption className="mt-5 text-sm text-orange-100/70">
                <E k="case-quote-name" className="font-bold text-white">Dr Sarah Chen</E>{' '}
                · <E k="case-quote-role">Program Director, Sunrise House</E> · Placeholder quote
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
