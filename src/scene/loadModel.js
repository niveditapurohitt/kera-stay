import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { modelUrl } from '../data.js'

const loader = new GLTFLoader()

// Normal build: fetches public/models/*.glb as-is.
// Single-file preview build (VITE_EMBED): reads the same GLB bytes from src/scene/embedded.js.
export async function loadModel(file) {
  if (import.meta.env.VITE_EMBED) {
    const { EMBEDDED } = await import('./embedded.js')
    const bin = atob(EMBEDDED[file])
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    return new Promise((res, rej) => loader.parse(bytes.buffer, '', res, rej))
  }
  return loader.loadAsync(modelUrl(file))
}

export const loadGLTF = (file, onLoad, _progress, onError) => loadModel(file).then(onLoad, onError)
