import Reveal from './Reveal.jsx'
import { STEPS } from '../data.js'

export default function Ritual() {
  return (
    <section className="sec" id="ritual">
      <div className="in">
        <Reveal className="eyebrow">The ritual</Reveal>
        <Reveal as="h2" d={0.08}>Cleanse, nourish, finish</Reveal>
        <Reveal as="p" className="lead" d={0.16}>
          The serum label asks you to use it with the Kera Stay Professional Shampoo and Hair Mask. This is the order they go in.
        </Reveal>
        <div className="steps">
          {STEPS.map(([name, sub, text], i) => (
            <Reveal key={name} className="step" d={i * 0.08}>
              <div className="n">{i + 1}</div>
              <h3>{name}<small>{sub}</small></h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
