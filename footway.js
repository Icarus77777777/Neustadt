import { free } from './world.js'
// Local walking guide. Stop in front of counters and doors instead of
// finding a path to the centre of an object the player cannot stand in.
let last
function straight(s, from, x, z) {
  const n = Math.ceil(Math.hypot(x - from.x, z - from.z) / 0.2)
  const probe = { ...s, z: from.z }
  for (let i = 1; i <= n; i++) {
    const a = from.x + ((x - from.x) * i) / n,
      b = from.z + ((z - from.z) * i) / n
    if (!free(probe, a, b)) return false
    probe.z = b
  }
  return true
}
export function approach(s, [x, z]) {
  const d = Math.hypot(x - s.x, z - s.z)
  const direct = { x, z, d }
  if (d < 1.6 || d > 36) return direct
  const key = [x, z, s.doors, s.secured, s.gate, s.v.x, s.v.z, s.v.a, s.detour].join('/')
  if (last?.key === key && Math.hypot(s.x - last.x, s.z - last.z) < 0.43) return last.result
  const remember = (result) => (last = { key, x: s.x, z: s.z, result }).result
  const endX = x + ((s.x - x) * 0.6) / d,
    endZ = z + ((s.z - z) * 0.6) / d
  if (straight(s, s, endX, endZ)) return remember(direct)
  const origin = { x: s.x, z: s.z, i: 0, j: 0, len: 0, f: d },
    q = [origin],
    cost = new Map([[0, 0]]),
    probe = { ...s }
  for (let count = 0; q.length && count < 1100; count++) {
    let best = 0
    for (let k = 1; k < q.length; k++) if (q[k].f < q[best].f) best = k
    const here = q.splice(best, 1)[0],
      r = Math.hypot(here.x - x, here.z - z)
    if (r <= 0.98) {
      let next = here
      while (next.parent !== origin && !straight(s, s, next.x, next.z)) next = next.parent
      return remember({ x: next.x, z: next.z, d: here.len + r })
    }
    probe.z = here.z
    for (let [a, b] of [
      [0, 1],
      [0, -1],
      [-1, 0],
      [1, 0],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      let i = here.i + a,
        j = here.j + b,
        id = i * 1000 + j,
        len = here.len + 0.5 * Math.hypot(a, b)
      if ((cost.get(id) ?? Infinity) <= len) continue
      let X = s.x + i * 0.5,
        Z = s.z + j * 0.5
      if (!free(probe, X, Z) || (a * b && (!free(probe, here.x, Z) || !free(probe, X, here.z)))) continue
      cost.set(id, len)
      q.push({ x: X, z: Z, i, j, len, f: len + 1.12 * Math.hypot(X - x, Z - z), parent: here })
    }
  }
  return remember(direct)
}
