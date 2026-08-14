import { useCallback, useEffect, useRef, useState } from 'react'
import { PRODUCTS, formatAUD } from '../data/products'
import { useCart } from '../context/CartContext'
import { useEdit } from '../context/EditContext'
import ProductImage from './ProductImage'
import Reveal from './Reveal'
import E from './Editable'

const AUTO_ROTATE_MS = 3000 // auto-advance interval
const RESUME_AFTER_MS = 5000 // resume auto-rotation this long after the last interaction
const GLOW_RADIUS_PX = 520 // mouse distance at which the centre card's glow starts building

/**
 * "Wheel" carousel for the three products: the active product sits large and
 * full colour in the centre while the other two sit beside it smaller,
 * desaturated and faded, like the visible edge of a rotating drum. Positions
 * animate with an eased transform so rotation feels physical.
 *
 * The centred card IS the button: as the mouse moves closer it scales up
 * slightly and its orange glow brightens. Clicking anywhere on the card
 * opens the product's own page. Clicking a side product centres it first.
 */
export default function ProductCarousel({ showToast, onOpenProduct }) {
  const { addItem } = useCart()
  const { editMode } = useEdit()
  const n = PRODUCTS.length
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  // 0 to 1: how close the mouse is to the centre card, drives glow + scale
  const [glow, setGlow] = useState(0)
  const interactTimer = useRef(null)
  const wheelRef = useRef(null)

  // Any manual interaction pauses auto-rotation, resuming after a quiet period
  const noteInteraction = useCallback(() => {
    setInteracting(true)
    clearTimeout(interactTimer.current)
    interactTimer.current = setTimeout(() => setInteracting(false), RESUME_AFTER_MS)
  }, [])

  useEffect(() => () => clearTimeout(interactTimer.current), [])

  // Edit mode freezes the wheel so text can be clicked and retyped
  const paused = hovering || focused || interacting || editMode

  // Auto-rotate every 3 seconds while not paused
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % n), AUTO_ROTATE_MS)
    return () => clearInterval(id)
  }, [paused, n])

  const goTo = useCallback(
    (index) => {
      setActive(((index % n) + n) % n)
      noteInteraction()
    },
    [n, noteInteraction],
  )

  const prev = () => goTo(active - 1)
  const next = () => goTo(active + 1)

  // Shortest signed distance from the active slide (wraps around the wheel)
  const offsetFor = (i) => {
    let d = (i - active) % n
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    return d
  }

  // Wheel geometry per slot: x is % of the card's own width, so it scales
  // naturally with the responsive card size.
  const slotStyle = (d) => {
    const abs = Math.abs(d)
    const dir = Math.sign(d)
    if (abs === 0) return { x: 0, scale: 1, opacity: 1, gray: 0, z: 30 }
    if (abs === 1) return { x: dir * 92, scale: 0.72, opacity: 0.55, gray: 0.9, z: 20 }
    return { x: dir * 200, scale: 0.4, opacity: 0, gray: 1, z: 0 }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    }
  }

  // Proximity tracking: the closer the cursor gets to the centre of the
  // wheel, the brighter the centre card's neon orange halo and the larger
  // the card grows
  const handleMouseMove = (e) => {
    const rect = wheelRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
    setGlow(Math.max(0, Math.min(1, 1 - dist / GLOW_RADIUS_PX)))
  }

  // Quick add from the carousel uses the product's first colour. The detail
  // page is where shoppers pick from all five colours.
  const handleAdd = (product) => {
    const color = product.colors[0]
    addItem(product, color)
    showToast(`Added ${product.name} (${color.name}) to cart`)
    noteInteraction()
  }

  const activeProduct = PRODUCTS[active]

  return (
    <section id="products" className="overflow-hidden bg-gradient-to-b from-white via-amber-50 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Products</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
            Gear that gives everything back
          </h2>
          <p className="mt-4 text-lg text-orange-950/70">
            Our flagship stubby holder at {formatAUD(11.95)} and bottles from {formatAUD(17.95)}.
            Each comes in five colours and 100% of profits are donated.
          </p>
        </Reveal>

        <Reveal>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Product carousel"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => {
              setHovering(false)
              setGlow(0)
            }}
            onMouseMove={handleMouseMove}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
            }}
            className="relative mt-6 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            {/* Screen-reader announcement of the centred product */}
            <p className="sr-only" aria-live="polite">
              Showing {activeProduct.name}, {activeProduct.slogan}, {formatAUD(activeProduct.price)}
            </p>

            {/* The wheel */}
            <div ref={wheelRef} className="relative h-[520px] sm:h-[540px]">
              {PRODUCTS.map((product, i) => {
                const d = offsetFor(i)
                const s = slotStyle(d)
                const isCenter = d === 0
                return (
                  <div
                    key={product.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${n}: ${product.name}`}
                    aria-hidden={!isCenter}
                    onClick={() => {
                      if (!isCenter) goTo(i)
                    }}
                    className="absolute left-1/2 top-1/2 w-60 cursor-pointer sm:w-64"
                    style={{
                      transform: `translate(calc(-50% + ${s.x}%), -50%) scale(${s.scale})`,
                      opacity: s.opacity,
                      filter: `grayscale(${s.gray}) ${isCenter ? '' : 'saturate(0.6)'}`,
                      zIndex: s.z,
                      pointerEvents: s.opacity === 0 ? 'none' : 'auto',
                      transition:
                        'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, filter 0.7s ease',
                    }}
                  >
                    {/* The whole centre card is the button: click anywhere on
                        it (except Add to Cart) to open the product page. Its
                        scale and neon glow track mouse proximity via `glow`. */}
                    <div
                      role="button"
                      tabIndex={isCenter ? 0 : -1}
                      aria-label={`View details for ${product.name}`}
                      onClick={() => {
                        if (isCenter && !editMode) onOpenProduct(product)
                      }}
                      onKeyDown={(e) => {
                        if (isCenter && !editMode && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault()
                          onOpenProduct(product)
                        }
                      }}
                      className={`flex flex-col items-center rounded-3xl bg-white p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 ${
                        isCenter ? 'ring-1 ring-orange-100' : 'shadow-lg'
                      }`}
                      style={
                        isCenter
                          ? {
                              transform: `scale(${1 + glow * 0.05})`,
                              boxShadow: `0 25px 50px -12px rgba(234, 88, 12, ${0.2 + glow * 0.25}), 0 0 ${20 + glow * 60}px ${2 + glow * 20}px rgba(255, 115, 0, ${0.1 + glow * 0.45})`,
                              transition: 'transform 0.15s ease-out',
                            }
                          : undefined
                      }
                    >
                      {product.badge && (
                        <span className="mb-2 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                          {product.badge}
                        </span>
                      )}
                      <div className="flex h-48 items-center justify-center sm:h-52">
                        <ProductImage product={product} />
                      </div>
                      <E k={`product-${product.id}-name`} as="h3" className="mt-4 text-center text-lg font-bold text-orange-950">{product.name}</E>
                      <p className="mt-1 text-center text-sm italic text-orange-950/60">
                        “<E k={`product-${product.id}-slogan`}>{product.slogan}</E>”
                      </p>
                      <p className="mt-0.5 text-center text-xs text-orange-950/40">
                        {product.colors.length} colours available · tap for details
                      </p>
                      <p className="mt-2 text-xl font-extrabold text-orange-600">{formatAUD(product.price)}</p>
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAdd(product)
                        }}
                        className={`mt-4 w-full rounded-full bg-orange-600 py-2.5 font-bold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                          isCenter ? 'opacity-100' : 'pointer-events-none opacity-0'
                        }`}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                )
              })}

              {/* Arrows */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous product"
                className="absolute left-0 top-1/2 z-40 -translate-y-1/2 rounded-full border border-orange-100 bg-white p-3 text-orange-950 shadow-lg transition hover:scale-110 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600 sm:left-2"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next product"
                className="absolute right-0 top-1/2 z-40 -translate-y-1/2 rounded-full border border-orange-100 bg-white p-3 text-orange-950 shadow-lg transition hover:scale-110 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-orange-600 sm:right-2"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>

            {/* Dot indicators */}
            <div className="mt-2 flex justify-center gap-2" role="tablist" aria-label="Choose product">
              {PRODUCTS.map((product, i) => (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show ${product.name}`}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                    i === active ? 'w-7 bg-orange-600' : 'w-2.5 bg-orange-200 hover:bg-orange-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
