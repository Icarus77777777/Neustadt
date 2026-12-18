import { rooms } from './rooms.js'
import { printCode, readCode } from './scanner.js'
import { traffic } from './traffic.js'
import { town } from './town.js'
import { depot } from './depot.js'
import { sites } from './streets.js'
import * as T from './three.js'
import { stops, addr, hand, numberAt } from './tour.js'
import { inside, works, spec } from './vehicle.js'
export const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(72, 1, 0.06, 220),
  sun = new T.DirectionalLight(0xffefd4, 2.1),
  sky = new T.HemisphereLight(0xfffaff, 0xded6cc, 1.9)
scene.add(sun, sky, cam, sun.target)
sun.shadow.mapSize.set(1024, 1024)
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 149 })
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.normalBias = 0.054
sun.shadow.bias = -0.0002
sun.position.set(-30, 60, -25)
scene.background = new T.Color(0x84cff8)
scene.fog = new T.FogExp2(0xbee6f6, 0.009)
const mats = {},
  cube = new T.BoxGeometry(),
  cyl = new T.CylinderGeometry(0.5, 0.5, 1, 16),
  ball = new T.DodecahedronGeometry(0.5)
export const yellow = 0xffbe05,
  ink = 0x203447,
  white = 0xfff9eb,
  red = 0xe44932,
  glass = 0x42778a
export function group(parent = scene, x = 0, y = 0, z = 0, a = 0) {
  let m = new T.Group()
  parent.add(m)
  m.position.set(x, y, z)
  m.rotation.y = a
  return m
}
export function box(parent, x, y, z, w, h, d, c, geo = cube) {
  let m = new T.Mesh(geo, (mats[c] ??= new T.MeshStandardMaterial({ color: c, roughness: 0.82 })))
  parent.add(m)
  m.position.set(x, y, z)
  m.scale.set(w, h, d)
  return m
}
const textures = new Map()
export function sign(parent, x, y, z, w, h, str, bg = '#193549', fg = '#fff', a = 0, barcode = false) {
  let key = [str, bg, fg, w, h, barcode].join('|'),
    mat = textures.get(key)
  if (!mat) {
    let cv = document.createElement('canvas')
    cv.width = !barcode && w < 1.6 ? 192 : 512
    cv.height = Math.max(42, Math.round((cv.width * h) / w))
    let ctx = cv.getContext('2d')
    ctx.scale(cv.width / 512, 1)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 512, cv.height)
    ctx.fillStyle = fg
    ctx.font = '900 ' + Math.floor(cv.height * (barcode ? 0.24 : 0.68)) + 'px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(str, 256, cv.height * (barcode ? 0.23 : 0.53), 472)
    if (barcode) printCode(ctx, str.split(' ').at(-1))
    let tx = new T.CanvasTexture(cv)
    tx.colorSpace = T.SRGBColorSpace
    tx.anisotropy = 4
    mat = new T.MeshBasicMaterial({ map: tx })
    textures.set(key, mat)
  }
  let m = new T.Mesh(plane, mat)
  parent.add(m)
  m.position.set(x, y, z)
  m.userData.text = str
  if (barcode) m.userData.label = true
  m.scale.set(w, h, 1)
  m.rotation.y = a
  return m
}
const plane = new T.PlaneGeometry()
let seed = 32
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const lawn = 0x91c962,
  concrete = 0xd6d2c2
box(scene, 0, -0.22, -265, 530, 0.35, 780, lawn)
function tree(x, z) {
  let h = 2 + rnd() * 1.4
  box(scene, x, h / 2, z, 0.45, h, 0.45, 0x956644, cyl)
  for (let j = 0; j < 3; j++)
    box(
      scene,
      x + rnd() * 1.6 - 0.8,
      h + j * 0.72,
      z,
      3.8 - j * 0.55,
      3.5,
      3.5 - j * 0.4,
      [0x328158, 0x55a551, 0x81bf49][j],
      ball,
    )
  box(scene, x, 0.02, z, 4, 0.04, 3, 0x709d54, cyl)
}
for (let j = 0; j < 62; j++) {
  let z = 26 - rnd() * 240,
    x = (rnd() > 0.5 ? 1 : -1) * (224 + rnd() * 25)
  box(scene, x, 0, z, 45, 10 + rnd() * 28, 52, 0x6da893, ball)
  box(scene, x, 17 + rnd() * 14, z, 18, 4, 9, white, ball)
}
let doors = [],
  people = [],
  colors = [0xfad190, 0xf6e7c7, 0x90d5cf, 0xffaa81, 0xd3dce7, 0x8dabbb, 0xffdfa6, 0xf5c49e, 0x77aba4]
