import { useEffect, useState } from 'react'
import { FREE_SHIPPING_FROM, SHIPPING_FEE, TAX_RATE } from './data/perfumes.js'

const KEY = 'sylvane-cart'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => typeof item.id === 'string' && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.min(9, Math.floor(item.qty)) }))
  } catch {
    return []
  }
}

export function useCart(products) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  // Drop cart entries whose product was deleted in the admin page.
  useEffect(() => {
    setItems((current) =>
      current.filter((item) => products.some((product) => product.id === item.id)),
    )
  }, [products])

  function add(product) {
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
        : [...current, { id: product.id, qty: 1 }],
    )
  }

  function setQty(id, qty) {
    setItems((current) =>
      qty < 1
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, qty } : item)),
    )
  }

  function remove(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function clear() {
    setItems([])
  }

  const lines = items
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.id),
    }))
    .filter((line) => line.product)
  const count = lines.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0)
  const shipping = count === 0 ? 0 : subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  // VAT on goods only, rounded to cents.
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100

  return {
    lines,
    count,
    subtotal,
    shipping,
    tax,
    total: subtotal + tax + shipping,
    add,
    setQty,
    remove,
    clear,
  }
}
