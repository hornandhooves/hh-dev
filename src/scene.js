// Particle figure: the "h" logo that reshapes into one form per service,
// turns toward the pointer and scatters where it is touched. Loaded on demand.
import {
  BufferAttribute, BufferGeometry, PerspectiveCamera, Points, PointsMaterial,
  CanvasTexture, Scene, Vector3, WebGLRenderer,
} from 'three'

const COUNT = 7000
const SIZE = 400 // drawing grid used to sample shapes
const CREAM = [0.937, 0.933, 0.914]
const CLAY = [0.702, 0.459, 0.396]

const draw = {
  brand(c) {
    c.lineWidth = 26
    for (const r of [170, 105]) { c.beginPath(); c.arc(200, 200, r, 0, Math.PI * 2); c.stroke() }
    c.beginPath(); c.arc(200, 200, 42, 0, Math.PI * 2); c.fill()
  },
  product(c) {
    c.lineWidth = 18
    c.beginPath(); c.roundRect(105, 20, 190, 360, 34); c.stroke()
    c.fillRect(135, 75, 130, 90); c.fillRect(135, 190, 130, 34); c.fillRect(135, 245, 130, 34)
    c.beginPath(); c.arc(200, 330, 20, 0, Math.PI * 2); c.fill()
  },
  engineering(c) {
    c.lineWidth = 34
    c.lineJoin = c.lineCap = 'round'
    for (const line of [[[125, 100], [30, 200], [125, 300]], [[275, 100], [370, 200], [275, 300]], [[230, 75], [170, 325]]]) {
      c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke()
    }
  },
}

// Turn a drawing into COUNT points spread over its dark pixels.
function sample(paint) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const c = canvas.getContext('2d', { willReadFrequently: true })
  paint(c)
  const { data } = c.getImageData(0, 0, SIZE, SIZE)
  const inked = []
  for (let i = 0; i < SIZE * SIZE; i++) {
    // inked pixels
    if (data[i * 4 + 3] > 128) inked.push(i)
  }
  const out = new Float32Array(COUNT * 3)
  for (let n = 0; n < COUNT; n++) {
    const i = inked[Math.floor(Math.random() * inked.length)]
    out[n * 3] = ((i % SIZE) + Math.random() - SIZE / 2) / 50
    out[n * 3 + 1] = (SIZE / 2 - Math.floor(i / SIZE) + Math.random()) / 50
    out[n * 3 + 2] = (Math.random() - 0.5) * 0.9
  }
  return out
}

function roundDot() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 32
  const c = canvas.getContext('2d')
  c.fillStyle = '#fff'
  c.beginPath(); c.arc(16, 16, 15, 0, Math.PI * 2); c.fill()
  return new CanvasTexture(canvas)
}

export async function createScene(canvas) {
  // The "h" from public/logo.svg, without its square.
  const mark = new Path2D('M212 134H320V252C320 300 312 345 304 384H319C340 305 380 263 448 263C535 263 584 330 584 445V658H476V455C476 385 450 350 405 350C355 350 320 400 320 475V658H212Z')
  const shapes = { logo: sample((c) => { c.setTransform(0.64, 0, 0, 0.64, -53, -53); c.fill(mark) }) }
  for (const [name, paint] of Object.entries(draw)) shapes[name] = sample(paint)

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 0.1, 100)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Start scattered, then gather into the logo.
  const positions = Float32Array.from(shapes.logo, (v) => (still ? v : v + (Math.random() - 0.5) * 14))
  const colors = new Float32Array(COUNT * 3)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  const dot = roundDot()
  const points = new Points(geometry, new PointsMaterial({ size: 0.075, map: dot, vertexColors: true, alphaTest: 0.5 }))
  scene.add(points)

  let target = shapes.logo
  function paintColors() {
    // service shapes get a few clay strays; the logo stays solid
    for (let n = 0; n < COUNT; n++) {
      const clay = target !== shapes.logo && n % 9 === 0
      colors.set(clay ? CLAY : CREAM, n * 3)
    }
    geometry.attributes.color.needsUpdate = true
  }
  paintColors()

  const pointer = { x: 0, y: 0, on: false }
  const hit = new Vector3()

  function frame(time) {
    const turn = pointer.on ? pointer.x * 0.5 : Math.sin(time * 0.4) * 0.25
    const tilt = pointer.on ? -pointer.y * 0.3 : 0
    points.rotation.y += (turn - points.rotation.y) * (still ? 1 : 0.06)
    points.rotation.x += (tilt - points.rotation.x) * (still ? 1 : 0.06)
    points.updateMatrixWorld()
    if (pointer.on) {
      hit.set(pointer.x, pointer.y, 0.5).unproject(camera).sub(camera.position)
      hit.multiplyScalar(-camera.position.z / hit.z).add(camera.position)
      points.worldToLocal(hit)
    }
    for (let i = 0; i < COUNT * 3; i += 3) {
      let x = target[i], y = target[i + 1]
      const z = target[i + 2] + (still ? 0 : Math.sin(time * 1.5 + i) * 0.06)
      if (pointer.on && !still) {
        const dx = x - hit.x, dy = y - hit.y
        const d = Math.hypot(dx, dy)
        if (d < 1.1) { const push = (1.1 - d) / (d + 0.05) * 0.9; x += dx * push; y += dy * push }
      }
      const ease = still ? 1 : 0.07
      positions[i] += (x - positions[i]) * ease
      positions[i + 1] += (y - positions[i + 1]) * ease
      positions[i + 2] += (z - positions[i + 2]) * ease
    }
    geometry.attributes.position.needsUpdate = true
    renderer.render(scene, camera)
  }

  const move = (e) => {
    const box = canvas.getBoundingClientRect()
    pointer.x = (e.clientX - box.left) / box.width * 2 - 1
    pointer.y = -((e.clientY - box.top) / box.height) * 2 + 1
    pointer.on = true
    if (still) frame(0)
  }
  const leave = () => { pointer.on = false }
  const burst = () => {
    if (still) return
    for (let i = 0; i < positions.length; i++) positions[i] += (Math.random() - 0.5) * 3
  }
  const events = { pointermove: move, pointerdown: move, pointerleave: leave, pointercancel: leave, click: burst }
  for (const [type, fn] of Object.entries(events)) canvas.addEventListener(type, fn)

  const resizer = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = 17 * Math.max(1, 1 / camera.aspect)
    // Lift the figure clear of the buttons along the bottom of the tile.
    camera.setViewOffset(w, h, 0, h * 0.06, w, h)
    camera.updateProjectionMatrix()
    frame(0)
  })
  resizer.observe(canvas)
  const watcher = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? (ms) => frame(ms / 1000) : null)
  })
  watcher.observe(canvas)

  return {
    show(name) {
      if (target === shapes[name]) return
      target = shapes[name]
      paintColors()
      if (still) frame(0)
    },
    dispose() {
      renderer.setAnimationLoop(null)
      resizer.disconnect()
      watcher.disconnect()
      for (const [type, fn] of Object.entries(events)) canvas.removeEventListener(type, fn)
      geometry.dispose()
      dot.dispose()
      renderer.dispose()
    },
  }
}