export function person(g, index) {
  let b = group(g)
  box(
    b,
    0,
    1.12,
    0,
    0.53,
    0.69,
    0.36,
    [0x097e83, 0x307e79, 0xb04047, 0x6478b0, 0x597241, 0x373f60, 0xb9613e, 0x34758c][index],
  )
  box(b, 0, 1.64, 0, 0.47, 0.51, 0.45, 0xf2b586, ball)
  box(
    b,
    0,
    1.83,
    -0.03,
    0.51,
    0.25,
    0.49,
    [ink, 0x653d2e, ink, 0xddddc9, 0x31271e, 0x754f37, 0x8e4828, ink][index],
    ball,
  )
  for (let k of [-1, 1]) {
    box(b, k * 0.03, 1.551, 0.209, 0.066, 0.013, 0.012, 0x863e2c).rotation.z = k * 0.22
    box(b, k * 0.14, 0.065, 0.044, 0.216, 0.13, 0.35, 0x142232)
    if (index === 3 || index === 5) box(b, k * 0.09, 1.65, 0.219, 0.156, 0.095, 0.025, ink)
  }
  box(b, 0, 1.37, 0.19, 0.17, 0.08, 0.04, white)
  if (index === 3) box(b, 0, 1.95, -0.116, 0.31, 0.3, 0.31, 0xb9b4a7, ball)
  for (let i of [-1, 1]) {
    box(b, i * 0.09, 1.64, 0.211, 0.045, 0.045, 0.04, ink)
    box(b, i * 0.14, 0.42, 0, 0.2, 0.81, 0.26, ink)
    box(b, i * 0.32, 1.08, 0.14, 0.14, 0.5, 0.18, 0xf2b586).rotation.x = -0.5
  }
  return b
}
export function height(x, z) {
  return Math.abs(z + 117) < 1.6 && x < -38 ? Math.max(0, Math.min(1.6, (x + 54 - 8.9) * 0.5)) : 0
}
const solids = []
function solid(x, z, w, d) {
  solids.push([x, z, w / 2 + 0.24, d / 2 + 0.24])
}
const rails = [-7, -5, 1, 3, 5, 7]
function cageAt(s, x, z) {
  if (z < 7.7 || z > 17.15) return -1
  return rails.findIndex((a, i) => Math.abs(a - x) < 1.02 && Math.abs(z - (s.cages?.[i] ?? 12)) < 1)
}
export function pushCage(s, z) {
  const i = cageAt(s, s.x, z)
  if (i < 0 || Math.abs(s.x - rails[i]) > 0.72 || hand(s) || s.cart) return false
  const dz = z - s.z,
    here = s.cages?.[i] ?? 12
  if (Math.abs(s.z - here) < 0.95 || dz * (here - s.z) <= 0) return false
  const target = here + dz
  if (target < 8.85 || target > 16) return false
  s.cages ??= rails.map(() => 12)
  s.cages[i] = target
  return true
}
export function free(s, x, z) {
  if (s.inside || s.flat) {
    if (x < 395.9 || x > 404.1 || z < 395.53 || z > 404.45) return false
    if (s.flat)
      return !(
        (x < 396.98 && (z > 400.25 || z < 397.95)) ||
        (x > 401.8 && z < 398.13) ||
        (x > 402.3 && Math.abs(z - 401.6) < 0.43)
      )
    if (s.inside >= 45) return z > 397.6 && (x > 397.1 || z > 401.1)
    if (z < 397.9 && x > 398.12 && x < 398.92) return false
    if (z < 402.07 && x > 401.5 && x < 402.08) return false
    return true
  }
  if (cageAt(s, x, z) >= 0) return false
  if (s.detour && Math.abs(x) < 6.3 && Math.abs(z - works.z) < 1.25) return false
  if (
    x < -198 ||
    x > 190 ||
    z > 19 ||
    z < -544 ||
    (Math.abs(x - 63) < 0.31 && Math.abs(z - streetscape.entry.position.z) < 1.42) ||
    (!s.gate && Math.abs(z - 3) < 0.32 && Math.abs(x) < 2.86) ||
    solids.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)
  )
    return false
  let v = s.v,
    dx = (x - v.x) / spec(v).scale,
    dz = (z - v.z) / spec(v).scale,
    u = dx * Math.cos(v.a) - dz * Math.sin(v.a),
    t = dx * Math.sin(v.a) + dz * Math.cos(v.a)
  if (Math.abs(x + 43.5) < 1.86 && Math.abs(z + 117) < 1.6 && Math.abs(s.z + 117) >= 1.6 && x > -44.8)
    return false
  if (
    (s.doors === true || s.doors === (u < 0 ? 'left' : 'right')) &&
    Math.abs(Math.abs(u) - 1.21) < 0.21 &&
    t > 2.42 &&
    t < 3.51
  )
    return false
  if (!inside(v, x, z)) return true
  return s.doors === true && !s.secured && Math.abs(u) < 0.61 && t > 0.08
}
const kit = { box, sign, group, scene, solid, tree, ink, white, yellow, red, glass, cyl, ball }
const streetscape = town(kit)
const hall = depot(kit)
for (let i = 1; i < 8; i++) {
  let [, owner, , z, X] = stops[i],
    h = i === 4 ? 12 : i === 5 ? 5 : i === 3 ? 9.5 : i === 7 ? 3.7 : 6.5,
    base = i === 4 ? 1.6 : 0
  let g = group(scene, X + 13, 0, z, -Math.PI / 2)
  box(g, 0, h / 2, -3.5, 12, h, 7, colors[i])
  solid(X + 16.5, z, 7, 12)
  box(g, 0, h, -3.5, 12.6, 0.42, 7.6, ink)
  if (i !== 4 && i !== 5) {
    for (let k of [-1, 1])
      box(g, 0, h + 0.64, -3.5 + k * 1.94, 12.7, 0.35, 4.4, i % 2 ? 0xc5573c : 0x37536e).rotation.x = k * 0.4
    for (let j = 1; j <= 6; j++) box(g, 0, h + j * 0.19, -3.5, 12, 0.21, 7 - j * 0.99, colors[i])
  }
  if (i === 5) sign(g, 0, 3.8, 0.22, 6, 0.83, 'Kontor · Hafen 3')
  if (i === 6) for (let k of [-1, 1]) box(g, k * 3, 3, 1, 5, 0.23, 2, white)
  if (i === 1 || i === 2 || i === 7)
    for (let k of [-1, 1]) {
      box(g, k * 4, 0.42, 5, 3.6, 0.84, 0.79, 0x3c8653)
      solid(X + 8, z + k * 4, 0.79, 3.6)
      for (let j = 0; j < 7; j++)
        box(g, k * 4 + j * 0.48 - 1.42, 0.9, 5, 0.31, 0.26, 0.32, j % 2 ? white : red, ball)
    }
  box(g, 0, 0.03, 3.4, 3.72, 0.08, 6.8, concrete)
  box(g, 0, 2.81, 0.55, 2.89, 0.16, 1.3, ink).visible = i !== 4
  box(g, 4, h + 0.7, -4, 0.79, 2, 0.84, 0xac5843)
  for (let y = 1.65; y < h - 0.5; y += 2.95)
    for (let k of [-4, -2, 2, 4]) {
      if ((y < 3 && i === 3 && k === 4) || (Math.abs(k) === 2 && y < base + 3.1)) continue
      box(g, k, y, 0.06, 1.57, 1.84, 0.12, white)
      box(g, k, y, 0.14, 1.32, 1.56, 0.06, glass)
      box(g, k, y, 0.2, 0.08, 1.6, 0.07, white)
      box(g, k, y - 0.92, 0.19, 1.73, 0.14, 0.42, white)
    }
  // The replacement recipient opens her own door at number 9.
  const entry = i === 3 ? 4 : 0
  box(g, entry, base + 1.23, 0.032, 1.51, 2.52, 0.055, 0x243849)
  box(g, entry, base + 0.048, 0.19, 1.72, 0.094, 0.36, ink)
  let door = (doors[i] = group(g, entry - 0.68, base, 0.12))
  box(door, 0.68, 1.23, 0, 1.36, 2.46, 0.14, [red, 0x117d72, red, 0x185b97, ink, red, 0x128285, 0xab4737][i])
  box(door, 1.13, 1.1, 0.12, 0.1, 0.24, 0.1, yellow)
  box(door, 0.68, 1.81, 0.08, 0.91, 0.58, 0.04, glass)
  let b = (people[i] = person(g, i))
  b.position.set(0, base, 0.42)
  b.visible = false
  if (numberAt(i)) sign(g, 1.28, base + 2.08, 0.32, 0.72, 0.54, numberAt(i)).userData.house = true
  sign(g, -1.06, base + 1.55, 0.29, 0.7, 0.25, owner, '#fff', '#132737')
  box(g, -1.04, base + 1.22, 0.19, 0.28, 0.31, 0.23, ink)
  box(g, -1.04, base + 1.22, 0.33, 0.13, 0.13, 0.08, yellow)
  box(g, 1.43, base + 1.05, 0.34, 0.88, 0.68, 0.44, red)
  sign(g, 1.43, base + 1.11, 0.57, 0.79, 0.22, owner)
  if (i === 2) {
    box(g, 4, 2.72, 2, 4, 0.19, 4.8, ink)
    solid(X + 9, z + 5.75, 0.18, 0.18)
    box(g, 5.75, 1.35, 4, 0.18, 2.7, 0.18, ink)
    sign(g, 4, 1.22, 0.28, 2, 0.48, 'Carport')
  }
  if (i === 3) {
    box(g, 0, 1.23, 0.13, 1.36, 2.46, 0.16, 0x185b97)
    box(g, 0, 1.81, 0.22, 0.91, 0.58, 0.04, glass)
    box(g, 0.45, 1.1, 0.26, 0.1, 0.24, 0.1, yellow)
    sign(g, 5.08, 1.6, 0.24, 0.8, 0.33, 'Frau Roth')
    sign(g, 5.08, 2.05, 0.24, 0.54, 0.42, '9')
    box(g, 5.08, 1.27, 0.19, 0.21, 0.23, 0.17, ink)
    box(g, 5.08, 1.27, 0.29, 0.12, 0.12, 0.05, yellow)
  }
  if (i === 4) {
    for (let j = 0; j < 10; j++) box(g, 0, (j + 1) * 0.08, 4 - j * 0.32, 3.15, (j + 1) * 0.16, 0.33, concrete)
    box(g, 0, 0.8, 0.6, 3.15, 1.6, 1.17, concrete)
    sign(g, 0, 4.46, 0.19, 2.45, 0.45, 'Aufzug defekt', '#ba351e')
  }
}
let lockers = []
for (let j = 0; j < 4; j++) {
  let z = -121 + j * 1.4
  box(scene, 12.45, 1.18, z, 1, 2.36, 1.4, ink)
  let g = (lockers[j] = group(scene, 11.9, 0, z - 0.68, -Math.PI / 2))
  box(g, 0.68, 1.2, 0, 1.29, 2.2, 0.11, yellow)
  sign(g, 0.68, 1.5, 0.08, 0.8, 0.51, '0' + (j + 1))
}
solid(12.45, -119, 1, 6)
sign(scene, 11.85, 2.68, -119, 5, 0.59, 'PACKSTATION  01', undefined, undefined, -Math.PI / 2)
export const van = group(),
  rear = [],
  wheel = group(van, -0.48, 1.35, -1.92),
  boxes = group(),
  outline = box(van, 0, 1.18, 2.25, 1.21, 0.73, 0.51, 0x00ee99)
