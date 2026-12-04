import Reveal from './Reveal.jsx'

const SITES = ['kerastay.com', 'kerastay.in', 'kerastay.online']

export default function Contact() {
  return (
    <section className="sec contact" id="contact">
      <div className="in">
        <Reveal className="eyebrow">Find Kera Stay</Reveal>
        <Reveal as="h2" d={0.08}>Visit us online</Reveal>
        <div className="cgrid">
          <Reveal>
            <b>Websites</b>
            {SITES.map((s) => (
              <a key={s} href={'https://' + s} target="_blank" rel="noopener">{s}</a>
            ))}
          </Reveal>
          <Reveal d={0.1}>
            <b>Email</b>
            <span>kerastayhaircare@gmail.com</span>
          </Reveal>
          <Reveal d={0.2}>
            <b>Address</b>
            <span>C-P-13, Ground Floor, Alwar Road, Industrial Area, Mansar 122051</span>
          </Reveal>
        </div>
        <Reveal as="p" className="foot">Product descriptions follow the printed pack labels.</Reveal>
      </div>
    </section>
  )
}
