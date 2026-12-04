import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import { COLLECTION, SHOW_PRICE, RITUAL_PRICE } from '../data.js'
import { renderSnapshots } from '../scene/snapshots.js'
import { useCart } from '../cart/CartContext.jsx'

export default function Collection() {
  const [shots, setShots] = useState({})
  const { add, addAll } = useCart()

  // render the three GLB files once into images for the cards
  useEffect(() => {
    let cancelled = false
    renderSnapshots(COLLECTION.map((p) => p.key), (key, url) => {
      if (!cancelled) setShots((s) => ({ ...s, [key]: url || 'failed' }))
    })
    return () => { cancelled = true }
  }, [])

  return (
    <section className="sec collection" id="collection">
      <div className="in">
        <Reveal className="eyebrow">Collection</Reveal>
        <Reveal as="h2" d={0.08}>Three steps. One complete ritual.</Reveal>
        <Reveal as="p" className="lead" d={0.16}>
          Cleanse, nourish and finish with a considered three-step ritual, designed around the Fusion collection.
        </Reveal>

        <div className="cards">
          {COLLECTION.map((p, i) => (
            <Reveal as="article" className="card" d={i * 0.1} key={p.key}>
              <div className="shot">
                <span className="no">{p.no}</span>
                {shots[p.key] && shots[p.key] !== 'failed' ? (
                  <img src={shots[p.key]} alt={`${p.name}, ${p.size}`} width="720" height="820" />
                ) : (
                  <div className={'ph' + (shots[p.key] === 'failed' ? ' off' : '')} aria-hidden="true" />
                )}
              </div>
              <div className="cbody">
                <div className="meta">{p.size}</div>
                <h3>{p.name}</h3>
                <p className="tag">{p.tagline}</p>
                <p className="info">{p.info}</p>
                <div className="cfoot">
                  {SHOW_PRICE && <span className="price">{p.price}</span>}
                  <div className="acts">
                    <button type="button" className="btn solid" onClick={() => add(p.key)}>Add to cart</button>
                    <a className="btn" href={`/products/${p.slug}`}>Details</a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {SHOW_PRICE && (
          <Reveal className="bundle">
            <div>
              <b>Complete the ritual</b>
              <span>Fusion Nourishing Shampoo + Hair Mask + Hair Serum</span>
            </div>
            <button type="button" className="btn solid" onClick={addAll}>Add all three · {RITUAL_PRICE}</button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
