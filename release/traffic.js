import * as T from './three.js'
import { lanes } from './streets.js'

// Follow a circuit on right-hand lanes. Round the corners inside the junctions.
function circuit(west, east) {
  const selected = lanes.filter(
    ({ a, b }) =>
      (a.z === b.z &&
        a.x >= west &&
        a.x <= east &&
        b.x >= west &&
        b.x <= east &&
        ((a.z === -150 && a.x < b.x) || (a.z === -88 && a.x > b.x))) ||
      (a.x === b.x &&
        a.z <= -88 &&
        b.z <= -88 &&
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
export function traffic({ group, box, glass, ink, cyl, white, red }) {
  const cars = [
    [-54, 0, 0x3177ac],
    [54, 108, 0xe47550],
  ].map(([w, e, c], i) => {
    const g = group(),
      line = circuit(w, e)
    box(g, 0, 0.68, 0, 1.79, 0.79, 3.8, c)
    box(g, 0, 1.22, 0.13, 1.58, 0.64, 2.25, glass)
    box(g, 0, 1.55, 0.13, 1.64, 0.11, 2.33, c)
    for (let k of [-1, 1]) {
      box(g, k * 0.61, 0.79, -1.92, 0.36, 0.19, 0.05, white)
      box(g, k * 0.61, 0.85, 1.92, 0.36, 0.23, 0.05, red)
      for (let j of [-1, 1])
        box(g, k * 0.846, 0.36, 1.21 * j, 0.72, 0.2, 0.72, ink, cyl).rotation.z = Math.PI / 2
    }
    let u = 0.25 + i * 0.23
    g.position.copy(line.getPointAt(u))
    return { g, line, u, length: line.getLength() }
  })
  return (s, dt) => {
    for (let car of cars) {
      const { g, line, u, length } = car,
        step = (5 * dt) / length
      const pt = line.getPointAt((u + step) % 1),
        ahead = line.getPointAt((u + 6 / length) % 1)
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
