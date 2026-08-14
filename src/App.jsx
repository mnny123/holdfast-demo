import { useCallback, useEffect, useRef, useState } from 'react'
import { CartProvider } from './context/CartContext'
import { EditProvider } from './context/EditContext'
import DevTools from './components/DevTools'
import { BRAND, PRODUCTS, formatAUD } from './data/products'
import { usePageMeta } from './hooks/usePageMeta'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Cause from './components/Cause'
import ProductCarousel from './components/ProductCarousel'
import ProductPage from './components/ProductPage'
import Impact from './components/Impact'
import CaseStudy from './components/CaseStudy'
import Faq from './components/Faq'
import EnquirySection from './components/EnquirySection'
import Footer from './components/Footer'
import NotFoundPage from './components/NotFoundPage'
import PrivacyPage from './components/PrivacyPage'
import ThankYouPage from './components/ThankYouPage'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import DonateModal from './components/DonateModal'
import NoticeModal from './components/NoticeModal'
import Toast from './components/Toast'
import StickyMobileCta from './components/StickyMobileCta'

const HOME_TITLE = 'HoldFast Co. | Every Purchase Funds Recovery (Demo)'
const HOME_DESCRIPTION =
  'HoldFast Co. demo site. Stubby holders and water bottles where 100% of profits fund alcohol and drug recovery support.'

// Subpath support: when hosted under a base (GitHub Pages serves the site
// at /holdfast-demo/) app routes live below it. BASE is '' in local dev.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const currentPath = () => {
  const p = window.location.pathname
  return (p.startsWith(BASE) ? p.slice(BASE.length) : p) || '/'
}

/**
 * App shell: the main scrolling page, a lightweight History API router for
 * /product/<id>, /privacy and /thank-you (anything else gets the 404 page)
 * and shared overlay state (cart drawer, checkout, donation and notice
 * modals, toast). Only one overlay is open at a time so focus trapping
 * stays simple.
 */
