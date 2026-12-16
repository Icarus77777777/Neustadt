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
s.v.z = -24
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
for (let [, , , z] of stops) assert(fits({ x: 0, z, a: 0 }))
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
assert(barriers({ x: 0, z: -52, a: 0 }))
assert(!barriers({ x: 5, z: -52, a: 0 }))
assert.deepEqual(path({ detour: true, v: { x: 0, z: -42 } }, [0, -62]), [
  [5, -43],
  [5, -61],
  [0, -62],
])
console.log('OK · Sperrfläche & Zwischenziele')
const {save,load}=await import('../release/storage.js')
let warning={},data=new Map()
globalThis.document={querySelector:()=>warning}
globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
s=shift();assert(save(s));s.phase=1;assert(save(s))
data.set('NS1:Karriere','{defekt')
assert.equal(load('Karriere').phase,0)
assert(warning.textContent)
assert(save(s));assert.equal(load('Karriere').phase,1)
localStorage.setItem=()=>{throw new Error('QuotaExceeded')}
s.phase=3
assert.equal(save(s),false);assert.equal(load('Karriere').phase,1)
console.log('OK · defektes JSON, Backup, letzter Stand bei Speichermangel')
