import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MODELS } from '../data.js'
import { loadModel } from './loadModel.js'

const PI = Math.PI

/**
 * Renders each GLB (unmodified) once into a transparent PNG, using one short-lived
 * WebGL context. The Collection cards then show light <img> tags instead of three
 * live canvases, which keeps phones fast.
 */
export async function renderSnapshots(keys, onEach) {
  const W = 720
  const H = 820
  const canvas = document.createElement('canvas')
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true })
  } catch {
    return
  }
  renderer.setPixelRatio(1)
  renderer.setSize(W, H, false)
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.97
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const sun = new THREE.DirectionalLight('#fff0e2', 1.9 * PI)
  sun.position.set(-2.5, 8, 4.5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 })
  scene.add(sun)
  const rim = new THREE.DirectionalLight('#ffc6d8', 1.4 * PI)
  rim.position.set(5, 3.5, -3)
  scene.add(rim)
  scene.add(new THREE.HemisphereLight('#fff1ea', '#c79686', 0.35 * PI))

  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.14 }))
  catcher.rotation.x = -PI / 2
  catcher.receiveShadow = true
  scene.add(catcher)

  const camera = new THREE.PerspectiveCamera(26, W / H, 0.1, 50)
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))

  for (const key of keys) {
    try {
      const gltf = await loadModel(MODELS[key].file)
      const obj = gltf.scene
      obj.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true
          ;[].concat(o.material).forEach((m) => (m.envMapIntensity = 0.65))
        }
      })
      const box = new THREE.Box3().setFromObject(obj)
      const c = box.getCenter(new THREE.Vector3())
      obj.position.set(-c.x, -box.min.y, -c.z)
      const holder = new THREE.Group()
      holder.add(obj)
      holder.rotation.y = -0.55 // gentle three-quarter turn
      scene.add(holder)

      const w = Math.max(box.max.x - box.min.x, box.max.z - box.min.z)
      const h = box.max.y - box.min.y
      const dist = Math.max(h / 2 / tanHalf, w / 2 / (tanHalf * camera.aspect)) * 1.22 + w / 2
      camera.position.set(0, h * 0.5 + dist * 0.16, dist)
      camera.lookAt(0, h * 0.48, 0)
      renderer.render(scene, camera)
      onEach(key, canvas.toDataURL('image/png'))
      scene.remove(holder)
    } catch (e) {
      console.warn('Snapshot failed for', key, e)
      onEach(key, null)
    }
  }
  pmrem.dispose()
  renderer.dispose()
  renderer.forceContextLoss()
}
