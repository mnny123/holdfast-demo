import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// In-memory cart state, shared across the app for the session.
// (Deliberately not persisted to localStorage. This is a demo.)
//
// Lines are keyed by product AND colour, so the same product in two
// different colours shows up as two separate line items.
const CartContext = createContext(null)

const keyOf = (productId, colorName) => `${productId}::${colorName}`

export function CartProvider({ children }) {
  // items: [{ key, product, color, qty }]
  const [items, setItems] = useState([])

  const addItem = useCallback((product, color, qty = 1) => {
    const key = keyOf(product.id, color.name)
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { key, product, color, qty }]
    })
  }, [])

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  // Set an absolute quantity; dropping to 0 removes the line
  const setQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i)),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const { count, total } = useMemo(() => {
    let count = 0
    let total = 0
    for (const { product, qty } of items) {
      count += qty
      total += product.price * qty
    }
    return { count, total }
  }, [items])

  const value = useMemo(
    () => ({ items, addItem, removeItem, setQty, clearCart, count, total }),
    [items, addItem, removeItem, setQty, clearCart, count, total],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
