import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MODELS } from '../data.js'
import { loadModel } from '../scene/loadModel.js'
import { renderSnapshots } from '../scene/snapshots.js'

export default function ProductViewer({ productKey, name }) {
  const canvasRef = useRef(null)
  const [fallback, setFallback] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    let renderer
    let frame = 0
    let disposed = false
    let rotator
    let pmrem

    const showFallback = () => {
      setFallback('failed')
      renderSnapshots([productKey], (key, image) => {
        if (!disposed && key === productKey) setFallback(image || 'failed')
      })
    }

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch (error) {
      console.warn('Product viewer could not create a WebGL renderer.', error)
      showFallback()
      return () => { disposed = true }
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.97

    const scene = new THREE.Scene()
    pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    const keyLight = new THREE.DirectionalLight('#fff0e2', 1.9 * Math.PI)
    keyLight.position.set(-2.5, 8, 4.5)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight('#ffc6d8', 1.4 * Math.PI)
    rimLight.position.set(5, 3.5, -3)
    scene.add(rimLight)
    scene.add(new THREE.HemisphereLight('#fff1ea', '#c79686', 0.35 * Math.PI))

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50)
    const clock = new THREE.Clock()
    let resizeObserver

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight, false)
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
    }

    const animate = () => {
      if (disposed) return
      rotator.rotation.y += clock.getDelta() * 0.5
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }

    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    loadModel(MODELS[productKey].file)
      .then(({ scene: model }) => {
        if (disposed) return
        model.traverse((object) => {
          if (object.isMesh) {
            object.castShadow = true
            ;[].concat(object.material).forEach((material) => {
              material.envMapIntensity = 0.65
            })
          }
        })
        const bounds = new THREE.Box3().setFromObject(model)
        const center = bounds.getCenter(new THREE.Vector3())
        model.position.set(-center.x, -bounds.min.y, -center.z)
        rotator = new THREE.Group()
        rotator.add(model)
        rotator.rotation.y = -0.55
        scene.add(rotator)

        const width = Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z)
        const height = bounds.max.y - bounds.min.y
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
        const distance = Math.max(height / 2 / tanHalf, width / 2 / tanHalf) * 1.22 + width / 2
        camera.position.set(0, height * 0.5 + distance * 0.16, distance)
        camera.lookAt(0, height * 0.48, 0)
        animate()
      })
      .catch((error) => {
        if (disposed) return
        console.warn(`Product model failed to load: ${MODELS[productKey].file}`, error)
        showFallback()
      })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      pmrem.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    }
  }, [productKey])

  return (
    <div className="product-viewer">
      <canvas ref={canvasRef} aria-label={`${name}, rotating product view`} />
      {fallback && fallback !== 'failed' && <img src={fallback} alt={name} />}
      {fallback === 'failed' && <div className="product-image-ph" aria-hidden="true" />}
    </div>
  )
}
