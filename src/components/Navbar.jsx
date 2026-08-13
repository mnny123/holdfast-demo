import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { BRAND } from '../data/products'

const NAV_LINKS = [
  { href: '#cause', label: 'Our Cause' },
  { href: '#products', label: 'Products' },
  { href: '#impact', label: 'Impact' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

/** Small sunrise logo mark (placeholder logo) */
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#FFF7ED" />
      <path d="M8 26 a12 12 0 0 1 24 0 Z" fill="#F97316" />
      <g stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round">
        <line x1="20" y1="6" x2="20" y2="11" />
        <line x1="9" y1="11" x2="12.5" y2="14.5" />
        <line x1="31" y1="11" x2="27.5" y2="14.5" />
      </g>
      <rect x="6" y="26" width="28" height="3" rx="1.5" fill="#C2410C" />
    </svg>
  )
}

export default function Navbar({ onOpenCart, onOpenDonate, onSectionLink }) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  // On product pages the section anchors don't exist, so the App passes
  // onSectionLink to route back to the home page first
  const handleLink = (e, href) => {
    setMenuOpen(false)
    if (onSectionLink) {
      e.preventDefault()
      onSectionLink(href)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-orange-100 bg-white/90 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand (placeholder name) */}
        <a
          href="#top"
          onClick={(e) => handleLink(e, '#top')}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-orange-600"
        >
          <LogoMark />
          <span className="text-lg font-extrabold tracking-tight text-orange-950">{BRAND.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-orange-950/80 transition hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-orange-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDonate}
            className="hidden rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:block"
          >
            Donate Now
          </button>

          {/* Cart button with count badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
            className="relative rounded-full p-2.5 text-orange-950 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {count > 0 && (
              // key={count} remounts the badge so the pop animation replays on every add
              <span
                key={count}
                className="badge-pop absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-xs font-bold text-white"
                aria-hidden="true"
              >
                {count}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            className="rounded-full p-2.5 text-orange-950 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-orange-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  className="block rounded-xl px-4 py-2.5 font-semibold text-orange-950/80 hover:bg-orange-50 hover:text-orange-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenDonate()
                }}
                className="mt-1 w-full rounded-xl bg-orange-600 px-4 py-2.5 font-bold text-white hover:bg-orange-700"
              >
                Donate Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
