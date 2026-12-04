import { useEffect, useRef, useState } from 'react'
import { VIEWS } from '../data.js'
import { createScene } from '../scene/createScene.js'
import { useCart } from '../cart/CartContext.jsx'

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const isDesktop = () => matchMedia('(min-width:960px)').matches

function Callout({ it, i, setRef }) {
  return (
    <div className="co" style={{ '--i': i }} ref={(el) => setRef(i, el)}>
      <div className="num">{i + 1}</div>
      <div className="body">
        <div className="k">{it.k}</div>
        <h3>{it.title}</h3>
        <p>{it.text}</p>
      </div>
    </div>
  )
}

export default function Stage() {
  const { count, openCart } = useCart()
  const [view, setView] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const [status, setStatus] = useState('Setting the table…')
  const [ready, setReady] = useState(false)
  const [noGL, setNoGL] = useState(false)
  const [isStatic, setIsStatic] = useState(false)

  const canvasRef = useRef(null)
  const glRef = useRef(null)
  const scrollerRef = useRef(null)
  const stageRef = useRef(null)
  const linesRef = useRef(null)
  const sceneRef = useRef(null)
  const progRef = useRef(null)
  const calloutRefs = useRef([])
  const viewRef = useRef(0)
  const staticRef = useRef(false)
  viewRef.current = view

  const setCallout = (i, el) => { calloutRefs.current[i] = el }

  // leader lines from each callout to its hotspot on the pack
  const updateLines = (fade) => {
    const svg = linesRef.current
    const scene = sceneRef.current
    if (!svg || !scene) return
    if (!isDesktop()) { svg.style.display = 'none'; return }
    svg.style.display = ''
    svg.style.opacity = Math.max(0, (fade - 0.3) / 0.7)
    const stageBox = stageRef.current.getBoundingClientRect()
    VIEWS[viewRef.current].items.forEach((item, i) => {
      const card = calloutRefs.current[i]
      const g = svg.children[i]
      if (!card || !g) return
      const p = scene.project(item, viewRef.current)
      const r = card.getBoundingClientRect()
      const x0 = (item.side === 'l' ? r.right : r.left) - stageBox.left
      const y0 = r.top + Math.min(26, r.height / 2) - stageBox.top
      const xm = x0 + (p.x - x0) * 0.28
      g.children[0].setAttribute('d', `M${x0},${y0} L${xm},${y0} L${p.x},${p.y}`)
      for (let k = 1; k < 4; k++) {
        g.children[k].setAttribute(k === 3 ? 'x' : 'cx', p.x)
        g.children[k].setAttribute(k === 3 ? 'y' : 'cy', p.y)
      }
    })
  }
  const linesFn = useRef(updateLines)
  linesFn.current = updateLines

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js')
    const setHeight = () => root.style.setProperty('--sh', Math.max(640, Math.min(900, innerHeight)) + 'px')
    setHeight()
    addEventListener('resize', setHeight)

    // if the page is too short to scroll, fall back to a non-sticky layout
    const checkStatic = () => {
      if (staticRef.current) return
      if (root.scrollHeight - innerHeight < 120) {
        staticRef.current = true
        root.classList.add('static')
        setHeight()
        setIsStatic(true)
        sceneRef.current && sceneRef.current.setStatic(true)
      }
    }
    const t1 = setTimeout(checkStatic, 400)
    const t2 = setTimeout(checkStatic, 2000)
    addEventListener('load', checkStatic)

    const scene = createScene({
      canvas: canvasRef.current,
      glEl: glRef.current,
      scrollerEl: scrollerRef.current,
      stageEl: stageRef.current,
      onStatus: setStatus,
      onReady: () => setReady(true),
      onError: (kind) => { if (kind === 'webgl') { setNoGL(true); setReady(true) } },
      onLost: () => setReady(false),
      onSwapStart: () => setSwapping(true),
      onSwapMid: (i) => { viewRef.current = i; setView(i); setSwapping(false) },
      onProgress: (p) => { if (progRef.current) progRef.current.style.width = (p * 100).toFixed(2) + '%' },
      onFrame: (fade) => linesFn.current(fade),
    })
    sceneRef.current = scene
    if (staticRef.current && scene) scene.setStatic(true)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      removeEventListener('resize', setHeight)
      removeEventListener('load', checkStatic)
      scene && scene.dispose()
    }
  }, [])

  const goTo = (i) => {
    if (staticRef.current) {
      sceneRef.current && sceneRef.current.requestView(i)
      return
    }
    const sc = scrollerRef.current
    const top = sc.getBoundingClientRect().top + scrollY
    const span = sc.offsetHeight - stageRef.current.offsetHeight
    scrollTo({ top: top + span * ((i + 0.5) / VIEWS.length), behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const v = VIEWS[view]
  const left = v.items.map((it, i) => [it, i]).filter(([it]) => it.side === 'l')
  const right = v.items.map((it, i) => [it, i]).filter(([it]) => it.side !== 'l')

  return (
    <div className="scroller" id="scroller" ref={scrollerRef}>
      <section className="stage" id="top" ref={stageRef}>
        <header className="hdr">
          <a className="brand" href="#top" aria-label="Kera Stay home">KERA <i>STAY</i></a>
          <div className="hdr-right">
            <nav className="nav" aria-label="Sections">
              <a href="#collection">Collection</a>
              <a href="#actives">Actives</a>
              <a href="#ritual">Ritual</a>
              <a href="#contact">Contact</a>
            </nav>
            <button type="button" className="cart-btn" onClick={openCart} aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z" />
                <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
              </svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
          </div>
        </header>

        <div className="gl" ref={glRef}>
          <canvas ref={canvasRef} aria-label="3D product on an oak table. Drag to turn it." />
          <div className={'loading' + (ready ? ' done' : '')}>{status}</div>
          {noGL && (
            <div className="nogl" style={{ display: 'grid' }}>
              The 3D view needs WebGL, which this browser has turned off. The product details are below.
            </div>
          )}
        </div>

        <svg className="lines" ref={linesRef} aria-hidden="true" style={{ opacity: 0 }}>
          {v.items.map((_, i) => (
            <g key={view + '-' + i}>
              <path className="ln" />
              <circle className="ring" r="12" />
              <circle className="badge" r="11" />
              <text className="bn" textAnchor="middle" dominantBaseline="central">{i + 1}</text>
            </g>
          ))}
        </svg>

        <div className={'ui' + (swapping ? ' out' : '')}>
          <div className="col left">
            <div className="panel intro" key={view}>
              <div className="top">
                <div className="eyebrow">{v.eyebrow}</div>
                <div className="idx">0{view + 1}<span>/0{VIEWS.length}</span></div>
              </div>
              <h1>{v.title}</h1>
              <p className="desc">{v.desc}</p>
              <div className="facts">
                {v.facts.map(([k, val]) => (
                  <div key={k}><b>{k}</b><span>{val}</span></div>
                ))}
              </div>
              <div className="use"><b>{v.useK}</b><p>{v.useP}</p></div>
            </div>
            <div className="cos">
              {left.map(([it, i]) => <Callout key={view + '-' + i} it={it} i={i} setRef={setCallout} />)}
            </div>
          </div>
          <div className="col right">
            <div className="cos">
              {right.map(([it, i]) => <Callout key={view + '-' + i} it={it} i={i} setRef={setCallout} />)}
            </div>
          </div>
        </div>

        <div className="hint">{isStatic ? 'Drag to turn' : 'Scroll to explore · drag to turn'}</div>
        <nav className="tabs" aria-label="Choose a product">
          {VIEWS.map((t, i) => (
            <button key={t.id} type="button" className="tab" aria-pressed={i === view} onClick={() => goTo(i)}>
              <span>{t.tab}</span>
              <small>{t.sub}</small>
            </button>
          ))}
        </nav>
        <div className="prog"><i ref={progRef} /></div>
      </section>
    </div>
  )
}