outline.material = new T.MeshBasicMaterial({ color: 0x38ffbd, wireframe: true })
box(van, 0, 0.39, 0, 2.19, 0.44, 5.1, yellow)
box(van, 0, 2.66, 0.25, 2.2, 0.17, 4.63, yellow)
box(van, 0, 1.59, -0.34, 2.14, 2, 0.13, ink)
box(van, 0, 0.86, -2.24, 2.18, 0.63, 0.64, yellow)
box(van, 0, 0.58, -2.57, 1.1, 0.39, 0.07, ink)
box(van, 0, 0.32, -2.58, 2.25, 0.25, 0.15, ink)
box(van, 0, 1.07, -1.99, 2.1, 0.28, 0.49, ink)
box(van, 0, 0.63, -1.32, 2.04, 0.08, 1.93, 0x293d49)
for (let i of [-1, 1]) {
  box(van, i * 0.48, 0.86, -0.82, 0.69, 0.34, 0.64, ink)
  box(van, i * 0.48, 1.08, -0.85, 0.69, 0.13, 0.69, 0x4c7180)
  box(van, i * 0.48, 1.43, -0.55, 0.69, 0.82, 0.16, 0x4c7180)
  box(van, i * 0.48, 1.91, -0.56, 0.43, 0.28, 0.16, ink)
  for (let j = 0; j < 7; j++) box(van, i * 0.52, 0.681, -1.45 - j * 0.062, 0.57, 0.014, 0.026, ink)
}
const driverPivot = group(van, -1.04, 0, -1.99),
  sidePanel = group(van)
