import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { normalizeConfig } from '../data/catalog.js'
import { priceOf, shipDateISO } from '../lib/pricing.js'

const CartContext = createContext(null)
const STORAGE_KEY = 'monoform.cart.v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map((item, i) => ({
      id: item.id || `item-${i}`,
      qty: Math.max(1, Number(item.qty) || 1),
      config: normalizeConfig(item.config),
    }))
  } catch {
    return []
  }
}

function configKey(config) {
  return JSON.stringify(normalizeConfig(config))
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)
  const [open, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState(null)
  const [order, setOrder] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch { /* приватный режим */ }
  }, [items])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const addItem = useCallback((config, qty = 1) => {
    const cfg = normalizeConfig(config)
    const key = configKey(cfg)
    setItems((prev) => {
      const idx = prev.findIndex((it) => configKey(it.config) === key)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          config: cfg,
          qty,
        },
      ]
    })
    setLastAdded(cfg)
    setOrder(null)
    setOpen(true)
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }, [])

  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: Math.min(20, Math.max(0, qty)) } : it))
        .filter((it) => it.qty > 0),
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const count = useMemo(() => items.reduce((s, it) => s + it.qty, 0), [items])
  const subtotal = useMemo(() => items.reduce((s, it) => s + priceOf(it.config) * it.qty, 0), [items])
  const shipDate = useMemo(() => (items.length ? shipDateISO(4) : null), [items.length])

  const placeOrder = useCallback((payload) => {
    const number = `MF-${String(Date.now()).slice(-6)}`
    setOrder({ ...payload, number, items, total: payload?.total ?? subtotal })
    setItems([])
    return number
  }, [items, subtotal])

  const value = {
    items, count, subtotal, shipDate, open, setOpen,
    addItem, removeItem, setQty, clear, lastAdded, setLastAdded,
    order, placeOrder, setOrder,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart должен использоваться внутри CartProvider')
  return ctx
}
