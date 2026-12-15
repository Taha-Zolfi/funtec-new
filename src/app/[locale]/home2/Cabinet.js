import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Interactive scale study, in metres. Render only on input or during a shot.
export function cabinet(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(1.6, devicePixelRatio))
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.1, 40)
  const unit = new T.Group()
  scene.add(unit)
  unit.position.y = -1.33
  unit.rotation.y = 0.46
  const paint = (color) => new T.MeshStandardMaterial({ color, metalness: 0.28, roughness: 0.33 })
  const light = (color) => new T.MeshBasicMaterial({ color })
  const navy = paint(0x0b1534),
    blue = paint(0x173fe9),
    gold = paint(0xffba05),
    black = paint(0x070913)
  const ice = light(0x7aeaff),
    amber = light(0xffda39),
    white = light(0xffffff)
  function mesh(geometry, material, x, y, z, parent = unit) {
    const object = new T.Mesh(geometry, material)
    object.position.set(x, y, z)
    parent.add(object)
    return object
  }
  function box(m, x, y, z, w, h, d, r = 0) {
    return mesh(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z)
  }
  box(navy, 0, 0.4, 0, 1.08, 0.74, 1.94, 0.055)
  box(blue, 0, 0.47, 0.95, 1.06, 0.52, 0.1, 0.035)
  box(gold, 0, 0.79, 0.94, 1.14, 0.14, 0.19, 0.045)
  box(ice, 0, 0.17, 1.007, 1.02, 0.016, 0.01)
  box(black, 0, 0.46, 1.012, 0.23, 0.32, 0.03, 0.015)
  box(amber, 0, 0.52, 1.034, 0.12, 0.025, 0.01)
  box(navy, 0, 0.94, 0, 1, 0.06, 1.86).rotation.x = 0.17
  box(blue, 0, 1.65, -0.898, 1.12, 2.09, 0.16, 0.04)
  box(navy, 0, 2.53, -0.85, 1.21, 0.46, 0.3, 0.06)
  box(gold, 0, 2.76, -0.85, 1.18, 0.045, 0.28, 0.015)
  box(black, 0, 2.53, -0.688, 1.04, 0.34, 0.025)
  box(white, 0, 1.985, -0.8, 0.94, 0.59, 0.05, 0.018)
  box(blue, 0, 1.973, -0.769, 0.89, 0.53, 0.015)
  box(white, 0, 1.93, -0.755, 0.45, 0.32, 0.012)
  box(blue, 0, 1.93, -0.746, 0.405, 0.275, 0.01)
  const label = document.createElement('canvas')
  label.width = 512
  label.height = 156
  const ctx = label.getContext('2d')
  ctx.fillStyle = '#ff8628'
  ctx.font = 'bold 138px monospace'
  ctx.textAlign = 'center'
  ctx.shadowBlur = 14
  ctx.shadowColor = '#ff5400'
  ctx.fillText('0 8 8', 256, 125)
  const score = new T.CanvasTexture(label)
  score.colorSpace = T.SRGBColorSpace
  mesh(
    new T.PlaneGeometry(0.97, 0.3),
    new T.MeshBasicMaterial({ map: score, transparent: true }),
    0,
    2.53,
    -0.668,
  )
  const wires = []
  function wire(x, y, z, a, b, c) {
    wires.push(x, y, z, a, b, c)
  }
  for (const side of [-1, 1]) {
    const x = side * 0.515
    box(gold, x, 0.6, 0, 0.07, 0.32, 1.93, 0.02)
    box(blue, x, 0.904, 0, 0.08, 0.35, 1.92, 0.02)
    box(ice, x, 1.087, 0, 0.065, 0.014, 1.85)
    box(blue, x, 1.65, -0.83, 0.09, 2.1, 0.18, 0.03)
    box(ice, x, 1.68, -0.73, 0.026, 1.94, 0.024)
    box(navy, x, 1.18, 0.79, 0.065, 0.83, 0.07, 0.02)
    box(blue, x, 1.94, -0.017, 0.074, 0.08, 1.84, 0.02).rotation.x = 0.431
    box(ice, x + side * 0.04, 1.94, -0.017, 0.012, 0.021, 1.83).rotation.x = 0.431
    for (let z = -0.77; z < 0.79; z += 0.055) wire(x, 1.08, z, x, 1.92 - z * 0.46, z)
    for (let y = 1.1; y < 2.26; y += 0.055) wire(x, y, -0.8, x, y, Math.min(0.79, (1.92 - y) / 0.46))
    for (let i = 0; i < 4; i++)
      box(amber, side * (0.22 + i * 0.07), 0.45, 1.006, 0.032, 0.21, 0.012).rotation.z = -0.42
  }
  unit.add(
    new T.LineSegments(
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(wires, 3)),
      new T.LineBasicMaterial({ color: 0x6083b0, transparent: true, opacity: 0.58 }),
    ),
  )
  box(gold, 0, 1.805, -0.71, 0.16, 0.045, 0.12)
  mesh(new T.TorusGeometry(0.224, 0.016, 12, 56), light(0xff491b), 0, 1.81, -0.45).rotation.x =
    Math.PI / 2
  const net = []
  for (let i = 0; i < 16; i++)
    for (const s of [-1, 1]) {
      for (let j = 0; j < 7; j++)
        for (const k of [j, j + 1]) {
          const a = ((i + s * k * 0.5) * Math.PI) / 8,
            r = 0.223 - 0.012 * k
          net.push(r * Math.cos(a), 1.8 - 0.043 * k, -0.45 + r * Math.sin(a))
        }
    }
  unit.add(
    new T.LineSegments(
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(net, 3)),
      new T.LineBasicMaterial({ color: 0xf2ffff }),
    ),
  )
  const ballPaint = paint(0xff6005)
  ballPaint.metalness = 0
  ballPaint.roughness = 0.7
  function ball(x, y, z) {
    const b = mesh(new T.SphereGeometry(0.116, 40, 24), ballPaint, x, y, z)
    for (let i = 0; i < 4; i++)
      mesh(new T.TorusGeometry(0.116, 0.002, 5, 48), black, 0, 0, 0, b).rotation.set(
        i === 0 ? Math.PI / 2 : 0,
        i * 0.92,
        0.3,
      )
    b.rotation.z = x * 3
    return b
  }
  ball(-0.32, 0.96, 0.63)
  ball(0.31, 0.97, 0.58)
  const active = ball(0, 0.94, 0.74)
  scene.add(new T.HemisphereLight(0xe5f6ff, 0x8195ff, 1.8))
  for (const [x, y, z, c, v] of [
    [4, 5, 3, 0xffffff, 3],
    [-3, 2, -1, 0x5599ff, 5],
    [1, 3, -4, 0xffb022, 3],
  ]) {
    const l = new T.DirectionalLight(c, v)
    l.position.set(x, y, z)
    scene.add(l)
  }
  let drag,
    frame,
    start = 0
  const draw = () => renderer.render(scene, camera)
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.set(0, 1.05, Math.max(5.6, 4.35 / camera.aspect))
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
    draw()
  })
  resize.observe(canvas)
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = e.clientX
  }
  canvas.onpointermove = (e) => {
    if (drag == null) return
    unit.rotation.y += (e.clientX - drag) * 0.012
    drag = e.clientX
    draw()
  }
  canvas.onlostpointercapture = () => {
    drag = null
  }
  function animate(now) {
    const t = Math.min(1.7, (now - start) / 1000)
    if (t < 0.76) active.position.set(0, 0.94 + 4.87 * t - 4.905 * t * t, 0.74 - 1.566 * t)
    else if (t < 0.96) active.position.set(0, 1.81 - 2.59 * (t - 0.76) - 4.905 * (t - 0.76) ** 2, -0.45)
    else {
      const k = (t - 0.96) / 0.74
      active.position.set(
        0,
        0.94 + 0.2 * (1 - k) + 0.085 * Math.abs(Math.sin(2 * Math.PI * k)) * (1 - k),
        -0.45 + 1.19 * k,
      )
    }
    active.rotation.x = t * 6
    draw()
    frame = t < 1.7 ? requestAnimationFrame(animate) : 0
  }
  return {
    shoot() {
      if (!frame) {
        start = performance.now()
        frame = requestAnimationFrame(animate)
      }
    },
    turn(delta) {
      unit.rotation.y += delta
      draw()
    },
    dispose() {
      resize.disconnect()
      cancelAnimationFrame(frame)
      canvas.onpointerdown = canvas.onpointermove = canvas.onlostpointercapture = null
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })
      score.dispose()
      renderer.dispose()
    },
  }
}
