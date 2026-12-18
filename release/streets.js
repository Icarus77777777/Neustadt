// Coordinates are in metres, north is negative Z.
export const sites = [
  [0, 0],
  [0, -43],
  [0, -65],
  [-54, -55],
  [-54, -117],
  [54, -54],
  [54, -118],
  [108, -118],
  [0, -119],
]
export const avenues = [
  'Buchenhain',
  'Webergasse',
  'Kastanienring',
  'Sonnenallee',
  'Hölderlinweg',
  'Mühlenweg',
]
export const quarters = [
  'Villenviertel',
  'Altstadt',
  'Plattenbausiedlung',
  'Innenstadt',
  'Neubaugebiet',
  'Dorf',
]
export const north = []
for (let j = 0; j < 6; j++)
  for (let i = 0; i < 12; i++) {
    const x = (j - 2) * 54,
      z = -198 - 80 * Math.floor(i / 3) - 20 * ((i % 3) + 1)
    const name = avenues[j] + ' ' + (2 + i * 2)
    const owner =
      ['T. ', 'R. ', 'A. ', 'E. ', 'M. ', 'J. '][(j + i) % 6] +
      [
        'Koch',
        'Nguyen',
        'Peters',
        'Schneider',
        'Becker',
        'Aydin',
        'Seidel',
        'Brink',
        'Santos',
        'Keller',
        'Fischer',
        'Novak',
        'Hoffmann',
        'Vogt',
        'Schulz',
        'Weber',
        'Lang',
      ][(j * 7 + i) % 17]
    north.push({ x, z, j, i, name, owner, n: sites.length })
    sites.push([x, z])
  }
export const yard = [-26, 15, -18, 2.9],
  works = { x: 0, z: -35, w: 12, d: 1 }
export const links = [],
  nodes = []
