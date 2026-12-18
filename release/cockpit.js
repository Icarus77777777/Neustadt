import * as T from './three.js'
import { scene, cam, van, wheel, box, sign, group, ink, yellow, red, white, wiper } from './world.js'
import { drawMap } from './navigation.js'
import { tone } from './scanner.js'
import { local, fits, anchor, spec } from './vehicle.js'
const black = 0x12202c,
  trim = 0x476073,
  rubber = 0x1d2c37
const controls = new Map(),
  ray = new T.Raycaster(),
  pointer = new T.Vector2()
const targets = {},
  names = {
    KeyI: 'Motor starten',
    KeyU: 'Gurt anlegen',
    KeyB: 'Handbremse lösen',
    KeyH: 'Hupen',
    KeyQ: 'Links blinken',
    KeyE: 'Rechts blinken',
    KeyJ: 'Warnblinker',
    KeyL: 'Abblendlicht',
    KeyK: 'Innenlicht',
    KeyV: 'Wischer',
    KeyY: 'Sonnenblende',
    KeyR: 'Rückwärtsgang',
    KeyN: 'Navigation',
    Left: 'Spiegel links',
    Right: 'Spiegel rechts',
    Minus: 'Spiegel nach links',
    Plus: 'Spiegel nach rechts',
  }
function control(m, key) {
  m.userData.control = key
  targets[key] = m
  return m
}
function button(key, x, y, z, w, h, t, c = trim, parent = van) {
  const m = control(box(parent, x, y, z, w, h, 0.066, c), key)
  let face = sign(parent, x, y, z + 0.035, w * 0.91, h * 0.8, t, '#162939')
  face.userData.control = key
  controls.set(key, { m, face })
  return m
}
function display(x, y, z, w, h, wx, hy) {
  let canvas = document.createElement('canvas')
  canvas.width = wx
  canvas.height = hy
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }))
  van.add(m)
  m.position.set(x, y, z)
  return { m, ctx: canvas.getContext('2d'), tex }
}
box(van, 0, 1.04, -1.89, 2.01, 0.36, 0.33, rubber)
box(van, -0.46, 1.36, -1.964, 0.64, 0.31, 0.16, black)
box(van, -0.46, 1.525, -1.96, 0.68, 0.031, 0.18, trim)
const cluster = display(-0.46, 1.397, -1.866, 0.525, 0.204, 680, 268)
wheel.position.set(-0.46, 1.197, -1.681)
wheel.scale.setScalar(0.78)
wheel.rotation.x = -0.19
box(van, -0.46, 1.15, -1.85, 0.108, 0.13, 0.43, ink).rotation.x = -0.69
button('KeyH', 0, 0, 0.033, 0.18, 0.144, '◉', black, wheel)
for (let i of [-1, 1]) {
  box(van, i * 0.979, 1.052, -1.29, 0.108, 0.54, 1.22, rubber)
  box(van, i * 0.897, 1.08, -1.27, 0.14, 0.087, 0.57, trim)
  box(van, i * 0.89, 1.225, -1.47, 0.1, 0.047, 0.21, black)
  for (let j = 0; j < 5; j++) box(van, i * 0.826, 1.062 + j * 0.029, -1.705, 0.188, 0.014, 0.042, trim)
}
box(van, 0.192, 0.839, -1.815, 0.55, 0.35, 0.258, black)
box(van, 0.192, 1.184, -1.82, 0.552, 0.659, 0.192, black)
box(van, 0.192, 1.405, -1.793, 0.533, 0.327, 0.15, trim)
const screen = display(0.192, 1.406, -1.713, 0.486, 0.282, 512, 300)
control(screen.m, 'KeyN')
for (let j = 0; j < 4; j++) box(van, 0.196, 1.12 + j * 0.026, -1.698, 0.43, 0.013, 0.046, trim)
button('KeyI', -0.108, 1.301, -1.707, 0.119, 0.121, 'START', red)
button('KeyL', -0.815, 1.344, -1.754, 0.131, 0.109, 'Licht')
button('KeyJ', 0.19, 1.015, -1.674, 0.14, 0.09, '△', red)
button('KeyK', 0.362, 1.015, -1.674, 0.147, 0.09, 'Innen')
button('KeyR', 0.014, 1.015, -1.674, 0.139, 0.09, 'R / D')
button('KeyU', -0.216, 1.054, -1.389, 0.136, 0.143, 'Gurt', red)
box(van, -0.216, 0.83, -1.414, 0.094, 0.36, 0.1, black)
box(van, -0.46, 1.261, -1.805, 0.526, 0.036, 0.053, trim)
button('KeyQ', -0.72, 1.254, -1.606, 0.096, 0.086, '◀')
button('KeyE', -0.72, 1.15, -1.606, 0.096, 0.086, '▶')
button('KeyV', -0.177, 1.207, -1.604, 0.117, 0.091, 'V')
for (let x of [-0.72, -0.177]) box(van, x, 1.25, -1.72, 0.035, 0.038, 0.23, ink)
const lever = group(van, -0.055, 0.79, -1.356)
box(van, -0.055, 0.659, -1.382, 0.235, 0.293, 0.386, black)
box(lever, 0, 0.113, 0, 0.058, 0.25, 0.061, trim).userData.control = 'KeyB'
button('KeyB', 0, 0.266, 0, 0.146, 0.11, '(P)', black, lever)
const visor = group(van, -0.475, 2.23, -1.914)
button('KeyY', 0, -0.116, 0, 0.756, 0.237, 'Blende', rubber, visor)
for (let [k, x, label] of [
  ['Left', -0.889, 'L'],
  ['Right', -0.787, 'R'],
  ['Minus', -0.889, '−'],
  ['Plus', -0.787, '+'],
])
  button(k, x, ['Left', 'Right'].includes(k) ? 1.298 : 1.188, -1.383, 0.091, 0.077, label)
