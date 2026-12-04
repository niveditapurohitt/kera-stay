import { useEffect, useState } from 'react'
import { SHOW_PRICE, VIEWS, formatINR } from '../data.js'
import { renderSnapshots } from '../scene/snapshots.js'
import { useCart } from '../cart/CartContext.jsx'

export default function ProductPage({ product }) {
  const [image, setImage] = useState('')
  const { add, count, openCart } = useCart()
  const details = VIEWS.find((view) => view.id === product.key)

  useEffect(() => {
    let cancelled = false
    renderSnapshots([product.key], (key, url) => {
      if (!cancelled && key === product.key) setImage(url || '')
    })
    return () => { cancelled = true }
  }, [product.key])

  if (!details) return null

  return (
    <main className="product-page">
      <header className="hdr product-hdr">
        <a className="brand" href="/" aria-label="Kera Stay home">KERA <i>STAY</i></a>
        <div className="hdr-right">
          <a className="product-back" href="/#collection">Collection</a>
          <button type="button" className="cart-btn" onClick={openCart} aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z" />
              <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
            </svg>
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
        </div>
      </header>

      <section className="product-hero">
        <div className="product-image">
          {image ? <img src={image} alt={product.name} /> : <div className="product-image-ph" aria-hidden="true" />}
          <span className="product-no">{product.no}</span>
        </div>
        <div className="product-copy">
          <a className="back-link" href="/#collection">← Back to collection</a>
          <p className="eyebrow">{details.eyebrow}</p>
          <h1>{product.name}</h1>
          <p className="product-tagline">{product.tagline}</p>
          <p className="product-desc">{details.desc}</p>
          <p className="product-volume">{product.size}</p>
          {SHOW_PRICE && <p className="product-price">{formatINR(product.amount)}</p>}
          <button type="button" className="btn solid product-add" onClick={() => add(product.key)}>Add to cart</button>
          <div className="product-facts">
            {details.facts.map(([label, value]) => (
              <div key={label}><b>{label}</b><span>{value}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-more">
        <div className="product-how">
          <p className="eyebrow">{details.useK}</p>
          <h2>Made for your routine.</h2>
          <p>{details.useP}</p>
          <div className="chips product-chips">{details.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
        </div>
        <div className="product-details-list">
          {details.items.map((item, i) => (
            <article key={item.title}>
              <span className="product-detail-num">0{i + 1}</span>
              <div><p className="eyebrow">{item.k}</p><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>
      <footer className="product-footer"><a className="btn" href="/#collection">Explore the collection</a></footer>
    </main>
  )
}
