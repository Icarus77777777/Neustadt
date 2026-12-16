import * as T from './three.js'
import { links, nodes, sites, onRoad, workers } from './streets.js'
export function town({
  box: B,
  sign: S,
  group: G,
  scene,
  solid,
  tree,
  ink,
  white,
  yellow,
  red,
  glass,
  cyl,
  ball,
}) {
  const asphalt = 0x535f70,
    paving = 0xd6d2bf,
    slate = 0x38485a
  const box = (...args) => B(scene, ...args)
  function wall(x, z, w, d, h, c) {
    solid(x, z, w, d)
    return box(x, h / 2, z, w, h, d, c)
  }
  const glow = new T.MeshBasicMaterial({ color: 0xfff8d7 })
  function lamp(x, z) {
    wall(x, z, 0.13, 0.13, 5, ink)
    box(x, 5, z, 0.65, 0.18, 0.65, white).material = glow
    box(x, 5.15, z, 0.76, 0.13, 0.76, ink)
  }
  for (let { a, b, length: L, width: w, name } of links) {
    let hor = a.z === b.z,
      x = (a.x + b.x) / 2,
      z = (a.z + b.z) / 2
    if (name === 'Hof' || (name === 'Ausfahrt' && a.z === 0)) continue
    let g = G(scene, x, 0, z, hor ? Math.PI / 2 : 0)
    B(
      g,
      0,
      hor ? -0.06 : -0.07,
      0,
      w,
      0.14,
      L + (name === 'Ausfahrt' || name === 'Einfahrt' ? 0 : w),
      asphalt,
    )
    if (name === 'Ausfahrt' || name === 'Einfahrt') continue
    for (let k of [-1, 1]) {
      B(g, k * (w / 2 + 1.15), 0.012, 0, 2.3, 0.085, L - 12, paving)
      B(g, k * (w / 2 + 0.11), 0.055, 0, 0.2, 0.08, L - 12, white)
      B(g, k * (w / 2 - 0.33), 0.022, 0, 0.1, 0.016, L - 13, white)
    }
    for (let j = 8; j < L - 7; j += 5) B(g, 0, 0.024, j - L / 2, 0.14, 0.01, 2.25, white)
  }
  // A single tiled surface avoids thousands of tiny stone meshes.
  const pavement = document.createElement('canvas')
  pavement.width = pavement.height = 256
  const p = pavement.getContext('2d')
  p.fillStyle = '#6b6865'
  p.fillRect(0, 0, 256, 256)
  for (let j = 0; j < 12; j++)
    for (let i = -1; i < 8; i++) {
      p.fillStyle = ['#878383', '#918c86', '#827e7b', '#8b8682'][(i * 3 + j * j + j + 32) % 4]
      p.beginPath()
      p.roundRect(i * 32 + 16 * (j % 2), (j * 256) / 12, 30, 19.5, 3)
      p.fill()
    }
  const stones = new T.CanvasTexture(pavement)
  stones.wrapS = stones.wrapT = T.RepeatWrapping
  stones.colorSpace = T.SRGBColorSpace
  stones.repeat.set(3, 15)
  stones.anisotropy = 4
  const oldTown = new T.Mesh(
    new T.PlaneGeometry(10, 50),
    new T.MeshStandardMaterial({ map: stones, roughness: 0.97 }),
  )
  oldTown.rotation.x = -Math.PI / 2
  oldTown.position.set(-54, 0.013, -57)
  scene.add(oldTown)
  for (let k of [-1, 1]) {
    const z = -88 + 4.18 * k,
      x = 22 * k
    box(x, 0.014, z, 29, 0.006, 2.52, 0xa86049)
    for (let d of [-1, 1]) box(x, 0.023, z + d * 1.22, 29, 0.007, 0.08, white)
    const plate = S(scene, x, 0.024, z, 3.8, 1.56, 'BUS', '#a86049')
    plate.rotation.set(-Math.PI / 2, 0, (k * Math.PI) / 2)
  }
  for (const z of [-96.6, -95.1]) wall(-15, z, 0.14, 0.14, 2.9, ink)
  box(-15, 2.94, -95.85, 4.35, 0.17, 2.39, 0x227e8d)
  box(-15, 0.51, -96.33, 3.5, 0.15, 0.65, 0xac6840)
  wall(-12.4, -95.65, 0.12, 0.12, 3, ink)
  S(scene, -12.4, 2.74, -95.51, 0.83, 0.83, 'H', '#ffcf33', '#1d6136')
  for (let n of nodes) {
    const near = links.filter((l) => l.a === n || l.b === n)
    if (near.length < 2 || n.z > -25 || n.x === -18) continue
    let names = [...new Set(near.map((l) => l.name))]
    if (names.length === 1) {
      let w = near[0].width
      for (let k of [-1, 1]) {
        box(n.x + k * (w / 2 + 1.15), 0.012, n.z, 2.3, 0.085, 12, paving)
        if (k < 0) box(n.x + k * (w / 2 + 0.11), 0.055, n.z, 0.2, 0.08, 12, white)
        else for (let j of [-4, 4]) box(n.x + k * (w / 2 + 0.11), 0.055, n.z + j, 0.2, 0.08, 4, white)
      }
      for (let j of [-5, 0, 5]) box(n.x, 0.024, n.z + j, 0.14, 0.01, 2, white)
      continue
    }
    let x = n.x + 7.5,
      z = n.z - 7.5
    wall(x, z, 0.11, 0.11, 3.55, slate)
    names
      .filter((t) => !['Ausfahrt', 'Einfahrt'].includes(t))
      .slice(0, 3)
      .forEach((name, i) => {
        let g = G(
          scene,
          x,
          3.38 - i * 0.54,
          z,
          near.find((l) => l.name === name).a.x === near.find((l) => l.name === name).b.x ? 0 : Math.PI / 2,
        )
        B(g, 0, 0, 0, 3.68, 0.51, 0.1, white)
        for (let k of [-1, 1]) S(g, 0, 0, k * 0.058, 3.6, 0.45, name, '#154b83', '#fff', k < 0 ? Math.PI : 0)
      })
    lamp(n.x - 7.5, n.z + 7.5)
    if (n.z === -88) for (let k = -4; k <= 4; k++) box(n.x + k, 0.028, n.z + 8, 0.51, 0.016, 2, white)
  }
  function building(x, z, a, i, w, h, roof, name) {
    let g = G(scene, x, 0, z, a),
      c = [0xf1b772, 0xeca088, 0xb8dccb, 0xffedc3, 0x8dbcca, 0xebe4d6, 0xe3bc9c][i % 7]
    let sideways = Math.abs(Math.sin(a)) > 0.5
    solid(x, z, sideways ? 8 : w, sideways ? w : 8)
    B(g, 0, h / 2, 0, w, h, 8, c)
    B(g, 0, 0.38, 0, w + 0.12, 0.76, 8.15, slate)
    B(g, 0, h, 0, w + 0.54, 0.31, 8.52, slate)
    if (roof) {
      for (let k of [-1, 1])
        B(g, 0, h + 0.84, k * 2.14, w + 0.74, 0.28, 4.76, i % 2 ? 0xb74f3a : 0x435064).rotation.x = 0.42 * k
      for (let j = 0; j < 7; j++) B(g, 0, h + j * 0.23, 0, w, 0.28, 7.8 - j * 1.1, c)
      B(g, w * 0.27, h + 1.44, 0.6, 0.72, 2.5, 0.72, 0xaf6243)
    }
    for (let y = 1.92; y < h - 0.55; y += 2.95)
      for (let j = 1; j <= Math.floor(w / 2.5); j++) {
        let u = (j - (Math.floor(w / 2.5) + 1) / 2) * 2.34
        if (y < 2 && Math.abs(u) < 1.5) continue
        B(g, u, y, 4.06, 1.58, 1.73, 0.14, white)
        B(g, u, y, 4.15, 1.32, 1.47, 0.07, glass)
        B(g, u, y, 4.2, 0.072, 1.49, 0.055, white)
        if (i % 3 === 0) B(g, u, y - 0.83, 4.32, 1.8, 0.26, 0.56, 0x427768)
      }
    B(g, 0, 1.32, 4.1, 1.48, 2.64, 0.22, i % 2 ? 0x236b73 : red)
    if (name) {
      S(g, 0, 3, 4.32, Math.min(w - 1, 5), 0.72, name)
      B(g, 0, 2.59, 4.58, w - 0.8, 0.17, 1.15, red)
    } else S(g, 1.05, 1.5, 4.22, 0.42, 0.39, String(11 + i * 2))
  }
  let id = 0
  for (let x of [-54, 0, 54, 108])
    for (let [z, j] of [
      [-43, 0],
      [-66, 1],
      [-105, 2],
      [-130, 3],
    ]) {
      if (x === 108 && j < 2) continue
      let alt = x === -54 && j < 2,
        block = x === -54 && !alt,
        ind = x === 54 && j < 2
      let name = alt
        ? ['Bäckerei', 'Buchhandlung'][j]
        : ind
          ? ['Spedition', 'Werkstatt'][j]
          : x === 0 && j >= 2
            ? ['Apotheke', 'Café Linde'][j - 2]
            : null
      building(
        x - (alt ? 13 : 16 + (j % 2) * 2),
        z,
        Math.PI / 2,
        ++id,
        alt ? 13 : 10 + j,
        block ? 14 : ind ? 5 : 6.5 + (j % 2) * 2.9,
        !ind && !block,
        name,
      )
      for (let k of [-1, 1]) {
        let tx = x + k * 10,
          tz = z - 7
        if (!onRoad(tx, tz) && !sites.some(([a, b]) => a === x && Math.abs(tz - b) < 6)) {
          tree(tx, tz)
          solid(tx, tz, 0.5, 0.5)
        }
      }
    }
  for (let x of [-54, 0, 54, 108])
    for (let k of [-1, 1]) {
      building(
        x + k * 10,
        -170,
        0,
        ++id,
        14,
        x === 0 ? 12 : 6.7,
        true,
        x === 0 && k === 1 ? 'Stadtmuseum' : null,
      )
      tree(x + k * 5, -161)
    }
  for (let x of [-34, 24, 80])
    for (let z of [-72, -103]) building(x, z, z === -72 ? Math.PI : 0, ++id, 11, 6.6, true)
  building(-43, -9, Math.PI, 21, 15, 8.5, true, 'Gasthof')
  building(32, -9, Math.PI, 22, 18, 6, false, 'Paketzentrum Süd')
  // Water tower, town hall clock, village mill and a construction crane
  solid(77, -49, 3, 3)
  solid(122, -138, 7, 7)
  solid(-32, -117, 5.6, 5.6)
  box(77, 8, -49, 3, 16, 3, 0xb5b3aa, cyl)
  box(77, 16, -49, 7, 5, 7, red, cyl)
  box(77, 18.7, -49, 7.4, 0.46, 7.4, white, cyl)
  wall(19, -125, 7, 7, 17, 0xe9bf7c)
  box(19, 17, -125, 8, 0.6, 8, ink)
  for (let j = 0; j < 8; j++) box(19, 17 + j * 0.8, -125, 7.6 - j * 0.9, 0.87, 7.6 - j * 0.9, slate)
  box(19, 14, -121.4, 4, 0.28, 4, white, cyl).rotation.x = Math.PI / 2
  box(19, 14.61, -121.18, 0.16, 1.36, 0.1, ink)
  box(19.58, 14, -121.18, 1.23, 0.16, 0.1, ink)
  box(122, 5, -138, 7, 10, 7, white, cyl)
  box(122, 10, -138, 8, 3, 8, red, ball)
  for (let a of [0.55, 2.12]) box(118, 7, -138, 0.34, 14, 1.08, 0xa67444).rotation.x = a
  wall(24, -46, 0.78, 0.78, 15, yellow)
  box(24, 15, -46, 23, 0.64, 0.7, yellow)
  box(16, 12, -46, 0.07, 6, 0.07, ink)
  for (let j = 0; j < 6; j++) wall(22, -58 + j * 2, 0.4, 0.4, 4, 0xb77554)
  for (let j of [1, 4]) box(22, j, -53, 7, 0.35, 12, 0xb9865a)
  for (let j = 0; j < 7; j++) tree(124, -103 + j * 2)
  for (let k of [-1, 1]) {
    wall(63, -118 + k * 5, 1.1, 7, 1.2, 0x407850)
    wall(-34, -117 + k * 8, 12, 0.44, 0.68, 0x658856)
  }
  box(-32, 0.4, -117, 6, 0.8, 6, 0x8cb5c7, cyl)
  box(-32, 0.83, -117, 5, 0.1, 5, 0x48a8d1, cyl)
  for (let j of [-5, -3, 3, 5]) box(-41, 4.7, -55 + j, 0.23, 9.3, 0.21, 0x804d3d)
  for (let y of [2.94, 5.91, 8.85]) box(-41, y, -55, 0.25, 0.19, 12, 0x804d3d)
  for (let k of [-1, 1]) {
    const z = -118 + k * 1.52
    wall(63, z, 0.47, 0.47, 1.76, white)
    box(63, 1.81, z, 0.54, 0.15, 0.54, ink)
    box(63, 1.99, z, 0.29, 0.26, 0.29, yellow, ball).material = glow
    for (let j = 0; j < 11; j++) {
      let a = -118 + k * (1.9 + j * 0.44)
      box(116, 0.52, a, 0.16, 1.04, 0.23, white)
    }
    for (let y of [0.34, 0.78]) box(116, y, -118 + k * 4.05, 0.17, 0.12, 4.69, white)
  }
  const entry = G(scene, 63, 0, -118)
  for (let j = 0; j < 9; j++) B(entry, 0, 0.59, j * 0.31 - 1.24, 0.095, 1.13, 0.061, ink)
  for (let h of [0.11, 1.12]) B(entry, 0, h, 0, 0.12, 0.092, 2.71, ink)
  // Roadside planting and parked compact cars
  for (let [x, z, c] of [
    [-9, -52, red],
    [45, -56, 0x438bbc],
    [-63, -121, yellow],
    ...workers.map((x, j) => [x, -2, j ? red : 0x49838f]),
    [45, -113, white],
  ]) {
    box(x, 0.02, z, 2.8, 0.1, 5.2, slate)
    solid(x, z, 1.9, 4)
    box(x, 0.69, z, 1.95, 0.79, 4, c)
    box(x, 1.21, z, 1.8, 0.75, 2.49, glass)
    box(x, 1.62, z, 1.9, 0.13, 2.64, c)
    for (let i of [-1, 1])
      for (let k of [-1, 1])
        box(x + i * 0.94, 0.42, z + k * 1.31, 0.69, 0.19, 0.69, ink, cyl).rotation.z = Math.PI / 2
  }
  return {
    entry,
    glow,
    update(s, dt) {
      const nearby = !s.driving && Math.hypot(s.x - 63, s.z + 118) < 4
      entry.position.z += (-118 + (nearby ? 3 : 0) - entry.position.z) * Math.min(1, dt * 7)
      glow.color.set(s.time % 1440 >= 1140 || s.time % 1440 < 360 ? 0xffce6e : 0xfff1cc)
    },
  }
}