const cabin = new T.PointLight(0xffe6af, 0, 2.9)
cabin.name = 'Kabinenlicht'
van.add(cabin)
cabin.position.set(0.03, 2.24, -1.37)
const signals = []
for (let i of [-1, 1])
  for (let z of [-2.646, 2.578]) {
    let m = box(van, i * 0.931, 0.976, z, 0.182, 0.098, 0.05, yellow)
    m.material = new T.MeshBasicMaterial()
    signals.push([i, m])
  }
function view(x, y, z, w, h, width, height) {
  let tex = new T.WebGLRenderTarget(width, height)
  const lens = new T.PerspectiveCamera(71, width / height, 0.09, 105)
  let m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex.texture }))
  van.add(m)
  m.position.set(x, y, z)
  m.scale.x = -1
  m.material.side = T.DoubleSide
  return { lens, tex, m }
}
const mirrors = [-1, 1].map((i) => view(1.27 * i, 1.62, -1.706, 0.265, 0.377, 144, 204)),
  rear = view(0.192, 1.406, -1.708, 0.483, 0.28, 480, 280)
rear.m.userData.control = 'KeyN'
const lines = display(0.192, 1.406, -1.703, 0.48, 0.28, 480, 280)
lines.m.material.transparent = true
lines.m.userData.control = 'KeyN'
let lastRear = 0
let previousSteer
function parking(steer) {
  if (steer === previousSteer) return
  previousSteer = steer
  lines.ctx.clearRect(0, 0, 480, 280)
  const bend = (i) => steer * i * i * 12
  for (let [i, c] of ['#ff4a38', '#ffcb2b', '#71efac'].entries()) {
    let t = lines.ctx
    t.strokeStyle = c
    t.lineWidth = 5
    for (let k of [-1, 1]) {
      t.beginPath()
      t.moveTo(240 + bend(i) + k * (191 - i * 34), 260 - i * 50)
      t.lineTo(240 + bend(i + 1) + k * (157 - i * 34), 210 - i * 50)
      t.lineTo(240 + bend(i + 1) + k * (127 - i * 34), 210 - i * 50)
      t.stroke()
    }
  }
  lines.m.material.map.needsUpdate = true
}
const pane = display(0, 1.674, -1.989, 1.965, 0.74, 840, 320)
pane.m.material.transparent = true
pane.m.material.depthWrite = false
pane.m.userData.pass = true
let drops = Array.from({ length: 520 }, () => [
  Math.random() * 840,
  Math.random() * 320,
  1 + Math.random() * 3,
  0,
])
for (let x of [-0.89, 0.03]) {
  box(van, x, 1.235, -1.973, 0.038, 0.112, 0.032, ink)
  box(van, x, 1.265, -1.968, 0.055, 0.055, 0.039, rubber)
}
const blades = [wiper, box(van, 0, 0, 0, 0.86, 0.025, 0.02, ink)]
function rain(v, wet, dt) {
  pane.m.visible = !!wet
  let angle = v.wipe ? 0.16 + (1.23 * (1 + Math.sin((v.swing || 0) - 1.57))) / 2 : 0.08
  blades.forEach((m, i) => {
    m.position.set(-0.89 + i * 0.92 + 0.43 * Math.cos(angle), 1.266 + 0.43 * Math.sin(angle), -1.973)
    m.rotation.z = angle
  })
  if (!wet) return
  let c = pane.ctx
  c.clearRect(0, 0, 840, 320)
  c.fillStyle = 'rgba(220,248,255,' + 0.65 * wet + ')'
  for (let d of drops) {
    d[1] = (d[1] + dt * d[2] * 8) % 320
    for (let p of [40, 433]) {
      let x = d[0] - p,
        y = 337 - d[1]
      if (v.wipe && Math.hypot(x, y) < 368 && Math.abs(Math.atan2(y, x) - angle) < 0.16) d[3] = 2.1
    }
    if (d[3] > 0) {
      d[3] -= dt
      continue
    }
    c.beginPath()
    c.ellipse(d[0], d[1], d[2] * 0.74, d[2] * 1.55, 0, 0, 7)
    c.fill()
  }
  pane.tex.needsUpdate = true
}
let cached = '',
  tick = false,
  stamp = 0,
  mirrorStamp = 0,
  mirrorIndex = 0,
  beep = 0