export default function App() {
  const [path, setPath] = useState(currentPath)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [donateOpen, setDonateOpen] = useState(false)
  const [notice, setNotice] = useState(null) // null | 'payment' | 'donation'
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  // Tracks the current pathname so popstate can tell real route changes
  // apart from same-page hash jumps (Chrome fires popstate for those too)
  const pathRef = useRef(currentPath())

  // Browser back/forward support
  useEffect(() => {
    const onPop = () => {
      const next = currentPath()
      // Hash-only navigation (e.g. clicking an #cause anchor). The browser
      // already scrolls to the anchor, so do not interfere.
      if (next === pathRef.current) return
      pathRef.current = next
      setPath(next)
      requestAnimationFrame(() => {
        if (next === '/') {
          // Coming back from a product page, land on the products section
          document.getElementById('products')?.scrollIntoView({ behavior: 'instant', block: 'start' })
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' })
        }
      })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to, opts = {}) => {
    if (currentPath() !== to) {
      window.history.pushState({ fromApp: true }, '', BASE + to)
    }
    pathRef.current = to
    setPath(to)
    requestAnimationFrame(() => {
      if (opts.scrollTo) {
        document.querySelector(opts.scrollTo)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
  }, [])

  const showToast = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  // ----- Route matching -----
  const productMatch = path.match(/^\/product\/([\w-]+)$/)
  const routedProduct = productMatch ? PRODUCTS.find((p) => p.id === productMatch[1]) : null
  const isHome = path === '/'
  const isPrivacy = path === '/privacy'
  const isThankYou = path === '/thank-you'
  const isNotFound = !isHome && !routedProduct && !isPrivacy && !isThankYou

  // Unique title and meta description per route (og and twitter tags too)
  let meta = { title: HOME_TITLE, description: HOME_DESCRIPTION }
  if (routedProduct) {
    meta = {
      title: `${routedProduct.name} | ${BRAND.name}`,
      description: `${routedProduct.slogan}. ${routedProduct.description.split('. ')[0]}. ${formatAUD(routedProduct.price)} in five colours with 100% of profits donated to recovery.`,
    }
  } else if (isPrivacy) {
    meta = {
      title: `Privacy Policy | ${BRAND.name}`,
      description: 'How this demonstration site handles your information. Short version: it collects nothing and sends nothing.',
    }
  } else if (isThankYou) {
    meta = {
      title: `Thank You | ${BRAND.name}`,
      description: 'Thanks for your enquiry. We reply to every message within two business days.',
    }
  } else if (isNotFound) {
    meta = {
      title: `Page Not Found | ${BRAND.name}`,
      description: 'That page does not exist. Head back to the HoldFast Co. home page to shop the range.',
    }
  }
  usePageMeta(meta.title, meta.description)

  // ----- Shared navigation helpers -----
  const openProduct = useCallback(
    (product) => {
      setCartOpen(false)
      navigate(`/product/${product.id}`)
    },
    [navigate],
  )

  // Back from a product page: use real history when we created the entry,
  // otherwise (deep link) fall back to navigating home
  const backToShop = useCallback(() => {
    if (window.history.state?.fromApp) {
      window.history.back()
    } else {
      navigate('/', { scrollTo: '#products' })
    }
  }, [navigate])

  const goHome = useCallback(() => navigate('/'), [navigate])
  const goSection = useCallback((hash) => navigate('/', { scrollTo: hash }), [navigate])

  const browseProducts = useCallback(() => {
    setCartOpen(false)
    navigate('/', { scrollTo: '#products' })
  }, [navigate])

  const openCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  // Any pay or donate attempt closes the active overlay and shows the
  // notice. This demo never collects or processes payment details.
  const attemptPay = () => {
    setCheckoutOpen(false)
    setNotice('payment')
  }

  const attemptDonate = () => {
    setDonateOpen(false)
    setNotice('donation')
  }

  return (
    <EditProvider>
    <CartProvider>
      <Navbar
        onOpenCart={() => setCartOpen(true)}
        onOpenDonate={() => setDonateOpen(true)}
        onSectionLink={isHome ? undefined : goSection}
      />

      <main>
        {isHome && (
          <>
            <Hero onOpenDonate={() => setDonateOpen(true)} />
            <Cause />
            <ProductCarousel showToast={showToast} onOpenProduct={openProduct} />
            <Impact />
            <CaseStudy />
            <Faq />
            <EnquirySection onSubmitted={() => navigate('/thank-you')} />
          </>
        )}
        {routedProduct && (
          <ProductPage
            product={routedProduct}
            onBack={backToShop}
            showToast={showToast}
            onOpenProduct={openProduct}
            onGoHome={goHome}
            onGoProducts={browseProducts}
          />
        )}
        {isPrivacy && <PrivacyPage onGoHome={goHome} />}
        {isThankYou && (
          <ThankYouPage
            onGoHome={goHome}
            onGoProducts={browseProducts}
            onGoCaseStudy={() => goSection('#case-study')}
            onGoFaq={() => goSection('#faq')}
          />
        )}
        {isNotFound && (
          <NotFoundPage
            onGoHome={goHome}
            onGoProducts={browseProducts}
            onGoContact={() => goSection('#contact')}
          />
        )}
      </main>

      <Footer
        onOpenDonate={() => setDonateOpen(true)}
        onSectionLink={isHome ? undefined : goSection}
        onNavigate={navigate}
        onOpenProduct={openProduct}
      />
      {/* Keeps the sticky mobile CTA from covering the end of the footer */}
      <div className="h-16 sm:hidden" aria-hidden="true" />

      {/* Overlays */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={openCheckout}
        onBrowse={browseProducts}
        onOpenProduct={openProduct}
      />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} onAttemptPay={attemptPay} />
      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} onAttemptDonate={attemptDonate} />
      <NoticeModal open={notice !== null} onClose={() => setNotice(null)} variant={notice ?? 'payment'} />
      <Toast message={toast} />
      <StickyMobileCta onShop={browseProducts} onDonate={() => setDonateOpen(true)} />
      <DevTools />
    </CartProvider>
    </EditProvider>
  )
}