const cargoLight = new T.PointLight(0xfff0bc, 0, 3.8)
cargoLight.position.set(0, 2.34, 1)
van.add(cargoLight)
box(van, 0, 1.61, -2.08, 2.02, 0.92, 0.05, glass).name = 'front'
for (let i of [-1, 1]) {
  if (i < 0) box(van, i * 1.04, 1.57, 1.09, 0.12, 2.12, 2.87, yellow)
  else {
    box(van, 1.04, 1.57, 1.83, 0.12, 2.12, 1.39, yellow)
    box(sidePanel, 1.13, 1.57, 0.4, 0.12, 2.12, 1.5, yellow)
    box(sidePanel, 1.22, 1.34, 0.04, 0.06, 0.12, 0.28, ink)
  }
  if (i < 0) {
    box(driverPivot, 0, 0.92, 0.81, 0.13, 0.79, 1.62, yellow)
    box(driverPivot, 0, 1.94, 0.79, 0.07, 1.28, 1.65, glass)
  } else {
    box(van, i * 1.04, 0.92, -1.18, 0.13, 0.79, 1.62, yellow)
    box(van, i * 1.04, 1.94, -1.2, 0.07, 1.28, 1.65, glass).name = 'front'
  }
  box(van, i * 1.04, 1.88, -1.97, 0.13, 1.48, 0.15, yellow)
  box(van, i * 1.27, 1.62, -1.79, 0.31, 0.43, 0.15, ink)
  box(van, i * 0.81, 0.82, -2.577, 0.42, 0.26, 0.08, white)
  box(van, i * 1.13, 1.21, -0.68, 0.06, 0.09, 0.28, ink)
  if (i < 0) sign(van, i * 1.112, 1.64, 1.09, 2.55, 0.76, '➤ POST', '#ffbf05', '#b52f20', (i * Math.PI) / 2)
  let door = group(van, i * 1.06, 0, 2.5)
  rear.push(door)
  box(door, -i * 0.53, 1.59, 0, 1.05, 2.04, 0.12, yellow)
  box(door, -i * 0.15, 1.05, 0.07, 0.17, 0.48, 0.06, red)
  box(door, -i * 0.91, 1.46, 0.09, 0.09, 0.32, 0.08, ink)
  for (let z of [-1.66, 1.71]) {
    box(van, i * 1.05, 0.44, z, 0.88, 0.3, 0.88, 0x152334, cyl).rotation.z = Math.PI / 2
    box(van, i * 1.21, 0.44, z, 0.48, 0.05, 0.48, 0xbec9c9, cyl).rotation.z = Math.PI / 2
  }
  for (let y of [0.68, 1.51]) box(van, i * 0.73, y, 1.15, 0.52, 0.09, 2.77, 0x97aaa8)
}
let rim = new T.Mesh(new T.TorusGeometry(0.245, 0.035, 7, 30), mats[ink])
wheel.add(rim)
box(wheel, 0, 0, 0, 0.48, 0.068, 0.07, ink)
const ramp = box(van, 0, 0.28, 3.11, 1.58, 0.075, 1.35, 0x697b87)
ramp.rotation.x = 0.475
function deck(s) {
  const v = s.v,
    dx = (s.x - v.x) / spec(v).scale,
    dz = (s.z - v.z) / spec(v).scale
  const u = dx * Math.cos(v.a) - dz * Math.sin(v.a),
    t = dx * Math.sin(v.a) + dz * Math.cos(v.a)
  if (s.doors !== true || s.secured || Math.abs(u) > 0.8 || t < 0) return 0
  return spec(v).scale * Math.max(0, Math.min(0.6, (3.71 - t) * 0.51))
}
const evTrim = group(van),
  cargoTrim = group(van)
for (let k of [-1, 1]) {
  box(evTrim, k * 1.12, 1.02, 1.08, 0.025, 0.24, 2.85, 0x098575)
  sign(evTrim, k * 1.143, 1.03, 1.03, 1.82, 0.21, 'ELECTRIC', '#098575', '#fff', (k * Math.PI) / 2)
  box(cargoTrim, k * 1.095, 2.66, 1.13, 0.14, 0.56, 2.93, white)
  for (let z of [-0.22, 2.46]) box(cargoTrim, k * 1.117, 1.77, z, 0.055, 2.39, 0.09, ink)
}
box(cargoTrim, 0, 2.96, 1.12, 2.36, 0.1, 3.01, ink)
box(cargoTrim, 0, 2.82, -0.3, 2.2, 0.31, 0.16, white)
box(cargoTrim, 0, 2.82, 2.51, 2.2, 0.31, 0.14, white)
const latch = box(van, 0, 1.32, 2.35, 2, 0.12, 0.1, red)
const carrying = group(cam)
box(carrying, 0, -0.017, 0.015, 0.19, 0.095, 0.28, 0x293d49, ball)
box(carrying, 0, -0.238, 0.219, 0.139, 0.126, 0.373, yellow).rotation.x = 0.74
box(carrying, 0, -0.095, 0.072, 0.161, 0.132, 0.135, ink).rotation.x = 0.74
const model = new Map()
const labelRay = new T.Raycaster()
export function aimLabel(s, read = false) {
  const p = hand(s)
  if (!p || s.driving || Math.abs(Math.cos(s.turn || 0)) < 0.5) return null
  const g = model.get(p.id + '|' + addr(p))
  if (!g || !g.visible || g.parent !== cam) return null
  const face = g.children.find((m) => m.userData.label && m.position.z * Math.cos(s.turn || 0) > 0)
  if (!face) return null
  const point = (x) => face.localToWorld(new T.Vector3(x, -0.15, 0)).project(cam)
  const centre = point(0),
    left = point(-0.43),
    right = point(0.43)
  if (Math.max(Math.abs(centre.x), Math.abs(centre.y), Math.abs(left.x), Math.abs(right.x)) > 1) return null
  labelRay.setFromCamera(centre, cam)
  if (labelRay.intersectObject(g, true)[0]?.object !== face) return null
  return {
    x: (1 + centre.x) * 50,
    y: (1 - centre.y) * 50,
    width: Math.abs(right.x - left.x) * 50,
    id: read ? readCode(face.material.map.image) : null,
  }
}
function carton(p) {
  const identity = p.id + '|' + addr(p)
  if (model.has(identity)) return model.get(identity)
  let g = group(boxes)
  box(g, 0, 0, 0, 0.54, 0.39, 0.49, 0xcb8845)
  box(g, 0, 0.198, 0, 0.12, 0.008, 0.49, 0xffd69a)
  for (let a of [0, Math.PI])
    sign(g, 0, 0.018, 0.247 * Math.cos(a), 0.44, 0.26, addr(p) + ' ' + p.id, '#fffae8', '#132733', a, true)
  model.set(identity, g)
  return g
}
// Rain is rendered on the actual windscreen in the cab. Outside, keep it under the sky.
const showers = new T.BufferGeometry(),
  streaks = new Float32Array(360 * 6)
