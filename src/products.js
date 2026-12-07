import { useEffect, useState } from 'react'
import { perfumes as defaults } from './data/perfumes.js'

const KEY = 'sylvane-products'

export function useProducts() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
      return Array.isArray(saved) ? saved : defaults
    } catch {
      return defaults
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(products))
  }, [products])

  // One entry point for both add and edit: a draft with an id updates, without adds.
  function save(draft) {
    setProducts((current) =>
      draft.id
        ? current.map((product) => (product.id === draft.id ? { ...product, ...draft } : product))
        : [...current, { ...draft, id: `p-${Date.now().toString(36)}` }],
    )
  }

  function remove(id) {
    setProducts((current) => current.filter((product) => product.id !== id))
  }

  function reset() {
    setProducts(defaults)
  }

  return { products, save, remove, reset }
}
