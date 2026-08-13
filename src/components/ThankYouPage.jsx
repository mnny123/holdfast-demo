import Breadcrumbs from './Breadcrumbs'

/**
 * Thank you page shown after an enquiry is submitted. Repeats the response
 * time promise and offers internal links to keep exploring.
 */
export default function ThankYouPage({ onGoHome, onGoProducts, onGoCaseStudy, onGoFaq }) {
  return (
    <section className="bg-gradient-to-b from-amber-100 via-orange-50 to-white pb-24 pt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', onClick: onGoHome }, { label: 'Thank you' }]} />

        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl" aria-hidden="true">
            🌅
          </div>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            Thanks for reaching out
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-orange-950/70">
            Your enquiry is in good hands. Our small team reads every message
            personally and <strong className="text-orange-950">we will reply within two business days</strong>.
            Keep an eye on your inbox and check your spam folder just in case.
          </p>
          <p className="mt-3 text-xs text-orange-950/40">
            This is a demonstration site. No enquiry was actually sent.
          </p>

          {/* Internal links to keep exploring */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <button
              type="button"
              onClick={onGoProducts}
              className="rounded-3xl border border-orange-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              <span className="text-3xl" aria-hidden="true">🍶</span>
              <p className="mt-3 font-bold text-orange-950">Shop the range</p>
              <p className="mt-1 text-xs text-orange-950/60">Three products, five colours each</p>
            </button>
            <button
              type="button"
              onClick={onGoCaseStudy}
              className="rounded-3xl border border-orange-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              <span className="text-3xl" aria-hidden="true">🏡</span>
              <p className="mt-3 font-bold text-orange-950">Read the case study</p>
              <p className="mt-1 text-xs text-orange-950/60">How merch built Sunrise House</p>
            </button>
            <button
              type="button"
              onClick={onGoFaq}
              className="rounded-3xl border border-orange-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              <span className="text-3xl" aria-hidden="true">💬</span>
              <p className="mt-3 font-bold text-orange-950">Browse the FAQ</p>
              <p className="mt-1 text-xs text-orange-950/60">Answers while you wait</p>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
