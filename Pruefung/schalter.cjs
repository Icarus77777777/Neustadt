const { firefox } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  let browser = process.env.CHROMIUM
    ? await require('playwright').chromium.launch({
        executablePath: process.env.CHROMIUM,
        args: ['--enable-unsafe-swiftshader'],
      })
    : await firefox.launch({
        headless: false,
        firefoxUserPrefs: { 'webgl.force-enabled': true, 'gfx.webrender.software': true },
      })
  let errors = []
  try {
    for (let lock of [true, false]) {
      let p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url())
      })
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      await p.addInitScript((lock) => {
        localStorage['NS-settings'] = JSON.stringify({ low: true, freeMouse: !lock })
        window.sounds = []
        let start = OscillatorNode.prototype.start
        OscillatorNode.prototype.start = function (...args) {
          sounds.push(this.frequency.value)
          return start.apply(this, args)
        }
      }, lock)
      await p.goto(process.env.URL || 'http://127.0.0.1:8080/')
      const ids = await p.evaluate(async () => {
        let s = (await import('./tour.js')).shift()
        Object.assign(s, {
          driving: true,
          phase: 5,
          gate: true,
          a: 0,
          pitch: -0.18,
          wet: 1,
          rain: true,
          secured: true,
        })
        s.rack = [s.parcels[0].id]
        s.parcels[0].loc = 'Regal'
        localStorage['NS1:Karriere'] = JSON.stringify(s)
        mode.dispatchEvent(new Event('change'))
        const { cam, van, light, wiper } = await import('./world.js')
        const { project, focus, switches } = await import('./cockpit.js')
        const T = await import('./three.js')
        window.aimAt = async (k, lock) => {
          const [x, y] = project(k),
            d = new T.Vector3((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.4)
              .unproject(cam)
              .sub(cam.position)
              .normalize()
          let v = JSON.parse(localStorage['NS1:Karriere'])
          let movementX = Math.round((v.a - Math.atan2(-d.x, -d.z)) * 500),
            movementY = Math.round((v.pitch - Math.asin(d.y)) * 500)
          if (!lock) view.dispatchEvent(new MouseEvent('mousedown', { button: 2 }))
          window.dispatchEvent(new MouseEvent('mousemove', { movementX, movementY }))
          if (!lock) window.dispatchEvent(new MouseEvent('mouseup'))
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
          return project(k)
        }
        window.inspect = () => {
          let v = JSON.parse(localStorage['NS1:Karriere']).v
          return {
            v,
            k: focus(),
            light: light.visible,
            lever: project('KeyB'),
            visor: project('KeyY'),
            wiper: wiper.rotation.z,
            cabin: van.children.find((m) => m.isPointLight && m.name === 'Kabinenlicht').intensity,
            horn: sounds.filter((n) => n === 290).length,
          }
        }
        return switches
      })
      await p.click('#resume')
      await p.waitForTimeout(600)
      assert.equal(await p.evaluate(() => !!document.pointerLockElement), lock)
      let read = () => p.evaluate(() => inspect())
      let hit = async (k) => {
        await p.keyboard.press('KeyX')
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
        const [x, y] = await p.evaluate(([k, l]) => aimAt(k, l), [k, lock])
        if (!lock) await p.mouse.move(x, y)
        let before = await read()
        assert.equal(before.k, k, JSON.stringify([k, x, y, before.k, lock]))
        await p.mouse.down()
        if (k === 'KeyH') await p.waitForTimeout(470)
        await p.mouse.up()
        if (k === 'KeyN') return
        await p.waitForTimeout(270)
        let after = await read()
        const prop = {
          KeyI: 'motor',
          KeyB: 'park',
          KeyV: 'wipe',
          KeyK: 'cabin',
          KeyY: 'visor',
          KeyR: 'reverse',
          KeyL: 'light',
          KeyJ: 'hazard',
          KeyU: 'belt',
          KeyQ: 'ind',
          KeyE: 'ind',
        }[k]
        if (prop) {
          assert.equal(after.v[prop], prop === 'ind' ? (k === 'KeyQ' ? 1 : 2) : !before.v[prop], k)
          if (k === 'KeyB') assert.notDeepEqual(before.lever, after.lever)
          if (k === 'KeyY') assert.notDeepEqual(before.visor, after.visor)
          if (k === 'KeyK') assert(after.cabin > 0)
          if (k === 'KeyV') assert.notEqual(before.wiper, after.wiper)
          if (k === 'KeyL') assert(after.light)
          await p.keyboard.press(k)
          assert.equal(!!(await read()).v[prop], !!before.v[prop])
        }
        if (k === 'KeyH') {
          assert(after.horn > before.horn + 1)
          await p.waitForTimeout(300)
          assert.equal((await read()).horn, after.horn)
        }
        if (k === 'Right' || k === 'Left') assert.equal(after.v.side, +(k === 'Right'))
        if (k === 'Plus' || k === 'Minus')
          assert.notEqual(after.v['mirror' + after.v.side], before.v['mirror' + after.v.side])
        console.log(lock ? 'Mitte' : 'Frei', k, 'OK')
      }
      for (let k of ids.filter((k) => k !== 'KeyN')) await hit(k)
      await hit('Left')
      await hit('Minus')
      await hit('Plus')
      await hit('KeyN')
      await p.click('#visits')
      await p.click('#order button')
      await p.click('#route')
      await p.click('#zoom')
      assert((await read()).v.zoom)
      await p.waitForTimeout(500)
      await p.keyboard.press('KeyI')
      assert((await read()).v.motor)
      await p.keyboard.press('KeyF')
      assert.equal(await p.evaluate(() => JSON.parse(localStorage['NS1:Karriere']).driving), false)
      console.log('Navi und Aussteigen OK')
      await p.close()
    }
    console.log(errors)
    assert.equal(errors.length, 0)
  } finally {
    await browser.close()
  }
})()
