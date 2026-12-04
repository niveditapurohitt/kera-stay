import { useState } from 'react'
import { SHOW_PRICE, formatINR } from '../data.js'
import { useCart } from '../cart/CartContext.jsx'

export default function CheckoutPage() {
  const { lines, subtotal, setItem, count } = useCart()
  const [submitted, setSubmitted] = useState(false)

  function placeOrder(event) {
    event.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="checkout-page">
      <header className="hdr checkout-hdr">
        <a className="brand" href="/" aria-label="Kera Stay home">KERA <i>STAY</i></a>
        <a className="checkout-back" href="/#collection">Continue shopping</a>
      </header>

      <div className="checkout-wrap">
        <div className="checkout-heading">
          <p className="eyebrow">Kera Stay · Fusion</p>
          <h1>{submitted ? 'Thank you' : 'Checkout'}</h1>
          <p>{submitted ? 'Your details are ready. Online payment and order submission are not connected yet.' : 'A few details, then your Fusion ritual is on its way.'}</p>
        </div>

        {submitted ? (
          <section className="checkout-success">
            <span className="checkout-check" aria-hidden="true">✓</span>
            <h2>Checkout details saved</h2>
            <p>This is a checkout preview. No payment has been taken and no order has been submitted.</p>
            <a className="btn solid" href="/">Return to Kera Stay</a>
          </section>
        ) : lines.length === 0 ? (
          <section className="checkout-empty">
            <h2>Your bag is empty</h2>
            <p>Add a product to your bag before checking out.</p>
            <a className="btn solid" href="/#collection">Browse the collection</a>
          </section>
        ) : (
          <div className="checkout-grid">
            <form className="checkout-form" onSubmit={placeOrder}>
              <section className="checkout-section">
                <div className="checkout-section-title"><span>01</span><h2>Contact</h2></div>
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+91" required /></label>
              </section>
              <section className="checkout-section">
                <div className="checkout-section-title"><span>02</span><h2>Delivery address</h2></div>
                <div className="checkout-fields two">
                  <label>First name<input name="firstName" autoComplete="given-name" required /></label>
                  <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
                </div>
                <label>Address<input name="address" autoComplete="street-address" required /></label>
                <div className="checkout-fields two">
                  <label>City<input name="city" autoComplete="address-level2" required /></label>
                  <label>PIN code<input name="postalCode" inputMode="numeric" autoComplete="postal-code" required /></label>
                </div>
                <label>State<input name="state" autoComplete="address-level1" required /></label>
                <label className="checkout-checkbox"><input type="checkbox" name="updates" /> Send me product and order updates</label>
              </section>
              <button className="btn solid checkout-submit" type="submit">Review checkout</button>
              <p className="checkout-note">Secure payment options will be available when checkout is connected.</p>
            </form>

            <aside className="checkout-summary">
              <div className="checkout-summary-head"><h2>Your bag</h2><span>{count} item{count === 1 ? '' : 's'}</span></div>
              <ul className="checkout-items">
                {lines.map((item) => (
                  <li key={item.key}>
                    <div className="checkout-item-image"><span>{item.no}</span></div>
                    <div className="checkout-item-info">
                      <b>{item.name}</b><span>{item.size}</span>
                      <div className="checkout-qty">
                        <button type="button" onClick={() => setItem(item.key, item.qty - 1)} aria-label={`Remove one ${item.name}`}>−</button>
                        <output>{item.qty}</output>
                        <button type="button" onClick={() => setItem(item.key, item.qty + 1)} aria-label={`Add one ${item.name}`}>+</button>
                      </div>
                    </div>
                    {SHOW_PRICE && <span className="checkout-item-price">{formatINR(item.amount * item.qty)}</span>}
                  </li>
                ))}
              </ul>
              {SHOW_PRICE && <div className="checkout-total"><span>Subtotal</span><b>{formatINR(subtotal)}</b></div>}
              <p className="checkout-shipping">Shipping and applicable taxes are calculated at the next step.</p>
              <a className="checkout-edit" href="/#collection">← Edit your bag</a>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}
