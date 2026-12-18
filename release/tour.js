import { sites, north, quarters } from './streets.js'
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
  ...north.map(({ name, owner, j }) => [name, owner, quarters[j]]),
].map(([a, b, c], i) => [a, b, c, sites[i][1], sites[i][0]])
export const numberAt = (i) => stops[i][0].match(/(?:^|\s)(\d+[a-z]?)$/i)?.[1] || ''
export const addr = (p) =>
    stops[p.n][0] + (numberAt(p.n) ? '' : ' · ohne Hausnummer, Klingel ' + stops[p.n][1]),
  onTime = (t) => Math.floor(t) <= 720
export function adult(birth, today) {
  return Number(today.replaceAll('-', '')) - Number(birth.replaceAll('-', '')) >= 180000
}
export const events = [
  'Stammbezirk',
  'Black Friday',
  'Weihnachtsgeschäft',
  'Heiligabend',
  'Restposten am Montag',
  'Samstagsverkehr',
  'Vertretung',
  'Hitzewelle',
  'Großbaustelle',
  'Retourenwoche',
  'Gewitter',
]
export const seasons = ['Frühling', 'Sommer', 'Herbst', 'Winter']
export const ranks = [
  'Praktikant',
  'Aushilfe',
  'Regulärer Zusteller',
  'Stammzusteller',
  'Erfahrener Zusteller',
  'Expresszusteller',
  'Senior-Zusteller',
  'Ausbilder',
  'Zustellprofi',
]
export const rank = (s) =>
  ranks[[0, 30, 120, 240, 450, 700, 1100, 1500, 2000].filter((x) => x <= s.xp).length - 1]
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
  const expanded = events.includes(mode) || (mode === 'Karriere' && day >= 3)
  const area = old.area ?? 2,
    count = old.count || Math.min(3 + day, 8)
  const season =
    mode === 'Erster Schneetag' || ['Weihnachtsgeschäft', 'Heiligabend'].includes(mode)
      ? 3
      : mode === 'Hitzewelle'
        ? 1
        : mode === 'Karriere'
          ? Math.floor((day - 1) / 7) % 4
          : (old.season ?? 0)
  if (expanded) {
    const first =
      ((area +
        (mode === 'Vertretung' ? day : mode === 'Karriere' && !old.count ? Math.floor((day - 3) / 4) : 0)) %
        6) *
      12
    const total = Math.min(
      40,
      count * (mode === 'Black Friday' ? 2 : 1) + (mode === 'Restposten am Montag' ? 2 : 0),
    )
    ids = Array.from(
      { length: total },
      (_, k) => 9 + ((first + 12 * Math.floor(k / 12) + ((k + (day - 1) * 3) % 12)) % 72),
    )
  }
  let parcels = ids.map((n, i) => ({
    n,
    ...(n === 5 ? { validID: false, birthday: '1998-06-11' } : {}),
    id: 'NS' + (10000 + day * 100 + i),
    kg: n === 4 ? 30 : n > 8 ? 1 + ((day + i * 3) % 14) : i + 2,
    size: n === 4 ? '80×50×48' : '36×24×20',
    type:
      n > 8
        ? mode === 'Retourenwoche'
          ? 'Abholung'
          : i === 1
            ? 'Kühlpaket'
            : i === 2
              ? 'Express'
              : i === 3
                ? 'Etikett beschädigt'
                : 'Standard'
        : n === 1 && (!i || mode === 'Express-Challenge')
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
    area,
    count: old.count || null,
    frost: season === 3,
    season,
    gear: old.gear || [],
    expanded,
    detour: mode === 'Großbaustelle',
    rain: mode === 'Gewitter' || mode === 'Regentag' || (mode === 'Karriere' && day % 3 === 0),
    ice: season === 3,
    offlineUntil: mode === 'Technikausfall' ? 490 : 0,
    date: new Date(
      Date.UTC(
        2026,
        expanded ? [3, 6, 9, 11][season] : 3,
        mode === 'Heiligabend' ? 24 : expanded ? 1 + (day % 23) : day + 2,
      ),
    )
      .toISOString()
      .slice(0, 10),
    version: 1,
    city: 2,
    mode,
    day,
    money: old.money || 0,
    xp: old.xp || 0,
    notes: old.notes || {},
    time:
      mode === 'Heiligabend'
        ? 980
        : mode === 'Nachtschicht'
          ? 1200
          : mode === 'Express-Challenge'
            ? 702
            : 480,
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
export const shelfLimit = (s) => (s.parcels.length > 12 ? 40 : 12)
export function emptyShelf(s) {
  const used = s.parcels.filter((p) => p.loc === 'Regal' || p.loc === 'Transport').map((p) => p.bin)
  for (let i = 0; i < shelfLimit(s); i++) if (!used.includes(i)) return i
  return null
}
export function move(s, p, loc) {
  if (loc === 'Regal' || loc === 'Transport') {
    if (
      p.bin == null ||
      s.parcels.some((e) => e !== p && ['Regal', 'Transport'].includes(e.loc) && e.bin === p.bin)
    )
      p.bin = emptyShelf(s)
  } else if (loc !== 'Hand') delete p.bin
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
