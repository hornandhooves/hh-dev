// Playful shapes in the brand colors. They drift to the middle, bump into each
// other, get pushed by the cursor and jump on click. Loaded on demand.
import {
  CapsuleGeometry, ConeGeometry, DirectionalLight, ExtrudeGeometry, HemisphereLight, Mesh,
  MeshStandardMaterial, PerspectiveCamera, Plane, Raycaster, Scene, ShapePath, SphereGeometry,
  TorusGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const SIGNAL = '#d7573a', PLUM = '#754261', OLIVE = '#6f735a', CAMEL = '#ae8b6f', HIDE = '#473c36', GREIGE = '#b7b0a6'

// The "h" from public/logo.svg, made solid.
function letter() {
  const p = new ShapePath()
  const x = (v) => (v - 398) / 200, y = (v) => (396 - v) / 200
  const M = (a, b) => p.moveTo(x(a), y(b))
  const L = (a, b) => p.lineTo(x(a), y(b))
  const C = (a, b, c, d, e, f) => p.bezierCurveTo(x(a), y(b), x(c), y(d), x(e), y(f))
  M(212, 134); L(320, 134); L(320, 252); C(320, 300, 312, 345, 304, 384); L(319, 384)
  C(340, 305, 380, 263, 448, 263); C(535, 263, 584, 330, 584, 445); L(584, 658); L(476, 658); L(476, 455)
  C(476, 385, 450, 350, 405, 350); C(355, 350, 320, 400, 320, 475); L(320, 658); L(212, 658); L(212, 134)
  const geometry = new ExtrudeGeometry(p.toShapes(true), { depth: 0.6, bevelThickness: 0.12, bevelSize: 0.08, bevelSegments: 5, curveSegments: 20 })
  return geometry.center()
}

export function createScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 0.1, 100)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  scene.add(new HemisphereLight('#fffaf0', '#6b5a50', 2.2))
  const sun = new DirectionalLight('#ffffff', 1.8)
  sun.position.set(-4, 6, 8)
  scene.add(sun)

  const ball = (r) => new SphereGeometry(r, 40, 24)
  const box = (s) => new RoundedBoxGeometry(s, s, s, 5, s * 0.22)
  const ring = () => new TorusGeometry(0.7, 0.3, 24, 48)
  const pill = () => new CapsuleGeometry(0.42, 0.9, 10, 24)
  const horn = () => new ConeGeometry(0.6, 1.6, 32)
  // geometry, color, collision radius
  const parts = [
    [letter(), SIGNAL, 1.45], [ball(0.85), PLUM, 0.85], [box(1.4), OLIVE, 0.9], [ring(), CAMEL, 1],
    [pill(), HIDE, 0.8], [horn(), SIGNAL, 0.8], [ball(0.55), CAMEL, 0.55], [box(0.95), PLUM, 0.62],
    [ball(0.42), SIGNAL, 0.42], [pill(), GREIGE, 0.8], [ring(), OLIVE, 1], [ball(0.65), HIDE, 0.65],
  ]
  const bodies = parts.map(([geometry, color, r], i) => {
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: 0.38 }))
    const angle = i * 2.4
    const far = i === 0 ? 0 : 1.2 + i * 0.35
    mesh.position.set(Math.cos(angle) * far, Math.sin(angle) * far, 0)
    if (i) mesh.rotation.set(i, i * 2, i * 3)
    scene.add(mesh)
    return { mesh, r, speed: new Vector3(), spin: i ? (i % 2 ? 0.006 : -0.005) : 0 }
  })

  const ray = new Raycaster()
  const wall = new Plane(new Vector3(0, 0, 1), 0)
  const pointer = new Vector3()
  let pointing = false
  const gap = new Vector3()

  function step(time) {
    bodies.forEach((a, i) => {
      // pull toward the middle, stronger in depth so shapes stay near the front
      a.speed.x -= a.mesh.position.x * 0.0016
      a.speed.y -= a.mesh.position.y * 0.0016
      a.speed.z -= a.mesh.position.z * 0.006
      if (pointing) {
        gap.subVectors(a.mesh.position, pointer).setZ(0)
        const d = gap.length(), reach = a.r + 1
        if (d < reach) a.speed.addScaledVector(gap.normalize(), (reach - d) * 0.025)
      }
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j]
        gap.subVectors(a.mesh.position, b.mesh.position)
        const overlap = a.r + b.r - gap.length()
        if (overlap > 0) {
          gap.normalize().multiplyScalar(overlap * 0.04)
          a.speed.add(gap)
          b.speed.sub(gap)
        }
      }
    })
    for (const [i, a] of bodies.entries()) {
      a.speed.multiplyScalar(0.91)
      a.mesh.position.add(a.speed)
      a.mesh.rotation.x += a.spin + a.speed.y * 0.2
      a.mesh.rotation.y += a.spin - a.speed.x * 0.2
      // the letter stays readable, facing the visitor
      if (i === 0) a.mesh.rotation.set(Math.sin(time * 0.7) * 0.12, Math.sin(time * 0.5) * 0.35, 0)
    }
  }
  const render = () => renderer.render(scene, camera)

  const move = (e) => {
    const area = canvas.getBoundingClientRect()
    ray.setFromCamera(new Vector2((e.clientX - area.left) / area.width * 2 - 1, 1 - (e.clientY - area.top) / area.height * 2), camera)
    pointing = !!ray.ray.intersectPlane(wall, pointer)
  }
  const leave = () => { pointing = false }
  const jump = (e) => {
    if (still) return
    move(e)
    for (const a of bodies) {
      gap.subVectors(a.mesh.position, pointer).setZ(Math.random() - 0.5).normalize()
      a.speed.addScaledVector(gap, 0.28)
    }
  }
  const events = { pointermove: move, pointerdown: move, pointerleave: leave, pointerup: leave, pointercancel: leave, click: jump }
  if (!still) for (const [type, fn] of Object.entries(events)) canvas.addEventListener(type, fn)

  // Start already settled into a loose cluster.
  for (let i = 0; i < 240; i++) step(0)

  const resizer = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = 14 * Math.max(1, 0.95 / camera.aspect)
    camera.updateProjectionMatrix()
    render()
  })
  resizer.observe(canvas)
  const watcher = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? (ms) => { step(ms / 1000); render() } : null)
  })
  watcher.observe(canvas)

  return () => {
    renderer.setAnimationLoop(null)
    resizer.disconnect()
    watcher.disconnect()
    for (const [type, fn] of Object.entries(events)) canvas.removeEventListener(type, fn)
    for (const { mesh } of bodies) { mesh.geometry.dispose(); mesh.material.dispose() }
    renderer.dispose()
  }
}
