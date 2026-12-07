import { useState } from 'react'
import './Footer.css'

const shop = ['Tất cả nước hoa', 'Bộ sưu tập', 'Bộ khám phá', 'Bộ quà tặng', 'Nạp lại', 'Giao hàng & Đổi trả']
const socials = ['Instagram', 'TikTok', 'Pinterest']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <h2 className="display">Là người đầu tiên biết</h2>

          <div>
            <form className="footer__form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="newsletter">
                Địa chỉ email
              </label>
              <input
                id="newsletter"
                type="email"
                name="email"
                placeholder="Nhập địa chỉ email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit">Đăng ký</button>
            </form>
            <p className="footer__note" role="status">
              {sent
                ? 'Cảm ơn bạn — hãy kiểm tra hộp thư để xác nhận.'
                : 'Mùi hương mới, hàng về và ưu đãi riêng cho thành viên.'}
            </p>
          </div>
        </div>

        <div className="footer__main">
          <div className="footer__brand">
            <p className="footer__logo">Sylvane</p>
            <p>Nước hoa thực vật, làm ra để nạp lại.</p>
          </div>

          <nav className="footer__col" aria-label="Cửa hàng">
            <h3>Cửa hàng</h3>
            <ul>
              {shop.map((item) => (
                <li key={item}>
                  <a href="/#featured">{item}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Mạng xã hội">
            <h3>Mạng xã hội</h3>
            <ul>
              {socials.map((item) => (
                <li key={item}>
                  <a href="/">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Sylvane Perfume House. Bảo lưu mọi quyền.</p>
          <div className="footer__legal">
            <a href="/admin">Quản trị</a>
            <a href="/">Chính sách bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
