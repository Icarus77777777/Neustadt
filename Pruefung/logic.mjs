import assert from 'node:assert/strict'
import { shift, move, book, onTime, adult, scan, stops, current } from '../release/tour.js'
import { settle } from '../release/career.js'
import { valid } from '../release/storage.js'
import { drive, fits, local } from '../release/vehicle.js'
import { task } from '../release/actions.js'
assert.deepEqual([719, 720, 721].map(onTime), [true, true, false])
assert(adult('2008-05-04', '2026-05-04'))
assert(!adult('2008-05-05', '2026-05-04'))
let s = shift('Neustadt 01'),
  p = s.parcels[0]
assert(scan(s.parcels[2], p).includes('12a'))
assert(!scan(p, p))
assert(!settle(s))
move(s, p, 'Hand')
assert.throws(() => move(s, s.parcels[1], 'Hand'))
assert(valid(JSON.parse(JSON.stringify(s))))
s.phase = 5
s.v.z = -43
p.scanned = true
task(s, { msg() {} }).fn()
assert.equal(p.stage, 'Signatur')
assert(book(s, p, 'Empfänger', 'Signatur'))
assert(!book(s, p, 'Empfänger', 'Signatur'))
assert.equal(s.proof.length, 1)
let bad = structuredClone(s)
bad.parcels[0].id = bad.parcels[1].id
assert(!valid(bad))
for (let i = 1; i <= 35; i++) {
  s = shift('Karriere', i === 1 ? undefined : s)
  assert.equal(s.day, i)
  assert(s.parcels.length <= 8)
  for (let p of s.parcels) book(s, p, 'Empfänger', 'Test')
  assert(settle(s))
  let m = s.money
  assert(!settle(s))
  assert.equal(m, s.money)
}
s = shift()
Object.assign(s.v, { park: false, motor: true, belt: true })
for (let i = 0; i < 60; i++) drive(s, { KeyW: true }, 1 / 60)
assert(s.v.s > 0)
for (let i = 0; i < 180; i++) drive(s, { KeyS: true }, 1 / 60)
assert.equal(s.v.s, 0)
s.v.reverse = true
drive(s, { KeyS: true }, 1 / 60)
assert(s.v.s < 0)
assert(!fits({ x: 7, z: -60, a: Math.PI / 4 }))
for (let [, , , z, x] of stops) assert(fits({ x, z, a: 0 }))
s = shift('Neustadt 01')
s.phase = 5
s.parcels = s.parcels.filter((e) => e.n === 5)
p = current(s)
p.scanned = true
move(s, p, 'Hand')
task(s, { msg() {} }).fn()
assert.equal(p.stage, 'Ausweis')
s.scanner = true
task(s, { msg() {} }).fn()
assert.equal(p.stage, 'Einladen')
assert(p.secure)
console.log(
  'OK · Zeit, Geburtstag, Scan, Sperren, 35 Abrechnungen, Rückwärtsgang, Ecken, Haltepunkte, Ausweis',
)
book(s, p, 'Fach 01', 'Gesicherte Rückgabe')
assert(settle(s))
assert.equal(s.money, 80)
const { barriers, path } = await import('../release/vehicle.js')
const { sites, links, nodes, lanes } = await import('../release/streets.js')
assert(barriers({ x: 0, z: -35, a: 0 }))
assert(!barriers({ x: 8, z: -35, a: 0 }))
assert(links.length - nodes.length + 1 >= 3)
for (const detour of [false, true])
  for (const goal of sites.slice(1))
    for (const [start, end] of [
      [sites[0], goal],
      [goal, sites[0]],
    ]) {
      let v = { x: start[0], z: start[1] }
      const route = path({ detour, v }, end)
      assert.deepEqual(route.at(-1), end)
      let [x, z] = start
      for (let [X, Z] of route) {
        if (x === X && z === Z) continue
        let lane = lanes.find(({ a, b }) => a.x === x && a.z === z && b.x === X && b.z === Z)
        assert(lane && !(detour && lane.l.closed), [x, z, X, Z])
        for (let i = 0; i < lane.l.length; i++) {
          const v = {
            x: x + ((X - x) * i) / lane.l.length,
            z: z + ((Z - z) * i) / lane.l.length,
            a: x === X ? 0 : Math.PI / 2,
          }
          assert(fits(v) && !(detour && barriers(v)), JSON.stringify(v))
        }
        x = X
        z = Z
      }
    }
console.log('OK · 320 Hin-/Rückwege, Sperrfläche, Stellplätze und Einbahnrichtungen')
const { save, load } = await import('../release/storage.js')
let warning = {},
  data = new Map()
