import { clock } from './scanner.js'
import { posts, entrances } from './streets.js'
export function depot({ box: B, sign: S, group: G, scene, solid, ink, white, yellow, red, glass, cyl }) {
  const steel = 0x344962,
    wall = 0xdce5e4
  const box = (...args) => B(scene, ...args)
  function block(x, y, z, w, h, d, c) {
    solid(x, z, w, d)
    return box(x, y, z, w, h, d, c)
  }
  function text(x, y, z, w, h, t, b = '#203751', c = '#ffffff', a = Math.PI) {
    return S(scene, x, y, z, w, h, t, b, c, a)
  }
  box(-5.5, -0.047, -7.5, 41, 0.108, 21, 0x737f89)
  box(-2, 0.006, 10.5, 38, 0.06, 15, 0x9ca7ac)
  box(-13.5, 4.01, 3, 3, 1.98, 0.26, wall)
  for (let x of [-21, 17]) block(x, 3.8, 10.5, 0.4, 7.6, 15, wall)
  block(-2, 3.8, 18, 38, 7.6, 0.38, wall)
  for (let [x, w] of [
    [-18, 6],
    [-7.5, 9],
    [4, 2],
    [12.5, 9],
  ]) {
    block(x, 3.6, 3, w, 7.2, 0.36, wall)
    box(x, 0.49, 2.77, w, 1, 0.15, steel)
    for (let k = 1; k < w; k++) box(x - w / 2 + k, 3.6, 2.79, 0.042, 5.25, 0.12, 0xb4c7cf)
  }
  box(-2, 6.35, 3, 38, 2.7, 0.45, wall)
  for (let x = -20; x <= 16; x += 2) box(x, 6.54, 2.69, 1.8, 1, 0.18, glass)
  box(-2, 7.86, 3, 38.7, 0.8, 0.83, yellow)
  box(-2, 7.34, 2.44, 38.7, 0.21, 0.23, red)
  box(-2, 7.7, 10.5, 38.6, 0.32, 15.3, steel)
  for (let x = -18; x <= 15; x += 5) {
    box(x, 8.06, 11, 2, 0.56, 8, glass)
    box(x, 7.46, 11, 1.94, 0.09, 7, white)
    for (let z of [6, 14]) box(x, 6.96, z, 2.8, 0.14, 0.56, white)
  }
  box(-2, 5.41, 0.84, 38.3, 0.28, 4.7, steel)
  box(-2, 5.37, -1.55, 38.4, 0.51, 0.19, yellow)
  text(-8, 6.54, -1.67, 12, 1.68, 'DEPOT  NORD', '#feca19', '#b22e24')
  for (let x of posts) {
    block(x, 2.64, -1.1, 0.29, 5.28, 0.29, steel)
    box(x, 0.56, -1.1, 0.51, 1.12, 0.51, yellow)
    for (let z of [-1.6, -0.6]) block(x, 0.53, z, 0.18, 1.06, 0.18, red)
    box(x, 1.04, -1.1, 0.21, 0.16, 1.16, red)
  }
  for (let [x, n] of [
    [-7, '01'],
    [0, '02'],
    [8, '03'],
  ]) {
    if (x !== 0) {
      block(x, 2.4, 2.45, 5.9, 4.8, 0.39, steel)
      for (let j = 0; j < 12; j++) box(x, 0.2 + j * 0.37, 2.19, 5.31, 0.34, 0.11, 0x8e9ba8)
    }
    for (let i of [-1, 1]) {
      block(x + 2.86 * i, 2.41, 2.6, 0.27, 4.82, 0.48, ink)
      box(x + 1.66 * i, 0.026, -2.36, 0.1, 0.02, 10.42, white)
    }
    box(x, 4.9, 2.51, 6.1, 0.46, 0.54, ink)
    text(x, 4.76, 2.16, 1.64, 0.85, n, n === '02' ? '#ffcd17' : '#15334c', n === '02' ? '#182e40' : '#fff')
  }
  box(1.38, 4.81, 2.14, 0.39, 0.39, 0.25, 0x25e88a)
  for (let i = 0; i < 8; i++) box(-12, 0.027, -2 + i * 0.64, 2.55, 0.014, 0.31, white)
  block(-2.51, 1.42, 3.26, 0.39, 0.61, 0.22, ink)
  text(-2.51, 1.44, 3.39, 0.31, 0.29, '▲', '#218a69', '#fff', 0)
  text(-13, 3.4, 2.54, 3.1, 0.6, 'Personal')
  for (let x of [-24.5, -21.5, -18.5, -15.5]) box(x, 0.023, -2, 0.11, 0.015, 5.8, white)
  text(-18, 1.68, 1, 1, 0.93, 'P', '#1764a6')
  block(-18, 0.81, 1.1, 0.12, 1.62, 0.12, steel)
  for (let x of entrances) {
    block(x - 4.1, 0.78, -15, 0.66, 1.56, 0.68, yellow)
    text(x + 3.9, 2.31, -15, 3, 0.54, x ? 'Einfahrt' : 'Ausfahrt', '#165a75', '#fff', x ? Math.PI : 0)
    block(x + 3.9, 1.09, -15, 0.15, 2.19, 0.15, ink)
    for (let j of [0, 4]) box(x, 0.04, -14 + j * 1.72, 0.13, 0.02, 0.84, white)
    const arrow = G(scene, x, 0.043, -10.65, x ? Math.PI : 0)
    B(arrow, 0, 0, 0, 0.22, 0.018, 2.4, white)
    for (let k of [-1, 1]) B(arrow, k * 0.34, 0.003, -0.8, 0.22, 0.018, 1.17, white).rotation.y = k * 0.76
  }
  for (let x = -19; x < -15; x += 0.78) {
    block(x, 1.16, 7, 0.76, 2.32, 0.68, 0x396984)
    box(x, 1.43, 6.642, 0.13, 0.26, 0.07, white)
  }
  block(-12, 1.12, 7, 0.94, 2.24, 0.64, ink)
  const dial = text(-12, 1.63, 6.664, 0.9, 0.42, '08:00', '#ffca11', '#142034')
  const digits = dial.material.map.image.getContext('2d')
  let lastTime = '08:00'
  const gear = [G(), G()]
  const moving = G()
  text(-12, 1.21, 6.662, 0.91, 0.26, 'Stechuhr')
  block(-7.3, 0.55, 7, 4.5, 1.1, 1.13, steel)
  box(-7.3, 1.12, 7, 4.7, 0.14, 1.21, yellow)
  text(-7.3, 0.77, 6.42, 3.6, 0.39, 'Scanner    /    Schlüssel')
  for (let x of [-8.7, -8.25, -7.8]) {
    B(gear[0], x, 1.42, 6.76, 0.29, 0.46, 0.2, ink)
    B(gear[0], x, 1.48, 6.65, 0.21, 0.21, 0.03, 0x69c7d7)
  }
  for (let x of [-6.6, -6.1]) {
    B(gear[1], x, 1.42, 6.85, 0.1, 0.48, 0.12, white)
    B(gear[1], x, 1.59, 6.85, 0.22, 0.21, 0.16, red)
  }
  block(-2, 0.46, 11.9, 2.28, 0.92, 9.6, steel)
  for (let z = 7.21; z < 16.6; z += 0.29)
    box(-2, 0.94, z, 0.22, 2.18, 0.22, 0x9dadb8, cyl).rotation.z = Math.PI / 2
  for (let i = 0; i < 14; i++) B(moving, -2, 1.05, 7.82 + i * 0.62, 2.1, 0.018, 0.052, 0xf2bc3c)
  for (let i of [-1, 1]) box(-2 + i * 1.12, 1.02, 11.86, 0.095, 0.24, 9.5, ink)
  text(-2, 0.64, 7.06, 2, 0.4, 'Sortierung')
  block(4, 0.57, 7, 3.4, 1.14, 1.47, red)
  text(4, 0.75, 6.25, 2.6, 0.48, 'Retouren')
  // Break counter and wardrobe, placed behind the employee entrance.
  block(-19.42,1.05,10.3,1.21,2.1,1.35,ink)
  box(-18.78,1.48,10.3,.12,.76,1.04,steel)
  S(scene,-18.68,1.62,10.3,.86,.27,'KAFFEE','#5a3826','#fff',Math.PI/2)
  box(-18.63,1.19,10.3,.36,.15,.18,white,cyl)
  block(-16.65,.43,12.4,4,.86,1.37,steel)
  box(-16.65,.91,12.4,4.21,.14,1.58,0xb67c48)
  for(let x of [-18,-16.5,-15]){
    box(x,1.09,12.3,.15,.22,.15,white,cyl)
    block(x,.31,13.89,.77,.62,.77,red)
  }
  block(12,1.04,8,7.5,2.08,.24,steel)
  box(12,2.24,8,7.7,.32,.44,yellow)
  text(12,1.65,7.85,4.24,.49,'Schadensannahme')
  for(let x of [10.3,12.2,14.4]){
    block(x,.5,7.43,1.33,1,.84,0xbd8757)
    box(x,1.02,7.43,.16,.03,.87,0xffd69a)
  }
  const cages = []
  for (let x of [-7, -5, 1, 3, 5, 7]) {
    const dolly = G(scene, x, 0, 12)
    cages.push(dolly)
    B(dolly, 0, 0.18, 0, 1.6, 0.23, 1.53, ink)
    for (let i of [-1, 1])
      for (let j of [-1, 1]) {
        B(dolly, i * 0.72, 1.06, j * 0.73, 0.07, 1.89, 0.07, steel)
        B(dolly, i * 0.64, 0.112, j * 0.55, 0.224, 0.16, 0.224, ink, cyl).rotation.z = Math.PI / 2
      }
    for (let j = 0; j < 6; j++) B(dolly, 0, 0.46 + 0.25 * j, 0.76, 1.5, 0.06, 0.05, steel)
    B(dolly, 0, 0.76, 0, 1.28, 0.93, 1.26, 0xcc9255)
    B(dolly, 0, 1.237, 0, 0.17, 0.026, 1.26, 0xf2da9b)
    B(dolly, 0, 1.11, -0.71, 1.5, 0.082, 0.092, yellow)
    for (let i of [-1, 1]) box(x + i * 0.82, 0.046, 12.25, 0.04, 0.018, 8.35, white)
  }
  for (let z of [4.1, 5.8]) box(-5, 0.045, z, 17, 0.014, 0.09, yellow)
  // Combined depot supply point outside the manoeuvring lane.
  block(-3.3, 0.89, -2.36, 0.62, 1.78, 0.66, steel)
  box(-3.3, 1.82, -2.36, 0.72, 0.15, 0.74, yellow)
  text(-3.3, 1.48, -2.706, 0.59, 0.19, 'ENERGIE')
  S(scene, -2.975, 1.43, -2.36, 0.56, 0.27, 'Tank / kWh', '#116855', '#fff', Math.PI / 2)
  for (let k of [-1, 1]) {
    box(-2.951, 1.08, -2.36 + k * 0.14, 0.12, 0.17, 0.12, k < 0 ? yellow : 0x31c194)
    box(-2.94, 0.72, -2.36 + k * 0.14, 0.041, 0.65, 0.051, ink)
  }
  const gate = G(scene, 0, 0, 3)
  for (let j = 0; j < 12; j++) B(gate, 0, 0.2 + j * 0.395, 0, 5.5, 0.387, 0.18, j === 4 ? glass : 0x70869b)
  const arms = entrances.map((x) => {
    let g = G(scene, x - 4, 1.36, -15)
    for (let i = 0; i < 12; i++) B(g, 0.33 + i * 0.66, 0, 0, 0.66, 0.2, 0.17, i % 2 ? white : red)
    return g
  })
  return {
    gate,
    dynamic: [...gear, moving, ...cages],
    arms,
    update(s, dt) {
      for (let i = 0; i < cages.length; i++) cages[i].position.z = s.cages?.[i] ?? 12
      let now = clock(s.time)
      if (now !== lastTime) {
        lastTime = now
        digits.fillStyle = '#ffca11'
        digits.fillRect(0, 0, 512, digits.canvas.height)
        digits.fillStyle = '#142034'
        digits.fillText(now, 256, digits.canvas.height * 0.53, 473)
        dial.material.map.needsUpdate = true
      }
      gear[0].visible = s.phase < 2 || s.given
      gear[1].visible = s.phase < 3 || s.given
      if (s.phase === 4 && s.parcels.some((p) => p.loc === 'Band'))
        moving.position.z = (moving.position.z - dt * 1.5) % 0.62
      gate.position.y += ((s.gate ? 4.95 : 0) - gate.position.y) * Math.min(1, dt * 7)
      arms.forEach((g, i) => {
        let open = Math.hypot(s.v.x - g.position.x - 4, s.v.z + 15) < 10
        g.rotation.z += ((open ? 1.49 : 0) - g.rotation.z) * Math.min(1, dt * 7)
      })
    },
  }
}
