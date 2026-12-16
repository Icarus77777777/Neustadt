import { approach } from './footway.js'
import { aim, focus } from './cockpit.js'
import { navigatorPanel, plan, suggest } from './navigation.js'
let horn = false,
  hornUntil = 0
import { sites } from './streets.js'
import { shift, hand, current, pending, move, stops, addr, book } from './tour.js'
import { ambience } from './weather.js'
import { load, save, photo, warn, archive, restore } from './storage.js'
import { clock, tone } from './scanner.js'
import { keys, bind, names, install, clear, pretty } from './input.js'
import { drive, local, inside, blocked, fleet, spec, anchor } from './vehicle.js'
import { free, cam, height, aimLabel, pushCage } from './world.js'
import { render, resize, hud, $ } from './display.js'
import { task } from './actions.js'
const menu = $('menu'),
  canvas = $('view')
let s = shift(),
  page = 'home',
  waiting = '',
  toast,
  signing = null,
  busy = false,
  acc = 0,
  fps = 0,
  last = performance.now(),
  frames = 0,
  stamp = last,
  autosave = 0
let cfg = { fov: 72, sens: 2, bob: 0, volume: 0.55, guides: true, low: false, fps: false }
try {
  Object.assign(cfg, JSON.parse(localStorage.getItem('NS-settings')))
  Object.assign(bind, cfg.keys)
} catch {
  warn()
}
function settings() {
  window.volume = cfg.volume
  document.body.classList.toggle('contrast', !!cfg.contrast)
  document.body.classList.toggle('large', !!cfg.large)
  resize(cfg)
  try {
    localStorage.setItem('NS-settings', JSON.stringify({ ...cfg, keys: bind }))
  } catch {
    warn()
  }
}
let redraw = true
settings()
window.onresize = () => {
  resize(cfg)
  redraw = true
}
const live = () => !page
function msg(t) {
  $('toast').textContent = t
  clearTimeout(toast)
  toast = setTimeout(() => ($('toast').textContent = ''), 2900)
}
function panel(name, title, content) {
  horn = false
  page = name
  clear()
  if (document.pointerLockElement) document.exitPointerLock?.()
  menu.hidden = false
  menu.className = ''
  $('hud').hidden = true
  menu.innerHTML =
    '<article><small>Neustadt　/　' + s.mode + '</small><h2>' + title + '</h2>' + content + '</article>'
}
const btn = (id, t, c = '') => '<button class="' + c + '" id="' + id + '">' + t + '</button>'
const on = (id, fn) => ($(id).onclick = fn)
const modes = [
  'Karriere',
  'Neustadt 01',
  'Zufallstour',
  'Nachtschicht',
  'Hardcore',
  'Echtzeit',
  'Regentag',
  'Technikausfall',
  'Erster Schneetag',
  'Express-Challenge',
]
function home(mode = 'Karriere') {
  s = shift()
  page = 'home'
  redraw = true
  menu.hidden = false
  menu.className = 'home'
  $('hud').hidden = true
  let old = load(mode)
  menu.innerHTML =
    '<header><div class="tag">Paketzusteller-Simulator</div><div class="brand">Neustadt</div><p>Deine Tour. Dein Feierabend.</p><select aria-label="Spielmodus" id="mode">' +
    modes.map((m) => '<option ' + (m === mode ? 'selected' : '') + '>' + m + '</option>').join('') +
    '</select>' +
    (old ? btn('resume', 'Fortsetzen · Tag ' + old.day, 'primary') : '') +
    btn('new', 'Neue Schicht', old ? 'ghost' : 'primary') +
    btn('options', 'Steuerung & Optionen', 'ghost') +
    btn('import', 'Sicherung laden', 'ghost') +
    '</header><footer>Maus & Tastatur　 /　 Lokal gespeichert</footer>'
  $('mode').onchange = (e) => home(e.target.value)
  if (old) on('resume', () => start(old))
  on('new', () => {
    if (!old || confirm('Bisherigen Stand in ' + mode + ' ersetzen?')) start(shift(mode))
  })
  on('import', () => {
    let file = document.createElement('input')
    file.type = 'file'
    file.accept = '.json'
    file.onchange = async () => {
      try {
        let state = await restore(file.files[0], modes)
        if (state) start(state)
      } catch {
        alert('Sicherung ungültig oder Speicher nicht verfügbar.')
      }
    }
    file.click()
  })
  on('options', () => options(() => home(mode)))
}
function start(data) {
  if (!data.city) {
    try {
      localStorage.setItem('NS1:' + data.mode + '.vorStadt', JSON.stringify(data))
    } catch {
      warn()
      return
    }
    let t = data.phase === 5 ? (current(data)?.n ?? (pending(data) ? 8 : 0)) : 0
    let [x, z] = sites[t]
    Object.assign(data.v, { x, z, a: 0, park: true })
    Object.assign(data, {
      city: 2,
      gate: data.phase >= 4,
      x: t ? x - 2 : -12,
      z: t ? z + 4 : 5,
      a: t ? 0 : Math.PI,
    })
    for (let p of data.parcels) {
      if (p.loc === 'Boden') {
        p.x = data.x + 0.65
        p.z = data.z
      }
      if (p.loc === 'Carport') {
        p.x = 11.94
        p.z = sites[2][1] + 4
      }
    }
  }
  s = data
  s.v.s = 0
  s.v.reverse = false
  if (s.phase === 6) return bill()
  save(s)
  play()
}
function play() {
  page = ''
  menu.hidden = true
  $('hud').hidden = false
  clear()
  last = performance.now()
  try {
    window.sound ??= new AudioContext()
    window.sound.resume().catch(() => {})
  } catch {}
  if (cfg.freeMouse) return
  try {
    canvas.requestPointerLock()?.catch(() => msg('Zum Umsehen Maus ziehen'))
  } catch {
    msg('Zum Umsehen Maus ziehen')
  }
}
function pause(blur = false) {
  if (page) {
    if (!blur && ['pause', 'tablet', 'nav'].includes(page) && !waiting) play()
    return
  }
  clear()
  horn = false
  save(s)
  panel(
    'pause',
    'Pause',
    btn('continue', 'Weiterspielen', 'primary') +
      ' <div class="buttons">' +
      btn('config', 'Optionen') +
      btn('reset', 'Bergung') +
      btn('export', 'Stand exportieren') +
      btn('home', 'Hauptmenü') +
      '</div>',
  )
  on('continue', play)
  on('home', () => {
    signing = null
    home(s.mode)
  })
  on('config', () =>
    options(() => {
      page = ''
      pause(true)
    }),
  )
  on('export', async () => {
    let data
    try {
      data = await archive(s)
    } catch {
      warn()
      return
    }
    let a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([data]))
    a.download = 'Neustadt-Tag-' + s.day + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  })
  on('reset', () => {
    let v = s.v
    Object.assign(v, {
      x: 0,
      z: 0,
      s: 0,
      a: 0,
      motor: false,
      park: true,
      belt: false,
      fuel: Math.max(v.fuel, 15),
    })
    s.x = s.phase < 4 ? -13 : -1.9
    s.z = s.gate ? 4 : 1
    s.v.reverse = s.v.camera = false
    for (const p of s.parcels)
      if (p.loc === 'Boden') {
        p.x = -1.38
        p.z = s.gate ? 4.7 : 1.75
      }
    s.driving = false
    s.pitch = s.a = 0
    save(s)
    play()
  })
}
function options(back) {
  panel(
    'options',
    'Steuerung & Optionen',
    btn('back', 'Zurück', 'primary') +
      [
        ['fov', 'Sichtfeld', 52, 95, 1],
        ['sens', 'Mausempfindlichkeit', 0.5, 5, 0.1],
        ['bob', 'Kopfbewegung beim Gehen', 0, 1, 0.05],
        ['volume', 'Lautstärke', 0, 1, 0.05],
        ['freeMouse', 'Freier Mauszeiger · Rechtsziehen zum Umsehen'],
        ['guides', 'Zielmarkierungen'],
        ['contrast', 'Hoher Kontrast'],
        ['large', 'Große Scanneranzeige'],
        ['low', 'Reduzierte Auflösung'],
        ['fps', 'FPS anzeigen'],
      ]
        .map(
          ([k, t, min, max, step]) =>
            '<label>' +
            t +
            '<input id="' +
            k +
            '" ' +
            (step
              ? 'type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + cfg[k] + '"'
              : 'type="checkbox" ' + (cfg[k] ? 'checked' : '')) +
            '></label>',
        )
        .join('') +
      '<p>Linksklick am Schalter oder zum Scannen. Für Gurt und Handbremse rechts nach unten schauen. Spiegel an der Fahrertür mit L oder R wählen und mit − oder + verstellen. Bei freiem Zeiger mit rechts ziehen. Esc pausiert.</p>' +
      Object.entries(names)
        .map(([k, t]) => '<label>' + t + btn(k, pretty(k)) + '</label>')
        .join(''),
  )
  on('back', () => {
    waiting = ''
    back()
  })
  menu.querySelectorAll('input').forEach(
    (el) =>
      (el.oninput = () => {
        cfg[el.id] = el.type === 'range' ? +el.value : el.checked
        settings()
      }),
  )
  for (let k in names)
    on(k, () => {
      waiting = k
      $(k).textContent = 'Taste drücken …'
    })
}
function remap(code) {
  if (!waiting) return false
  let other = Object.keys(names).find((k) => (bind[k] || k) === code)
  if (code !== 'Escape') {
    if (other) bind[other] = bind[waiting] || waiting
    bind[waiting] = code
    settings()
  }
  for (let k in names) $(k).textContent = pretty(k)
  waiting = ''
  return true
}
function bill() {
  save(s)
  panel(
    'bill',
    'Feierabend · Tag ' + s.day,
    s.bill.map(([t, m]) => '<div class="row">' + t + '<b>' + m + ' €</b></div>').join('') +
      '<p>Nachnahme abgegeben　' +
      s.charges +
      ' €<br>Kontostand　' +
      s.money +
      ' €　 /　 ' +
      s.xp +
      ' EP</p><div class="buttons">' +
      btn('next', 'Nächster Arbeitstag', 'primary') +
      btn('home', 'Hauptmenü') +
      '</div>',
  )
  on('next', () => start(shift(s.mode, s)))
  on('home', () => home(s.mode))
}
function tablet() {
  let edit = s.phase === 4
  const preview = edit ? plan(s) : null
  const assignable = edit && !s.rack.length && !hand(s) && !s.doors
  const choose = assignable
    ? '<label>Fahrzeug an Tor 02 <select id="vanChoice">' +
      Object.entries(fleet)
        .map(
          ([id, f]) =>
            '<option value="' +
            id +
            '" ' +
            (f === spec(s.v) ? 'selected' : '') +
            '>' +
            f.name +
            ' · ' +
            f.capacity +
            ' kg</option>',
        )
        .join('') +
      '</select></label>'
    : '<p>' +
      spec(s.v).name +
      ' · ' +
      Math.floor(s.v.fuel) +
      ' % ' +
      (s.v.kind === 'electric' ? 'Akku' : 'Tank') +
      '</p>'
  panel(
    'tablet',
    'Tour · ' + clock(s.time),
    btn('continue', 'Zurück', 'primary') +
      '<p>' +
      s.date +
      '　·　' +
      (s.rain ? 'Regen' : s.ice ? 'Glätte' : 'Trocken') +
      '　·　' +
      s.parcels.reduce((t, p) => t + p.kg, 0) +
      ' kg / ' +
      spec(s.v).capacity +
      ' kg</p>' +
      choose +
      '<p>' +
      (edit
        ? 'Rundfahrt ca. ' +
          preview.metres +
          ' m · geschätzte Ankunft ab jetzt. Express zuerst. Letztes Paket zuerst laden.<div class="buttons">' +
          btn('optimize', 'Route vorschlagen') +
          btn('district', 'Nach Bezirk sortieren') +
          '</div>'
        : 'Tour und Zustellnachweise') +
      '</p>' +
      s.parcels
        .map(
          (p, i) =>
            '<div class="row"><span>' +
            addr(p) +
            '　' +
            p.type +
            '<br><small>' +
            p.id +
            ' · ' +
            p.kg +
            ' kg · ' +
            p.loc +
            (edit ? '<br>ca. ' + preview.estimates[i] : '') +
            '</small></span>' +
            (edit
              ? (i ? btn('up' + i, '↑') : '') +
                (p.loc === 'Band' ? btn('pick' + i, s.selected === p.id ? '✓' : 'Wählen') : '')
              : '') +
            '</div>',
        )
        .join('') +
      (edit && s.rack.length && !hand(s) ? btn('unload', 'Oberstes Paket zurücklegen') : '') +
      '<p>' +
      s.proof
        .map((e) => clock(e.time) + ' · ' + e.id + ' · ' + e.kind + (e.photo ? btn('pic', 'Foto') : ''))
        .join('<br>') +
      '</p><div id="picture"></div><label>Notiz zum aktuellen Ziel<input id="note"></label>' +
      (s.mode === 'Neustadt 01'
        ? '<label>Erste zwei Fächer belegt<input id="full" type="checkbox" ' +
          (s.full ? 'checked' : '') +
          '></label>'
        : ''),
  )
  if (assignable)
    $('vanChoice').onchange = (e) => {
      s.v.kind = e.target.value
      save(s)
      tablet()
    }
  if (edit) {
    const reorder = (items) => {
      s.parcels = items
      s.selected = null
      s.correcting = false
      save(s)
      tablet()
    }
    on('optimize', () => reorder(suggest(s)))
    on('district', () =>
      reorder([...s.parcels].sort((a, b) => stops[a.n][2].localeCompare(stops[b.n][2], 'de'))),
    )
    for (const [i, row] of [...menu.querySelectorAll('.row')].entries()) {
      row.tabIndex = 0
      row.draggable = true
      row.title = 'Ziehen oder mit Alt und ↑/↓ verschieben'
      row.ondragstart = (e) => e.dataTransfer.setData('text/plain', String(i))
      row.ondragover = (e) => e.preventDefault()
      row.ondrop = (e) => {
        e.preventDefault()
        let from = Number(e.dataTransfer.getData('text/plain'))
        if (Number.isInteger(from) && s.parcels[from]) {
          let items = [...s.parcels]
          items.splice(i, 0, ...items.splice(from, 1))
          reorder(items)
        }
      }
      row.onkeydown = (e) => {
        if (!e.altKey || !['ArrowUp', 'ArrowDown'].includes(e.code)) return
        e.preventDefault()
        const j = i + (e.code === 'ArrowUp' ? -1 : 1)
        if (!s.parcels[j]) return
        let items = [...s.parcels]
        items.splice(j, 0, ...items.splice(i, 1))
        reorder(items)
        menu.querySelectorAll('.row')[j].focus()
      }
    }
  }
  let n = current(s)?.n || 0
  $('note').value = s.notes[n] || ''
  $('note').oninput = (e) => {
    s.notes[n] = e.target.value
    save(s)
  }
  if ($('full') && edit) {
    let button = document.createElement('button')
    button.textContent = s.detour ? 'Baustelle entfernen' : 'Umleitung einrichten'
    button.onclick = () => {
      s.detour = !s.detour
      save(s)
      tablet()
    }
    menu.querySelector('article').append(button)
  }
  if ($('full'))
    $('full').onchange = (e) => {
      s.full = e.target.checked
      save(s)
    }
  if ($('pic'))
    on('pic', async () => {
      try {
        let img = new Image()
        img.width = 320
        img.src = await photo(s.proof.find((e) => e.photo).photo)
        $('picture').replaceChildren(img)
      } catch {
        warn()
      }
    })
  on('continue', play)
  s.parcels.forEach((p, i) => {
    if ($('up' + i))
      on('up' + i, () => {
        s.parcels.splice(i - 1, 2, p, s.parcels[i - 1])
        save(s)
        tablet()
      })
    if ($('pick' + i))
      on('pick' + i, () => {
        s.selected = p.id
        save(s)
        play()
      })
  })
  if ($('unload'))
    on('unload', () => {
      s.unload = true
      play()
    })
}
function exit() {
  let v = s.v
  if (Math.abs(v.s) > 0.04) return msg('Erst anhalten')
  for (let x of [-1.76, 1.76, 2.1, -2.1])
    for (let z of [-1.1, 0, 2.5]) {
      let [a, b] = anchor(v, x, z)
      if (free(s, a, b)) {
        Object.assign(s, { driving: false, x: a, z: b, a: v.a + Math.PI, pitch: -0.12 })
        Object.assign(v, { s: 0, park: true, belt: false, motor: false, reverse: false, camera: false })
        return
      }
    }
  msg('Kein Platz · anders parken oder Bergung')
}
async function snap(p) {
  if (busy) return
  let pt = cam.getWorldDirection(cam.position.clone()),
    dx = p.x - s.x,
    dz = p.z - s.z
  if (dx * pt.x + dz * pt.z < 0.24 || s.pitch > -0.18)
    return msg('Mit X auf den Karton schauen und etwas zurücktreten')
  let point = cam.position.clone().set(p.x, 0.22, p.z).project(cam)
  if (Math.abs(point.x) > 0.75 || Math.abs(point.y) > 0.75 || point.z >= 1)
    return msg('Karton ins Bild nehmen · X')
  busy = true
  let id = crypto.randomUUID?.() || String(Date.now()),
    state = s
  try {
    await photo(id, canvas.toDataURL('image/jpeg', 0.72))
    if (s === state) {
      book(s, p, 'Carport', 'Ablagefoto', 'fertig', { photo: id })
      s.scanner = false
      save(s)
      tone()
    }
  } catch {
    warn()
  } finally {
    busy = false
  }
}
const api = {
  bill,
  exit,
  snap,
  msg,
  sign: (fn) => {
    signing = { fn, t: 0 }
  },
}
function ready(a) {
  if (s.driving || a.r === Infinity) return true
  let [x, z] = a.pos,
    dx = x - s.x,
    dz = z - s.z,
    r = Math.hypot(dx, dz)
  if (r > a.r || (r > 0.72 && -dx * Math.sin(s.a) - dz * Math.cos(s.a) < 0.08 * r)) return false
  for (let i = 1; i < 8; i++) {
    let k = i / 9
    if (!s.gate && Math.abs(s.z + k * dz - 3) < 0.24 && Math.abs(s.x + k * dx) < 2.78 && s.z < 3 && z > 3)
      return false
    if (inside(s.v, s.x + k * dx, s.z + k * dz, 1, 2.46) && !inside(s.v, s.x, s.z, 1.2, 2.58)) return false
  }
  return true
}
function look(dx, dy) {
  if (!signing) {
    s.a -= dx * cfg.sens * 0.001
    s.pitch = Math.max(-1.35, Math.min(1.31, s.pitch - dy * cfg.sens * 0.001))
  }
}
function press(k) {
  if (signing || busy) return
  let v = s.v,
    a = task(s, api),
    h = hand(s)
  if (k === 'Tab') {
    tablet()
    keys.Tab = true
    return
  }
  if (k === 'KeyX') {
    let [x, z] = a.pos
    if (!s.driving && !ready(a) && cfg.guides && s.mode !== 'Hardcore') ({ x, z } = approach(s, a.pos))
    if (current(s)?.stage === 'Foto') {
      x = current(s).x
      z = current(s).z
    }
    s.a = s.driving ? 0 : Math.atan2(s.x - x, s.z - z)
    s.pitch = s.driving
      ? -0.18
      : Math.atan2(
          (current(s)?.stage === 'Foto' ? -0.0 : 1.32) - 1.68 - height(s.x, s.z) + height(x, z),
          Math.max(0.5, Math.hypot(x - s.x, z - s.z)),
        )
  } else if (s.driving) {
    if (k === 'KeyF' || k === 'KeyT') {
      horn = false
      exit()
    }
    if (k === 'Click') k = focus()
    if (k === 'KeyN') {
      if (v.s) return msg('Für die Karte anhalten')
      horn = false
      return navigatorPanel(s, panel, play, save)
    }
    if (k === 'KeyI') {
      if (v.motor && v.s) return msg('Erst anhalten')
      v.motor = !v.motor
      tone(v.motor ? 330 : 155)
    }
    if (k === 'KeyR') {
      if (v.s) return msg('Vor dem Schalten anhalten')
      v.reverse = !v.reverse
      v.camera = false
    }
    if (k === 'KeyJ') v.hazard = !v.hazard
    if (k === 'KeyK') v.cabin = !v.cabin
    if (k === 'KeyY') v.visor = !v.visor
    if (k === 'Left' || k === 'Right') v.side = +(k === 'Right')
    if (k === 'Plus' || k === 'Minus') {
      let i = v.side || 0,
        key = 'mirror' + i
      v[key] = Math.max(-0.8, Math.min(0.8, (v[key] ?? (i ? 0.18 : -0.18)) + (k === 'Plus' ? 0.13 : -0.13)))
      msg('Spiegel ' + (i ? 'rechts' : 'links') + ' · ' + Math.round(v[key] * 57.3) + '°')
    }

    if (k === 'KeyU') v.belt = !v.belt
    if (k === 'KeyB') v.park = !v.park
    if (k === 'KeyS' && v.s === 0) v.reverse = true
    if (k === 'KeyW') {
      v.reverse = false
      v.camera = false
    }
    if (k === 'KeyM') v.camera = !v.camera
    if (k === 'KeyV') {
      v.wipe = !v.wipe
      tone(255, 0.16)
    }
    if (k === 'KeyL') v.light = !v.light
    if (k === 'KeyQ' || k === 'KeyE') {
      let i = k === 'KeyQ' ? 1 : 2
      v.ind = v.ind === i ? 0 : i
    }
    if (k === 'KeyH') {
      horn = !keys.KeyH
      tone(290, 0.12)
      hornUntil = performance.now() + 85
    }
    if ((k === 'KeyW' || k === 'KeyS') && blocked(s)) msg(blocked(s))
  } else if (k === 'ShiftLeft' && s.phase >= 2) s.scanner = !s.scanner
  else if (k === 'KeyC') s.crouch = !s.crouch
  else if (k === 'KeyZ') {
    if (!near([-3.3, -2.36], 2.2) || Math.hypot(v.x, v.z) > 3 || v.motor)
      return msg('Zum Energiepunkt links an Tor 02 gehen und den Wagen dort abstellen')
    const used = 100 - v.fuel
    if (used < 0.01) return msg('Energievorrat ist voll')
    v.fuel = 100
    tone(v.kind === 'electric' ? 880 : 355)
    msg(v.kind === 'electric' ? 'Akku voll geladen' : 'Vollgetankt')
  } else if (k === 'KeyP' && s.phase >= 2) {
    if (near(anchor(v, 0, -1), 3)) {
      s.battery = 100
      msg('Scanner geladen')
    } else msg('Zum Laden ans Fahrerhaus gehen')
  } else if (k === 'KeyR' && h) s.turn = ((s.turn || 0) + Math.PI / 2) % (2 * Math.PI)
  else if (k === 'KeyG' && h) {
    let x = s.x - 0.8 * Math.sin(s.a),
      z = s.z - 0.8 * Math.cos(s.a)
    if (h !== (current(s) || pending(s)) && s.phase === 5 && near(anchor(v, 0, 3.15), 3)) {
      move(s, h, 'Regal')
      s.scanner = false
    } else if (free(s, x, z) && !inside(v, x, z)) {
      h.x = x
      h.z = z
      move(s, h, 'Boden')
    } else msg('Mehr freie Bodenfläche nötig')
  } else if (
    k === 'KeyO' &&
    current(s)?.stage === 'offen' &&
    current(s)?.loc === 'Regal' &&
    s.phase === 5 &&
    s.doors &&
    !s.secured &&
    !h &&
    near(anchor(v, 0, 3.15), 2.3)
  ) {
    let wrong = s.parcels.find((e) => e.loc === 'Regal' && e.n !== current(s)?.n)
    if (wrong) move(s, wrong, 'Hand')
    else msg('Kein Paket für eine andere Adresse im Regal')
  } else if (
    k === 'KeyT' &&
    !h &&
    s.phase === 5 &&
    near(anchor(v, -1.7, -1.13), 1.9) &&
    !s.doors &&
    (!s.rack.length || s.secured)
  ) {
    s.scanner = false
    s.driving = true
    s.a = 0
    s.pitch = -0.18
  } else if (k === a.key) {
    if (a.text.startsWith('Karte einwerfen') && !ready(a))
      return msg('Briefkasten von ' + addr(current(s)) + ' suchen')
    if (!ready(a)) return msg('Näher herangehen · ' + pretty('KeyX') + ' richtet den Blick aus')
    if (k === 'Click' && s.battery < 1) return msg('Am Fahrerhaus mit P laden')
    if (k === 'Click' && h && a.text.startsWith('Barcode') && aimLabel(s, true)?.id !== h.id) {
      tone(155)
      return msg('Barcode verdeckt · mit ' + pretty('KeyR') + ' zum Scanner drehen')
    }
    a.fn()
    if (k === 'Click') s.battery = Math.max(0, s.battery - 1)
    if (a.text !== 'Barcode prüfen') tone(k === 'Click' ? 920 : 440, 0.055)
  }
  save(s)
}
function near([x, z], r) {
  return Math.hypot(s.x - x, s.z - z) < r
}
install(canvas, {
  live,
  look,
  press,
  pause,
  remap,
  aim,
  driving: () => s.driving,
  release: () => (horn = false),
})
window.addEventListener('keydown', (e) => {
  if (page === 'tablet' && e.code === (bind.Tab || 'Tab') && !e.repeat && e.target.tagName !== 'INPUT') {
    e.preventDefault()
    if (!e.defaultPrevented || !keys.Tab) play()
  }
})
function step(dt) {
  if (s.driving && (horn || keys.KeyH) && performance.now() > hornUntil) {
    tone(290, 0.12)
    hornUntil = performance.now() + 85
  }
  ambience(s, dt)
  if (signing) {
    signing.t += dt
    if (signing.t > 1.5) {
      signing.fn()
      signing = null
      tone(1150)
      save(s)
    }
    return
  }
  s.wet = Math.max(0, Math.min(1, (s.wet || 0) + dt * (s.rain ? 0.18 : -0.18)))
  if (s.offlineUntil && s.time >= s.offlineUntil) {
    s.offlineUntil = 0
    for (let e of s.proof) e.synced = true
    save(s)
    msg('Scanner synchronisiert')
  }
  s.time += dt * (s.mode === 'Echtzeit' ? 1 / 60 : 0.25)
  let axis = (a, b) => +!!keys[a] - !!keys[b]
  look(axis('ArrowRight', 'ArrowLeft') * dt * 920, axis('ArrowDown', 'ArrowUp') * dt * 600)
  if (s.driving) drive(s, keys, dt)
  else {
    let x = axis('KeyD', 'KeyA'),
      z = axis('KeyS', 'KeyW'),
      sprint = keys.Space && s.stamina > 0 && (x || z)
    const oldX = s.x,
      oldZ = s.z
    s.stamina = Math.min(100, Math.max(0, s.stamina + dt * (sprint ? -12 : 6)))
    let speed = ((s.crouch ? 2 : sprint ? 6 : 4) * dt) / Math.max(1, Math.hypot(x, z)),
      [a, b] = local(s, x * speed, z * speed)
    if (free(s, a, s.z)) s.x = a
    if (free(s, s.x, b) || pushCage(s, b)) s.z = b
    s.moving = Math.hypot(s.x - oldX, s.z - oldZ) > 0.00001
  }
  autosave += dt
  if (autosave >= 2) {
    save(s)
    autosave = 0
  }
}
window.onpagehide = () => {
  window.sound?.close().catch(() => {})
  window.sound = null
  if (page !== 'home' && page !== 'options') save(s)
}
function frame(now) {
  requestAnimationFrame(frame)
  let dt = Math.min(0.1, Math.max(0, (now - last) / 1000))
  last = now
  if (page && (page !== 'home' || !redraw)) return
  redraw = false
  if (live()) {
    acc += dt
    while (acc >= 1 / 60) {
      step(1 / 60)
      acc -= 1 / 60
    }
    frames++
    if (now - stamp > 1000) {
      fps = Math.round((frames * 1000) / (now - stamp))
      stamp = now
      frames = 0
    }
  }
  render(s, dt, page === 'home', signing)
  if (live()) {
    let a = task(s, api)
    hud(s, a, ready(a), signing, cfg, fps)
  }
}
home()
requestAnimationFrame(frame)
