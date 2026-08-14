import { useCart } from '../context/CartContext'
import { useEdit } from '../context/EditContext'
import { formatAUD } from '../data/products'
import Modal from './Modal'

/**
 * Realistic-looking checkout modal. IMPORTANT: this is a demo, so no payment
 * details are validated, stored or sent anywhere. Every payment path calls
 * `onAttemptPay`, which shows the friendly "payments not live yet" notice.
 */
export default function CheckoutModal({ open, onClose, onAttemptPay }) {
  const { items, total } = useCart()
  const { text } = useEdit()

  const handleCardSubmit = (e) => {
    e.preventDefault() // never submit or store anything
    onAttemptPay()
  }

  return (
    <Modal open={open} onClose={onClose} label="Checkout" maxWidth="max-w-3xl">
      <div className="flex items-center justify-between border-b border-orange-100 px-6 py-5 sm:px-8">
        <h2 className="text-2xl font-extrabold text-orange-950">Checkout</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="rounded-full p-2 text-orange-950/70 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
        {/* Order summary */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-orange-600">Order summary</h3>
          <ul className="mt-4 space-y-3">
            {items.map(({ key, product, color, qty }) => (
              <li key={key} className="flex justify-between gap-3 text-sm">
                <span className="text-orange-950/80">
                  {text(`product-${product.id}-name`, product.name)}{' '}
                  <span className="text-orange-950/50">
                    ({color.name}) × {qty}
                  </span>
                </span>
                <span className="font-bold text-orange-950">{formatAUD(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-orange-100 pt-4 text-sm">
            <div className="flex justify-between text-orange-950/70">
              <span>Shipping</span>
              <span>Free (demo)</span>
            </div>
            <div className="flex justify-between text-lg font-extrabold text-orange-950">
              <span>Total</span>
              <span>{formatAUD(total)}</span>
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-xs leading-relaxed text-orange-950/60">
            🌅 100% of the profit from this order will be donated to alcohol and
            drug recovery programs.
          </p>
        </div>

        {/* Shipping details + payment */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-orange-600">Shipping details</h3>
          <div className="mt-4 grid gap-3">
            <input type="text" autoComplete="name" placeholder="Full name" aria-label="Full name" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            <input type="email" autoComplete="email" placeholder="Email address" aria-label="Email address" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            <input type="text" autoComplete="street-address" placeholder="Street address" aria-label="Street address" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            <div className="grid grid-cols-3 gap-3">
              <input type="text" placeholder="Suburb" aria-label="Suburb" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
              <input type="text" placeholder="State" aria-label="State" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
              <input type="text" inputMode="numeric" placeholder="Postcode" aria-label="Postcode" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            </div>
          </div>

          <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-orange-600">Payment</h3>

          {/* Express payment buttons styled like the real thing, demo only */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onAttemptPay}
              aria-label="Pay with Apple Pay (demo)"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-black py-3.5 text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              {/* Apple mark */}
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M17.05 12.54c-.03-2.5 2.04-3.7 2.13-3.76-1.16-1.7-2.97-1.93-3.61-1.96-1.54-.16-3 .9-3.78.9-.78 0-1.98-.88-3.26-.86-1.68.03-3.22.98-4.08 2.48-1.74 3.02-.44 7.49 1.25 9.94.83 1.2 1.82 2.55 3.12 2.5 1.25-.05 1.72-.81 3.23-.81 1.5 0 1.93.81 3.25.78 1.35-.02 2.2-1.22 3.02-2.43.95-1.39 1.34-2.74 1.36-2.81-.03-.01-2.61-1-2.63-3.97zM14.56 5.2c.69-.83 1.15-1.99 1.02-3.15-.99.04-2.19.66-2.9 1.49-.63.74-1.19 1.92-1.04 3.05 1.1.09 2.24-.56 2.92-1.39z" />
              </svg>
              <span className="text-lg font-semibold">Pay</span>
            </button>
            <button
              type="button"
              onClick={onAttemptPay}
              aria-label="Pay with Google Pay (demo)"
              className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-neutral-200 bg-white py-3.5 transition hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              {/* Simplified multicolour G */}
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.45a5.5 5.5 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.8z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.93-2.92l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
                <path fill="#FBBC04" d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.28a12 12 0 0 0 0 10.76l4.01-3.1z" />
                <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44A11.98 11.98 0 0 0 1.28 6.62l4.01 3.1C6.23 6.88 8.88 4.77 12 4.77z" />
              </svg>
              <span className="text-lg font-semibold text-neutral-700">Pay</span>
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-orange-950/40">
            <span className="h-px flex-1 bg-orange-100" aria-hidden="true" />
            or pay with card
            <span className="h-px flex-1 bg-orange-100" aria-hidden="true" />
          </div>

          {/* Card form that looks real, but nothing is validated, stored or sent */}
          <form onSubmit={handleCardSubmit} className="grid gap-3">
            <input type="text" inputMode="numeric" autoComplete="off" placeholder="Card number  ····  ····  ····" aria-label="Card number (demo, not processed)" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" inputMode="numeric" autoComplete="off" placeholder="MM / YY" aria-label="Card expiry (demo, not processed)" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
              <input type="text" inputMode="numeric" autoComplete="off" placeholder="CVC" aria-label="Card security code (demo, not processed)" className="w-full rounded-xl border border-orange-200 px-4 py-3 text-sm text-orange-950 placeholder:text-orange-950/40 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200" />
            </div>
            <button
              type="submit"
              className="mt-1 w-full rounded-xl bg-orange-600 py-3.5 text-lg font-bold text-white shadow-md transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Pay {formatAUD(total)}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-orange-950/40">
            This is a demonstration checkout. No payment details are collected
            or processed.
          </p>
        </div>
      </div>
    </Modal>
  )
}
