import { green, signalsAt } from './traffic.js'
import { events, rank, seasons, emptyShelf, shelfLimit } from './tour.js'
import { quarters } from './streets.js'
import { drawMap } from './navigation.js'
import { approach } from './footway.js'
import { aim, focus } from './cockpit.js'
import { navigatorPanel, plan, suggest } from './navigation.js'
let horn = false,
  hornUntil = 0
import { sites } from './streets.js'
import { shift, hand, current, pending, move, stops, addr, book } from './tour.js'
import { ambience } from './weather.js'
import { profile, slotKey, load, save, photo, warn, archive, restore } from './storage.js'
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
  menu.className = name === 'report' || title.startsWith('Handscanner') ? 'handheld' : ''
  $('hud').hidden = true
  menu.innerHTML =
    '<article><small>Neustadt　/　' + s.mode + '</small><h2>' + title + '</h2>' + content + '</article>'
}
const btn = (id, t, c = '') => '<button class="' + c + '" id="' + id + '">' + t + '</button>'
const on = (id, fn) => ($(id).onclick = fn)
const modes = [
  'Karriere',
  ...events,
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
    '<div style="display:flex;gap:6px;max-width:325px">' +
    btn('profiles', 'Profil ' + (1 + profile()), 'ghost') +
    btn('help', 'Spielhilfe', 'ghost') +
    '</div>' +
    '</header><footer>Maus & Tastatur　 /　 Lokal gespeichert</footer>'
  on('profiles', () => {
    panel(
      'profiles',
      'Profil wählen',
      [0, 1, 2]
        .map((n) => btn('profile' + n, 'Profil ' + (n + 1), n === profile() ? 'primary' : ''))
        .join('') +
        '<p>Jedes Profil hat eigene Touren und Sicherungen. Nach dem Öffnen des Spiels ist Profil 1 aktiv.</p>',
    )
    for (let n = 0; n < 3; n++)
      on('profile' + n, () => {
        profile(n)
        home(mode)
      })
  })
  on('help', () => {
    panel(
      'help',
      'Deine erste Tour',
      '<p>Starte in der Karriere mit einem Expresspaket. Für die neuen Straßen wähle Stammbezirk und zwei Stopps am Kastanienring.</p><p><b>WASD</b> gehen und fahren · <b>X</b> Ziel ansehen · <b>F</b> ausführen. Die Aktionszeile zeigt die nächste Aufgabe.</p><p><b>1</b> Handscanner-Menü · <b>2</b> Fahrzeug bedienen · <b>3</b> zweiten Karton auflegen · <b>4</b> Spind oder Kaffee. Mit <b>Tab</b> kannst du die Tour sortieren und den Regalplatz bestimmen.</p><p>Im Wagen auf Start, Gurt und Handbremse klicken oder <b>I U B</b> drücken. Am Ziel mit S bremsen und F aussteigen. Mit linker Umschalttaste scannen, dann klicken. Im Haus mit X um die Ecken navigieren.</p>' +
        btn('back', 'Zurück', 'primary'),
    )
    on('back', () => home(mode))
  })
  $('mode').onchange = (e) => home(e.target.value)
  if (old) on('resume', () => start(old))
  on('new', () => {
    if (!old || confirm('Bisherigen Stand in ' + mode + ' ersetzen?'))
      events.includes(mode) ? briefing(mode) : start(shift(mode))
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
      localStorage.setItem(slotKey(data.mode) + '.vorStadt', JSON.stringify(data))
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
  for (const id of s.rack) {
    const p = s.parcels.find((e) => e.id === id)
    p.bin ??= emptyShelf(s)
  }
  for (const p of s.parcels.filter((p) => p.loc === 'Transport')) p.bin ??= emptyShelf(s)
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
    if (s.commute) {
      Object.assign(s.v, { x: 0, z: -8, a: 0, s: 0, park: false, motor: true, belt: true, fuel: 100 })
      return resume()
    }
    if (s.inside || s.flat) {
      s.x = 400
      s.z = 403
      s.a = 0
      return resume()
    }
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
        ['shadows', 'Echtzeitschatten · hohe Grafiklast'],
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
  menu
    .querySelector('article')
    .insertAdjacentHTML(
      'beforeend',
      btn('equipment', 'Ausrüstung · ' + rank(s)) + btn('evening', 'Feierabend zu Hause'),
    )
  menu
    .querySelector('article')
    .insertAdjacentHTML('beforeend', btn('rideHome', 'Mit dem Privatauto heimfahren'))
  on('rideHome', () => {
    s.workVan = s.v
    Object.assign(s, {
      commute: true,
      phase: 7,
      driving: true,
      a: 0,
      pitch: -0.32,
      time: Math.max(s.time, 1065),
      v: { x: 0, z: -8, a: 0, s: 0, belt: true, motor: true, park: false, fuel: 100 },
    })
    resume('Heimfahrt zum Kastanienring 2 · mit S bremsen und F aussteigen')
  })
  if (s.mode === 'Karriere' && s.day >= 2) {
    menu.querySelector('article').insertAdjacentHTML('beforeend', btn('pickDay', 'Morgige Tour planen'))
    on('pickDay', () => {
      const max = s.xp >= 120 ? 40 : 25
      panel(
        'shop',
        rank(s) + ' · Tag ' + (s.day + 1),
        '<label>Bezirk<select id="nextArea">' +
          quarters
            .map(
              (q, i) =>
                '<option value="' + i + '" ' + (i === s.area ? 'selected' : '') + '>' + q + '</option>',
            )
            .join('') +
          '</select></label><label>Stopps<input id="length" type="number" min="1" max="' +
          max +
          '" value="' +
          (s.count || 6) +
          '"></label><p>Bis zu ' +
          max +
          ' Stopps. Mit 120 EP werden längere Touren bis 40 Stopps freigeschaltet.</p>' +
          btn('taskApply', 'Übernehmen', 'primary') +
          btn('back', 'Zurück'),
      )
      on('taskApply', () => {
        s.area = +$('nextArea').value
        s.count = Math.max(1, Math.min(max, Math.floor(+$('length').value) || 1))
        bill()
      })
      on('back', bill)
    })
  }
  on('equipment', shop)
  on('evening', () => {
    s.flat = true
    s.x = 400
    s.z = 404
    s.phase = 7
    s.a = 0
    s.pitch = -0.1
    s.time = Math.max(1080, s.time + 15)
    save(s)
    play()
  })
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
      btn('phone', 'Handscanner') +
      btn('planMap', 'Stadtplan') +
      '<p>' +
      rank(s) +
      ' · ' +
      seasons[s.season || 0] +
      ' · ' +
      s.date +
      '　·　' +
      (s.rain ? 'Regen' : s.ice ? 'Glätte' : 'Trocken') +
      '　·　' +
      s.parcels.reduce((t, p) => t + p.kg, 0) +
      ' kg / ' +
      spec(s.v).capacity +
      ' kg</p>' +
      choose +
      (edit && hand(s)
        ? '<label>Regalplatz<select id="bin">' +
          Array.from({ length: shelfLimit(s) }, (_, i) =>
            s.parcels.some((e) => e.loc === 'Regal' && e.bin === i)
              ? ''
              : '<option value="' +
                i +
                '" ' +
                (i === (hand(s).bin ?? emptyShelf(s)) ? 'selected' : '') +
                '>' +
                (i % 2 ? 'Rechts' : 'Links') +
                ' · ' +
                (Math.floor(i / 2) + 1) +
                '</option>',
          ).join('') +
          '</select></label>'
        : '') +
      '<p>' +
      (edit
        ? 'Rundfahrt ca. ' +
          preview.metres +
          ' m · voraussichtliche Rückkehr ' +
          preview.end +
          ' Uhr. Express zuerst. Letztes Paket zuerst laden.<div class="buttons">' +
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
      '<p class="proof">' +
      s.proof
        .map(
          (e, i) => clock(e.time) + ' · ' + e.id + ' · ' + e.kind + (e.photo ? btn('pic' + i, 'Foto') : ''),
        )
        .join('<br>') +
      '</p><div id="picture"></div><label>Notiz zum aktuellen Ziel<input id="note"></label>' +
      (s.mode === 'Neustadt 01'
        ? '<label>Erste zwei Fächer belegt<input id="full" type="checkbox" ' +
          (s.full ? 'checked' : '') +
          '></label>'
        : ''),
  )
  if ($('bin'))
    $('bin').onchange = (e) => {
      hand(s).bin = +e.target.value
      save(s)
    }
  on('phone', device)
  on('planMap', () => {
    panel(
      'tablet',
      'Stadtplan · ' + (current(s) ? addr(current(s)) : 'Depot'),
      btn('back', 'Zur Tour') +
        '<canvas width="960" height="760" id="tourMap" style="display:block;width:100%;height:62vh;object-fit:contain"></canvas>',
    )
    drawMap($('tourMap').getContext('2d'), s, true)
    on('back', tablet)
  })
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
  for (const [i, entry] of s.proof.entries())
    if (entry.photo)
      on('pic' + i, async () => {
        try {
          let img = new Image()
          img.width = 320
          img.src = await photo(entry.photo)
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
  sleep: () => start(shift(s.mode, s)),
  card(p) {
    let target = p.returnDepot ? 'Depot Nord' : 'Packstation 01'
    panel(
      'card',
      'Benachrichtigung',
      '<p>' +
        addr(p) +
        ' · ' +
        stops[p.n][1] +
        '</p><p>' +
        p.id +
        ' · ' +
        clock(s.time) +
        '</p><label>Abholort<select id="pickPlace"><option>Bitte wählen</option><option>Depot Nord</option><option>Packstation 01</option></select></label><p id="note">Geplant · ' +
        target +
        '</p>' +
        btn('write', 'Einwerfen', 'primary') +
        btn('back', 'Zurück'),
    )
    on('back', () => resume())
    on('write', () => {
      if ($('pickPlace').value !== target) {
        $('note').textContent = 'Falscher Abholort · ' + target + ' eintragen'
        return
      }
      p.stage = p.returnDepot ? 'Rückgabe' : 'Einladen'
      s.proof.push({ id: p.id, time: s.time, kind: 'Karte · ' + target, synced: !s.offlineUntil })
      tone(370, 0.17)
      resume()
    })
  },
  choice,
  manual,
  intercom,
  elevator,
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
  if ((s.inside || s.flat) && ['KeyG', 'KeyO', 'KeyT'].includes(k)) return
  if (k === 'Digit5' && !s.driving && s.frost && near(anchor(v, 0, -2.62), 2.6)) {
    s.frost = false
    s.time += 2
    tone(1275, 0.26, 0.04)
    return resume('Scheibe freigekratzt')
  }
  if (k === 'Digit4' && !s.driving) {
    if (near([-18.62, 10.3], 2.2)) {
      s.stamina = 100
      s.time += 5
      s.coffee = true
      return resume('Kaffeepause · 5 Minuten')
    }
    if (near([-17, 6.6], 3)) {
      s.uniform = !s.uniform
      tone(230)
      return resume(s.uniform ? 'Dienstjacke angezogen' : 'Jacke im Spind verstaut')
    }
    if (near([12, 7], 3.2) && h && s.phase === 4) {
      move(s, h, 'Band')
      for (let p of s.parcels.filter((e) => e.loc === 'Stapel')) move(s, p, 'Band')
      s.selected = null
      return resume('Sendung zur Prüfung zurück auf dem Band')
    }
    return msg('Im Depot am Spind, Kaffeeautomaten oder der Schadensannahme verwenden')
  }
  if (k === 'Digit3' && s.phase === 4) {
    let other = s.parcels.find((p) => p.loc === 'Stapel')
    if (!near([-2, 7.2], 2.4) || !h) return msg('Mit einem Karton ans Förderband gehen')
    if (other) move(s, other, 'Band')
    else {
      const second = s.parcels.filter((p) => p.loc === 'Band').at(-1)
      if (!second || h.kg + second.kg > (s.gear?.includes('Handschuhe') ? 22 : 14))
        return msg('Kein passender kleiner Karton am Band')
      move(s, second, 'Stapel')
    }
    save(s)
    return msg(other ? 'Zweiter Karton zurückgelegt' : 'Zwei Kartons · zusammen einladen')
  }
  if (s.commute && ['KeyF', 'KeyT'].includes(k)) {
    if (Math.hypot(v.x, v.z + 218) > 6 || Math.abs(v.s) > 0.12) return msg('Vor Kastanienring 2 anhalten')
    Object.assign(s, {
      flat: true,
      commute: false,
      driving: false,
      x: 400,
      z: 403.5,
      a: 0,
      pitch: -0.1,
      v: s.workVan,
    })
    delete s.workVan
    return resume()
  }
  if (s.commute && ['Digit2', 'Click', 'KeyM'].includes(k)) return
  if (k === 'Digit2') {
    if (s.inside || s.flat || (!s.driving && !near([v.x, v.z], 4.6))) return msg('Gehe zum Transporter')
    if (Math.abs(v.s) > 0.03) return msg('Erst anhalten')
    return vehiclePanel()
  }
  if (k === 'Digit1') return device()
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
    const stacked = s.parcels.find((e) => e.loc === 'Stapel')
    if (stacked) {
      stacked.x = s.x
      stacked.z = s.z
      move(s, stacked, 'Boden')
      save(s)
      return msg('Oberer Karton abgelegt')
    }
    let x = s.x - 0.8 * Math.sin(s.a),
      z = s.z - 0.8 * Math.cos(s.a)
    if (
      h !== (current(s) || pending(s)) &&
      s.phase === 5 &&
      s.doors === true &&
      !s.secured &&
      near(anchor(v, 0, 3.15), 3)
    ) {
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
    s.doors === true &&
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
    if (k === 'Click') s.battery = Math.max(0, s.battery - (s.gear?.includes('Schnellscanner') ? 0.4 : 1))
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
  if (s.expanded && s.season === 2 && s.mode !== 'Gewitter') s.rain = Math.floor(s.time / 24) % 2 === 1
  if (
    s.expanded &&
    s.parcels.some((p) => p.type === 'Express' && p.stage !== 'fertig') &&
    s.time >= 690 &&
    !s.deadline
  ) {
    s.deadline = true
    tone(790)
    msg('Express · bis 12 Uhr zustellen')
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
  if (s.driving) {
    const v = s.v,
      oldX = v.x,
      oldZ = v.z
    drive(s, keys, dt)
    if (v.z < -186) {
      if (v.s > 8.6 && !v.speedWarn) {
        v.speedWarn = true
        msg('Tempo 30 · bitte abbremsen')
      }
      if (v.s < 7.8) v.speedWarn = false
      for (const [x, z] of signalsAt) {
        const vert = Math.abs(Math.cos(v.a)) > 0.7
        if (Math.hypot(oldX - x, oldZ - z) >= 7 && Math.hypot(v.x - x, v.z - z) < 7 && !green(s.time, vert)) {
          s.offences = (s.offences || 0) + 1
          msg('Rotlicht überfahren · Abzug bei Schichtende')
        }
      }
    }
  } else {
    let x = axis('KeyD', 'KeyA'),
      z = axis('KeyS', 'KeyW'),
      sprint = keys.Space && s.stamina > 0 && (x || z)
    const oldX = s.x,
      oldZ = s.z
    s.stamina = Math.min(
      100,
      Math.max(
        0,
        s.stamina +
          dt *
            (s.mode === 'Hitzewelle' ? 1.5 : s.rain && !s.gear?.includes('Regenjacke') ? 1.18 : 1) *
            (sprint ? (s.gear?.includes('Pakettragetasche') && hand(s) ? -6 : -12) : 6),
      ),
    )
    const speed =
        ((s.crouch ? 2 : sprint ? 6 : s.gear?.includes('Laufschuhe') ? 4.6 : 4) * dt) /
        Math.max(1, Math.hypot(x, z)),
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

function vehiclePanel() {
  const v = s.v,
    t = (id, title) => btn(id, title + ' · ' + (v[id] ? 'an' : 'aus'), v[id] ? 'primary' : '')
  panel(
    'van',
    spec(v).name + ' · Stand',
    '<div class="buttons">' +
      btn('closeVan', 'Zurück', 'primary') +
      btn('door', 'Fahrertür ' + (v.door ? 'schließen' : 'öffnen')) +
      btn('slide', 'Schiebetür ' + (v.slide ? 'schließen' : 'öffnen')) +
      btn('rearLeft', 'Heck links ' + (s.doors === true || s.doors === 'left' ? 'schließen' : 'öffnen')) +
      btn('rearRight', 'Heck rechts ' + (s.doors === true || s.doors === 'right' ? 'schließen' : 'öffnen')) +
      t('loadLight', 'Laderaumlicht') +
      t('fastWipe', 'Schnelle Wischer') +
      t('windowOpen', 'Fenster offen') +
      t('glove', 'Handschuhfach') +
      '</div><label>Sitzhöhe<input type="range" min="-8" max="9" value="' +
      Math.round((v.seat || 0) * 100) +
      '" id="seat"></label><p>Mit geöffneter Schiebetür kannst du rechts am Wagen Pakete entnehmen. Zum Fahren alle Türen schließen.</p>',
  )
  on('closeVan', () => resume())
  // Keep the original boolean save format for fully open and fully closed doors.
  for (const [id, side, opposite] of [
    ['rearLeft', 'left', 'right'],
    ['rearRight', 'right', 'left'],
  ]) {
    on(id, () => {
      if (v.slide) return resume('Zuerst die Schiebetür schließen')
      if (!s.driving && inside(v, s.x, s.z)) return resume('Erst aus dem Laderaum treten')
      s.doors = s.doors === true ? opposite : s.doors === side ? false : s.doors === opposite ? true : side
      tone(s.doors === side || s.doors === true ? 320 : 165, 0.16)
      resume(
        typeof s.doors === 'string'
          ? 'Für die Ladebrücke beide Hecktüren öffnen'
          : s.doors
            ? 'Heck offen'
            : 'Heck geschlossen',
      )
    })
  }
  for (const id of ['door', 'slide', 'loadLight', 'fastWipe', 'windowOpen', 'glove'])
    on(id, () => {
      if (id === 'slide' && s.doors) return resume('Zuerst Hecktüren schließen')
      v[id] = !v[id]
      tone(v[id] ? 290 : 145, 0.17)
      resume()
    })
  $('seat').oninput = (e) => {
    v.seat = +e.target.value / 100
    save(s)
  }
}
function briefing(mode) {
  s.mode = mode
  panel(
    'brief',
    'Morgenbesprechung · ' + mode,
    '<p>Tor 02 · Wähle Startbezirk, Umfang und Jahreszeit. Je zwölf Adressen geht es im nächsten Bezirk weiter. Im Tablet kannst du vor der Beladung den Wagen und die Reihenfolge wechseln.</p>' +
      '<label>Startbezirk<select id="area">' +
      quarters
        .map((q, i) => '<option value="' + i + '" ' + (i === 2 ? 'selected' : '') + '>' + q + '</option>')
        .join('') +
      '</select></label>' +
      '<label>Stopps <input type="number" id="amount" min="1" max="40" value="4"></label>' +
      '<label>Jahreszeit<select id="season">' +
      seasons.map((q, i) => '<option value="' + i + '">' + q + '</option>').join('') +
      '</select></label>' +
      '<p id="preview"></p>' +
      btn('accept', 'Schicht starten', 'primary') +
      btn('back', 'Zurück'),
  )
  const build = () =>
    shift(mode, {
      area: +$('area').value,
      count: Math.max(1, Math.min(40, Math.floor(+$('amount').value) || 1)),
      season: +$('season').value,
    })
  function preview() {
    let t = build()
    $('preview').textContent =
      t.parcels.length +
      ' Sendungen · ' +
      seasons[t.season] +
      ' · ' +
      plan(t).metres +
      ' m · erstes Ziel ' +
      addr(t.parcels[0])
  }
  for (let k of ['area', 'amount', 'season']) $(k).oninput = preview
  if (['Heiligabend', 'Weihnachtsgeschäft', 'Hitzewelle'].includes(mode)) {
    $('season').value = build().season
    $('season').disabled = true
  }
  preview()
  on('accept', () => start(build()))
  on('back', () => home(mode))
}
function resume(text) {
  save(s)
  play()
  if (text) msg(text)
}
function choice(p) {
  const allowed = p.n % 2 === 0,
    available = s.parcels.filter((q) => q.stage === 'Fach' || q.slot != null).length < (s.full ? 2 : 4)
  panel(
    'choice',
    addr(p),
    ' <p>Niemand öffnet. ' +
      (allowed ? 'Ablage im überdachten Vorbau erlaubt.' : 'Keine Ablagegenehmigung.') +
      '</p><div class="buttons">' +
      btn('waitRing', 'Noch einmal klingeln') +
      (p.n % 4 !== 0 && p.type !== 'Kühlpaket' ? btn('neighbor', 'Nachbar gegenüber') : '') +
      (allowed ? btn('leaveBox', 'Vorbau') : '') +
      (!p.retry ? btn('second', 'Später wiederkommen') : '') +
      (available ? btn('locker', 'Packstation') : '') +
      btn('depotReturn', 'Zurück ins Depot') +
      btn('cancel', 'Zurück') +
      '</div>',
  )
  if ($('neighbor'))
    on('neighbor', () => {
      p.neighbor = stops[p.n][0].replace(/\d+$/, (n) => String(+n - 1))
      p.stage = 'NachbarNord'
      resume('Gegenüber bei Nummer ' + p.neighbor.split(' ').at(-1) + ' fragen')
    })
  on('waitRing', () => {
    s.time += 2
    tone(590, 0.3)
    p.calls = (p.calls || 0) + 1
    if (p.n % 2 === 0 && p.calls === 1) {
      p.retry = true
      p.stage = 'offen'
      resume('Ich war im Garten. Bitte noch einmal klingeln.')
    } else resume('Keine Antwort · Alternative auswählen')
  })
  for (let [key, stage] of [
    ['leaveBox', 'Abstellort'],
    ['second', 'Zurückstellen'],
    ['locker', 'KarteNord'],
    ['depotReturn', 'KarteNord'],
  ]) {
    if ($(key))
      on(key, () => {
        p.returnDepot = key === 'depotReturn'
        p.stage = stage
        resume()
      })
  }
  on('cancel', () => resume())
}
function manual(p) {
  panel(
    'manual',
    'Barcode unleserlich',
    '<p>Nummer vom Karton übernehmen · ' +
      p.id +
      '</p><label>Sendungsnummer<input id="code" maxlength="24"></label><p id="err"></p>' +
      btn('check', 'Bestätigen', 'primary') +
      btn('cancel', 'Zurück'),
  )
  $('code').focus()
  on('check', () => {
    if ($('code').value.trim().toUpperCase() !== p.id) {
      $('err').textContent = 'Nummer stimmt nicht überein'
      tone(140)
      return
    }
    p.scanned = true
    s.scanner = false
    tone(830)
    resume('Manuell erfasst')
  })
  on('cancel', () => resume())
}
function intercom(p) {
  const who = stops[p.n][1]
  panel(
    'intercom',
    'Gegensprechanlage · ' + addr(p),
    '<p>Gesucht · ' +
      who +
      '</p>' +
      [1, 2, 3]
        .map((i) =>
          btn(
            'ring' + i,
            i + '. OG　' + (i === (p.n % 3) + 1 ? who : ['', 'B. Braun', 'T. Schwarz', 'G. Vogel'][i]),
          ),
        )
        .join('') +
      '<p id="answer"></p>' +
      btn('back', 'Zurück'),
  )
  for (let i = 1; i <= 3; i++)
    on('ring' + i, () => {
      tone(490 + i * 115, 0.25)
      if (i !== (p.n % 3) + 1) {
        $('answer').textContent = 'Sie sind hier falsch.'
        return
      }
      s.inside = p.n
      s.floor = 0
      s.x = 400
      s.z = 403.5
      s.a = 0
      s.pitch = -0.1
      p.stage = 'Wohnung'
      resume('Kommen Sie rein · ' + i + '. OG')
    })
  on('back', () => resume())
}
function elevator() {
  panel(
    'lift',
    'Aufzug · ' + (s.floor || 'EG'),
    [3, 2, 1, 0]
      .map((i) => btn('level' + i, i ? i + '. OG' : 'EG', i === s.floor ? 'primary' : ''))
      .join('') + btn('back', 'Zurück'),
  )
  for (let i = 0; i < 4; i++)
    on('level' + i, () => {
      s.time += 0.3 * Math.abs(s.floor - i)
      s.floor = i
      s.a = Math.PI
      s.x = 397.3
      s.z = 396.4
      tone(800)
      resume('Etage ' + i)
    })
  on('back', () => resume())
}
function device() {
  const p = hand(s) || current(s),
    done = s.parcels.filter((e) => e.stage === 'fertig').length
  panel(
    'tablet',
    'Handscanner · ' + clock(s.time) + ' · ' + Math.floor(s.battery) + ' %',
    '<p>' +
      rank(s) +
      ' · ' +
      done +
      ' / ' +
      s.parcels.length +
      ' erledigt · ' +
      s.proof.length +
      ' Nachweise</p>' +
      (p
        ? '<h3>' +
          addr(p) +
          '</h3><p>' +
          p.id +
          ' · ' +
          p.type +
          ' · ' +
          stops[p.n][1] +
          ' · ' +
          p.kg +
          ' kg</p>'
        : '') +
      '<div class="buttons">' +
      btn('closePhone', 'Zurück', 'primary') +
      btn('details', 'Tour & Belege') +
      btn('depotMail', 'Depotnachricht') +
      btn('forecast', 'Wetter') +
      (!s.driving ? btn('rest', '15 Min. Pause') : '') +
      (hand(s) ? btn('damage', 'Schaden melden') : '') +
      '</div><p id="answer"></p>',
  )
  on('closePhone', () => resume())
  on('details', tablet)
  on('depotMail', () => {
    $('answer').textContent = s.detour
      ? 'Baustelle im Lindenweg · über den Hafenweg fahren.'
      : s.phase < 5
        ? 'Tor 02 · zuerst den letzten Stopp einladen. Schlüssel und Scanner am Ende zurückbringen.'
        : 'Rückkehr über die Einfahrt. Retouren zum roten Schalter bringen.'
  })
  on('forecast', () => {
    $('answer').textContent =
      seasons[s.season || 0] +
      ' · ' +
      (s.ice
        ? 'Schnee und Glätte'
        : s.mode === 'Gewitter'
          ? 'Gewitter'
          : s.rain
            ? 'Regen'
            : s.mode === 'Hitzewelle'
              ? '34 °C · heiß'
              : 'Überwiegend sonnig')
  })
  if ($('rest'))
    on('rest', () => {
      s.time += 15
      s.stamina = 100
      s.breaks = (s.breaks || 0) + 1
      resume('Pause beendet')
    })
  if ($('damage'))
    on('damage', () => {
      panel(
        'report',
        'Schadensmeldung',
        ['Nass', 'Offen', 'Eingedrückt'].map((v, i) => btn('dmg' + i, v)).join('') + btn('back', 'Zurück'),
      )
      ;['Nass', 'Offen', 'Eingedrückt'].forEach((v, i) =>
        on('dmg' + i, async () => {
          const id = crypto.randomUUID?.() || 'schaden-' + Date.now()
          try {
            await photo(id, canvas.toDataURL('image/jpeg', 0.72))
            s.proof = s.proof.filter((e) => !(e.id === p.id && e.kind.startsWith('Schaden')))
            s.proof.push({
              id: p.id,
              time: s.time,
              kind: 'Schaden · ' + v,
              photo: id,
              synced: !s.offlineUntil,
            })
            resume('Schaden mit Foto erfasst')
          } catch {
            warn()
          }
        }),
      )
      on('back', device)
    })
}
function shop() {
  const items = [
    ['Schnellscanner', 60],
    ['Kühlbox', 90],
    ['Laderaumlicht', 45],
    ['Laufschuhe', 80],
    ['Pakettragetasche', 75],
    ['Handschuhe', 35],
    ['Regenjacke', 55],
    ['Treppensackkarre', 120],
    ['Navi Plus', 130],
  ]
  s.gear ??= []
  panel(
    'shop',
    'Ausrüstung · ' + s.money + ' €',
    items
      .map(
        ([name, cost], i) =>
          '<div class="row">' +
          name +
          (s.gear.includes(name) ? ' ✓' : btn('shop' + i, cost + ' €')) +
          '</div>',
      )
      .join('') + btn('back', 'Zurück'),
  )
  items.forEach(([name, cost], i) => {
    if ($('shop' + i))
      on('shop' + i, () => {
        if (s.money < cost) return msg('Guthaben reicht nicht')
        s.money -= cost
        s.gear.push(name)
        save(s)
        shop()
      })
  })
  on('back', bill)
}