globalThis.document = { querySelector: () => warning }
globalThis.localStorage = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) }
s = shift()
assert(save(s))
s.phase = 1
assert(save(s))
data.set('NS1:Karriere', '{defekt')
assert.equal(load('Karriere').phase, 0)
assert(warning.textContent)
assert(save(s))
assert.equal(load('Karriere').phase, 1)
localStorage.setItem = () => {
  throw new Error('QuotaExceeded')
}
s.phase = 3
assert.equal(save(s), false)
assert.equal(load('Karriere').phase, 1)
console.log('OK · defektes JSON, Backup, letzter Stand bei Speichermangel')
const { fleet, blocked } = await import('../release/vehicle.js')
const { plan, suggest } = await import('../release/navigation.js')
for (const kind of Object.keys(fleet)) {
  const state = shift('Neustadt 01')
  state.v.kind = kind
  assert(valid(state))
  assert.equal(blocked(state), kind === 'electric' ? 'Antrieb einschalten' : 'Zündung einschalten')
  for (const [x, z] of sites) assert(fits({ ...state.v, x, z, a: 0 }))
  for (const detour of [false, true]) {
    state.detour = detour
    const parcels = suggest(state)
    assert.equal(parcels[0].type, 'Express')
    assert.deepEqual(new Set(parcels), new Set(state.parcels))
    assert(plan({ ...state, parcels }).metres <= plan(state).metres)
  }
}
for (const damage of [
  (state) => (state.v.fuel = -1),
  (state) => (state.cages = [15, 15, 15, 15, 15, 28]),
  (state) => (state.parcels[0].slot = state.parcels[1].slot = 2),
  (state) => (state.proof = Array(2).fill({ id: state.parcels[0].id, time: 490, kind: 'Test' })),
  (state) => Object.assign(state.parcels[0], { loc: 'Boden', z: NaN }),
]) {
  const state = shift('Neustadt 01')
  damage(state)
  assert(!valid(state))
}
console.log('OK · Fuhrpark, Routenplanung, Fächer, Belege und ungültige Positionen')
const { events, rank } = await import('../release/tour.js')
const { north, plaza } = await import('../release/streets.js')
assert.equal(new Set(north.map((h) => h.name)).size, 72)
for (const kind of Object.keys(fleet)) {
  for (let i = 0; i < 180; i++) {
    const a = (i * Math.PI) / 90
    const v = { x: plaza.x + Math.sin(a) * 14, z: plaza.z + Math.cos(a) * 14, a: a - Math.PI / 2, kind }
    assert(fits(v))
  }
}
for (const mode of events)
  for (let area = 0; area < 6; area++) {
    const s = shift(mode, { count: 40, area })
    assert(valid(s))
    assert(s.parcels.length === 40 && new Set(s.parcels.map((p) => p.n)).size === 40)
    let route = suggest(s)
    assert(route.length === 40)
    assert(Number.isFinite(plan({ ...s, parcels: route }).metres))
    for (const p of route) move(s, p, 'Regal')
    assert(valid(s))
    assert.equal(new Set(route.map((p) => p.bin)).size, 40)
    assert(valid(JSON.parse(JSON.stringify(s))))
  }
assert.equal(rank({ xp: 2000 }), 'Zustellprofi')
let test = shift('Stammbezirk', { count: 1 })
test.phase = 5
test.doors = true
p = current(test)
move(test, p, 'Hand')
p.stage = 'Zurückstellen'
task(test, {}).fn()
assert(p.retry && p.loc === 'Regal' && valid(test))
p.stage = 'Rückgabe'
move(test, p, 'Hand')
task(test, {}).fn()
assert.equal(p.stage, 'Rückfahrt')
test.doors = false
task(test, {}).fn()
assert.equal(p.loc, 'Depot')
assert(valid(test))
console.log('OK · 66 große Touren, 72 neue Adressen, 540 Kreispositionen, Wiedervorlage und Rückgabe')

for (const state of [false, 'left', 'right', true, 'slide']) {
  const cargo = shift('Karriere')
  cargo.phase = 5
  cargo.doors = state === 'slide' ? false : state
  cargo.v.slide = state === 'slide'
  cargo.secured = false
  cargo.x = 0
  cargo.z = 4
  move(cargo, cargo.parcels[0], 'Regal')
  if (state !== 'slide' && state !== true) {
    assert.equal(task(cargo, {}).text, 'Hecktüren öffnen')
    task(cargo, {}).fn()
  }
  assert.equal(task(cargo, {}).text, 'Regal sichern')
  task(cargo, {}).fn()
  assert.equal(task(cargo, {}).text, state === 'slide' ? 'Schiebetür schließen' : 'Hecktüren schließen')
  task(cargo, {}).fn()
  assert.equal(task(cargo, {}).text, 'An Fahrertür einsteigen')
}
console.log('OK · Ladung sichern nach seitlichem Zugang und mit einzeln geöffneten Hecktüren')
