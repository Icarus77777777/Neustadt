import { clock } from './scanner.js'
import { links, sites, works, path } from './streets.js'
import { current, pending, stops } from './tour.js'
export function destination(s) {
  return current(s)?.n ?? (pending(s) ? 8 : 0)
}
export function drawMap(ctx, s, full = false) {
  let w = ctx.canvas.width,
    h = ctx.canvas.height,
    v = s.v,
    n = destination(s),
    goal = sites[n],
    route = path(s, goal)
  let k = full ? Math.min(w / 224, h / 196) : s.v.zoom ? 8 : 3.3
  ctx.fillStyle = '#15394a'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h * (full ? 0.52 : 0.6))
  if (!full) ctx.rotate(v.a)
  ctx.scale(k, k)
  ctx.translate(full ? -20 : -v.x, full ? 72 : -v.z)
  ctx.lineCap = 'square'
  for (let { a, b, width } of links) {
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
    ctx.fillStyle = n === i ? '#ffcb32' : 'white'
    ctx.beginPath()
    ctx.arc(a, b, full ? 2.1 : 9 / k, 0, 7)
    ctx.fill()
    if (full) {
      ctx.font = 'bold 4.5px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(stops[i][0], a + 4, b - 3, 33)
      if (i !== 2) {
        ctx.font = '3.5px sans-serif'
        ctx.fillStyle = '#d3ecf2'
        ctx.fillText(stops[i][2], a + 4, b + 1, 33)
      }
    }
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
        c.strokeStyle = '#ff8267'
        c.lineWidth = 4
        c.beginPath()
        c.arc(480 + ((sites[i][0] - 20) * 760) / 196, 395.2 + ((sites[i][1] + 72) * 760) / 196, 22, 0, 7)
        c.stroke()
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
    const k = a * 10 + b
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
  return { estimates, metres: Math.round(distance + leg(s, here, 0)) }
}
