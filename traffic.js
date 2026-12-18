import * as T from './three.js'
import { lanes } from './streets.js'

// Follow a circuit on right-hand lanes. Round the corners inside the junctions.
function circuit(west, east, top = -150, bottom = -88) {
  const selected = lanes.filter(
    ({ a, b }) =>
      (a.z === b.z &&
        a.x >= west &&
        a.x <= east &&
        b.x >= west &&
        b.x <= east &&
        ((a.z === top && a.x < b.x) || (a.z === bottom && a.x > b.x))) ||
      (a.x === b.x &&
        a.z <= bottom &&
        b.z <= bottom &&
        a.z >= top &&
        b.z >= top &&
        ((a.x === west && b.z < a.z) || (a.x === east && b.z > a.z))),
  )
  const points = []
  let edge = selected[0]
  for (let j = 0; j < selected.length; j++) {
    const [x, z] = edge.start,
      [X, Z] = edge.end
    for (let d of [5, edge.l.length - 5])
      points.push(new T.Vector3(x + ((X - x) * d) / edge.l.length, 0, z + ((Z - z) * d) / edge.l.length))
    edge = selected.find((l) => l.a === edge.b)
  }
  return new T.CatmullRomCurve3(points, true, 'catmullrom', 0.28)
}
export const signalsAt = [
  [0, -198],
  [54, -278],
  [0, -358],
  [-54, -438],
]
export const green = (time, vertical) => Math.floor(time * 0.5) % 2 === (vertical ? 0 : 1)
export function traffic({ group, box, glass, ink, cyl, white, red, sign, ball }, person) {
  const lamps = []
  for (const [x, z] of signalsAt)
    for (let k = 0; k < 4; k++) {
      const root = group(undefined, x, 0, z, (k * Math.PI) / 2)
      box(root, 6.42, 1.52, 6.93, 0.17, 3.04, 0.17, ink)
      box(root, 6.42, 3.34, 6.93, 0.61, 1.38, 0.45, ink)
      for (let i = 0; i < 2; i++) {
        const bulb = box(root, 6.42, 3.65 - i * 0.65, 7.18, 0.4, 0.4, 0.14, white, ball)
        bulb.material = new T.MeshBasicMaterial()
        lamps.push({ root, bulb, vertical: k % 2 === 0, go: i === 1 })
      }
      box(root, 2.77, 0.035, 7.96, 4.59, 0.015, 0.27, white)
      sign(root, 6.42, 2.08, 7.03, 0.82, 0.72, '30', '#be3927')
    }
  const walkers = Array.from({ length: 16 }, (_, i) => {
    const g = person(group(), (i % 7) + 1)
    return { g, x: ((i % 4) - 1) * 54 - 7.42, z: -239 - 80 * Math.floor(i / 4), phase: i * 4.52 }
  })
  const cars = [
    [-54, 0, 0x3177ac],
    [54, 108, 0xe47550],
    ...Array.from({ length: 12 }, (_, i) => [
      -108 + 108 * (i % 3),
      -54 + 108 * (i % 3),
      [0xffc635, 0x358895, 0xbf4f43, 0xe5e8ed][i % 4],
      -278 - 80 * Math.floor(i / 3),
      -198 - 80 * Math.floor(i / 3),
    ]),
  ].map(([w, e, c, t, b], i) => {
    const g = group(),
      line = circuit(w, e, t, b)
    box(g, 0, 0.68, 0, 1.79, 0.79, 3.8, c)
    box(g, 0, 1.22, 0.13, 1.58, 0.64, 2.25, glass)
    box(g, 0, 1.55, 0.13, 1.64, 0.11, 2.33, c)
    for (let k of [-1, 1]) {
      box(g, k * 0.61, 0.79, -1.92, 0.36, 0.19, 0.05, white)
      box(g, k * 0.61, 0.85, 1.92, 0.36, 0.23, 0.05, red)
      for (let j of [-1, 1])
        box(g, k * 0.846, 0.36, 1.21 * j, 0.72, 0.2, 0.72, ink, cyl).rotation.z = Math.PI / 2
    }
    if (i > 1 && i % 3 === 0) {
      box(g, 0, 1.53, 0.81, 2.11, 2.18, 3.74, white)
      box(g, 0, 1.01, -1.47, 1.9, 1.1, 1.21, c)
      box(g, 0, 1.9, -1.47, 1.81, 0.68, 1.15, glass)
      box(g, 0, 2.27, -1.47, 1.92, 0.1, 1.3, c)
    }
    let u = (0.25 + i * 0.23) % 1
    g.position.copy(line.getPointAt(u))
    return { g, line, u, length: line.getLength() }
  })
  return (s, dt) => {
    const obs = s.driving ? s.v : s
    for (const { root, bulb, vertical, go } of lamps) {
      root.visible = Math.hypot(obs.x - root.position.x, obs.z - root.position.z) < 122
      if (root.visible)
        bulb.material.color.set(green(s.time, vertical) === go ? (go ? 0x10ff9e : 0xff3120) : 0x372f35)
    }
    for (const w of walkers) {
      const o = w.g.parent
      o.visible = Math.hypot(obs.x - w.x, obs.z - w.z) < 110
      w.phase += dt * (s.mode === 'Samstagsverkehr' ? 1.5 : 1)
      if (!o.visible) continue
      o.position.set(w.x, 0.06, w.z + 26 * Math.sin(w.phase * 0.062))
      o.rotation.y = Math.cos(w.phase * 0.062) > 0 ? 0 : Math.PI
      w.g.position.y = 0.045 * Math.abs(Math.sin(w.phase * 6))
      w.g.children.at(-1).rotation.x = 0.35 * Math.sin(w.phase * 6)
    }
    for (let car of cars) {
      const { g, line, u, length } = car,
        step = ((s.mode === 'Samstagsverkehr' ? 3.5 : 5) * dt) / length
      const pt = line.getPointAt((u + step) % 1),
        ahead = line.getPointAt((u + 6 / length) % 1)
      g.visible = Math.hypot(obs.x - pt.x, obs.z - pt.z) < 145
      const vertical = Math.abs(pt.x - ahead.x) < Math.abs(pt.z - ahead.z)
      if (
        signalsAt.some(
          ([x, z]) =>
            Math.hypot(x - ahead.x, z - ahead.z) < 5 &&
            Math.hypot(x - pt.x, z - pt.z) > 7 &&
            !green(s.time, vertical),
        )
      )
        continue
      if (
        ahead.distanceTo(new T.Vector3(s.v.x, 0, s.v.z)) < 5 ||
        (!s.driving && ahead.distanceTo(new T.Vector3(s.x, 0, s.z)) < 2.8)
      )
        continue
      car.u = (u + step) % 1
      g.position.copy(pt)
      const direction = line.getTangentAt(car.u)
      g.rotation.y = Math.atan2(-direction.x, -direction.z)
    }
  }
}