function instruments(v, flash) {
  const speed = Math.round(Math.abs(v.s) * 3.6),
    key = [
      speed,
      v.motor,
      v.belt,
      v.park,
      flash,
      v.ind,
      v.hazard,
      v.light,
      v.wipe,
      v.reverse,
      v.cabin,
      v.side,
      Math.floor(v.fuel),
      v.kind,
    ].join()
  if (key === cached) return
  cached = key
  let c = cluster.ctx
  c.fillStyle = '#0b1821'
  c.fillRect(0, 0, 680, 268)
  c.fillStyle = v.motor ? '#f0fcff' : '#708894'
  c.textAlign = 'center'
  c.font = 'bold 92px sans-serif'
  c.fillText(speed, 163, 161)
  c.font = 'bold 31px sans-serif'
  c.fillText('km/h', 163, 201)
  c.strokeStyle = v.motor ? '#6fd8d0' : '#44545c'
  c.lineWidth = 12
  c.beginPath()
  c.arc(163, 146, 115, Math.PI * 0.89, Math.PI * 2.11)
  c.stroke()
  c.save()
  c.translate(163, 146)
  c.rotate(Math.PI * (0.89 + (speed / 60) * 1.22))
  c.fillStyle = '#ff6144'
  c.fillRect(76, -6, 53, 12)
  c.restore()
  c.font = 'bold 43px sans-serif'
  c.font = 'bold 36px sans-serif'
  c.fillText(
    (v.reverse ? 'R' : 'D') + (v.kind === 'electric' ? '  Akku ' : '  Tank ') + Math.floor(v.fuel) + ' %',
    465,
    116,
  )
  c.font = 'bold 43px sans-serif'
  c.fillStyle = v.park ? '#ff6656' : '#68deb7'
  c.fillText(v.park ? '(P)' : 'FREI', 391, 185)
  c.fillStyle = v.belt ? '#68deb7' : '#ff6656'
  c.fillText('Gurt', 567, 185)
  c.fillStyle = '#68deb7'
  c.fillText(flash && (v.hazard || v.ind === 1) ? '◀' : '', 355, 54)
  c.fillText(flash && (v.hazard || v.ind === 2) ? '▶' : '', 596, 54)
  c.font = 'bold 30px sans-serif'
  c.fillText(v.motor ? (v.kind === 'electric' ? 'BEREIT' : 'MOTOR AN') : 'AUS', 478, 50)
  c.font = 'bold 34px sans-serif'
  c.fillText([v.light ? 'Licht' : '', v.wipe ? 'V' : '', v.cabin ? 'Innen' : ''].join(' '), 479, 239)
  cluster.tex.needsUpdate = true
  for (let [k, { m }] of controls) {
    let active = {
      KeyI: v.motor,
      KeyL: v.light,
      KeyB: v.park,
      KeyK: v.cabin,
      KeyU: v.belt,
      KeyJ: v.hazard,
      KeyQ: v.ind === 1,
      KeyE: v.ind === 2,
      KeyV: v.wipe,
      KeyR: v.reverse,
      Left: !v.side,
      Right: v.side,
    }[k]
    m.material = active ? lit : (m.userData.base ?? m.material)
  }
}
const lit = new T.MeshBasicMaterial({ color: 0x50e2ba })
for (let { m } of controls.values()) m.userData.base = m.material
export function cockpit(renderer, s, dt) {
  let v = s.v,
    now = performance.now(),
    flash = now % 940 < 470
  signals.forEach(([i, m]) =>
    m.material.color.set(flash && (v.hazard || v.ind === (i < 0 ? 1 : 2)) ? 0xffbe05 : 0x8c4c13),
  )
  cabin.intensity = v.cabin ? 1.9 : 0
  lever.rotation.x = v.park ? 0 : -0.92
  visor.rotation.x = v.visor ? 0 : -1.27
  const reversing = v.reverse || v.camera
  rear.m.visible = lines.m.visible = !!reversing
  if (reversing) parking(Math.round((v.steer || 0) * 25) / 25)
  screen.m.visible = !reversing
  if (!s.driving) {
    pane.m.visible = false
    return
  }
  if (flash && !tick && (v.ind || v.hazard)) tone(970, 0.052, 0.04)
  tick = flash
  instruments(v, flash)
  rain(v, s.wet, dt)
  if (v.reverse && now > beep) {
    let d = 0
    for (; d < 6; d += 0.25) {
      let [x, z] = local(v, 0, d)
      if (!fits({ ...v, x, z })) break
    }
    if (d < 6) {
      tone(1080, 0.08)
      beep = now + 120 + d * 120
    }
  }
  if (!reversing && now - stamp >= 100) {
    stamp = now
    drawMap(screen.ctx, s)
    screen.tex.needsUpdate = true
  }
  const low = renderer.userDataLow || renderer.adaptive
  const refresh = now - mirrorStamp >= (low ? 145 : 90)
  if (!refresh && !reversing) return
  if (reversing && now - lastRear < (renderer.adaptive ? 90 : 36)) return
  if (reversing) lastRear = now
  cam.updateMatrixWorld(true)
  const frustum = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
  )
  van.visible = false
  for (let [j, t] of [...mirrors, rear].entries()) {
    if (j === 2 && !reversing) continue
    if (j < 2) {
      if (!refresh || !frustum.intersectsObject(t.m)) continue
      if (j !== mirrorIndex && frustum.intersectsObject(mirrors[mirrorIndex].m)) continue
    }
    const size = j === 2 ? (low ? [336, 196] : [480, 280]) : low ? [96, 136] : [144, 204]
    if (t.tex.width !== size[0]) t.tex.setSize(...size)
    let [x, z] = anchor(v, j === 2 ? 0 : j ? 1.32 : -1.32, j === 2 ? 2.68 : -1.78)
    t.lens.position.set(x, (j === 2 ? 2.29 : 1.61) * spec(v).scale, z)
    t.lens.rotation.set(
      j === 2 ? -0.49 : -0.136,
      v.a + Math.PI + (j === 2 ? 0 : (v['mirror' + j] ?? (j ? 0.18 : -0.18))),
      0,
      'YXZ',
    )
    renderer.setRenderTarget(t.tex)
    renderer.render(scene, t.lens)
  }
  if (refresh) {
    mirrorIndex = 1 - mirrorIndex
    mirrorStamp = now
  }
  renderer.setRenderTarget(null)
  van.visible = true
}
let px = 0,
  py = 0
