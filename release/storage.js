import { sites } from './streets.js'
export const warn = () =>
  (document.querySelector('#warning').textContent = 'Speicherfehler – Stand prüfen, Sicherung exportieren!')
export function valid(s) {
  if (
    !s ||
    s.version !== 1 ||
    !s.v ||
    (s.cages != null &&
      (!Array.isArray(s.cages) ||
        s.cages.length !== 6 ||
        s.cages.some((z) => !Number.isFinite(z) || z < 8.85 || z > 16))) ||
    !s.notes ||
    typeof s.notes !== 'object' ||
    !Number.isInteger(s.day) ||
    s.day < 1 ||
    !Number.isFinite(s.v.fuel) ||
    s.v.fuel < 0 ||
    s.v.fuel > 100 ||
    (s.v.kind != null && !['standard', 'electric', 'cargo'].includes(s.v.kind)) ||
    !Array.isArray(s.proof) ||
    !Array.isArray(s.parcels) ||
    !Array.isArray(s.rack)
  )
    return false
  if (
    ![
      s.phase,
      s.time,
      s.x,
      s.z,
      s.a,
      s.pitch,
      s.v.x,
      s.v.z,
      s.v.a,
      s.v.s,
      s.day,
      s.money,
      s.stamina,
      s.battery,
    ].every(Number.isFinite)
  )
    return false
  if (
    s.phase < 0 ||
    s.phase > 7 ||
    (s.phase === 7 && ((!s.flat && !(s.commute && s.workVan && s.driving)) || !Array.isArray(s.bill))) ||
    (s.gear != null && !Array.isArray(s.gear)) ||
    (s.inside != null &&
      (!Number.isInteger(s.inside) ||
        s.inside < 33 ||
        s.inside > 56 ||
        !Number.isInteger(s.floor) ||
        s.floor < 0 ||
        s.floor > 3)) ||
    !Number.isInteger(s.phase) ||
    (s.phase === 6 && !Array.isArray(s.bill))
  )
    return false
  if (
    !s.parcels.length ||
    s.parcels.length > 41 ||
    !s.parcels.every(
      (p) =>
        p &&
        Number.isInteger(p.n) &&
        p.n >= 1 &&
        p.n < sites.length &&
        p.n !== 8 &&
        /^R?NS\d+$/.test(p.id) &&
        p.loc &&
        p.stage,
    )
  )
    return false
  const stacks = s.parcels.filter((p) => p.loc === 'Stapel')
  if (stacks.length && (stacks.length !== 1 || s.phase !== 4 || !s.parcels.some((p) => p.loc === 'Hand')))
    return false
  const bins = s.parcels
    .filter((p) => p.bin != null && ['Regal', 'Transport'].includes(p.loc))
    .map((p) => p.bin)
  if (new Set(bins).size !== bins.length || bins.some((i) => !Number.isInteger(i) || i < 0 || i > 39))
    return false
  const ids = new Set(s.parcels.map((p) => p.id))
  const slots = s.parcels.filter((p) => p.slot != null).map((p) => p.slot)
  if (s.slot != null) slots.push(s.slot)
  if (slots.some((i) => !Number.isInteger(i) || i < 0 || i > 3) || new Set(slots).size !== slots.length)
    return false
  if (s.parcels.filter((p) => p.loc === 'Fach offen').length !== Number(s.slot != null)) return false
  if (
    s.parcels.some(
      (p) => ['Carport', 'Boden'].includes(p.loc) && (!Number.isFinite(p.x) || !Number.isFinite(p.z)),
    )
  )
    return false
  if (!s.proof.every((e) => e && ids.has(e.id) && typeof e.kind === 'string' && Number.isFinite(e.time)))
    return false
  if (new Set(s.proof.map((e) => e.id + '|' + e.kind)).size !== s.proof.length) return false
  if (s.driving && s.parcels.some((p) => p.loc === 'Hand')) return false
  return (
    new Set(s.parcels.map((p) => p.id)).size === s.parcels.length &&
    s.parcels.filter((p) => p.loc === 'Hand').length <= 1 &&
    s.rack.length === s.parcels.filter((p) => p.loc === 'Regal').length &&
    new Set(s.rack).size === s.rack.length &&
    s.rack.every((id) => s.parcels.some((p) => p.id === id && p.loc === 'Regal'))
  )
}
function decode(raw) {
  if (!raw) return null
  try {
    let s = JSON.parse(raw)
    if (valid(s)) return s
  } catch {}
  warn()
  return null
}
let active = 0
export function profile(n = active) {
  active = [0, 1, 2].includes(n) ? n : 0
  return active
}
export const slotKey = (mode) => 'NS1:' + (active ? 'P' + active + ':' : '') + mode
export function load(key) {
  for (let k of [key, key + '.bak'])
    try {
      let s = decode(localStorage.getItem(slotKey(k)))
      if (s && s.mode === key) return s
    } catch {
      warn()
    }
}
export function save(s) {
  try {
    if (!valid(s)) throw Error()
    let k = slotKey(s.mode),
      old = localStorage.getItem(k)
    const next = JSON.stringify(s)
    if (old === next) return true
    if (decode(old)) localStorage.setItem(k + '.bak', old)
    localStorage.setItem(k, next)
    return true
  } catch {
    warn()
    return false
  }
}
export function photo(key, data) {
  return new Promise((ok, no) => {
    let req = indexedDB.open('NS-Bilder', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('Fotos')
    req.onerror = no
    req.onsuccess = () => {
      let tx = req.result.transaction('Fotos', data ? 'readwrite' : 'readonly'),
        store = tx.objectStore('Fotos'),
        r = data ? store.put(data, key) : store.get(key)
      tx.oncomplete = () => {
        req.result.close()
        ok(r.result)
      }
      tx.onabort = no
    }
  })
}
export async function archive(s) {
  const data = structuredClone(s)
  for (const e of data.proof) if (e.photo) e.image = await photo(e.photo)
  return JSON.stringify(data)
}
export async function restore(file, modes) {
  if (file.size > 32000000) throw Error()
  let raw = await file.text()
  if (/[<>]/.test(JSON.stringify(JSON.parse(raw)))) throw Error()
  let s = JSON.parse(raw)
  if (!valid(s) || !modes.includes(s.mode)) throw Error()
  if (!confirm('Sicherung für ' + s.mode + ' laden und den bisherigen Stand dieses Modus ersetzen?')) return
  for (let e of s.proof)
    if (e.photo && e.image) {
      if (!e.image.startsWith('data:image/jpeg;base64,')) throw Error()
      e.photo = crypto.randomUUID()
      await photo(e.photo, e.image)
      delete e.image
    }
  if (!save(s)) throw Error()
  return s
}
