import { useEffect, useRef } from 'react'
import { useCart } from './CartContext.jsx'
import { SHOW_PRICE, formatINR } from '../data.js'

export default function CartDrawer() {
  const { open, closeCart, lines, count, subtotal, setItem, clear } = useCart()
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current && panel.current.focus()
    return () => {
      removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, closeCart])

  return (
    <div className={'cart-wrap' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="cart-scrim" onClick={closeCart} />
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label="Your cart" ref={panel} tabIndex={-1}>
        <header className="cart-head">
          <h2>Your cart{count > 0 && <small> · {count}</small>}</h2>
          <button type="button" className="cart-x" onClick={closeCart} aria-label="Close cart">×</button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <a className="btn" href="#collection" onClick={closeCart}>Browse the collection</a>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {lines.map((l) => (
                <li key={l.key}>
                  <div className="ci-info">
                    <b>{l.name}</b>
                    <span>{l.size}</span>
                    <div className="qty">
                      <button type="button" onClick={() => setItem(l.key, l.qty - 1)} aria-label={`Decrease ${l.name}`}>−</button>
                      <output aria-live="polite">{l.qty}</output>
                      <button type="button" onClick={() => setItem(l.key, l.qty + 1)} aria-label={`Increase ${l.name}`}>+</button>
                    </div>
                  </div>
                  <div className="ci-side">
                    {SHOW_PRICE && <span className="ci-price">{formatINR(l.amount * l.qty)}</span>}
                    <button type="button" className="ci-rm" onClick={() => setItem(l.key, 0)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="cart-foot">
              {SHOW_PRICE && (
                <div className="sub"><span>Subtotal</span><b>{formatINR(subtotal)}</b></div>
              )}
              <a className="btn solid wide" href="/checkout">Checkout</a>
              <button type="button" className="clear" onClick={clear}>Clear cart</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
