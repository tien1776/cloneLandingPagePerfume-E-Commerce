import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Guide from './components/Guide.jsx'
import Manifesto from './components/Manifesto.jsx'
import Collection from './components/Collection.jsx'
import Products from './components/Products.jsx'
import Reviews from './components/Reviews.jsx'
import Steps from './components/Steps.jsx'
import Discovery from './components/Discovery.jsx'
import Footer from './components/Footer.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Admin from './pages/Admin.jsx'
import { useProducts } from './products.js'
import { useCart } from './cart.js'
import { useRoute } from './router.js'

export default function App() {
  const store = useProducts()
  const cart = useCart(store.products)
  const path = useRoute()
  const isHome = !['/cart', '/checkout', '/admin'].includes(path)

  // Quiet scroll reveal: elements mark themselves with data-reveal.
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [path])

  useEffect(() => {
    const hash = window.location.hash
    document.querySelector('main')?.focus({ preventScroll: true })
    requestAnimationFrame(() => {
      const target = hash && document.querySelector(hash)
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
  }, [path])

  return (
    <>
      <Nav cart={cart.count} solid={!isHome} />
      {path === '/cart' ? (
        <Cart cart={cart} />
      ) : path === '/checkout' ? (
        <Checkout cart={cart} />
      ) : path === '/admin' ? (
        <Admin store={store} />
      ) : (
        <main tabIndex={-1}>
          <Hero />
          <Guide />
          <Manifesto />
          <Collection />
          <Products products={store.products} onAdd={cart.add} />
          <Reviews />
          <Steps />
          <Discovery />
        </main>
      )}
      <Footer />
    </>
  )
}
