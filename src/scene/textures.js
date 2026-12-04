import * as THREE from 'three'

// small seeded RNG so the procedural textures are stable between loads
export const rng = (seed) => {
  let e = seed
  return () => (e = (e * 16807) % 2147483647) / 2147483647
}

const toTexture = (canvas) => {
  const t = new THREE.CanvasTexture(canvas)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function wallTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 840
  const g = canvas.getContext('2d')
  const k = 60
  const yOf = (d) => (10.2 - d) * k
  const cx = 2048 / 2

  const bg = g.createLinearGradient(0, 0, 0, 840)
  bg.addColorStop(0, '#ebcdcd')
  bg.addColorStop(0.45, '#f6e2da')
  bg.addColorStop(0.75, '#f3dfd3')
  bg.addColorStop(1, '#ebd2c8')
  g.fillStyle = bg
  g.fillRect(0, 0, 2048, 840)

  const r = rng(11)
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '120,50,60'},${0.015 + r() * 0.03})`
    g.fillRect(r() * 2048, r() * 840, 1 + r() * 2, 1 + r() * 2)
  }

  const w = 4.1 * k
  const top = yOf(6.1)
  const bottom = yOf(0)
  const arch = (half, t, b) => {
    g.beginPath()
    g.moveTo(cx - half, b)
    g.lineTo(cx - half, t + half)
    g.arc(cx, t + half, half, Math.PI, 0)
    g.lineTo(cx + half, b)
    g.closePath()
  }

  g.save()
  g.shadowColor = 'rgba(255,236,224,.55)'
  g.shadowBlur = 90
  arch(w + 18, top - 18, bottom)
  g.fillStyle = 'rgba(255,232,220,.35)'
  g.fill()
  g.restore()

  const glow = g.createRadialGradient(cx, yOf(2.4), 10, cx, yOf(2.6), 5.2 * k)
  glow.addColorStop(0, '#fff8f2')
  glow.addColorStop(0.55, '#fae8de')
  glow.addColorStop(1, '#f0cfc7')
  arch(w, top, bottom)
  g.fillStyle = glow
  g.fill()

  g.save()
  arch(w, top, bottom)
  g.clip()
  g.lineWidth = 46
  g.strokeStyle = 'rgba(150,70,95,.10)'
  g.shadowColor = 'rgba(150,70,95,.28)'
  g.shadowBlur = 40
  arch(w, top, bottom)
  g.stroke()
  g.restore()

  g.strokeStyle = 'rgba(176,128,63,.75)'
  g.lineWidth = 2.2
  arch(w + 26, top - 26, bottom)
  g.stroke()
  g.strokeStyle = 'rgba(176,128,63,.35)'
  g.lineWidth = 1.4
  arch(w + 52, top - 52, bottom)
  g.stroke()

  const vig = g.createRadialGradient(cx, 840 * 0.42, 840 * 0.3, cx, 840 * 0.42, 2048 * 0.52)
  vig.addColorStop(0, 'rgba(120,50,70,0)')
  vig.addColorStop(1, 'rgba(120,50,70,.10)')
  g.fillStyle = vig
  g.fillRect(0, 0, 2048, 840)

  const t = toTexture(canvas)
  t.anisotropy = 4
  return t
}

export function leafShadowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 768
  const g = canvas.getContext('2d')
  const r = rng(5)
  const off = 5000
  g.shadowColor = 'rgba(130,60,80,.4)'
  g.shadowBlur = 26
  g.shadowOffsetX = off
  g.fillStyle = '#000'
  g.strokeStyle = '#000'

  const branch = (x0, y0, angle0, length, n) => {
    let x = x0
    let y = y0
    let a = angle0
    g.lineWidth = 5
    g.beginPath()
    g.moveTo(x - off, y)
    const pts = []
    for (let i = 0; i < n; i++) {
      a += (r() - 0.5) * 0.16 + 0.03
      x += Math.cos(a) * (length / n)
      y += Math.sin(a) * (length / n)
      g.lineTo(x - off, y)
      pts.push([x, y, a])
    }
    g.stroke()
    pts.forEach(([px, py, pa], i) => {
      const side = i % 2 ? 1 : -1
      const len = 70 + r() * 50 - i * 1.5
      g.save()
      g.translate(px - off, py)
      g.rotate(pa + side * (0.9 + r() * 0.4))
      g.beginPath()
      g.ellipse(len * 0.5, 0, len * 0.5, len * 0.2, 0, 0, Math.PI * 2)
      g.fill()
      g.restore()
    })
  }
  branch(1064, -20, Math.PI * 0.72, 880, 15)
  branch(804, -40, Math.PI * 0.62, 620, 11)
  branch(1044, 220, Math.PI * 0.95, 520, 9)
  return toTexture(canvas)
}

export function glowTexture(stops) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  stops.forEach(([o, c]) => grad.addColorStop(o, c))
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return toTexture(canvas)
}

export function woodTexture(anisotropy) {
  const r = rng(7)
  const W = 2048
  const H = 1024
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const g = canvas.getContext('2d')
  const planks = 7
  const ph = H / planks
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph
    g.fillStyle = `hsl(${29 + r() * 5},${40 + r() * 8}%,${67 + r() * 6}%)`
    g.fillRect(0, y0, W, ph)
    for (let i = 0; i < 90; i++) {
      const base = y0 + r() * ph
      const amp = 1 + r() * 3
      const freq = 0.002 + r() * 0.004
      const phase = r() * 6
      g.strokeStyle = `hsla(24,${35 + r() * 15}%,${28 + r() * 12}%,${0.05 + r() * 0.1})`
      g.lineWidth = 0.6 + r() * 1.8
      g.beginPath()
      for (let x = 0; x <= W; x += 16) {
        const y = base + Math.sin(x * freq + phase) * amp
        x ? g.lineTo(x, y) : g.moveTo(x, y)
      }
      g.stroke()
    }
    const seam = r() * W
    g.fillStyle = 'rgba(70,38,20,.45)'
    g.fillRect(seam, y0, 2, ph)
    g.fillStyle = 'rgba(70,38,20,.55)'
    g.fillRect(0, y0, W, 2.5)
  }
  const t = toTexture(canvas)
  t.anisotropy = anisotropy
  return t
}
