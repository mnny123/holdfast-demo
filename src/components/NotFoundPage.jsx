import Breadcrumbs from './Breadcrumbs'

/** Custom 404 page with internal links back into the site. */
export default function NotFoundPage({ onGoHome, onGoProducts, onGoContact }) {
  return (
    <section className="bg-gradient-to-b from-amber-100 via-orange-50 to-white pb-24 pt-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', onClick: onGoHome }, { label: 'Page not found' }]} />

        {/* Sunrise 404 mark */}
        <div className="mx-auto flex items-end justify-center gap-3 text-8xl font-extrabold text-orange-600 sm:text-9xl" aria-hidden="true">
          <span>4</span>
          <svg viewBox="0 0 100 60" className="h-16 w-24 sm:h-20 sm:w-32">
            <path d="M10 55 a40 40 0 0 1 80 0 Z" fill="#F97316" />
            <g stroke="#FACC15" strokeWidth="5" strokeLinecap="round">
              <line x1="50" y1="2" x2="50" y2="14" />
              <line x1="18" y1="16" x2="27" y2="25" />
              <line x1="82" y1="16" x2="73" y2="25" />
            </g>
            <rect x="4" y="55" width="92" height="5" rx="2.5" fill="#C2410C" />
          </svg>
          <span>4</span>
        </div>

        <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
          This page took a wrong turn
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-orange-950/70">
          The page you are after does not exist or has moved. No worries
          though, the good stuff is only a click away.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onGoHome}
            className="rounded-full bg-orange-600 px-8 py-3.5 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Back to the home page
          </button>
          <button
            type="button"
            onClick={onGoProducts}
            className="rounded-full border-2 border-orange-600 bg-white px-8 py-3.5 font-bold text-orange-700 transition hover:-translate-y-0.5 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Shop the range
          </button>
        </div>

        <p className="mt-8 text-sm text-orange-950/60">
          Looking for something specific? Try the{' '}
          <button type="button" onClick={onGoContact} className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 transition hover:decoration-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600">
            contact form
          </button>{' '}
          and we will point you in the right direction within two business days.
        </p>
      </div>
    </section>
  )
}