export function aim(e) {
  if (e) {
    px = e.clientX
    py = e.clientY
  }
}
export function focus() {
  let lock = document.pointerLockElement
  pointer.set(lock ? 0 : (px / innerWidth) * 2 - 1, lock ? 0 : 1 - (py / innerHeight) * 2)
  ray.setFromCamera(pointer, cam)
  ray.far = 2.3
  return ray.intersectObject(van, true).find((h) => h.object.visible && !h.object.userData.pass)?.object
    .userData.control
}
export function caption(v, k) {
  if (!k) return ''
  return (
    {
      KeyI:
        v.kind === 'electric'
          ? v.motor
            ? 'Antrieb ausschalten'
            : 'Antrieb starten'
          : v.motor
            ? 'Motor abschalten'
            : null,
      KeyU: v.belt ? 'Gurt lösen' : null,
      KeyB: !v.park ? 'Handbremse anziehen' : null,
      KeyR: v.reverse ? 'Vorwärtsgang' : null,
    }[k] || names[k]
  )
}
export function project(k) {
  const t = targets[k].getWorldPosition(new T.Vector3()).project(cam)
  return [((1 + t.x) * innerWidth) / 2, ((1 - t.y) * innerHeight) / 2]
}
export function frameFocus(k) {
  let el = document.querySelector('#focus')
  el.hidden = !k
  if (k) {
    let [x, y] = project(k)
    el.style.left = x + 'px'
    el.style.top = y + 'px'
  }
}
export const switches = Object.keys(targets)