showers.setAttribute('position', new T.BufferAttribute(streaks, 3))
const shower = new T.LineSegments(
  showers,
  new T.LineBasicMaterial({ color: 0xc9edf4, transparent: true, opacity: 0.35, depthWrite: false }),
)
shower.frustumCulled = false
scene.add(shower)
function rainfall(s, dt, menu) {
  shower.visible = !menu && !s.inside && !s.flat && !s.driving && (s.wet > 0.05 || s.ice)
  if (!shower.visible) return
  shower.material.opacity = s.ice ? 0.9 : 0.4 * s.wet
  for (let i = 0; i < streaks.length; i += 6) {
    if (
      !streaks[i + 1] ||
      streaks[i + 1] < 0 ||
      Math.abs(streaks[i] - s.x) > 14 ||
      Math.abs(streaks[i + 2] - s.z) > 14
    ) {
      streaks[i] = s.x + rnd() * 28 - 14
      streaks[i + 1] = 6 + rnd() * 6
      streaks[i + 2] = s.z + rnd() * 28 - 14
    }
    let x = streaks[i],
      z = streaks[i + 2]
    streaks[i + 1] -= dt * (s.ice ? 1.9 : 11)
    if ((x >= -21.3 && x <= 17.3 && z >= -1.6 && z <= 18.2) || inside(s.v, x, z, 1.12, 2.56))
      streaks[i + 1] = -2
    streaks[i + 3] = x + 0.028
    streaks[i + 4] = streaks[i + 1] + (s.ice ? 0.06 : 0.27)
    streaks[i + 5] = z
  }
  showers.attributes.position.needsUpdate = true
}
let loadedSeason = -1
let stride = 0,
  lift = 0
