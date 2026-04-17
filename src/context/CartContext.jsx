/* eslint-disable react-refresh/only-export-components -- useCart is intentionally colocated with CartProvider */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'glossier-cart-v1'

const CartContext = createContext(null)

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitial)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((product, variantId) => {
    const vid = variantId ?? product.defaultVariantId
    const variant = product.variants?.find((v) => v.id === vid) ?? product.variants?.[0]
    const unitPrice = variant?.price ?? product.price
    const priceFormatted = variant?.priceFormatted ?? product.priceFormatted
    const variantLabel = variant?.label ?? ''

    setItems((prev) => {
      const idx = prev.findIndex((l) => l.productId === product.id && l.variantId === vid)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 }
        return next
      }
      return [
        ...prev,
        {
          lineId: `${product.id}__${vid}__${Date.now()}`,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          variantId: vid,
          variantLabel,
          quantity: 1,
          unitPrice,
          priceFormatted,
        },
      ]
    })
    setDrawerOpen(true)
  }, [])

  const updateQuantity = useCallback((lineId, quantity) => {
    setItems((prev) => {
      if (quantity < 1) return prev.filter((l) => l.lineId !== lineId)
      return prev.map((l) => (l.lineId === lineId ? { ...l, quantity } : l))
    })
  }, [])

  const removeItem = useCallback((lineId) => {
    setItems((prev) => prev.filter((l) => l.lineId !== lineId))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const subtotal = useMemo(
    () => items.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
    [items],
  )

  const count = useMemo(() => items.reduce((n, l) => n + l.quantity, 0), [items])

  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      subtotal,
      count,
      drawerOpen,
      setDrawerOpen,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart, subtotal, count, drawerOpen],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