function node(x, z) {
  let p = nodes.find((p) => p.x === x && p.z === z)
  if (!p) {
    p = { x, z, id: nodes.length }
    nodes.push(p)
  }
  return p
}
function line(name, x, z, X, Z, width = 12, one = false) {
  let points = [[x, z], [X, Z], ...sites.filter(([a, b]) => x === X && a === x && (b - z) * (b - Z) < 0)]
  points.sort((a, b) => Math.hypot(a[0] - x, a[1] - z) - Math.hypot(b[0] - x, b[1] - z))
  for (let i = 1; i < points.length; i++) {
    let a = node(...points[i - 1]),
      b = node(...points[i])
    links.push({
      name,
      a,
      b,
      width,
      one,
      length: Math.hypot(a.x - b.x, a.z - b.z),
      closed: x === 0 && z === -26 && a.z === -26 && b.z === -43,
    })
  }
}
for (let z of [-26, -88, -150]) {
  let xs = z === -26 ? [-54, -18, 0, 54] : [-54, 0, 54, 108]
  for (let j = 1; j < xs.length; j++)
    line(z === -26 ? 'Werftallee' : z === -88 ? 'Rathausufer' : 'Nordwall', xs[j - 1], z, xs[j], z)
}
for (let [x, a, b] of [
  [-54, 'Marktstraße', 'Parkring'],
  [0, 'Lindenweg', 'Postplatz'],
  [54, 'Hafenweg', 'Gartenstraße'],
  [108, '', 'Bergweg'],
]) {
  if (a) line(a, x, -26, x, -88, x === -54 ? 10 : 12)
  line(b, x, -88, x, -150, x === 108 ? 10 : 12)
}
for (const x of [-54, 0, 54, 108]) line(avenues[x / 54 + 2], x, -150, x, -198)
for (let r = 0; r <= 4; r++) {
  const z = -198 - 80 * r
  for (let j = 0; j < 6; j++) {
    const x = (j - 2) * 54
    if (j < 5)
      line(['Museumsring', 'Schulstraße', 'Kirchplatz', 'Wiesenstraße', 'Stadtrand'][r], x, z, x + 54, z)
    if (r < 4) line(avenues[j], x, z, x, z - 80, j === 1 || j === 5 ? 10 : 12)
  }
}
// Westlicher Marktplatz. Die Ringfahrbahn hat nur eine Fahrtrichtung.
export const plaza = { x: -158, z: -318, r: 14 }
for (const [z, end] of [
  [-278, -304],
  [-358, -332],
]) {
  line('Marktallee', -108, z, -158, z)
  line('Kirchweg', -158, z, -158, end)
}
for (let i = 0; i < 16; i++) {
  const at = (t) =>
    node(
      Math.round(-158 + 14 * Math.sin((t * Math.PI) / 8) * 100) / 100,
      Math.round(-318 + 14 * Math.cos((t * Math.PI) / 8) * 100) / 100,
    )
  const a = at(i),
    b = at(i + 1)
  links.push({
    name: 'Marktkreisel',
    a,
    b,
    width: 9,
    one: true,
    ring: true,
    length: Math.hypot(a.x - b.x, a.z - b.z),
  })
}
line('Einfahrt', -18, -26, -18, -9, 10, true)
line('Hof', -18, -9, 0, -9, 10, true)
line('Ausfahrt', 0, 0, 0, -9, 10)
line('Ausfahrt', 0, -9, 0, -26, 10, true)
line('Rosenweg', 54, -26, 84, -26, 9)
line('Mühlgasse', -54, -88, -79, -88, 9)
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export function onRoad(x, z) {
  // The graph ends at the dock. Its road end cap must not extend into the hall.
  if (z > yard[3]) return false
  if (x >= yard[0] && x <= yard[1] && z >= yard[2] && z <= yard[3]) return true
  if (Math.abs(Math.hypot(x - plaza.x, z - plaza.z) - plaza.r) < 4.5) return true
  return links.some(
    ({ a, b, width: w, ring }) =>
      !ring &&
      x >= Math.min(a.x, b.x) - w / 2 &&
      x <= Math.max(a.x, b.x) + w / 2 &&
      z >= Math.min(a.z, b.z) - w / 2 &&
      z <= Math.max(a.z, b.z) + w / 2,
  )
}
const trees = new Map()
export function path(s, goal) {
  let v = s.v,
    target = nodes.find((n) => n.x === goal[0] && n.z === goal[1])
  if (!target) return [goal]
  const id = target.id * 2 + Number(!!s.detour)
  if (!trees.has(id)) {
    const costs = new Map([[target, 0]]),
      next = new Map()
    for (let n of nodes) {
      let changed = false
      for (let l of links) {
        if (l.closed && s.detour) continue
        for (let [a, b] of l.one
          ? [[l.a, l.b]]
          : [
              [l.a, l.b],
              [l.b, l.a],
            ]) {
          let d = costs.get(b) + l.length
          if (d < (costs.get(a) ?? Infinity)) {
            costs.set(a, d)
            changed = true
            next.set(a, b)
          }
        }
      }
      if (!changed) break
    }
    trees.set(id, { costs, next })
  }
  const { costs, next } = trees.get(id)
  let best = Infinity,
    first
  for (let l of links) {
    let { a, b } = l
    let t = Math.max(0, Math.min(1, ((v.x - a.x) * (b.x - a.x) + (v.z - a.z) * (b.z - a.z)) / l.length ** 2))
    let q = { x: a.x + t * (b.x - a.x), z: a.z + t * (b.z - a.z) }
    for (let p of l.one ? [b] : [a, b]) {
      if (s.detour && l.closed && (q.z - works.z) * (p.z - works.z) < 0) continue
      let cost = dist(q, v) * 1000 + dist(q, p) + costs.get(p)
      if (cost < best) {
        best = cost
        first = p
      }
    }
  }
  let out = []
  for (let n = first; n; n = next.get(n)) if (dist(v, n) > 4 || n === target) out.push([n.x, n.z])
  return out.length ? out : [goal]
}
export function guide(s, goal) {
  let route = path(s, goal),
    [x, z] = route[0],
    v = s.v,
    dx = x - v.x,
    dz = z - v.z
  let angle = Math.atan2(dx * Math.cos(v.a) - dz * Math.sin(v.a), -dx * Math.sin(v.a) - dz * Math.cos(v.a))
  let distance = Math.hypot(dx, dz)
  let dir =
    Math.abs(angle) > 2.38
      ? 'Wenden'
      : Math.abs(angle) > 0.52
        ? angle > 0
          ? 'Rechts'
          : 'Links'
        : 'Geradeaus'
  if (route.length > 1 && distance < 17 && dir === 'Geradeaus') {
    let [a, b] = route[1],
      cross = dx * (b - z) - dz * (a - x)
    if (Math.abs(cross) > 8) dir = cross > 0 ? 'Rechts abbiegen' : 'Links abbiegen'
  }
  return { route, text: (s.detour ? 'Umleitung · ' : '') + dir + ' · ' + Math.round(distance) + ' m' }
}
// Fixed obstructions of the manoeuvring area. Half-extents in metres.
export const posts = [-16, -3.3, 3.3, 10.6, 16]
export const entrances = [-18, 0]
export const workers = [-20, -23]
export const obstacles = [
  [-3.3, -2.36, 0.32, 0.34],
  ...posts.map((x) => [x, -1.1, 0.29, 0.68]),
  ...entrances.flatMap((x) => [
    [x - 4.1, -15, 0.33, 0.34],
    [x + 3.9, -15, 0.1, 0.1],
  ]),
  ...workers.map((x) => [x, -2, 1, 2]),
  [-18, 1.1, 0.1, 0.1],
  [-7, 2.45, 3, 0.24],
  [8, 2.45, 3, 0.24],
  ...[-7, 0, 8].flatMap((x) => [-1, 1].map((k) => [x + k * 2.86, 2.6, 0.15, 0.25])),
]
// Right-hand traffic. Both ends come from the same directed road graph as the route planner.
export const lanes = links.flatMap((l) =>
  (l.one
    ? [[l.a, l.b]]
    : [
        [l.a, l.b],
        [l.b, l.a],
      ]
  ).map(([a, b]) => {
    const nx = (a.z - b.z) / l.length,
      nz = (b.x - a.x) / l.length
    const d = l.width * 0.218
    return { a, b, l, start: [a.x + d * nx, a.z + d * nz], end: [b.x + d * nx, b.z + d * nz] }
  }),
)
