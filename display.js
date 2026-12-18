import { approach } from './footway.js'
import { cockpit, focus, caption, frameFocus } from './cockpit.js'
import * as T from './three.js'
import { sun, scene, cam, update, light, detail, aimLabel } from './world.js'
import { current, pending, hand, addr, stops } from './tour.js'
import { clock, label } from './scanner.js'
import { pretty } from './input.js'
export const $ = (id) => document.getElementById(id)
const canvas = $('view')
let renderer
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true })
} catch {
  $('menu').innerHTML =
    '<article><h2>WebGL 2 fehlt</h2>Bitte Hardwarebeschleunigung aktivieren und einen aktuellen Browser verwenden.</article>'
  throw Error('WebGL 2 fehlt')
}
export function resize(cfg) {
  detail(cfg.low)
  renderer.shadowMap.enabled = sun.castShadow = !!cfg.shadows
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.userDataLow = cfg.low
  renderer.setPixelRatio(cfg.low ? 0.6 : Math.min(devicePixelRatio, 1.5))
  renderer.setSize(innerWidth, innerHeight)
  cam.aspect = innerWidth / innerHeight
  cam.userData.bob = Math.max(0, Math.min(1, Number(cfg.bob) || 0))
  cam.fov = cfg.fov
  cam.updateProjectionMatrix()
}
export function render(s, dt, home, sign) {
  update(s, dt, home, sign)
  let v = s.v
  light.visible = !!v.light
  if (!s.commute) cockpit(renderer, s, dt)
  renderer.shadowMap.needsUpdate = !!sun.castShadow
  renderer.render(scene, cam)
}
function html(id, str) {
  let el = $(id)
  if (el.raw !== str) {
    el.innerHTML = str
    el.raw = str
  }
}
export function hud(s, a, ready, sign, cfg, fps) {
  if (fps > 0) {
    if (fps < 26) renderer.adaptive = true
    if (fps > 44) renderer.adaptive = false
  }
  let p = current(s) || pending(s),
    h = hand(s),
    v = s.v,
    dr = s.driving
  html(
    'status',
    '<b>' +
      clock(s.time) +
      '</b>　Tag ' +
      s.day +
      '　·　' +
      s.parcels.filter((e) => e.stage === 'fertig').length +
      ' / ' +
      s.parcels.length +
      (cfg.fps ? '　' + fps + ' FPS' : '') +
      (s.stamina < 99 ? '<br>Sprint ' + Math.round(s.stamina) + ' %' : ''),
  )
  html(
    'target',
    s.commute
      ? '<small>Heimfahrt · ' + Math.round(Math.abs(v.s) * 3.6) + ' km/h</small><br>Kastanienring 2'
      : s.flat
        ? '<small>Feierabend</small><br>Zu Hause'
        : s.inside
          ? s.inside >= 45
            ? '<small>Sonnenallee</small><br>Empfang'
            : '<small>Kastanienring</small><br>' + (s.floor ? s.floor + '. OG' : 'Erdgeschoss')
          : '<small>' +
            (s.phase < 5
              ? 'Depot Nord'
              : pending(s) && !current(s)
                ? 'Packstation 01'
                : p
                  ? 'Zustellung'
                  : 'Rückfahrt') +
            '</small><br>' +
            (p ? addr(p) + ' · ' + p.type : 'Depot Nord'),
  )
  $('iceView').hidden = !(s.frost && dr && !s.commute)
  const beam = s.scanner && h && !sign && a.text.startsWith('Barcode') && aimLabel(s)
  $('laser').hidden = !beam
  if (beam)
    Object.assign($('laser').style, {
      left: beam.x + '%',
      top: beam.y + '%',
      width: beam.width + '%',
      transform: 'translate(-50%,-50%)',
    })
  html(
    'device',
    s.scanner || sign
      ? '<small>' +
          (s.offlineUntil ? 'Offline · ' + s.proof.filter((e) => !e.synced).length : 'Post') +
          ' • ' +
          clock(s.time) +
          '　' +
          Math.round(s.battery) +
          ' %</small><br>' +
          (p
            ? '<strong>' +
              addr(h || p) +
              '</strong><br>' +
              label(h || p) +
              '<hr>' +
              stops[(h || p).n][1] +
              '<br>' +
              (sign
                ? '<svg viewBox="0 0 200 80"><path d="M5 52 Q65 -22 43 50 T77 25 Q55 95 92 42 T115 50 L133 37 Q132 58 154 42 T190 41 M20 66 L183 55" stroke="#154185" stroke-width="3" fill="none"/></svg>'
                : p.scanned
                  ? '✓ Erfasst'
                  : 'Barcode bereit')
            : 'Tour abgeschlossen')
      : '',
  )
  $('dot').hidden = !!dr && !document.pointerLockElement
  const k = dr && !s.commute ? focus() : null
  frameFocus(k)
  html(
    'prompt',
    sign
      ? 'Unterschrift …'
      : k
        ? '<kbd>Klick</kbd> ' + caption(v, k)
        : (a.key && ready ? '<kbd>' + pretty(a.key) + '</kbd> ' : '') + a.text,
  )
  if (dr || !cfg.guides || s.mode === 'Hardcore' || sign) {
    html('marker', '')
    return
  }
  let { x, z, d } = approach(s, a.pos),
    pt = new T.Vector3(x, 1.28, z).project(cam)
  let dx = x - cam.position.x,
    dz = z - cam.position.z,
    r = Math.hypot(dx, dz),
    side = dx * Math.cos(cam.rotation.y) - dz * Math.sin(cam.rotation.y)
  let behind = pt.z > 1 || pt.z < -1,
    el = $('marker')
  el.style.left = (behind ? (side > 0 ? 93 : 7) : Math.max(7, Math.min(93, 50 + pt.x * 50))) + '%'
  el.style.top = (behind ? 49 : Math.max(19, Math.min(71, 50 - pt.y * 50 + (r < 6 ? 10 : 0)))) + '%'
  html(
    'marker',
    ready && !dr
      ? ''
      : (behind || Math.abs(pt.x) > 1 ? (side > 0 ? '▶ ' : '◀ ') : '◆ ') + Math.round(d) + ' m',
  )
}
