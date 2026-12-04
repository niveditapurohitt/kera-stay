import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { COLLECTION } from '../data.js'

const CartContext = createContext(null)
const STORE = 'kerastay-cart'

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE) || '{}')
    const out = {}
    COLLECTION.forEach((p) => {
      const q = Number(raw[p.key])
      if (q > 0) out[p.key] = Math.min(q, 99)
    })
    return out
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [qty, setQty] = useState(load) // { shampoo: 1, ... }
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(qty)) } catch { /* private mode etc. */ }
  }, [qty])

  const add = useCallback((key) => {
    setQty((q) => ({ ...q, [key]: Math.min((q[key] || 0) + 1, 99) }))
    setOpen(true)
  }, [])
  const addAll = useCallback(() => {
    setQty((q) => {
      const n = { ...q }
      COLLECTION.forEach((p) => { n[p.key] = Math.min((n[p.key] || 0) + 1, 99) })
      return n
    })
    setOpen(true)
  }, [])
  const setItem = useCallback((key, n) => {
    setQty((q) => {
      const next = { ...q }
      if (n <= 0) delete next[key]
      else next[key] = Math.min(n, 99)
      return next
    })
  }, [])
  const clear = useCallback(() => setQty({}), [])

  const value = useMemo(() => {
    const lines = COLLECTION.filter((p) => qty[p.key]).map((p) => ({ ...p, qty: qty[p.key] }))
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.amount, 0),
      open,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add, addAll, setItem, clear,
    }
  }, [qty, open, add, addAll, setItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
