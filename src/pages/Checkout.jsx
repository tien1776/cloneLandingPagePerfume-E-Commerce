import { useEffect, useState } from 'react'
import { ArrowRight } from '../components/Icons.jsx'
import './Shop.css'

const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

export default function Checkout({ cart }) {
  const [placed, setPlaced] = useState(null)

  useEffect(() => {
    if (placed) document.querySelector('.checkout-done h1')?.focus()
  }, [placed])

  function handleSubmit(event) {
    event.preventDefault()
    if (cart.count === 0) return
    setPlaced({
      code: `SVN-${Math.floor(100000 + Math.random() * 900000)}`,
      email: event.target.email.value,
      total: cart.total,
    })
    cart.clear()
  }

  if (placed) {
    return (
      <main className="page" tabIndex={-1}>
        <div className="container">
          <div className="checkout-done">
            <p className="eyebrow">[ Đã đặt hàng ]</p>
            <h1 className="display" tabIndex={-1}>
              Cảm ơn bạn
            </h1>
            <p className="page__lead">
              Đơn của bạn đã được ghi nhận. Xác nhận đã gửi tới {placed.email}.
            </p>
            <p className="checkout-done__code">Mã đơn {placed.code}</p>
            <p className="summary__row summary__total">
              <span>Tổng thanh toán</span>
              <span>{money(placed.total)}</span>
            </p>
            <a className="btn btn--dark" href="/">
              Về trang chủ
              <span className="btn__icon">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </main>
    )
  }

  if (cart.count === 0) {
    return (
      <main className="page" tabIndex={-1}>
        <div className="container">
          <header className="page__head">
            <p className="eyebrow">[ Thanh toán ]</p>
            <h1 className="display">Chưa có gì để thanh toán</h1>
            <p className="page__lead">Thêm một chai nước hoa vào giỏ trước nhé.</p>
          </header>
          <a className="btn btn--dark" href="/#featured">
            Xem bộ sưu tập
            <span className="btn__icon">
              <ArrowRight />
            </span>
          </a>
        </div>
      </main>
    )
  }

  return (
    <main className="page" tabIndex={-1}>
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">[ Thanh toán ]</p>
          <h1 className="display">Hoàn tất đơn hàng</h1>
          <a className="page__back" href="/cart">
            ← Về giỏ hàng
          </a>
        </header>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="fields">
              <div className="field">
                <label htmlFor="name">Họ và tên</label>
                <input id="name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="phone">Số điện thoại</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required />
              </div>
              <div className="field">
                <label htmlFor="address">Địa chỉ</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="city">Thành phố</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="note">Ghi chú (không bắt buộc)</label>
                <textarea id="note" name="note" rows="3" />
              </div>
            </div>

            <div className="pay">
              <span className="pay__dot" aria-hidden="true" />
              <div>
                <strong>Thanh toán khi nhận hàng (COD)</strong>
                <p>Bản demo — chưa có giao dịch thật nào được thực hiện.</p>
              </div>
            </div>

            <button className="btn btn--dark" type="submit">
              Đặt hàng · {money(cart.total)}
              <span className="btn__icon">
                <ArrowRight />
              </span>
            </button>
          </form>

          <aside className="summary" aria-label="Tóm tắt đơn hàng">
            <h2>Đơn của bạn</h2>
            <ul className="summary__lines">
              {cart.lines.map((line) => (
                <li key={line.id}>
                  <img src={line.product.image} alt="" />
                  <span>
                    {line.product.name}
                    <small>× {line.qty}</small>
                  </span>
                  <span>{money(line.product.price * line.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="summary__row">
              <span>Tạm tính</span>
              <span>{money(cart.subtotal)}</span>
            </div>
            <div className="summary__row">
              <span>Thuế VAT (10%)</span>
              <span>{money(cart.tax)}</span>
            </div>
            <div className="summary__row">
              <span>Giao hàng</span>
              <span>{cart.shipping === 0 ? 'Miễn phí' : money(cart.shipping)}</span>
            </div>
            <div className="summary__row summary__total">
              <span>Tổng cộng</span>
              <span>{money(cart.total)}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
