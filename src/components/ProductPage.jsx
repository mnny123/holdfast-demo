import { useEffect, useRef, useState } from 'react'
import { PRODUCTS, formatAUD } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductImage from './ProductImage'
import Breadcrumbs from './Breadcrumbs'
import E from './Editable'

/**
 * Dedicated product detail page (its own /product/<id> route).
 * Large mockup that recolours live, five colour swatches, a quantity
 * selector, a prominent Add to Cart button, breadcrumbs and internal
 * links to the other products. Page title and meta live in App.
 */
export default function ProductPage({ product, onBack, showToast, onOpenProduct, onGoHome, onGoProducts }) {
  const { addItem } = useCart()
  const [colorIdx, setColorIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const backRef = useRef(null)
  const color = product.colors[colorIdx]

  // Reset selection when switching products and move focus to the back
  // button so keyboard users land somewhere sensible on "navigation"
  useEffect(() => {
    setColorIdx(0)
    setQty(1)
    backRef.current?.focus()
  }, [product])

  const related = PRODUCTS.filter((p) => p.id !== product.id)

  const handleAdd = () => {
    addItem(product, color, qty)
    showToast(
      qty > 1
        ? `Added ${qty} x ${product.name} (${color.name}) to cart`
        : `Added ${product.name} (${color.name}) to cart`,
    )
  }

  return (
    <section className="bg-gradient-to-b from-amber-100 via-orange-50 to-white pb-20 pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', onClick: onGoHome },
            { label: 'Products', onClick: onGoProducts },
            { label: product.name },
          ]}
        />
        <button
          ref={backRef}
          type="button"
          onClick={onBack}
          className="mb-8 flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-orange-700 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to shop
        </button>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Live-recolouring mockup */}
          <div className="flex items-center justify-center rounded-3xl bg-white p-8 shadow-xl shadow-orange-100/60 ring-1 ring-orange-100">
            <div className="flex h-80 items-center justify-center sm:h-96">
              <ProductImage product={product} color={color} />
            </div>
          </div>

          {/* Details */}
          <div>
            {product.badge && (
              <span className="mb-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
                {product.badge}
              </span>
            )}
            <E k={`product-${product.id}-name`} as="h1" className="text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
              {product.name}
            </E>
            <p className="mt-2 text-xl italic text-orange-950/70">
              “<E k={`product-${product.id}-slogan`}>{product.slogan}</E>”
            </p>
            <p className="mt-4 text-3xl font-extrabold text-orange-600">{formatAUD(product.price)}</p>

            <E k={`product-${product.id}-description`} as="p" className="mt-6 leading-relaxed text-orange-950/70">
              {product.description}
            </E>

            {/* Spec list (placeholder details) */}
            <dl className="mt-6 space-y-2 rounded-2xl bg-amber-50/70 p-5">
              {product.specs.map((spec, i) => (
                <div key={spec.label} className="flex gap-3 text-sm">
                  <dt className="w-28 shrink-0 font-bold text-orange-950">{spec.label}</dt>
                  <E k={`product-${product.id}-spec-${i}`} as="dd" className="text-orange-950/70">{spec.value}</E>
                </div>
              ))}
            </dl>

            {/* Colour swatches */}
            <fieldset className="mt-7">
              <legend className="text-sm font-bold uppercase tracking-widest text-orange-600">
                Colour: <span className="normal-case tracking-normal text-orange-950">{color.name}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(i)}
                    aria-label={`Colour ${c.name}`}
                    aria-pressed={i === colorIdx}
                    className={`h-11 w-11 rounded-full border border-orange-200 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                      i === colorIdx
                        ? 'scale-110 ring-2 ring-orange-600 ring-offset-2'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </fieldset>

            {/* Quantity selector */}
            <div className="mt-7 flex items-center gap-4">
              <span id={`qty-label-${product.id}`} className="text-sm font-bold uppercase tracking-widest text-orange-600">
                Quantity
              </span>
              <div
                className="flex items-center rounded-full border border-orange-200 bg-white"
                role="group"
                aria-labelledby={`qty-label-${product.id}`}
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-4 py-2.5 text-lg font-bold text-orange-950/70 transition hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600"
                >
                  −
                </button>
                <span className="min-w-8 text-center font-bold text-orange-950" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="px-4 py-2.5 text-lg font-bold text-orange-950/70 transition hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              type="button"
              onClick={handleAdd}
              className="mt-8 w-full rounded-full bg-orange-600 py-4 text-lg font-bold text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:w-auto sm:px-14"
            >
              Add to Cart · {formatAUD(product.price * qty)}
            </button>
            <p className="mt-3 text-sm text-orange-950/60">
              🌅 100% of profits go to addiction recovery support.
            </p>
          </div>
        </div>

        {/* Internal links to the other two products */}
        <div className="mt-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-orange-950">You might also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenProduct(p)}
                className="flex items-center gap-5 rounded-3xl border border-orange-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-600"
              >
                <div className="flex h-28 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber-50 p-2">
                  <ProductImage product={p} />
                </div>
                <div>
                  <p className="font-bold text-orange-950">{p.name}</p>
                  <p className="mt-0.5 text-sm italic text-orange-950/60">“{p.slogan}”</p>
                  <p className="mt-1.5 font-extrabold text-orange-600">{formatAUD(p.price)}</p>
                  <p className="mt-1 text-xs font-semibold text-orange-700">View details and colours</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
