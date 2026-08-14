import { useEffect } from 'react'
import Reveal from './Reveal'
import E from './Editable'
import { useEdit } from '../context/EditContext'

// Placeholder FAQ content
const FAQS = [
  {
    q: 'Where can I buy your products in person?',
    a: 'Our bottles and stubby holders are stocked in participating liquor stores and grocery stores around Australia, usually near the register. (Store locator coming soon. The stores mentioned in this demo are placeholders.)',
  },
  {
    q: 'Where do the profits actually go?',
    a: 'After production and shipping costs, 100% of what is left is donated to recovery programs and support services for people struggling with alcohol and drug addiction. That includes counselling, residential rehab placements and community peer support groups. We publish a transparency report each year.',
  },
  {
    q: 'Do you ship Australia-wide?',
    a: 'Yes. Flat rate shipping anywhere in Australia and free shipping on orders over $50. Most orders arrive within 5 to 7 business days. (Shipping is not active in this demo.)',
  },
  {
    q: "I run a store. How do I stock your products?",
    a: 'We would love to have you. Wholesale packs start at 24 units with full point of sale display material included. Email our placeholder partnerships team at stockists@holdfast.example and we will get back to you within two business days.',
  },
  {
    q: 'Is it strange to sell anti-alcohol merch in liquor stores?',
    a: 'It is the whole idea. A gentle, hopeful message at the point of purchase reaches people no billboard ever will and turns an ordinary purchase into funding for recovery. Stores tell us customers love being part of it.',
  },
  {
    q: 'I need support right now. Where can I get help?',
    a: 'If you or someone you love is struggling with alcohol or other drugs, free confidential support is available 24/7 via the National Alcohol and Other Drug Hotline on 1800 250 015.',
  },
]

export default function Faq() {
  const { editMode } = useEdit()
  // FAQPage structured data, generated from the same list that renders the
  // accordion so the two can never drift apart
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <section id="faq" className="bg-gradient-to-b from-amber-50 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              {/* Native <details> keeps the accordion fully keyboard accessible.
                  In edit mode every item is forced open and toggling is
                  suppressed so the text can be clicked and retyped. */}
              <details open={editMode || undefined} className="group rounded-2xl border border-orange-100 bg-white shadow-sm open:shadow-md">
                <summary
                  onClick={(e) => {
                    if (editMode) e.preventDefault()
                  }}
                  className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 font-bold text-orange-950 transition hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-orange-600 [&::-webkit-details-marker]:hidden"
                >
                  <E k={`faq-${i}-q`}>{item.q}</E>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-orange-600 transition-transform duration-300 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <E k={`faq-${i}-a`} as="p" className="px-6 pb-6 leading-relaxed text-orange-950/70">{item.a}</E>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
