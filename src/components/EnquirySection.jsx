import Reveal from './Reveal'
import E from './Editable'

/**
 * Enquiry form section on the home page. This is a demo form: nothing is
 * sent or stored anywhere. Submitting routes to the thank you page.
 */
export default function EnquirySection({ onSubmitted }) {
  const handleSubmit = (e) => {
    e.preventDefault() // demo only, no data leaves the page
    onSubmitted()
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Why get in touch */}
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Contact</p>
            <E k="contact-heading" as="h2" className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
              Talk to a human
            </E>
            <E k="contact-intro" as="p" className="mt-5 leading-relaxed text-orange-950/70">
              Want to stock our products in your store, partner on a recovery program or just ask a question? Send us a note. Our small team reads every message personally.
            </E>
            {/* Response time promise */}
            <p className="mt-5 flex items-center gap-2 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-orange-950">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-orange-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <E k="contact-promise">We reply to every enquiry within two business days.</E>
            </p>
            <ul className="mt-6 space-y-2 text-sm text-orange-950/70">
              <li>hello@holdfast.example (placeholder)</li>
              <li>1300 000 000 (placeholder)</li>
              <li>123 Sunrise Street, Melbourne VIC (placeholder)</li>
            </ul>
          </Reveal>

          {/* The form (demo, nothing is sent) */}
          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-orange-100 bg-amber-50/60 p-6 shadow-sm sm:p-8">
              <div className="grid gap-4">
                <label className="block">
                  <span className="text-sm font-bold text-orange-950">Your name</span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="Alex Citizen"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-orange-950">Email address</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-orange-950">What is this about?</span>
                  <select
                    className="mt-1.5 w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-orange-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    defaultValue="general"
                  >
                    <option value="general">General question</option>
                    <option value="stockist">Stocking your products in my store</option>
                    <option value="partnership">Recovery program partnership</option>
                    <option value="media">Media enquiry</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-orange-950">Message</span>
                  <textarea
                    required
                    rows={4}
                    className="mt-1.5 w-full resize-y rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="Tell us a little about what you need"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-1 w-full rounded-full bg-orange-600 py-3.5 text-lg font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  Send enquiry
                </button>
                <p className="text-center text-xs text-orange-950/40">
                  This is a demonstration form. Nothing you type is sent or stored.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
