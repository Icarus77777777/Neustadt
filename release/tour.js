import { sites } from './streets.js'
export const stops = [
  ['Depot Nord', 'Ausgabe', 'Betriebshof'],
  ['Lindenweg 12', 'M. Sommer', 'Neubaugebiet'],
  ['Lindenweg 12a', 'K. Wolf', 'Neubaugebiet'],
  ['Marktstraße 7', 'J. Stein', 'Altstadt'],
  ['Parkring 18', 'T. Özdemir', 'Plattenbausiedlung'],
  ['Hafenweg 3', 'O. Brandt', 'Industriegebiet'],
  ['Gartenstraße 14', 'A. Kern', 'Villenviertel'],
  ['Bergweg 9', 'P. Hahn', 'Dorf'],
  ['Packstation 01', 'Post', 'Innenstadt'],
].map(([a, b, c], i) => [a, b, c, sites[i][1], sites[i][0]])
export const numberAt = (i) => stops[i][0].match(/(?:^|\s)(\d+[a-z]?)$/i)?.[1] || ''
export const addr = (p) =>
    stops[p.n][0] + (numberAt(p.n) ? '' : ' · ohne Hausnummer, Klingel ' + stops[p.n][1]),
  onTime = (t) => Math.floor(t) <= 720
export function adult(birth, today) {
  return Number(today.replaceAll('-', '')) - Number(birth.replaceAll('-', '')) >= 180000
}
export function shift(mode = 'Karriere', old = {}) {
  let day = (old.day || 0) + 1,
    ids =
      mode === 'Neustadt 01'
        ? [1, 1, 2, 3, 4, 5, 6, 7]
        : day === 1
          ? [1]
          : Array.from({ length: Math.min(day + 1, 7) }, (_, i) => 1 + ((i + day - 2) % 7))
  if (mode === 'Zufallstour') ids = [1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - 0.5).slice(0, 4)
  if (mode === 'Express-Challenge') ids = [1, 1, 1]
  let parcels = ids.map((n, i) => ({
    n,
    ...(n === 5 ? { validID: false, birthday: '1998-06-11' } : {}),
    id: 'NS' + (10000 + day * 100 + i),
    kg: n === 4 ? 30 : i + 2,
    size: n === 4 ? '80×50×48' : '36×24×20',
    type:
      n === 1 && (!i || mode === 'Express-Challenge')
        ? 'Express'
        : [
            '',
            'Standard',
            'Carport',
            'Ersatzempfang',
            'Sperrgut',
            'Persönlich 18+',
            'Nachnahme 42 €',
            'Standard',
          ][n],
    loc: 'Band',
    stage: 'offen',
  }))
  return {
    rain: mode === 'Regentag' || (mode === 'Karriere' && day % 3 === 0),
    ice: mode === 'Erster Schneetag',
    offlineUntil: mode === 'Technikausfall' ? 490 : 0,
    date: new Date(Date.UTC(2026, 3, day + 2)).toISOString().slice(0, 10),
    version: 1,
    city: 2,
    mode,
    day,
    money: old.money || 0,
    xp: old.xp || 0,
    notes: old.notes || {},
    time: mode === 'Nachtschicht' ? 1200 : mode === 'Express-Challenge' ? 702 : 480,
    parcels,
    phase: 0,
    x: -13,
    z: 1,
    a: Math.PI,
    pitch: 0,
    v: { kind: old.v?.kind || 'standard', x: 0, z: 0, a: 0, s: 0, park: true, fuel: 100 },
    rack: [],
    secured: false,
    doors: false,
    proof: [],
    stamina: 100,
    charges: 0,
    battery: 100,
  }
}
export const hand = (s) => s.parcels.find((p) => p.loc === 'Hand')
export const current = (s) =>
  s.parcels.find((p) => p.stage !== 'fertig' && p.stage !== 'Fach' && p.stage !== 'Rückfahrt')
export const pending = (s) => s.parcels.find((p) => p.stage === 'Fach')
export function move(s, p, loc) {
  if (loc === 'Hand' && hand(s)) throw Error('Hände belegt')
  if (p.loc === 'Hand' || loc === 'Hand') s.turn = 0
  s.rack = s.rack.filter((id) => id !== p.id)
  if (loc === 'Regal') s.rack.push(p.id)
  p.loc = loc
}
export function book(s, p, loc, kind, stage = 'fertig', extra = {}) {
  if (s.proof.some((e) => e.id === p.id && e.kind === kind)) return false
  move(s, p, loc)
  p.stage = stage
  s.proof.push({ synced: !s.offlineUntil, id: p.id, kind, time: s.time, ...extra })
  if (p.type === 'Express') p.timely = onTime(s.time)
  return true
}
export function canFinish(s) {
  return (
    s.parcels.every((p) => p.stage === 'fertig' && s.proof.some((e) => e.id === p.id)) &&
    !hand(s) &&
    !s.rack.length &&
    !s.driving &&
    !s.doors &&
    s.v.park &&
    Math.hypot(s.v.x, s.v.z) < 7
  )
}
export function scan(p, t) {
  return p.id === t.id ? '' : addr(p) + ' · ' + p.id + ' statt ' + addr(t) + ' · ' + t.id
}
