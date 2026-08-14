import { useRef } from 'react'
import { useCart } from '../context/CartContext'
import { useEdit } from '../context/EditContext'
import { formatAUD } from '../data/products'
import { useFocusTrap, useBodyScrollLock } from '../hooks/useFocusTrap'
import ProductImage from './ProductImage'

/**
 * Slide-out cart drawer. Stays mounted so the slide transition plays both
 * ways; `inert` plus aria-hidden keep it out of the a11y tree while closed.
 * Lines are per product AND colour, so two colours of the same product
 * appear as two separate line items.
 */
export default function CartDrawer({ open, onClose, onCheckout, onBrowse, onOpenProduct }) {
  const { items, setQty, removeItem, count, total } = useCart()
  const { text } = useEdit()
  const panelRef = useRef(null)
  useFocusTrap(panelRef, open, onClose)
  useBodyScrollLock(open)

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      {/* Overlay */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-orange-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        inert={!open}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-orange-100 px-6 py-5">
          <h2 className="text-xl font-extrabold text-orange-950">
            Your cart{' '}
            <span className="text-base font-semibold text-orange-950/50">
              ({count} item{count === 1 ? '' : 's'})
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            aria-label="Close cart"
            className="rounded-full p-2 text-orange-950/70 transition hover:bg-orange-50 hover:text-orange-950 focus-visible:outline-2 focus-visible:outline-orange-600"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="text-5xl" aria-hidden="true">🛒</span>
            <p className="font-semibold text-orange-950/70">Your cart is empty for now.</p>
            <button
              type="button"
              onClick={onBrowse}
              className="rounded-full bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Browse products
            </button>
          </div>
        ) : (
          <>
            {/* Line items */}
            <ul className="flex-1 divide-y divide-orange-50 overflow-y-auto px-6">
              {items.map(({ key, product, color, qty }) => (
                <li key={key} className="flex gap-4 py-5">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    aria-label={`View ${product.name}`}
                    className="flex h-24 w-20 shrink-0 items-center justify-center rounded-2xl bg-amber-50 p-2 transition hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-orange-600"
                  >
                    <ProductImage product={product} color={color} />
                  </button>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="text-left font-bold leading-tight text-orange-950 transition hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-orange-600"
                        >
                          {text(`product-${product.id}-name`, product.name)}
                        </button>
                        <p className="mt-0.5 text-xs text-orange-950/50">
                          {color.name} · {formatAUD(product.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(key)}
                        aria-label={`Remove ${product.name} in ${color.name} from cart`}
                        className="rounded-full p-1.5 text-orange-950/40 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-orange-600"
                      >
                        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        </svg>
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      {/* Quantity stepper */}
                      <div className="flex items-center rounded-full border border-orange-200">
                        <button
                          type="button"
                          onClick={() => setQty(key, qty - 1)}
                          aria-label={`Decrease quantity of ${product.name} in ${color.name}`}
                          className="px-3 py-1.5 font-bold text-orange-950/70 transition hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold text-orange-950" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(key, qty + 1)}
                          aria-label={`Increase quantity of ${product.name} in ${color.name}`}
                          className="px-3 py-1.5 font-bold text-orange-950/70 transition hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-extrabold text-orange-950">{formatAUD(product.price * qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Summary and checkout */}
            <footer className="border-t border-orange-100 bg-amber-50/50 px-6 py-5">
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold text-orange-950/70">Subtotal</span>
                <span className="font-extrabold text-orange-950">{formatAUD(total)}</span>
              </div>
              <p className="mt-1 text-xs text-orange-950/50">
                100% of profits from this order fund recovery support services.
              </p>
              <button
                type="button"
                onClick={onCheckout}
                className="mt-4 w-full rounded-full bg-orange-600 py-3.5 text-lg font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
              >
                Checkout · {formatAUD(total)}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
