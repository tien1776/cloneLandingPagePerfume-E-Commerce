import { useState } from 'react'
import { ArrowRight, Bag } from './Icons.jsx'
import './Nav.css'

const links = [
  ['Cửa hàng', '/#featured'],
  ['Bộ sưu tập', '/#collection'],
  ['Tạp chí', '/#guide'],
]

export default function Nav({ cart, solid = false }) {
  const [open, setOpen] = useState(false)

  return (
    <header className={`nav${solid ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__logo" href="/">
          Sylvane
        </a>

        <nav className="nav__menu" id="nav-menu" aria-label="Danh mục chính">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__cta" href="/#discovery">
            Tìm mùi hương
            <span className="nav__cta-arrow">
              <ArrowRight size={13} />
            </span>
          </a>
          <a className="nav__cart" href="/cart" aria-label={`Giỏ hàng, ${cart} sản phẩm`}>
            <Bag />
            <span className="nav__badge" aria-hidden="true">
              {cart}
            </span>
          </a>
          <button
            className="nav__burger"
            type="button"
            aria-label="Mở danh mục"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