export function update(s, dt, menu, signing) {
  roomView(s)
  christmas.visible = !!s.ice && !s.inside && !s.flat
  if (christmas.visible) {
    const base = sites[s.parcels.find((p) => p.stage !== 'fertig')?.n || 1]
    christmas.position.set(base[0] + 10.6, 0, base[1] + 4.9)
  }
  crew.forEach((g, i) => {
    g.visible = !s.inside && !s.flat && (s.driving ? s.v.z : s.z) > -65
    if (!g.visible) return
    g.position.set(
      i === 0 ? -8.8 : i === 1 ? 10 : 4,
      0,
      i === 0 ? 8.21 : i === 1 ? 11 + Math.sin(s.time * 1.6) * 2 : 8.52,
    )
    g.rotation.y = i === 1 ? (Math.cos(s.time * 1.6) > 0 ? 0 : Math.PI) : Math.PI
    g.children.at(-1).rotation.x = -0.8 + Math.sin(s.time * 6 + i) * 0.44
  })
  carrying.children[1].material = mats[s.uniform ? red : yellow]
  if (loadedSeason !== s.season) {
    loadedSeason = s.season
    for (const [mesh, i, col] of palettes) {
      const winter = s.season === 3,
        ground = col === lawn || col === 0x709d54
      const next = winter
        ? ground
          ? 0xe4f0f7
          : col === 0x328158
            ? 0x4c8276
            : 0xd9e8ef
        : s.season === 2
          ? ground
            ? 0xb7a554
            : [0xb44f2d, 0xf6b732, 0xdf7732][i % 3]
          : s.season === 0 && col === 0x81bf49 && i % 3 === 0
            ? 0xffbecb
            : col
      mesh.setColorAt(i, new T.Color(next))
      mesh.instanceColor.needsUpdate = true
    }
  }
  cargoLight.intensity = s.v.loadLight || s.gear?.includes('Laderaumlicht') ? 3.7 : 0
  sidePanel.position.z += ((s.v.slide ? 1.38 : 0) - sidePanel.position.z) * Math.min(1, dt * 7)
  driverPivot.rotation.y += ((s.v.door ? -1.18 : 0) - driverPivot.rotation.y) * Math.min(1, dt * 8)
  const origin = s.driving ? s.v : s
  if (sun.castShadow) {
    const X = Math.round(origin.x),
      Z = Math.round(origin.z)
    sun.position.set(X - 30, 60, Z - 25)
    sun.target.position.set(X, 0, Z)
  }
  for (const [object, x, z, range] of culling) {
    const limit = economical ? range * 0.76 : range
    object.visible = (x - origin.x) ** 2 + (z - origin.z) ** 2 < limit * limit
  }
  scene.fog.density = economical ? 0.014 : 0.009
  const walking = !menu && !s.driving && s.moving && !s.scanner
  if (walking) stride += dt * (s.crouch ? 10 : 16)
  lift += ((walking ? Math.sin(stride) * 0.026 * (cam.userData.bob || 0) : 0) - lift) * Math.min(1, dt * 16)
  carrying.visible = false
  rainfall(s, dt, menu)
  if (!menu) moveCars(s, dt)
  hall.update(s, dt)
  streetscape.update(s, dt)
  fence.visible = !!s.detour
  let v = s.v
  van.scale.setScalar(spec(v).scale)
  evTrim.visible = v.kind === 'electric'
  cargoTrim.visible = v.kind === 'cargo'
  privateCar.visible = !!s.commute
  privateCar.position.set(v.x, 0, v.z)
  privateCar.rotation.y = v.a
  van.position.set(s.commute ? 0 : v.x, 0, s.commute ? 0 : v.z)
  van.rotation.y = s.commute ? 0 : v.a
  van.children.forEach((o) => {
    if (o.name === 'front') o.visible = !s.driving
  })
  driverPivot.children[1].visible = !s.driving && !v.windowOpen
  carrying.children[0].material = mats[s.gear?.includes('Handschuhe') ? red : ink]
  glove.rotation.x += ((v.glove ? -1.26 : 0) - glove.rotation.x) * Math.min(1, dt * 8)
  shiftLever.rotation.x = v.reverse ? -0.49 : 0.13
  cup.rotation.z = (v.steer || 0) * Math.min(0.2, Math.abs(v.s) * 0.016)
  wheel.rotation.z = (v.steer || 0) * 2
  rear.forEach(
    (g, i) =>
      (g.rotation.y +=
        ((s.doors === true || s.doors === (i ? 'right' : 'left') ? (2 * i - 1) * 1.92 : 0) - g.rotation.y) *
        Math.min(1, dt * 11)),
  )
  ramp.visible = s.doors === true && !s.secured
  latch.visible = s.secured
  outline.visible = s.phase === 4 && s.doors === true && !!hand(s) && !s.secured && s.mode !== 'Hardcore'
  // Package IDs remain stable across modes, while their destinations can differ.
  for (let [id, m] of model) {
    if (!s.parcels.some((p) => p.id + '|' + addr(p) === id)) {
      m.removeFromParent()
      model.delete(id)
    } else m.visible = false
  }
  const slots = (i) =>
    s.parcels.length > 12
      ? [i % 2 ? 0.71 : -0.71, 0.91 + Math.floor(i / 10) * 0.416, 0.15 + (Math.floor(i / 2) % 5) * 0.49]
      : [i % 2 ? 0.71 : -0.71, 0.93 + Math.floor(i / 6) * 0.83, 0.24 + Math.floor((i % 6) / 2) * 0.86]
  if (outline.visible) {
    outline.position.set(...slots(hand(s).bin ?? s.rack.length))
    outline.scale.set(0.55, 0.41, 0.5)
  }
  const waiting = s.parcels.filter((p) => p.loc === 'Band').reverse()
  waiting.sort((a, b) => +(b.id === s.selected) - +(a.id === s.selected))
  let returns = 0
  cart.visible = s.mode === 'Neustadt 01' || s.parcels.some((e) => e.n === 4)
  if (s.cart) {
    cam.add(cart)
    cart.position.set(-0.35, -1.62, -0.91)
    cart.rotation.y = 0
  } else {
    scene.add(cart)
    cart.position.set(-44.2, 0, -114)
    cart.rotation.y = -Math.PI / 2
  }
  card.visible = s.parcels.some((e) => e.stage === 'Karte' || e.stage === 'Nachbarkarte')
  card.children[2].visible = s.parcels.some((e) => e.stage === 'Nachbarkarte')
  card.children[3].visible = !card.children[2].visible
  for (let p of s.parcels) {
    let g = carton(p)
    g.visible = true
    g.rotation.set(0, 0, 0)
    if (p.loc !== 'Band') g.userData.onBand = false
    if (p.loc === 'Regal') {
      let i = p.bin ?? s.rack.indexOf(p.id)
      van.add(g)
      g.position.set(...slots(i))
      if (s.parcels.length > 12) {
        g.scale.setScalar(0.78)
        continue
      }
    } else if (p.loc === 'Transport') {
      van.add(g)
      g.position.set(...slots(p.bin ?? (s.parcels.length > 12 ? 39 : 11) - returns++))
      if (s.parcels.length > 12) {
        g.scale.setScalar(0.78)
        continue
      }
    } else if (p.loc === 'Fach offen') {
      boxes.add(g)
      g.position.set(11.62, 1.1, -121 + s.slot * 1.4)
      g.rotation.y = -Math.PI / 2
    } else if (p.loc === 'Stapel') {
      cam.add(g)
      g.position.set(-0.34, 0.04, -1.13)
      g.scale.setScalar(0.54)
      g.rotation.set(0.16, s.turn || 0, 0)
      continue
    } else if (p.loc === 'Hand' && !s.driving) {
      cam.add(g)
      const wide = Math.min(1, cam.aspect / 1.18),
        factor = Math.min(1, Math.tan((cam.fov * Math.PI) / 360) / 0.68) * wide
      const scale = (p.kg === 30 ? 0.98 : 0.75) * factor
      g.position.set(-0.3 * factor, -0.19 * factor, -1.03)
      carrying.visible = true
      carrying.scale.setScalar(factor)
      carrying.position.set(g.position.x, g.position.y - 0.205 * scale, g.position.z + 0.129 * scale)
      g.rotation.set(0.16, s.turn || 0, 0)
      g.scale.setScalar(scale)
      continue
    } else if (p.loc === 'Band' || p.loc === 'Boden' || p.loc === 'Carport') {
      boxes.add(g)
      if (p.loc === 'Band') {
        const order = waiting.indexOf(p),
          target = 7.49 + 0.72 * order
        if (order >= 13) {
          g.visible = false
          continue
        }
        const from = g.userData.onBand ? g.position.z : target
        const z =
          order === 0 && from - target > 1
            ? target
            : from + Math.max(-dt * 1.8, Math.min(dt * 1.8, target - from))
        g.position.set(-2, 1.256, z)
        g.rotation.y = Math.PI
        g.userData.onBand = true
      } else g.position.set(p.x, height(p.x, p.z) + 0.21, p.z)
    } else g.visible = false
    g.scale.setScalar(1)
  }
  visitor.visible = s.open > 8 && !s.inside
  if (visitor.visible) {
    visitor.position.set(
      stops[s.open][4] + (s.parcels.some((p) => p.stage === 'ErsatzNord') ? -12.2 : 12.2),
      0,
      stops[s.open][3],
    )
    visitor.rotation.y = Math.atan2(s.x - visitor.position.x, s.z - visitor.position.z)
  }
  doors.forEach((d, i) => {
    let show = s.open === i
    people[i].position.x = i === 3 ? 4 : 0
    people[i].rotation.y = Math.atan2(s.z - stops[i][3] - people[i].position.x, stops[i][4] + 12.58 - s.x)
    d.rotation.y += ((show ? -1.49 : 0) - d.rotation.y) * Math.min(1, dt * 8)
    people[i].visible = show
    people[i].children.at(-1).rotation.x = signing ? -1.45 + Math.sin(signing.t * 14) * 0.16 : -0.5
  })
  lockers.forEach(
    (d, i) => (d.rotation.y += ((s.slot === i ? -1.5 : 0) - d.rotation.y) * Math.min(1, dt * 8)),
  )
  if (menu) {
    cam.position.set(-6.3, 2.05, -7.2)
    cam.lookAt(2.55, 1.2, -2.36)
  } else if (s.commute) {
    const a = v.a + s.a
    cam.position.set(v.x + Math.sin(a) * 6.8, 3.8, v.z + Math.cos(a) * 6.8)
    cam.rotation.set(-0.35, a, 0, 'YXZ')
  } else if (s.driving) {
    cam.position
      .set(-0.46, 1.78 + (s.v.seat || 0), -1.05)
      .multiplyScalar(spec(v).scale)
      .applyAxisAngle(new T.Vector3(0, 1, 0), v.a)
      .add(van.position)
    cam.rotation.set(s.pitch, v.a + s.a, 0, 'YXZ')
  } else {
    cam.position.set(
      s.x,
      1.68 +
        lift +
        (s.inside && s.inside < 45 && s.x > 401.78 ? Math.max(0, Math.min(2.28, (401.99 - s.z) * 0.43)) : 0) +
        height(s.x, s.z) +
        deck(s) -
        (s.crouch ? 0.54 : 0),
      s.z,
    )
    cam.rotation.set(s.pitch, s.a, 0, 'YXZ')
  }
  let night = s.time % 1440 >= 1140 || s.time % 1440 < 360
  const daylight = Math.min(
    1,
    Math.max(0, Math.min(((s.time % 1440) - 320) / 110, (1190 - (s.time % 1440)) / 110)),
  )
  sky.intensity = 0.83 + 1.07 * daylight
  sun.intensity = s.flash > 0 ? 5.8 : night ? 0.38 : 2.1 - (s.wet || 0)
  scene.background
    .set(0x233663)
    .lerp(daySky, daylight)
    .lerp(overcast, (s.wet || 0) * (night ? 0.12 : 1))
  scene.fog.color.set(night ? 0x344961 : 0xbee6f6).lerp(overcast, (s.wet || 0) * (night ? 0.12 : 1))
}
export const light = new T.SpotLight(0xffedb5, 680, 38, 0.58, 0.53)
van.add(light)
light.position.set(0, 1.05, -2.65)
light.target = group(van, 0, 0, -10)
export const wiper = box(van, 0, 1.36, -1.95, 0.86, 0.025, 0.02, ink)
const cart = group()
for (let i of [-1, 1]) {
  box(cart, i * 0.29, 0.72, 0, 0.056, 1.38, 0.06, red)
  box(cart, i * 0.31, 0.18, 0.01, 0.36, 0.13, 0.36, ink, cyl).rotation.z = 1.57
}
box(cart, 0, 1.4, 0, 0.67, 0.085, 0.08, ink)
box(cart, 0, 0.09, 0.26, 0.7, 0.07, 0.63, red)
const card = group(cam, -0.42, -0.22, -0.78)
box(card, 0, 0, 0, 0.49, 0.25, 0.02, 0xff8212)
sign(card, 0, 0.026, 0.015, 0.44, 0.09, 'Benachrichtigung', '#ff8321', '#203447')
sign(card, 0, -0.055, 0.015, 0.42, 0.055, 'Zustellung bei Ersatzempfang', '#fff', '#203447')
sign(card, 0, -0.055, 0.015, 0.42, 0.055, 'Abholung an Packstation 01', '#fff', '#203447')
for (let i of [-1, 1]) {
  box(van, i * 1.05, 2.34, -1.15, 0.135, 0.48, 1.72, yellow)
  box(van, i * 1.04, 1.81, -0.44, 0.15, 1.47, 0.19, yellow)
  box(van, i * 0.81, 0.82, -2.62, 0.29, 0.15, 0.025, 0xfde5a6)
  box(van, i * 1.112, 0.75, 0.93, 0.025, 0.09, 2.85, ink)
  box(van, i * 1.115, 2.36, 1.25, 0.025, 0.055, 2.45, 0xffd544)
}
box(van, 0, 2.33, -2.016, 2.17, 0.54, 0.12, yellow)
box(van, 0, 1.112, -2.32, 2.15, 0.14, 0.67, yellow)
for (let i = 0; i < 3; i++) box(van, 0, 0.5 + i * 0.09, -2.614, 1, 0.023, 0.02, 0x74818c)
sign(van, 0, 0.294, -2.674, 0.76, 0.158, 'NS • PX 101', '#fffbec', '#162843', Math.PI)
box(van, 0, 0.025, 0, 2.71, 0.033, 5.77, 0x414951, cyl)
const batches = new Map()
scene.updateMatrixWorld(true)
scene.traverse((o) => {
  if (!o.visible || !o.isMesh || o.geometry === plane || o.material.map || o.material === streetscape.glow)
    return
  for (let g = o; g; g = g.parent)
    if (
      g === van ||
      g === cam ||
      doors.includes(g) ||
      people.includes(g) ||
      lockers.includes(g) ||
      g === streetscape.entry ||
      g === hall.gate ||
      hall.dynamic.includes(g) ||
      hall.arms.includes(g) ||
      g === cart
    )
      return
  // Keep the bounding sphere local. A single city-wide batch made every
  // mirror render all houses even when the lens faced the depot wall.
  const a = o.matrixWorld.elements
  let key = [o.geometry.uuid, Math.floor((a[12] + 20) / 40), Math.floor((a[14] + 20) / 40)].join('/')
  if (!batches.has(key)) batches.set(key, [])
  batches.get(key).push(o)
})
const townPaint = new T.MeshStandardMaterial({ roughness: 0.82 })
const mattePaint = new T.MeshLambertMaterial()
const blocks = []
let economical = false
export function detail(low) {
  economical = low
  cam.far = low ? 140 : 220
  for (const block of blocks) block.material = low ? mattePaint : townPaint
}
const palettes = []
for (let list of batches.values()) {
  if (list.length < 2) continue
  let batch = new T.InstancedMesh(list[0].geometry, townPaint, list.length)
  list.forEach((o, i) => {
    batch.setMatrixAt(i, o.matrixWorld)
    batch.setColorAt(i, o.material.color)
    const col = o.material.color.getHex()
    if ([lawn, 0x709d54, 0x328158, 0x55a551, 0x81bf49].includes(col)) palettes.push([batch, i, col])
    o.removeFromParent()
  })
  batch.castShadow = batch.receiveShadow = true
  batch.matrixAutoUpdate = false
  blocks.push(batch)
  scene.add(batch)
}

