import { useState } from 'react'
import { ArrowRight } from '../components/Icons.jsx'
import './Shop.css'
import './Admin.css'

const blank = {
  name: '',
  size: 'Eau de parfum · 50 ml',
  price: '',
  notes: '',
  image: '/images/product-1.jpg',
}

const money = (value) => `$${value}`

export default function Admin({ store }) {
  const [draft, setDraft] = useState(blank)
  const [status, setStatus] = useState('')
  const editing = Boolean(draft.id)

  const set = (field) => (event) => setDraft({ ...draft, [field]: event.target.value })

  function submit(event) {
    event.preventDefault()
    const name = draft.name.trim()
    if (!name) return
    store.save({
      ...draft,
      name,
      price: Math.max(0, Number(draft.price) || 0),
      size: draft.size.trim() || blank.size,
      notes: draft.notes.trim(),
      image: draft.image.trim() || blank.image,
      alt: `Chai nước hoa ${name}`,
    })
    setStatus(editing ? `Đã cập nhật ${name}.` : `Đã thêm ${name}.`)
    setDraft(blank)
  }

  function edit(product) {
    setDraft(product)
    setStatus('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function remove(product) {
    if (!window.confirm(`Xóa "${product.name}"?`)) return
    store.remove(product.id)
    if (draft.id === product.id) setDraft(blank)
    setStatus(`Đã xóa ${product.name}.`)
  }

  function reset() {
    if (!window.confirm('Khôi phục 4 sản phẩm gốc? Các thay đổi sẽ mất.')) return
    store.reset()
    setDraft(blank)
    setStatus('Đã khôi phục dữ liệu gốc.')
  }

  return (
    <main className="page" tabIndex={-1}>
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">[ Quản trị ]</p>
          <h1 className="display">{editing ? 'Sửa sản phẩm' : 'Sản phẩm'}</h1>
          <p className="page__lead">
            Thêm, sửa, xóa sản phẩm — thay đổi hiện ngay trên trang chủ và trong giỏ. Dữ liệu lưu
            trong trình duyệt này.
          </p>
        </header>

        <div className="admin-layout">
          <form className="admin-form" onSubmit={submit}>
            <h2>{editing ? draft.name : 'Thêm sản phẩm'}</h2>

            <div className="field">
              <label htmlFor="p-name">Tên sản phẩm</label>
              <input
                id="p-name"
                value={draft.name}
                onChange={set('name')}
                required
                autoComplete="off"
              />
            </div>

            <div className="field">
              <label htmlFor="p-size">Dung tích / loại</label>
              <input id="p-size" value={draft.size} onChange={set('size')} />
            </div>

            <div className="field">
              <label htmlFor="p-price">Giá (USD)</label>
              <input
                id="p-price"
                type="number"
                min="0"
                step="1"
                value={draft.price}
                onChange={set('price')}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="p-notes">Mô tả hương</label>
              <textarea id="p-notes" rows="3" value={draft.notes} onChange={set('notes')} />
            </div>

            <div className="field">
              <label htmlFor="p-image">Đường dẫn ảnh</label>
              <div className="admin-image">
                <input
                  id="p-image"
                  value={draft.image}
                  onChange={set('image')}
                  placeholder="/images/product-1.jpg"
                />
                {draft.image && <img src={draft.image} alt="" />}
              </div>
            </div>

            <div className="admin-form__actions">
              <button className="btn btn--dark" type="submit">
                {editing ? 'Lưu thay đổi' : 'Thêm sản phẩm'}
                <span className="btn__icon">
                  <ArrowRight />
                </span>
              </button>
              {editing && (
                <button
                  className="admin-cancel"
                  type="button"
                  onClick={() => {
                    setDraft(blank)
                    setStatus('')
                  }}
                >
                  Hủy
                </button>
              )}
            </div>

            <p className="admin-status" role="status">
              {status}
            </p>
          </form>

          <div>
            <div className="admin-head">
              <h2>{store.products.length} sản phẩm</h2>
              <button className="admin-reset" type="button" onClick={reset}>
                Khôi phục dữ liệu gốc
              </button>
            </div>

            {store.products.length === 0 ? (
              <p className="admin-empty">Chưa có sản phẩm nào. Thêm ở form bên trái.</p>
            ) : (
              <ul className="admin-list">
                {store.products.map((product) => (
                  <li
                    className={`admin-item${product.id === draft.id ? ' is-editing' : ''}`}
                    key={product.id}
                  >
                    <img src={product.image} alt="" />
                    <div className="admin-item__body">
                      <h3>{product.name}</h3>
                      <p className="admin-item__meta">
                        {product.size} · {money(product.price)}
                      </p>
                      {product.notes && <p className="admin-item__notes">{product.notes}</p>}
                    </div>
                    <div className="admin-item__actions">
                      <button type="button" onClick={() => edit(product)}>
                        Sửa
                      </button>
                      <button
                        className="is-danger"
                        type="button"
                        onClick={() => remove(product)}
                      >
                        Xóa
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
