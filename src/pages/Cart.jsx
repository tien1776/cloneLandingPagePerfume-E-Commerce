import { ArrowRight, Bag } from '../components/Icons.jsx'
import './Shop.css'

const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

export default function Cart({ cart }) {
  const { lines, count, subtotal, shipping, tax, total, setQty, remove } = cart

  return (
    <main className="page" tabIndex={-1}>
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">[ Giỏ hàng ]</p>
          <h1 className="display">Giỏ hàng của bạn</h1>
          <p className="page__lead">
            {count === 0
              ? 'Chưa có mùi hương nào trong giỏ.'
              : `${count} sản phẩm đang chờ bạn hoàn tất.`}
          </p>
        </header>

        {count === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">
              <Bag />
            </span>
            <h2>Giỏ hàng đang trống</h2>
            <p>Bắt đầu với một chai bạn thích — hoặc bộ khám phá ba mùi.</p>
            <a className="btn btn--dark" href="/#featured">
              Xem bộ sưu tập
              <span className="btn__icon">
                <ArrowRight />
              </span>
            </a>
          </div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-list">
              {lines.map((line) => (
                <li className="cart-item" key={line.id}>
                  <img src={line.product.image} alt={line.product.alt} />
                  <div>
                    <h2>{line.product.name}</h2>
                    <p className="cart-item__meta">{line.product.size}</p>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        aria-label={`Giảm số lượng ${line.product.name}`}
                      >
                        −
                      </button>
                      <span aria-live="polite">{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(line.id, Math.min(9, line.qty + 1))}
                        aria-label={`Tăng số lượng ${line.product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item__side">
                    <span className="cart-item__price">{money(line.product.price * line.qty)}</span>
                    <button
                      className="cart-item__remove"
                      type="button"
                      onClick={() => remove(line.id)}
                      aria-label={`Xóa ${line.product.name} khỏi giỏ`}
                    >
                      Xóa
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="summary" aria-label="Tóm tắt đơn hàng">
              <h2>Tóm tắt</h2>
              <div className="summary__row">
                <span>Tạm tính</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="summary__row">
                <span>Thuế VAT (10%)</span>
                <span>{money(tax)}</span>
              </div>
              <div className="summary__row">
                <span>Giao hàng</span>
                <span>{shipping === 0 ? 'Miễn phí' : money(shipping)}</span>
              </div>
              <div className="summary__row summary__total">
                <span>Tổng cộng</span>
                <span>{money(total)}</span>
              </div>
              <a className="btn btn--dark" href="/checkout">
                Thanh toán
                <span className="btn__icon">
                  <ArrowRight />
                </span>
              </a>
              <p className="summary__note">
                Miễn phí giao hàng cho đơn từ $75. Hai mẫu thử miễn phí kèm theo.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}
