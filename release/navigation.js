import { clock } from './scanner.js'
import { links, sites, works, path } from './streets.js'
import { current, pending, stops } from './tour.js'
export function destination(s) {
  return s.commute ? 33 : (current(s)?.n ?? (pending(s) ? 8 : 0))
}
function atlas(ctx, s, selected = destination(s)) {
  const goal = sites[selected],
    v = s.v
  const route = path(s, goal)
  const X = (x) => 298 + x * 1.29,
    Z = (z) => 719 + z * 1.29
  ctx.fillStyle = '#15394a'
  ctx.fillRect(0, 0, 960, 760)
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 5; col++) {
      ctx.fillStyle = ['#306558', '#3b5965', '#446072', '#386563', '#4d695f'][(col + row) % 5]
      ctx.fillRect(X(-101 + col * 54), Z(-270 - row * 80), 51, 82)
    }
  const line = (arr, w, color) => {
    ctx.beginPath()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = color
    ctx.lineWidth = w
    arr.forEach(([x, z], i) => ctx[i ? 'lineTo' : 'moveTo'](X(x), Z(z)))
    ctx.stroke()
  }
  for (let { a, b } of links)
    line(
      [
        [a.x, a.z],
        [b.x, b.z],
      ],
      7,
      '#78929d',
    )
  line([[v.x, v.z], ...route], 6, '#ffd23e')
  if (s.detour)
    line(
      [
        [-7, works.z],
        [7, works.z],
      ],
      7,
      '#ec5339',
    )
  ctx.textAlign = 'center'
  const dot = (x, z, r, c) => {
    ctx.beginPath()
    ctx.fillStyle = c
    ctx.arc(X(x), Z(z), r, 0, Math.PI * 2)
    ctx.fill()
  }
  const ids = [...new Set(s.parcels.map((p) => p.n))]
  for (const [j, id] of [...ids, 8, 0].entries()) {
    let [x, z] = sites[id]
    dot(x, z, 12, id === selected ? '#ffcd28' : '#f4f3df')
    ctx.font = 'bold 15px system-ui'
    ctx.fillStyle = '#102739'
    ctx.fillText(id === 8 ? 'P' : id === 0 ? 'D' : j + 1, X(x), Z(z) + 5)
  }
  dot(v.x, v.z, 6, '#14d9ef')
  ctx.fillStyle = '#0d273b'
  ctx.fillRect(573, 0, 387, 760)
  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffc72e'
  ctx.font = 'bold 19px system-ui'
  ctx.fillText('NEUSTADT   /   ' + ids.length + ' STOPPS', 600, 50)
  ctx.fillStyle = 'white'
  ctx.font = 'bold 27px system-ui'
  ctx.fillText(stops[selected][0], 600, 97, 331)
  ctx.fillStyle = '#aad1d5'
  ctx.font = '20px system-ui'
  ctx.fillText(stops[selected][2], 600, 127)
  let offset = Math.max(0, Math.min(ids.length - 10, ids.indexOf(selected) - 2))
  ids.slice(offset, offset + 10).forEach((n, j) => {
    ctx.fillStyle = n === selected ? '#ffcc39' : '#e3eff4'
    ctx.font = 'bold 21px system-ui'
    ctx.fillText(offset + j + 1 + '   ' + stops[n][0], 600, 184 + j * 48, 330)
  })
  ctx.fillStyle = '#a1ccda'
  ctx.font = '19px system-ui'
  ctx.fillText('D   Depot      P   Packstation', 600, 706)
  ctx.fillText('●   Standort     ━   Route', 600, 735)
}
export function drawMap(ctx, s, full = false) {
  if (full) return atlas(ctx, s)
  let w = ctx.canvas.width,
    h = ctx.canvas.height,
    v = s.v,
    n = destination(s),
    goal = sites[n],
    route = path(s, goal)
  let k = full ? Math.min(w / 380, h / 572) : s.v.zoom ? 8 : 3.3
  ctx.fillStyle = '#15394a'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h * (full ? 0.52 : 0.6))
  if (!full) ctx.rotate(v.a)
  ctx.scale(k, k)
  ctx.translate(full ? -20 : -v.x, full ? 252 : -v.z)
  ctx.lineCap = 'square'
  for (let { a, b, width, length } of links) {
    if (Math.abs(a.x - v.x) > length + w / k || Math.abs(a.z - v.z) > length + w / k) continue
    ctx.strokeStyle = '#4e7281'
    ctx.lineWidth = width * 0.66
    ctx.beginPath()
    ctx.moveTo(a.x, a.z)
    ctx.lineTo(b.x, b.z)
    ctx.stroke()
  }
  ctx.fillStyle = '#638d78'
  for (let x of [-27, 27, 81]) for (let z of [-57, -119]) ctx.fillRect(x - 14, z - 17, 28, 34)
  ctx.strokeStyle = '#ffcb32'
  ctx.lineWidth = full ? 4 : 8 / k
  ctx.beginPath()
  ctx.moveTo(v.x, v.z)
  let dist = 0,
    x = v.x,
    z = v.z
  for (let [a, b] of route) {
    ctx.lineTo(a, b)
    dist += Math.hypot(x - a, z - b)
    x = a
    z = b
  }
  ctx.stroke()
  if (s.detour) {
    ctx.fillStyle = '#ff6352'
    ctx.fillRect(-6, works.z - 2, 12, 4)
  }
  for (let [i, [a, b]] of sites.entries()) {
    if (i > 8 && i !== n && !s.parcels.some((p) => p.n === i)) continue
    if (Math.hypot(a - v.x, b - v.z) * k > w) continue
    ctx.fillStyle = n === i ? '#ffcb32' : 'white'
    ctx.beginPath()
    ctx.arc(a, b, full ? 2.1 : 9 / k, 0, 7)
    ctx.fill()
  }
  ctx.translate(v.x, v.z)
  ctx.rotate(-v.a)
  ctx.scale(1 / k, 1 / k)
  ctx.fillStyle = '#51e4f8'
  ctx.strokeStyle = '#102039'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(0, -16)
  ctx.lineTo(13, 13)
  ctx.lineTo(0, 7)
  ctx.lineTo(-13, 13)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
  if (!full) {
    ctx.fillStyle = '#102334'
    ctx.fillRect(0, h - 54, w, 54)
    ctx.fillStyle = 'white'
    ctx.font = 'bold 29px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      stops[n][0] + ' · ' + Math.round(dist) + ' m · ' + clock(s.time + travelMinutes(s, dist)),
      w / 2,
      h - 17,
      w - 20,
    )
  }
}
export function navigatorPanel(s, panel, play, save) {
  let n = destination(s)
  panel(
    'nav',
    'Navigation · ' + stops[n][0],
    '<canvas id="atlas" width="960" height="760" style="width:100%;max-height:60vh;object-fit:contain"></canvas><div class="buttons"><button id="leave" class="primary">Zurück</button><button id="route">Neu berechnen</button><button id="zoom">Zoom</button><button id="visits">Stopps</button></div><div id="order"></div>',
  )
  let el = (id) => document.getElementById(id),
    draw = () => drawMap(el('atlas').getContext('2d'), s, true)
  draw()
  el('leave').onclick = play
  el('zoom').onclick = () => {
    s.v.zoom = !s.v.zoom
    save(s)
    play()
  }
  el('route').onclick = () => {
    draw()
    el('order').textContent = 'Route aktualisiert · ' + path(s, sites[n]).length + ' Wegpunkte'
  }
  el('visits').onclick = () => {
    let list = el('order')
    list.replaceChildren()
    for (let i of new Set([...s.parcels.map((p) => p.n), 8, 0])) {
      let b = document.createElement('button')
      b.textContent = stops[i][0]
      list.append(b)
      b.onclick = () => {
        draw()
        let c = el('atlas').getContext('2d')
        atlas(c, s, i)
        el('atlas').scrollIntoView()
      }
    }
    list.scrollIntoView({ block: 'end' })
  }
}
function travelMinutes(s, metres) {
  return (metres / 6) * (s.mode === 'Echtzeit' ? 1 / 60 : 0.25)
}
export function leg(s, a, b) {
  if (a === b) return 0
  let [x, z] = sites[a],
    d = 0
  for (let [X, Z] of path({ detour: s.detour, v: { x, z } }, sites[b])) {
    d += Math.hypot(X - x, Z - z)
    x = X
    z = Z
  }
  return d
}
// Optimize the directed route including the return via lockers when required.
// Stops at one address stay together. The original order within a stop is stable.
export function suggest(s) {
  const ids = [...new Set(s.parcels.map((p) => p.n))]
  const mustVisit = ids.some((i) => i === 5 || i === 7)
  const first = new Set(s.parcels.filter((p) => p.type === 'Express').map((p) => p.n))
  const cache = new Map(),
    lengths = new Map()
  function length(a, b) {
    const k = a * 100 + b
    if (!lengths.has(k)) lengths.set(k, leg(s, a, b))
    return lengths.get(k)
  }
  function choose(here, left) {
    if (!left.length) return { cost: mustVisit ? length(here, 8) + length(8, 0) : length(here, 0), order: [] }
    const key = here + '|' + left.join(',')
    if (cache.has(key)) return cache.get(key)
    let best = { cost: Infinity }
    const priority = left.some((i) => first.has(i))
    for (let n of left) {
      if (priority && !first.has(n)) continue
      const rest = choose(
          n,
          left.filter((i) => i !== n),
        ),
        cost = length(here, n) + rest.cost
      if (cost < best.cost) best = { cost, order: [n, ...rest.order] }
    }
    cache.set(key, best)
    return best
  }
  if (ids.length > 10) {
    let order = [],
      here = 0
    while (ids.length) {
      ids.sort((a, b) => Number(first.has(b)) - Number(first.has(a)) || length(here, a) - length(here, b))
      here = ids.shift()
      order.push(...s.parcels.filter((p) => p.n === here))
    }
    return order
  }
  const result = choose(0, ids)
  return result.order.flatMap((i) => s.parcels.filter((p) => p.n === i))
}
export function plan(s) {
  let here = 0,
    time = s.time,
    distance = 0
  const estimates = s.parcels.map((p) => {
    const m = leg(s, here, p.n)
    distance += m
    time += travelMinutes(s, m)
    const eta =
      clock(time) + (p.type === 'Express' ? (time >= 721 ? ' · Frist gefährdet' : ' · bis 12 Uhr') : '')
    time += s.mode === 'Echtzeit' ? 0.5 : 7.5
    here = p.n
    return eta
  })
  if (s.parcels.some((p) => [5, 7].includes(p.n))) {
    distance += leg(s, here, 8)
    here = 8
  }
  time += travelMinutes(s, leg(s, here, 0))
  return { estimates, end: clock(time), metres: Math.round(distance + leg(s, here, 0)) }
}
