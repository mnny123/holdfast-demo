import { BRAND } from '../data/products'
import { LogoMark } from './Navbar'
import E from './Editable'

/**
 * Full-viewport hero with sunrise gradient, mission headline and the
 * Shop and Donate CTAs. All copy is placeholder content.
 */
export default function Hero({ onOpenDonate }) {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden bg-gradient-to-b from-amber-100 via-orange-50 to-white pt-16"
    >
      {/* Decorative sunrise glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.35)_0%,rgba(249,115,22,0.12)_45%,transparent_70%)]"
      />
      {/* Decorative sun rays */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 50"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-24 w-full text-orange-100"
      >
        <path d="M0 50 Q 50 10 100 50 Z" fill="currentColor" opacity="0.6" />
      </svg>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6">
        {/* Logo placeholder */}
        <div className="mb-6 rounded-full bg-white p-3 shadow-lg shadow-orange-200/60">
          <LogoMark className="h-16 w-16" />
        </div>

        <p className="mb-4 rounded-full border border-orange-200 bg-white px-4 py-1.5 text-sm font-semibold text-orange-700 shadow-sm">
          🌅 <E k="hero-badge">100% of profits fund addiction recovery</E>
        </p>

        {/* Placeholder brand name + headline */}
        <h1 className="text-4xl font-extrabold tracking-tight text-orange-950 sm:text-6xl">
          <E k="hero-headline">Every purchase helps someone</E>
          <E k="hero-headline-accent" className="block bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
            find their way back.
          </E>
        </h1>

        <E k="hero-sub" as="p" className="mt-6 max-w-2xl text-lg leading-relaxed text-orange-950/70">
          {`${BRAND.name} makes stubby holders and water bottles printed with recovery positive messages, sold right where it matters in liquor stores and grocery stores across Australia. We take zero profit. Every dollar left after costs funds recovery programs and support services for people struggling with alcohol and drug addiction.`}
        </E>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#products"
            className="rounded-full bg-orange-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Shop Now
          </a>
          <button
            type="button"
            onClick={onOpenDonate}
            className="rounded-full border-2 border-orange-600 bg-white px-8 py-4 text-lg font-bold text-orange-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            Donate Now
          </button>
        </div>

        <a
          href="#cause"
          className="mt-14 flex flex-col items-center gap-1 text-sm font-semibold text-orange-950/50 transition hover:text-orange-700"
        >
          Learn about our cause
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
