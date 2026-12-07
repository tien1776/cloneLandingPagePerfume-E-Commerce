import { useEffect, useState } from 'react'
import { ArrowRight } from './Icons.jsx'
import './Products.css'

export default function Products({ products, onAdd }) {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  function add(perfume) {
    onAdd(perfume)
    setToast({ name: perfume.name, at: Date.now() })
  }

  return (
    <section className="section products" id="featured">
      <div className="container">
        <header className="products__head">
          <p className="eyebrow">[ Bán chạy ]</p>
          <h2 className="display">Mùi hương nổi bật</h2>
        </header>

        <div className="products__grid">
          {products.length === 0 && <p className="products__empty">Chưa có sản phẩm nào.</p>}
          {products.map((perfume) => (
            <article className="product" key={perfume.name} data-reveal>
              <img src={perfume.image} alt={perfume.alt} loading="lazy" />
              <p className="product__size">{perfume.size}</p>
              <h3>{perfume.name}</h3>
              <p className="product__notes">{perfume.notes}</p>
              <div className="product__row">
                <span className="product__price">${perfume.price}</span>
                <button
                  className="product__add"
                  type="button"
                  onClick={() => add(perfume)}
                  aria-label={`Thêm ${perfume.name} vào giỏ`}
                >
                  +
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="products__foot">
          <a className="btn btn--dark" href="/#discovery">
            Xem tất cả nước hoa
            <span className="btn__icon">
              <ArrowRight />
            </span>
          </a>
        </div>
      </div>

      <p
        className={`products__toast${toast ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast ? `Đã thêm ${toast.name} vào giỏ.` : ''}
      </p>
    </section>
  )
}