batches.clear()
const culling = []
scene.updateMatrixWorld(true)
scene.traverse((o) => {
  if (o.userData.text) {
    let dynamic = false
    for (let g = o; g; g = g.parent)
      if (
        g === van ||
        g === cam ||
        g === hall.gate ||
        hall.dynamic.includes(g) ||
        hall.arms.includes(g) ||
        doors.includes(g)
      )
        dynamic = true
    if (!dynamic)
      culling.push([o, o.matrixWorld.elements[12], o.matrixWorld.elements[14], o.scale.x > 6 ? 104 : 62])
  }
})
for (const b of blocks) {
  b.computeBoundingSphere()
  const { x, z } = b.boundingSphere.center
  if (b.boundingSphere.radius < 120) culling.push([b, x, z, 162])
}
const glove = group(van, 0.677, 0.932, -1.69)
box(glove, 0, 0.137, 0, 0.47, 0.274, 0.04, 0x44607c)
box(glove, 0, 0.231, 0.03, 0.16, 0.032, 0.04, ink)
const shiftLever = group(van, 0.19, 0.823, -1.53)
box(shiftLever, 0, 0.064, 0, 0.036, 0.134, 0.036, ink)
box(shiftLever, 0, 0.141, 0, 0.086, 0.084, 0.085, ink, ball)
const cup = group(van, 0.45, 1.237, -1.84)
box(cup, 0, 0.08, 0, 0.105, 0.15, 0.105, white, cyl)
box(cup, 0, 0.16, 0, 0.11, 0.015, 0.11, ink, cyl)
const privateCar = group()
box(privateCar, 0, 0.68, 0, 1.9, 0.76, 4.2, 0x2a88ba)
box(privateCar, 0, 1.28, 0.19, 1.72, 0.66, 2.38, 0x193a50)
box(privateCar, 0, 1.63, 0.19, 1.79, 0.11, 2.45, 0x2a88ba)
for (const k of [-1, 1]) {
  for (const i of [-1, 1])
    box(privateCar, 0.91 * k, 0.37, 1.34 * i, 0.73, 0.19, 0.73, ink, cyl).rotation.z = Math.PI / 2
  box(privateCar, k * 0.69, 0.82, 2.11, 0.46, 0.19, 0.07, red)
  box(privateCar, k * 0.69, 0.82, -2.11, 0.46, 0.19, 0.07, white)
}
sign(privateCar, 0, 0.64, 2.114, 0.74, 0.18, 'NS • 907', '#fff', '#102942')
const crew = [person(scene, 5), person(scene, 1), person(scene, 6)]
const christmas = group()
for (let i = 0; i < 4; i++)
  box(christmas, 0, 0.81 + i * 0.76, 0, 2.4 - i * 0.42, 1.52, 2.4 - i * 0.42, 0x296553, ball)
