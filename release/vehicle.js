import { onRoad, works, obstacles } from './streets.js'
export { works, path } from './streets.js'
export const fleet = {
  standard: { name: 'Standardtransporter', scale: 1, capacity: 850, power: 1, consumption: 0.012 },
  electric: { name: 'Elektrotransporter', scale: 0.965, capacity: 740, power: 1.13, consumption: 0.016 },
  cargo: { name: 'Koffertransporter', scale: 1.065, capacity: 1150, power: 0.91, consumption: 0.015 },
}
export const spec = (v) => (Object.hasOwn(fleet, v.kind) ? fleet[v.kind] : fleet.standard)
export function anchor(v, x, z) {
  const k = spec(v).scale
  return local(v, k * x, k * z)
}
export function local(v, x, z) {
  return [v.x + x * Math.cos(v.a) + z * Math.sin(v.a), v.z - x * Math.sin(v.a) + z * Math.cos(v.a)]
}
export function inside(v, x, z, w = 1.35, l = 2.85) {
  let [a, b] = local({ x: 0, z: 0, a: -v.a }, x - v.x, z - v.z)
  const k = spec(v).scale
  return Math.abs(a) < w * k && Math.abs(b) < l * k
}
export function fits(v) {
  const k = spec(v).scale,
    W = 1.1 * k,
    L = 2.55 * k
  if (v.z > -20) {
    const C = Math.cos(v.a),
      S = Math.sin(v.a),
      c = Math.abs(C),
      s = Math.abs(S)
    for (let [x, z, w, d] of obstacles) {
      const dx = x - v.x,
        dz = z - v.z
      if (
        Math.abs(dx) < w + c * W + s * L &&
        Math.abs(dz) < d + c * L + s * W &&
        Math.abs(dx * C - dz * S) < W + w * c + d * s &&
        Math.abs(dx * S + dz * C) < L + w * s + d * c
      )
        return false
    }
  }
  return [-W, 0, W].every((x) =>
    [-L, 0, L].every((z) => {
      let [a, b] = local(v, x, z)
      return onRoad(a, b) && !(b > -16 && b < -14 && (a > 5 || a < -23 || (a < -5 && a > -13)))
    }),
  )
}
export function blocked(s) {
  return s.v.door || s.v.slide
    ? 'Türen schließen · 2'
    : s.doors
      ? 'Hecktüren schließen'
      : !s.secured && (s.rack.length || s.parcels.some((e) => e.loc === 'Transport'))
        ? 'Regal sichern'
        : !s.v.motor
          ? s.v.kind === 'electric'
            ? 'Antrieb einschalten'
            : 'Zündung einschalten'
          : !s.v.belt
            ? 'Gurt anlegen'
            : s.v.park
              ? 'Handbremse lösen'
              : s.v.fuel <= 0
                ? 'Energie leer · Bergung im Pausenmenü'
                : ''
}
export function drive(s, k, dt) {
  let v = s.v,
    load = s.rack.length * 0.045,
    brake = ((v.park ? 10 : 7) / (1 + load)) * (s.ice ? 0.6 : 1)
  let gas = k.KeyW ? 1 : k.KeyS && v.reverse ? -1 : 0
  if (blocked(s) || (k.KeyS && !v.reverse) || (k.KeyW && v.s < 0))
    v.s = Math.sign(v.s) * Math.max(0, Math.abs(v.s) - brake * dt)
  else if (gas) v.s = Math.max(-7, Math.min(14, v.s + (gas * dt * 4 * spec(v).power) / (1 + load)))
  else v.s = Math.sign(v.s) * Math.max(0, Math.abs(v.s) - dt * 1.6)
  v.steer = (v.steer || 0) + (+!!k.KeyA - !!k.KeyD - (v.steer || 0)) * dt * 5
  let a = v.a + (v.steer * v.s * dt * 0.245) / (1 + Math.abs(v.s) * 0.08),
    x = v.x - Math.sin(a) * dt * v.s,
    z = v.z - Math.cos(a) * dt * v.s
  if (
    !(z < -14 && z > -18 && v.z <= -18 && Math.abs(x) < 5) &&
    !(z < -14 && z > -18 && v.z >= -14 && x < -12) &&
    fits({ x, z, a, kind: v.kind }) &&
    !(s.detour && barriers({ x, z, a, kind: v.kind }))
  ) {
    Object.assign(v, { a, x, z })
    v.fuel = Math.max(0, v.fuel - Math.abs(v.s) * dt * spec(v).consumption)
  } else v.s = 0
}

export function barriers(v) {
  return (
    Math.abs(v.x) < 7 &&
    Math.abs(v.z - works.z) <
      0.5 + spec(v).scale * (2.55 * Math.abs(Math.cos(v.a)) + 1.1 * Math.abs(Math.sin(v.a)))
  )
}
