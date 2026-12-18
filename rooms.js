// A reusable cutaway set, only present during an indoor stop.
export function rooms({ scene, box, group, sign, ink, white, red, glass, yellow }, person) {
  const lobby = group(scene, 400, 0, 400),
    flat = group(scene, 400, 0, 400)
  const wood = 0xb87e52,
    teal = 0x217571,
    plaster = 0xffeed3
  for (const room of [lobby, flat]) {
    const B = (...args) => box(room, ...args)
    B(0, -0.08, 0, 9, 0.16, 10, room === flat ? wood : 0xb1b5b4)
    B(0, 3.8, 0, 9, 0.14, 10, plaster)
    B(0, 3.67, 0, 2.4, 0.1, 0.48, white)
    for (const d of [-1, 1]) {
      B(d * 4.5, 1.9, 0, 0.15, 3.8, 10, plaster)
      B(0, 1.9, d * 5, 9, 3.8, 0.15, plaster)
      B(d * 4.4, 0.51, 0, 0.08, 1.02, 10, room === lobby ? teal : 0x916547)
      B(0, 0.51, 4.9 * d, 9, 1.02, 0.08, room === lobby ? teal : 0x916547)
      B(-0.1, 1.19, 4.81 * d, 1.55, 2.4, 0.12, ink)
      B(-0.1, 1.15, 4.72 * d, 1.38, 2.31, 0.1, d > 0 ? glass : wood)
      B(0.38, 1.04, 4.61 * d, 0.17, 0.08, 0.08, yellow)
      B(0, 0.016, 4.07 * d, 1.76, 0.032, 0.8, 0xc16948)
    }
    for (let i = 0; i < 11; i++) B(0, 0.006, i * 0.92 - 4.6, 8.9, 0.008, 0.018, 0x806956)
  }
  const L = (...args) => box(lobby, ...args)
  for (let i = 0; i < 12; i++) {
    L(3, (i + 1) * 0.095, 1.54 - i * 0.44, 2.3, (i + 1) * 0.19, 0.45, 0x818e9a)
    L(3, (i + 1) * 0.19, 1.54 - i * 0.44, 2.3, 0.04, 0.47, 0xe8dbc4)
    L(1.81, (i + 1) * 0.19 + 0.44, 1.54 - i * 0.44, 0.06, 0.92, 0.06, ink)
  }
  L(1.81, 2.12, -0.9, 0.1, 0.1, 5.92, ink).rotation.x = 0.41
  for (const x of [-4.06, -1.47]) L(x, 1.41, -3.67, 0.16, 2.82, 2.5, ink)
  L(-2.77, 2.81, -3.67, 2.78, 0.14, 2.52, ink)
  L(-2.77, 1.35, -4.76, 2.45, 2.72, 0.12, 0x8db3c7)
  L(-2.77, 1.2, -4.63, 2.41, 0.08, 0.09, white)
  L(-1.6, 1.43, -3.18, 0.08, 0.78, 0.42, glass)
  for (let i = 0; i < 4; i++) L(-1.67, 1.18 + i * 0.16, -3.18, 0.07, 0.08, 0.1, yellow)
  sign(lobby, -2.76, 2.86, -2.37, 2.42, 0.39, 'AUFZUG')
  sign(lobby, -0.08, 2.7, -4.64, 1.56, 0.36, 'Wohnung A')
  sign(lobby, 0, 2.63, 4.61, 1.6, 0.38, 'Ausgang', '#117958', '#fff', Math.PI)
  for (let i = 0; i < 9; i++) {
    L(-4.28, 0.85 + 0.4 * (i % 3), 0.4 + 0.68 * Math.floor(i / 3), 0.3, 0.36, 0.63, 0x567180)
    L(-4.1, 0.9 + 0.4 * (i % 3), 0.4 + 0.68 * Math.floor(i / 3), 0.08, 0.04, 0.46, ink)
  }
  const levels = ['Erdgeschoss', '1. Obergeschoss', '2. Obergeschoss', '3. Obergeschoss'].map((t) =>
    sign(lobby, 0, 3.25, -4.65, 3, 0.48, t, '#196e6a'),
  )
  const F = (...args) => box(flat, ...args)
  F(-3.85, 1.33, 2, 1.05, 2.66, 3, wood)
  F(-3.23, 1.25, 2, 0.15, 0.44, 0.11, ink)
  F(-3.78, 0.54, -3.6, 1.26, 1.08, 2.52, teal)
  F(-3.78, 1.1, -3.6, 1.4, 0.09, 2.54, white)
  F(-3.42, 1.23, -3.5, 0.57, 0.13, 0.61, red)
  F(3.21, 0.34, -3.51, 2.23, 0.68, 2.71, white)
  F(3.21, 0.7, -3.1, 2.27, 0.13, 1.87, 0x3e77a6)
  F(3.21, 0.78, -4.32, 1.22, 0.19, 0.52, plaster)
  F(3.4, 1.98, 1.6, 1.68, 1.34, 0.12, glass)
  F(3.4, 1.98, 1.67, 0.08, 1.34, 0.08, white)
  F(0.2, 0.019, 1.24, 3.9, 0.023, 2.4, 0xcc6337)
  const office = group(scene, 400, 0, 400)
  const O = (...args) => box(office, ...args)
  O(0, -0.08, 0, 9, 0.16, 10, 0xacc4ce)
  O(0, 3.54, 0, 9, 0.1, 10, white)
  for (const d of [-1, 1]) {
    O(4.5 * d, 1.8, 0, 0.15, 3.6, 10, plaster)
    O(0, 1.8, 5 * d, 9, 3.6, 0.15, teal)
    O(d * 2, 3.4, 0, 1.55, 0.09, 0.55, white)
    for (let i = 0; i < 3; i++) O(4.35 * d, 1.8, i * 2.7 - 2.7, 0.16, 1.75, 2.38, glass)
  }
  O(0, 1.23, 4.85, 2.1, 2.46, 0.14, wood)
  sign(office, 0, 2.79, 4.62, 1.66, 0.35, 'Ausgang', '#13463f', '#fff', Math.PI)
  sign(office, 0, 2.44, -4.85, 4, 0.63, 'BÜRO   /   EMPFANG', '#13463f', '#fff')
  O(0, 0.57, -3.04, 7.8, 1.14, 0.86, wood)
  O(0, 1.17, -3.04, 8, 0.08, 1.14, white)
  O(-1.6, 1.63, -3, 1, 0.67, 0.13, ink)
  O(-1.6, 1.39, -3, 0.16, 0.46, 0.15, ink)
  for (let i = 0; i < 3; i++) O(-3.64, 0.52, i * 1.14 - 2, 1.22, 1.04, 1.06, 0x314b5d)
  const clerk = person(office, 2)
  clerk.position.set(0, 0, -3.98)
  const host = person(lobby, 1)
  host.position.set(0, 0, -4.31)
  return (s) => {
    office.visible = s.inside >= 45
    lobby.visible = !!s.inside && s.inside < 45
    flat.visible = !!s.flat
    levels.forEach((v, i) => (v.visible = i === s.floor))
    host.visible = !!s.open
  }
}
