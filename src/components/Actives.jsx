import Reveal from './Reveal.jsx'
import { ACTIVES } from '../data.js'

export default function Actives() {
  return (
    <section className="sec actives" id="actives">
      <div className="in">
        <Reveal className="eyebrow">The Fusion collection</Reveal>
        <Reveal as="h2" d={0.08}>Three actives, named on every pack</Reveal>
        <Reveal as="p" className="lead" d={0.16}>
          Argan oil, jojoba seed oil and goji berry sit on the front of the shampoo and the hair mask. The collection is made for hair that has been coloured, straightened or otherwise treated.
        </Reveal>
        <div className="grid3">
          {ACTIVES.map(([name, text], i) => (
            <Reveal key={name} d={i * 0.1}>
              <h3>{name}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="also">
          <b>Also in the mask, from its ingredient list:</b> hydrolyzed keratin, silk protein, sweet almond oil, coconut oil, olive oil, aloe vera leaf extract, panthenol, niacinamide, tocopherol and grape seed extract.
        </Reveal>
      </div>
    </section>
  )
}