for (let i = 0; i < 26; i++) {
  const a = i * 2.39,
    r = 1.12 - 0.027 * i
  box(christmas, r * Math.cos(a), 0.78 + 0.1 * i, r * Math.sin(a), 0.14, 0.14, 0.14, yellow, ball).material =
    new T.MeshBasicMaterial({ color: i % 2 ? 0xff5322 : 0xffe691 })
}
box(christmas, 0, 3.98, 0, 0.45, 0.45, 0.45, yellow, ball)
const roomView = rooms(kit, person)
const visitor = person(scene, 3)
const moveCars = traffic(kit, person)
const fence = group(scene, 0, 0, works.z)
for (let z of [-0.95, 0.95]) {
  for (let i = 0; i < 24; i++) box(fence, -5.75 + i * 0.5, 0.83, z, 0.5, 0.37, 0.09, i % 2 ? white : red)
  for (let i of [-5, -2, 0, 2, 5]) {
    box(fence, i, 0.54, z, 0.08, 1.08, 0.08, ink)
    box(fence, i, 1.22, z, 0.23, 0.23, 0.23, yellow, ball)
  }
  sign(fence, 0, 1.58, z, 2.4, 0.51, 'UMLEITUNG', '#ffcb14', '#142839', z > 0 ? 0 : Math.PI)
}

const daySky = new T.Color(0x84cff8)
const overcast = new T.Color(0x9caec2)
