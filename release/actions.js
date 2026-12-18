import { sites, guide } from './streets.js'
import { shelfLimit, stops, addr, hand, current, pending, move, book, scan, adult } from './tour.js'
import { anchor, blocked, inside, spec } from './vehicle.js'
import { tone } from './scanner.js'
import { settle } from './career.js'
export function task(s, api) {
  let v = s.v,
    h = hand(s),
    p = current(s),
    q = p || pending(s),
    door = anchor(v, -1.7, -1.13),
    back = v.slide ? anchor(v, 1.68, 0.37) : anchor(v, 0, 3.15),
    desk = [-12, 6.6],
    band = [-2, 7.2]
  let action = (pos, text, fn, key = 'KeyF', r = 2.15) => ({ pos, text, fn, key, r }),
    at = (pos, text, fn) => action(pos, text, fn)
  let next = () => s.phase++,
    exit = () => api.exit(),
    enter = () => {
      if (inside(v, s.x, s.z, 1.08, 2.52)) return api.msg('Erst aus dem Laderaum gehen')
      s.scanner = false
      v.door = false
      s.driving = true
      s.pitch = -0.18
      s.a = 0
      v.reverse = false
    }
  let close = () =>
    at(back, 'Hecktüren schließen', () => {
      if (inside(v, s.x, s.z)) return api.msg('Erst hinter den Wagen treten')
      s.doors = false
    })
  let rear = (text, fn) =>
    s.doors !== true && !v.slide
      ? at(back, 'Hecktüren öffnen', () => (s.doors = true))
      : s.secured
        ? at(back, 'Regal entriegeln', () => (s.secured = false))
        : at(back, text, fn)
  let secure = () =>
    at(back, 'Regal sichern', () => {
      if (inside(v, s.x, s.z, 1.15, 2.4)) return api.msg('Zuerst hinter das Heck treten')
      s.secured = true
    })
  let dest = (n) => sites[n]
  let ride = (n, force = false) => {
    let d = dest(n),
      dist = n
        ? Math.hypot(v.x - d[0], v.z - d[1])
        : Math.abs(v.x) < 1.9 && Math.abs(v.z) < 2.6 && Math.cos(v.a) > 0.78
          ? 0
          : 99
    if (!s.driving) {
      if (!force && dist < 6) return null
      if (!s.secured && (s.rack.length || s.parcels.some((e) => e.loc === 'Transport'))) {
        if (!v.slide && s.doors !== true) return at(back, 'Hecktüren öffnen', () => (s.doors = true))
        return secure()
      }
      if (v.slide) return at(back, 'Schiebetür schließen', () => (v.slide = false))
      if (s.doors) return close()
      return at(door, 'An Fahrertür einsteigen', enter)
    }
    if (dist < 6 && Math.abs(v.s) < 0.05)
      return v.park
        ? at(door, 'Aussteigen', exit)
        : action(d, 'Handbremse anziehen', () => (v.park = true), 'KeyB', Infinity)
    let reason = blocked(s)
    if (reason)
      return action(d, reason, null, !v.motor ? 'KeyI' : !v.belt ? 'KeyU' : v.park ? 'KeyB' : '', Infinity)
    if (!n && v.z > -18) return action(d, 'Tor 02 · rückwärts mittig einparken', null, '', Infinity)
    const g = guide(s, d)
    if (s.gear?.includes('Navi Plus')) g.text += ' · noch ' + Math.round(dist) + ' m Luftlinie'
    return action(g.route[0], dist < 10 ? 'Bremsen · ' + stops[n][0] : g.text, null, '', Infinity)
  }
  if (s.commute) return ride(33)
  if (s.flat) {
    if (!s.changed)
      return at([396.6, 402], 'Umziehen', () => {
        s.changed = true
        s.time += 5
      })
    if (!s.ate)
      return at([396.6, 396.6], 'Abendessen', () => {
        s.ate = true
        s.time += 25
        s.stamina = 100
      })
    return at([403.7, 396.8], 'Schlafen · nächster Arbeitstag', api.sleep)
  }
  if (s.inside) {
    const office = s.inside >= 45
    const floor = office ? 0 : (s.inside % 3) + 1
    const counter = [400, office ? 397.8 : 395.5]
    if (p?.n === s.inside && p.stage === 'Wohnung' && s.floor === floor)
      return at(counter, office ? 'Am Empfang anmelden' : stops[p.n][1] + ' · Wohnung ' + floor + 'A', () => {
        s.open = p.n
        p.stage = 'Signatur'
      })
    if (p?.n === s.inside && p.stage === 'Signatur') {
      return s.scanner
        ? action(
            counter,
            'Unterschrift · ' + stops[p.n][1],
            () =>
              api.sign(() => {
                book(s, p, 'Empfänger', office ? 'Empfang · ' + stops[p.n][1] : 'Wohnung ' + floor + 'A')
                s.open = null
                s.scanner = false
              }),
            'Click',
          )
        : action(counter, 'Scanner öffnen', () => (s.scanner = true), 'ShiftLeft')
    }
    const goal = p?.n === s.inside && p.stage === 'Wohnung' ? floor : 0
    if (goal === 0 && s.floor === 0)
      return at([400, 404.7], 'Zur Straße', () => {
        const [x, z] = sites[s.inside]
        s.inside = null
        s.x = x + 11
        s.z = z
        s.a = Math.PI / 2
        s.pitch = -0.1
      })
    let broken = (s.inside + s.day) % 5 === 0,
      stairs = broken || s.x > 401.45
    if (stairs) {
      const dir = goal > s.floor ? 1 : -1
      return action(
        [403, 398.1],
        (broken ? 'Aufzug defekt · ' : '') +
          'Treppe ' +
          (dir > 0 ? 'hoch' : 'hinunter') +
          ' · Ziel ' +
          (goal || 'EG'),
        () => {
          s.floor += dir
          s.x = 401
          s.z = 402.8
          s.time += s.gear?.includes('Treppensackkarre') ? 0.18 : 0.45
          s.a = 0
        },
        'KeyF',
        1.18,
      )
    }
    return action(
      [397.25, 396.6],
      'Aufzug · Ziel ' + (goal || 'EG') + ' oder Treppe rechts',
      () => api.elevator(),
      'KeyF',
      1.25,
    )
  }
  if (s.phase < 4)
    return at(
      s.phase === 0 ? desk : s.phase === 1 ? [-8.3, 6.55] : [-6.45, 6.55],
      ['Einstempeln', 'Scanner nehmen', 'Schlüssel nehmen', 'Tour übernehmen · Tab zum Planen'][s.phase],
      next,
    )

  let ground = s.parcels.find((e) => e.loc === 'Boden')
  if (!h && ground && !s.driving)
    return at([ground.x, ground.z], addr(ground) + ' wieder aufnehmen', () => move(s, ground, 'Hand'))
  if (s.phase === 4) {
    if (!s.gate) return at([-2.42, 3.54], 'Tor 02 öffnen', () => (s.gate = true))
    if (h)
      return rear(addr(h) + ' ins Regal legen', () => {
        if (
          s.rack.length + (s.parcels.some((p) => p.loc === 'Stapel') ? 1 : 0) >= shelfLimit(s) ||
          s.parcels
            .filter((e) => e.loc === 'Regal')
            .reduce((a, e) => a + e.kg, h.kg + (s.parcels.find((e) => e.loc === 'Stapel')?.kg || 0)) >
            spec(v).capacity
        )
          return api.msg('Nutzlast oder Regal voll · Tour prüfen')
        move(s, h, 'Regal')
        const second = s.parcels.find((e) => e.loc === 'Stapel')
        if (second) move(s, second, 'Regal')
        s.selected = null
      })
    let left = s.parcels.filter((e) => e.loc === 'Band'),
      pick = left.find((e) => e.id === s.selected) || left.at(-1)
    let expected = s.parcels.slice().reverse().slice(0, s.rack.length)
    let bad = expected.findIndex((e, i) => s.rack[i] !== e.id)
    if (pick && !s.unload && !s.correcting)
      return at(band, addr(pick) + ' nehmen', () => move(s, pick, 'Hand'))
    if ((bad >= 0 || s.unload) && s.rack.length) {
      let top = s.parcels.find((e) => e.id === s.rack.at(-1))
      return rear('Umräumen · ' + addr(top) + ' zurück aufs Band', () => {
        move(s, top, 'Band')
        s.unload = false
        s.selected = null
        s.correcting = s.rack.some((id, i) => id !== s.parcels.at(-1 - i).id)
      })
    }
    if (pick)
      return at(band, addr(pick) + ' nehmen', () => {
        s.unload = false
        s.correcting = false
        move(s, pick, 'Hand')
      })
    if (v.slide) return at(back, 'Schiebetür schließen', () => (v.slide = false))
    if (!s.secured) return secure()
    if (s.doors) return close()
    return at(door, 'Einsteigen und Tour starten', () => {
      enter()
      if (s.driving) next()
    })
  }
  if (s.phase === 6) return null
  let n = p ? p.n : q ? 8 : 0
  if (s.driving) return ride(n)
  let place = (i, offset = 0, x = 11.85) => [stops[i][4] + x, stops[i][3] + offset]
  let target = p ? place(n) : null
  let take = (e) => rear(addr(e) + ' greifen', () => move(s, e, 'Hand'))
  let scanner = (pos, text, fn, r = 2.25) =>
    !s.scanner
      ? action(pos, 'Scanner öffnen', () => (s.scanner = true), 'ShiftLeft', r)
      : action(pos, text, fn, 'Click', r)
  let finish = (loc, kind) => {
    book(s, p, loc, kind)
    s.scanner = false
    s.open = null
    s.cart = false
  }
  if (p) {
    if (p.stage === 'Zurückstellen')
      return rear('Für zweiten Versuch einräumen', () => {
        move(s, p, 'Regal')
        p.stage = 'offen'
        p.retry = true
        p.scanned = false
        s.scanner = false
        s.parcels.splice(s.parcels.indexOf(p), 1)
        s.parcels.push(p)
      })
    if (p.stage === 'Rückgabe')
      return rear('Als Retoure sichern', () => {
        move(s, p, 'Transport')
        p.stage = 'Rückfahrt'
        s.scanner = false
      })
    if (p.stage === 'Abstellort')
      return at(place(n, -3, 11), 'Im genehmigten Vorbau abstellen', () =>
        finish('Vorbau', 'Ablagegenehmigung'),
      )
    if (p.stage === 'Wahl') return at(target, 'Zustellart wählen', () => api.choice(p))
    if (p.stage === 'NachbarNord')
      return at(place(n, 0, -12), 'Gegenüber klingeln · ' + p.neighbor, () => {
        p.stage = 'ErsatzNord'
        s.open = n
        api.msg('Ja, ich nehme es an.')
      })
    if (p.stage === 'ErsatzNord')
      return scanner(place(n, 0, -12), 'Nachbar unterschreibt', () =>
        api.sign(() => {
          book(s, p, 'Nachbar', 'Ersatzempfang ' + p.neighbor, 'InfoNord')
          s.open = null
          s.scanner = false
        }),
      )
    if (p.stage === 'InfoNord')
      return at(place(n, 1.15), 'Karte für Empfänger einwerfen', () =>
        finish('Nachbar', 'Benachrichtigung ' + p.neighbor),
      )
    if (p.stage === 'Büro')
      return at(place(n, 3.7), 'Lieferanteneingang benutzen', () => {
        Object.assign(s, { inside: n, x: 400, z: 403.1, a: 0, pitch: -0.09, floor: 0 })
        p.stage = 'Wohnung'
      })
    if (p.stage === 'KarteNord')
      return at(place(n, 1.15), 'Benachrichtigung einwerfen', () => {
        api.card(p)
      })
    if (p.stage === 'Karte' || p.stage === 'Nachbarkarte')
      return at(
        place(n, 1.43),
        p.stage === 'Karte' ? 'Karte einwerfen · Packstation' : 'Karte einwerfen · Frau Roth',
        () => {
          if (Math.abs(s.z - stops[n][3] - 1.43) > 1.65)
            return api.msg('Falscher Briefkasten · ' + addr(p) + ' suchen')
          if (p.stage === 'Karte') {
            p.stage = 'Einladen'
            s.scanner = false
          } else finish('Nachbarin', 'Karte bei Stein')
        },
      )
    if (p.stage === 'Einladen' || p.stage === 'Rücknahme')
      return rear(p.ret ? 'Retoure einladen' : 'Für Fach einladen', () => {
        move(s, p, 'Transport')
        p.stage = p.ret ? 'Rückfahrt' : 'Fach'
        s.scanner = false
      })
    if (p.ret)
      return scanner(place(6), 'Retoure scannen · Beleg ausstellen', () => {
        book(s, p, 'Hand', 'Beleg ' + p.id, 'Rücknahme')
        s.open = null
      })
    if (p.stage === 'Haus') return at(target, 'Gegensprechanlage', () => api.intercom(p))
    if (p.stage === 'Foto') return scanner(place(2, 4, 11), 'Carport fotografieren', () => api.snap(p))
    if (!h) {
      let drive = ride(n)
      if (drive) return drive
      return take(p)
    }
    if (h !== p)
      return scanner(back, 'Barcode prüfen', () => {
        api.msg(scan(h, p) + ' · zurücklegen mit G')
        tone(160)
      })
    if (!p.scanned && p.type === 'Etikett beschädigt')
      return at(back, 'Nummer manuell eingeben', () => api.manual(p))
    if (!p.scanned)
      return scanner(
        back,
        'Barcode scannen',
        () => {
          p.scanned = true
          s.scanner = false
          tone(970)
        },
        3.8,
      )
    if (n === 4 && !s.cart)
      return at(place(4, 3, 9.3), 'Treppensackkarre nehmen · Aufzug defekt', () => (s.cart = true))
    if (p.stage === 'Carport')
      return at(place(2, 4, 11), 'Genehmigte Ablage im Carport', () => {
        p.x = 11.94
        p.z = stops[2][3] + 4
        move(s, p, 'Carport')
        p.stage = 'Foto'
        s.pitch = -0.6
        s.a = -Math.PI / 2
      })
    if (p.stage === 'Nachbar')
      return at(place(3, 4), 'Bei Frau Roth klingeln', () => {
        s.open = 3
        p.stage = 'Ersatz'
      })
    if (p.stage === 'Ersatz')
      return scanner(place(3, 4), 'Frau Roth unterschreiben lassen', () =>
        api.sign(() => {
          book(s, p, 'Nachbarin', 'Unterschrift Roth', 'Nachbarkarte')
          s.open = null
          s.scanner = false
        }),
      )
    if (p.stage === 'Ausweis')
      return scanner(target, 'Ausweis abgelaufen · Annahme verweigern', () => {
        if (!p.validID || !adult(p.birthday, s.date)) {
          p.stage = 'Einladen'
          p.secure = true
          s.open = null
          s.scanner = false
        }
      })
    if (p.stage === 'Zahlung')
      return scanner(target, '42 € Zahlungseingang bestätigen', () => {
        p.stage = 'Signatur'
        s.charges += 42
      })
    if (p.stage === 'Signatur')
      return scanner(target, 'Zur Unterschrift hinhalten', () =>
        api.sign(() => {
          finish('Empfänger', 'Unterschrift ' + stops[n][1])
          if (n === 6)
            s.parcels.splice(s.parcels.indexOf(p) + 1, 0, {
              id: 'R' + p.id,
              n: 6,
              kg: 2,
              size: '30×20×15',
              type: 'Frankiert',
              ret: true,
              loc: 'Kunde',
              stage: 'Beleg',
            })
        }),
      )
    return at(target, stops[n][1] + ' · klingeln', () => {
      tone(440 + (n % 5) * 55, 0.38)
      if (n > 8) {
        if (p.type === 'Abholung') {
          p.stage = 'Rückgabe'
          api.msg('Retoure angenommen · am Heck sichern')
          return
        }
        if (!p.retry && (n + s.day) % 3 === 0) {
          p.stage = 'Wahl'
          api.choice(p)
          return
        }
        if (n >= 45 && n < 57) {
          p.stage = 'Büro'
          api.msg('Bitte den Lieferanteneingang rechts benutzen.')
          return
        }
        if (n >= 33 && n < 45) {
          p.stage = 'Haus'
          api.intercom(p)
          return
        }
        s.open = n
        p.stage = 'Signatur'
        api.msg(
          [
            'Ich bin gerade im Homeoffice.',
            'Einen Moment, ich war im Garten.',
            'Danke, ich muss gleich los!',
            'Schön, dass Sie da sind!',
          ][n % 4],
        )
        return
      }
      p.stage = ['', 'Signatur', 'Carport', 'Nachbar', 'Signatur', 'Ausweis', 'Zahlung', 'Karte'][n]
      if ([2, 3, 7].includes(n))
        api.msg(
          'Niemand zu Hause · ' +
            { 2: 'Carport erlaubt', 3: 'Nachbarin fragen', 7: 'Keine Ablage erlaubt' }[n],
        )
      else {
        s.open = n
        api.msg(n === 5 ? 'Mein Ausweis ist abgelaufen.' : 'Guten Tag!')
      }
    })
  }
  if (q) {
    let drive = ride(8)
    if (drive) return drive
    let slot = s.slot ?? [0, 1, 2, 3].find((i) => !s.parcels.some((e) => e.slot === i) && !(s.full && i < 2))
    let pos = [11.25, -121 + slot * 1.4]
    if (s.slot != null)
      return at(pos, 'Fach 0' + (slot + 1) + ' schließen und bestätigen', () => {
        q.slot = slot
        book(s, q, 'Fach 0' + (slot + 1), q.secure ? 'Gesicherte Rückgabe' : 'Abholung')
        s.slot = null
        s.scanner = false
        tone(920)
      })
    if (!h) return take(q)
    return scanner(
      pos,
      (q.secure ? 'Sicherheitsfach ' : 'Abholfach ') + '0' + (slot + 1) + ' · scannen und einlegen',
      () => {
        s.slot = slot
        move(s, q, 'Fach offen')
      },
    )
  }
  let drive = ride(0)
  if (drive) return drive
  if (v.slide) return at(back, 'Schiebetür schließen', () => (v.slide = false))
  if (s.doors) return close()
  let ret = s.parcels.find((e) => e.stage === 'Rückfahrt')
  if (ret || (s.charges && !s.cashout))
    return at([4, 6.3], 'Retoure und ' + s.charges + ' € abgeben', () => {
      if (ret) book(s, ret, 'Depot', 'Retoure abgegeben')
      s.cashout = true
    })
  if (!s.given)
    return at(desk, 'Scanner und Schlüssel abgeben', () => {
      s.given = true
      s.scanner = false
    })
  return at(desk, 'Ausstempeln', () => {
    if (settle(s)) api.bill()
    else api.msg('Wagen im Depot parken und Handbremse anziehen')
  })
}
