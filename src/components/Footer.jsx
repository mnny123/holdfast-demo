import { BRAND, PRODUCTS } from '../data/products'
import { LogoMark } from './Navbar'
import { useEdit } from '../context/EditContext'
import E from './Editable'

const SOCIALS = [
  {
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4c.5 2.5 2.5 4.5 5 5" />
      </svg>
    ),
  },
]

const SECTION_LINKS = [
  { href: '#cause', label: 'Our Cause' },
  { href: '#products', label: 'Products' },
  { href: '#impact', label: 'Impact' },
  { href: '#case-study', label: 'Case Study' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Footer with contact placeholders, quick internal links (sections, the
 * three product pages and the privacy policy), socials and a donate CTA.
 * On subpages, section links route home first via onSectionLink.
 */
export default function Footer({ onOpenDonate, onSectionLink, onNavigate, onOpenProduct }) {
  const { setLoginOpen } = useEdit()
  const linkClass =
    'text-sm text-orange-100/80 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-amber-400'

  const handleSection = (e, href) => {
    if (onSectionLink) {
      e.preventDefault()
      onSectionLink(href)
    }
  }

  return (
    <footer className="bg-orange-950 text-orange-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand and mission */}
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-lg font-extrabold">{BRAND.name}</span>
            </div>
            <E
              k="footer-mission"
              as="p"
              className="mt-4 max-w-xs text-sm leading-relaxed text-orange-100/70"
            >
              Stubby holders and water bottles with a message of hope. 100% of profits fund alcohol and drug recovery programs across Australia.
            </E>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  onClick={(e) => handleSection(e, '#top')}
                  aria-label={`${s.label} (placeholder link)`}
                  className="rounded-full bg-orange-900 p-2.5 text-orange-200 transition hover:bg-orange-800 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links: sections, product pages and the privacy policy */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-amber-400">Quick links</h3>
            <ul className="mt-4 space-y-2">
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleSection(e, link.href)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button type="button" onClick={() => onOpenProduct(product)} className={linkClass}>
                    {product.name}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={() => onNavigate('/privacy')} className={linkClass}>
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact (placeholder details) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-amber-400">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-orange-100/80">
              <li><E k="footer-contact-email">hello@holdfast.example (placeholder)</E></li>
              <li><E k="footer-contact-phone">1300 000 000 (placeholder)</E></li>
              <li><E k="footer-contact-address">123 Sunrise Street, Melbourne VIC (placeholder)</E></li>
            </ul>
            <p className="mt-4 text-sm text-orange-100/80">
              We reply to every enquiry within two business days.
            </p>
            <p className="mt-4 text-sm text-orange-100/80">
              Need support now? Call the National Alcohol and Other Drug Hotline
              on <span className="font-bold text-white">1800 250 015</span>. It
              is free and available 24/7.
            </p>
          </div>

          {/* Donate CTA */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-amber-400">
              Make a difference today
            </h3>
            <p className="mt-4 max-w-xs text-sm text-orange-100/70">
              Can't decide on a bottle? A direct donation goes even further.
            </p>
            <button
              type="button"
              onClick={onOpenDonate}
              className="mt-5 rounded-full bg-amber-400 px-8 py-3 font-bold text-orange-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Donate Now
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-orange-900 pt-6 text-center text-xs text-orange-100/50">
          <p>
            © 2026 {BRAND.name}. This is a demonstration website. The brand,
            products, stores, statistics, testimonials and case study are
            placeholder content. No orders or donations are processed.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/privacy')}
            className="mt-2 underline transition hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            Privacy Policy
          </button>
          {/* Discreet entry to the site editor tools */}
          <span className="mx-2 text-orange-100/20" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            aria-label="Site editor login"
            className="text-orange-100/25 transition hover:text-orange-100/60 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            dev
          </button>
        </div>
      </div>
    </footer>
  )
}
