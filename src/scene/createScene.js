import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MODELS, VIEWS } from '../data.js'
import { loadGLTF } from './loadModel.js'
import { rng, wallTexture, leafShadowTexture, glowTexture, woodTexture } from './textures.js'

const PI = Math.PI // light intensities below were tuned for legacy lights; PI converts them
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const smooth = (t) => t * t * (3 - 2 * t)

/**
 * Builds the 3D table scene. Callbacks:
 * onStatus, onReady, onError, onLost, onSwapStart, onSwapMid, onProgress, onFrame
 */
export function createScene({ canvas, glEl, scrollerEl, stageEl, ...cb }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  } catch {
    cb.onError('webgl')
    return null
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.97
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const aniso = renderer.capabilities.getMaxAnisotropy()

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#f3dfd8')
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 80)

  const key = new THREE.DirectionalLight('#fff0e2', 1.9 * PI)
  key.position.set(-4.5, 7, 5.5)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  // tight frustum = sharper shadow map; bias values stop the speckled self-shadowing on flat lids
  Object.assign(key.shadow.camera, { left: -4.2, right: 4.2, top: 4.2, bottom: -4.2, near: 2, far: 18 })
  key.shadow.bias = -0.0012
  key.shadow.normalBias = 0.035
  key.shadow.radius = 4
  scene.add(key)
  const rim = new THREE.DirectionalLight('#ffc6d8', 1.4 * PI)
  rim.position.set(5, 3.5, -3)
  scene.add(rim)
  scene.add(new THREE.HemisphereLight('#fff1ea', '#c79686', 0.35 * PI))

  // wall, window light, shadow catcher
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(34, 14), new THREE.MeshBasicMaterial({ map: wallTexture(), toneMapped: false }))
  wall.position.set(0, 3.2, -3)
  scene.add(wall)
  const leaves = new THREE.Mesh(
    new THREE.PlaneGeometry(13, 9.75),
    new THREE.MeshBasicMaterial({ map: leafShadowTexture(), transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false })
  )
  leaves.position.set(3.2, 4.1, -2.97)
  scene.add(leaves)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(34, 14), new THREE.ShadowMaterial({ opacity: 0.12 }))
  catcher.position.set(0, 3.2, -2.96)
  catcher.receiveShadow = true
  scene.add(catcher)

  // oak table
  const table = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.3, 9),
    new THREE.MeshStandardMaterial({ map: woodTexture(aniso), roughness: 0.55, envMapIntensity: 0.5 })
  )
  table.position.set(0, -0.15, 1.5)
  table.receiveShadow = true
  scene.add(table)
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 6),
    new THREE.MeshBasicMaterial({
      map: glowTexture([[0, 'rgba(255,226,190,.14)'], [1, 'rgba(255,226,190,0)']]),
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    })
  )
  pool.rotation.x = -PI / 2
  pool.position.set(0, 0.004, 0.2)
  scene.add(pool)

  // goji berries on the table
  const berryMat = new THREE.MeshPhysicalMaterial({ color: '#d4301c', roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 0.9 })
  const berryGeo = new THREE.SphereGeometry(1, 28, 18)
  const br = rng(21)
  ;[[1.6, 1.6], [1.88, 1.4], [1.78, 1.85], [2.5, 0.9], [2.7, 1.2]].forEach(([x, z]) => {
    const m = new THREE.Mesh(berryGeo, berryMat)
    m.scale.set(0.055, 0.09, 0.055)
    m.rotation.set(0, br() * 6.28, PI / 2 + (br() - 0.5) * 0.3)
    m.position.set(x, 0.055, z)
    m.castShadow = true
    m.receiveShadow = true
    scene.add(m)
  })

  // floating dust motes
  const N = 140
  const pos = new Float32Array(N * 3)
  const drift = new Float32Array(N * 3)
  const pr = rng(3)
  for (let i = 0; i < N; i++) {
    drift[i * 3] = pr() * 6.28
    drift[i * 3 + 1] = 0.2 + pr() * 0.5
    drift[i * 3 + 2] = pr()
    pos[i * 3] = (pr() - 0.5) * 12
    pos[i * 3 + 1] = 0.3 + pr() * 5.5
    pos[i * 3 + 2] = -2.4 + pr() * 5.4
  }
  const motesGeo = new THREE.BufferGeometry()
  motesGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  scene.add(
    new THREE.Points(
      motesGeo,
      new THREE.PointsMaterial({
        size: 0.09,
        map: glowTexture([[0, 'rgba(255,244,222,1)'], [0.4, 'rgba(255,228,190,.5)'], [1, 'rgba(255,228,190,0)']]),
        transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      })
    )
  )

  // ---- products (GLB files loaded as-is) ----
  const items = {}
  const plinthMat = new THREE.MeshStandardMaterial({ color: '#f3e8e2', roughness: 0.35, envMapIntensity: 0.8 })
  let loaded = 0
  let disposed = false

  const loads = Object.entries(MODELS).map(
    ([name, cfg]) =>
      new Promise((resolve, reject) => {
        loadGLTF(
          cfg.file,
          (gltf) => {
            if (disposed) return resolve()
            const obj = gltf.scene
            obj.traverse((o) => {
              if (!o.isMesh) return
              o.castShadow = true
              o.receiveShadow = false // products cast shadows but don't self-shadow (avoids speckled skin)
              ;[].concat(o.material).forEach((m) => {
                m.envMapIntensity = 0.65
                if (m.map) m.map.anisotropy = aniso
              })
            })
            const box = new THREE.Box3().setFromObject(obj)
            const c = box.getCenter(new THREE.Vector3())
            obj.position.set(-c.x, -box.min.y, -c.z)
            const rot = new THREE.Group()
            rot.add(obj)
            const radius = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) / 2
            const plinth = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.28 + 0.05, radius * 1.28 + 0.05, 0.045, 64), plinthMat)
            plinth.position.y = 0.0225
            plinth.castShadow = true
            plinth.receiveShadow = true
            rot.position.y = 0.045
            const slot = new THREE.Group()
            slot.add(plinth, rot)
            slot.visible = false
            scene.add(slot)
            items[name] = { slot, rot, spin: Math.random() * 6.28, on: false, s: 1 }
            loaded++
            cb.onStatus(`Loading 3D models… ${loaded}/3`)
            resolve()
          },
          undefined,
          (err) => {
            cb.onStatus(`Could not load ${cfg.file} (${(err && err.message) || err})`)
            reject(err)
          }
        )
      })
  )

  // ---- state machine for view swaps ----
  let current = -1 // view currently shown
  let wanted = 0 // view we are heading to
  let phase = 'in'
  let t = 0
  let fade = 0
  let stat = false
  let dead = false
  let raf = 0
  const cam = { look: 1.25, width: 4.2, lookNow: 1.25, distNow: 9 }

  function setView(i) {
    current = i
    const v = VIEWS[i]
    Object.entries(items).forEach(([name, it]) => {
      it.on = v.show.includes(name)
      if (it.on) {
        const c = MODELS[name][v.mode]
        it.s = c.s
        it.slot.position.set(c.x, 0, c.z)
      }
    })
    cb.onSwapMid(i)
  }
  function requestView(i) {
    if (i === wanted) return
    wanted = i
    if (phase !== 'out') {
      phase = 'out'
      t = Math.min(0.99, 1 - fade)
      cb.onSwapStart()
    }
  }

  // ---- drag to turn ----
  let dragging = false
  let lastX = 0
  let flick = 0
  const down = (e) => { dragging = true; lastX = e.clientX; glEl.classList.add('drag') }
  const move = (e) => {
    if (!dragging) return
    const dx = e.clientX - lastX
    lastX = e.clientX
    Object.values(items).forEach((it) => { if (it.on) it.spin += dx * 0.011 })
    flick = dx * 0.011 * 60
  }
  const up = () => { dragging = false; glEl.classList.remove('drag') }
  glEl.addEventListener('pointerdown', down)
  addEventListener('pointermove', move)
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)

  function resize() {
    const w = glEl.clientWidth
    const h = glEl.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(glEl)
  resize()

  // world point on the pack -> pixel inside the stage (for leader lines)
  const tmp = new THREE.Vector3()
  function project(item, viewIdx) {
    const v = VIEWS[viewIdx]
    const c = MODELS[item.p][v.mode]
    const side = item.side === 'l' ? -1 : 1
    tmp.set(c.x + side * (item.r * c.s + 0.04), 0.05 + item.f * MODELS[item.p].h * c.s, c.z).project(camera)
    const g = glEl.getBoundingClientRect()
    const s = stageEl.getBoundingClientRect()
    return { x: (tmp.x * 0.5 + 0.5) * g.width + g.left - s.left, y: (-tmp.y * 0.5 + 0.5) * g.height + g.top - s.top }
  }

  let last = performance.now()
  let lastScroll = scrollY
  let scrollVel = 0
  let clock = 0
  const baseSpin = reduced ? 0.12 : 0.5
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))

  function frame(now) {
    if (dead) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    clock += dt

    const rect = scrollerEl.getBoundingClientRect()
    const span = Math.max(1, rect.height - stageEl.offsetHeight)
    const n = VIEWS.length
    const prog = stat ? 0 : Math.min(1, Math.max(0, -rect.top / span))
    const idx = stat ? Math.max(0, wanted) : Math.min(n - 1, Math.floor(prog * n))
    cb.onProgress(prog)
    if (current >= 0 && idx !== wanted) requestView(idx)

    scrollVel += ((scrollY - lastScroll) * 0.0075 - scrollVel) * Math.min(1, dt * 10)
    lastScroll = scrollY

    if (phase === 'out') {
      t += dt / (reduced ? 0.01 : 0.3)
      fade = 1 - smooth(Math.min(t, 1))
      if (t >= 1) { setView(wanted); phase = 'in'; t = 0 }
    } else if (phase === 'in') {
      t += dt / (reduced ? 0.01 : 0.7)
      fade = smooth(Math.min(t, 1))
      if (t >= 1) phase = 'idle'
    } else fade = 1

    const dist = Math.max(camera.aspect < 1.2 ? 6 : 9, cam.width / 2 / (tanHalf * camera.aspect))
    const k = 1 - Math.exp(-dt * 4)
    cam.lookNow += (cam.look - cam.lookNow) * k
    cam.distNow += (dist - cam.distNow) * k
    camera.position.set(0, cam.lookNow + cam.distNow * 0.2, cam.distNow)
    camera.lookAt(0, cam.lookNow - 0.05, 0)
    camera.updateMatrixWorld()

    if (!dragging) flick *= Math.exp(-dt * 2.5)
    Object.values(items).forEach((it, i) => {
      it.slot.visible = it.on && fade > 0.01
      if (!it.on) return
      it.slot.scale.setScalar(it.s * (0.55 + 0.45 * fade) * Math.min(1, fade * 1.6))
      it.slot.position.y = (1 - fade) * 0.5
      if (!dragging) {
        const dir = VIEWS[current] && VIEWS[current].mode === 'trio' ? (i % 2 ? -0.8 : 0.8) : 1
        it.spin += scrollVel + (baseSpin + flick) * dt * dir
      }
      it.rot.rotation.y = it.spin
    })

    if (!reduced) {
      leaves.position.x = 3.2 + Math.sin(clock * 0.35) * 0.18
      leaves.rotation.z = Math.sin(clock * 0.28) * 0.012
      leaves.material.opacity = 0.3 + Math.sin(clock * 0.5) * 0.04
      const a = motesGeo.attributes.position.array
      for (let i = 0; i < N; i++) {
        a[i * 3 + 1] += dt * drift[i * 3 + 1] * 0.22
        a[i * 3] += Math.sin(clock * 0.4 + drift[i * 3]) * dt * 0.05
        if (a[i * 3 + 1] > 6) a[i * 3 + 1] = 0.25
      }
      motesGeo.attributes.position.needsUpdate = true
    }

    renderer.render(scene, camera)
    cb.onFrame(fade)
    raf = requestAnimationFrame(frame)
  }

  Promise.all(loads)
    .then(() => {
      if (dead) return
      setView(0)
      phase = 'in'
      t = 0
      cb.onReady()
      raf = requestAnimationFrame(frame)
    })
    .catch((e) => {
      console.error(e)
      cb.onError('models')
    })

  const lost = (e) => {
    e.preventDefault()
    cb.onStatus('The 3D view stopped. Reload the page to restart it.')
    cb.onLost()
  }
  canvas.addEventListener('webglcontextlost', lost)

  return {
    requestView,
    project,
    setStatic: (v) => { stat = v },
    dispose() {
      dead = true
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      glEl.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
      canvas.removeEventListener('webglcontextlost', lost)
      renderer.dispose()
    },
  }
}
