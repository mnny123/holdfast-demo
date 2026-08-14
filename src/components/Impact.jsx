import Reveal from './Reveal'
import { TESTIMONIALS } from '../data/products'
import E from './Editable'

// Where each dollar goes (placeholder percentages)
const BREAKDOWN = [
  { label: 'Making the product', pct: 42, color: 'bg-amber-400', text: 'text-amber-700' },
  { label: 'Shipping & retail logistics', pct: 13, color: 'bg-orange-300', text: 'text-orange-600' },
  { label: 'Donated to recovery programs', pct: 45, color: 'bg-orange-600', text: 'text-orange-700' },
]

export default function Impact() {
  return (
    <section id="impact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Impact & Transparency</p>
          <E k="impact-heading" as="h2" className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            Where every dollar goes
          </E>
          <E k="impact-intro" as="p" className="mt-5 text-lg leading-relaxed text-orange-950/70">
            No shareholders, no executive bonuses, no marketing spin. Once a product is made and shipped, everything left over is donated. Here is what happens to each dollar you spend with us.
          </E>
        </Reveal>

        {/* Dollar breakdown bar (animates in on reveal via .grow-bar) */}
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div
            className="flex h-14 w-full overflow-hidden rounded-2xl bg-orange-50 shadow-inner"
            role="img"
            aria-label="Breakdown of each dollar: 42 cents making the product, 13 cents shipping and retail logistics, 45 cents donated to recovery programs"
          >
            {BREAKDOWN.map((seg) => (
              <div
                key={seg.label}
                className={`grow-bar h-full ${seg.color}`}
                style={{ '--w': `${seg.pct}%` }}
              />
            ))}
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {BREAKDOWN.map((seg) => (
              <li key={seg.label} className="flex items-center gap-2 text-sm font-semibold text-orange-950/80">
                <span className={`h-3.5 w-3.5 rounded ${seg.color}`} aria-hidden="true" />
                {seg.label}
                <span className={`font-extrabold ${seg.text}`}>{seg.pct}c</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-orange-950/40">
            Breakdown shown is placeholder data for this demo.
          </p>
        </Reveal>

        {/* Testimonials (clearly fictional placeholders) */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="flex flex-col rounded-3xl border border-orange-100 bg-gradient-to-b from-amber-50 to-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-orange-300" fill="currentColor" aria-hidden="true">
                <path d="M10 7H6a4 4 0 0 0-4 4v6h7v-6H5.5A2.5 2.5 0 0 1 8 8.5V7zm12 0h-4a4 4 0 0 0-4 4v6h7v-6h-3.5A2.5 2.5 0 0 1 20 8.5V7z" />
              </svg>
              <E k={`testimonial-${i}-quote`} as="blockquote" className="mt-4 flex-1 leading-relaxed text-orange-950/80">{t.quote}</E>
              <footer className="mt-6">
                <E k={`testimonial-${i}-name`} as="p" className="font-bold text-orange-950">{t.name}</E>
                <E k={`testimonial-${i}-detail`} as="p" className="text-xs text-orange-950/50">{t.detail}</E>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
