const { firefox } = require('playwright')
;(async () => {
  let b = await firefox.launch({
    headless: false,
    firefoxUserPrefs: { 'webgl.force-enabled': true, 'gfx.webrender.software': true },
  })
  try {
    let url = process.env.URL || 'http://127.0.0.1:8080/'
    for (let n of (
      process.env.SHOTS ||
      'Optionen,Scanner,Tour,Elektro,Koffer,Laderaum,Signatur,Abfahrt,Sortierung,Rollcontainer,Villa,Markt,Gasse,Bus,Umleitung'
    ).split(',')) {
      const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
      p.on('pageerror', (e) => console.error(e))
      p.on('response', (r) => {
        if (r.status() >= 400) console.log(r.status(), r.url())
      })
      p.on('console', (m) => {
        if (m.type() === 'error') console.log(m.text())
      })
      await p.goto(url)
      await p.evaluate(async (n) => {
        let { shift, move } = await import('./tour.js'),
          s = shift('Neustadt 01'),
          p = s.parcels[0]
        Object.assign(s, { phase: 4, gate: true, x: -7, z: -9, a: -2.48, pitch: 0.1 })
        if (n === 'Optionen') Object.assign(s, { x: -7, z: -9, a: 0, pitch: -0.12 })
        if (n === 'Rollcontainer') Object.assign(s, { x: 1, z: 9.66, a: Math.PI, pitch: -0.24 })
        if (n === 'Villa') Object.assign(s, { x: 58, z: -118, a: -Math.PI / 2, pitch: 0.115 })
        if (n === 'Markt') Object.assign(s, { x: -51, z: -51, a: -1.19, pitch: 0.08 })
        if (n === 'Gasse') Object.assign(s, { x: -54, z: -38, a: 0, pitch: -0.09 })
        if (n === 'Bus') Object.assign(s, { x: -32, z: -88, a: -1.375, pitch: -0.07 })
        if (n === 'Umleitung') {
          Object.assign(s, { a: 0, driving: true, phase: 5, detour: true, pitch: -0.2 })
          Object.assign(s.v, { z: -22, motor: true, belt: true, park: false })
        }
        if (n === 'Koffer') s.v.kind = 'cargo'
        if (n === 'Sortierung') Object.assign(s, { x: -0.56, z: 5.05, pitch: -0.11, a: 2.52 })
        if (['Scanner', 'Signatur', 'Elektro', 'Abfahrt', 'Laderaum'].includes(n)) {
          for (let item of [...s.parcels].reverse()) move(s, item, 'Regal')
          s.phase = 5
          s.secured = true
          if (n === 'Elektro' || n === 'Abfahrt') {
            s.driving = true
            s.pitch = -0.22
            s.a = 0
            Object.assign(s.v, {
              kind: n === 'Elektro' ? 'electric' : 'standard',
              motor: true,
              belt: true,
              park: false,
            })
          } else if (n === 'Laderaum')
            Object.assign(s, { doors: true, secured: false, x: 0, z: 4.19, pitch: -0.045, a: 0 })
          else {
            move(s, p, 'Hand')
            Object.assign(s, {
              x: -0.09,
              z: -38.65,
              pitch: -0.115,
              a: 0,
              scanner: true,
              doors: true,
              secured: false,
            })
            s.v.z = -43
            if (n === 'Signatur') {
              Object.assign(s, { open: 1, x: 10.45, z: -43.3, a: -1.705, pitch: -0.16 })
              p.scanned = true
              p.stage = 'Signatur'
            }
          }
        }
        localStorage['NS1:Neustadt 01'] = JSON.stringify(s)
        mode.value = s.mode
        mode.dispatchEvent(new Event('change'))
      }, n)
      if (n === 'Optionen') {
        await p.click('#options')
        for (const id of ['large', 'contrast', 'fps', 'low', 'guides', 'freeMouse'])
          await p.locator('#' + id).click()
        for (const id of ['fov', 'sens', 'volume', 'bob']) {
          await p.locator('#' + id).focus()
          await p.keyboard.press('ArrowRight')
        }
        await p.click('#KeyX')
        await p.keyboard.press('y')
        await p.click('#back')
        await p.reload()
        await p.waitForTimeout(380)
        const saved = await p.evaluate(() => JSON.parse(localStorage['NS-settings']))
        if (
          saved.keys.KeyX !== 'KeyY' ||
          saved.bob <= 0 ||
          saved.volume <= 0.55 ||
          saved.sens <= 2 ||
          saved.fov !== 73 ||
          !saved.contrast ||
          !saved.large ||
          !saved.low ||
          saved.guides ||
          !saved.fps ||
          !saved.freeMouse
        )
          throw Error(JSON.stringify(saved))
        await p.selectOption('#mode', 'Neustadt 01')
      }
      await p.click('#resume')
      await p.waitForTimeout(700)
      if (n === 'Optionen') {
        await p.keyboard.down('w')
        const values = await p.evaluate(async () => {
          let { cam } = await import('./world.js'),
            ys = []
          for (let i = 0; i < 14; i++) {
            await new Promise((r) => requestAnimationFrame(r))
            ys.push(cam.position.y)
          }
          return [Math.max(...ys) - Math.min(...ys), cam.fov, document.body.className]
        })
        await p.keyboard.up('w')
        if (values[0] <= 0.0001 || values[1] !== 73 || !values[2].includes('large')) throw Error(values)
        console.log(values)
        await p.keyboard.press('Escape')
      }
      if (n === 'Rollcontainer') {
        await p.keyboard.down('w')
        await p.waitForTimeout(960)
        await p.keyboard.up('w')
        await p.keyboard.press('Escape')
        await p.waitForTimeout(300)
        if (!(await p.evaluate(() => JSON.parse(localStorage['NS1:Neustadt 01']).cages[2] > 12)))
          throw Error('Rollcontainer')
        await p.click('#continue')
        await p.waitForTimeout(400)
      }
      if (n === 'Umleitung') await p.keyboard.press('n')
      if (n === 'Tour') {
        await p.keyboard.press('Tab')
        await p.click('#district')
        const row = p.locator('.row').nth(1)
        const first = () =>
          p.evaluate(() => JSON.parse(localStorage['NS1:Neustadt 01']).parcels.map((e) => e.id))
        const before = await first()
        await row.focus()
        await p.keyboard.press('Alt+ArrowUp')
        if ((await first())[0] !== before[1] || before[1] === before[0]) throw Error('Alt+Pfeil')
        await p.locator('.row').first().dragTo(p.locator('.row').nth(1))
        if ((await first())[0] !== before[0]) throw Error('Ziehen')
        console.log('Reihenfolge geprüft')
        await p.click('#optimize')
        if (
          !(await p.evaluate(() => JSON.parse(localStorage['NS1:Neustadt 01']).parcels[0].type === 'Express'))
        )
          throw Error('Route')
      }
      if (n === 'Signatur') {
        await p.mouse.click(640, 360)
        await p.waitForTimeout(680)
      }
      if (n === 'Scanner') {
        await p.keyboard.press('r')
        await p.mouse.click(640, 360)
        if (await p.evaluate(() => JSON.parse(localStorage['NS1:Neustadt 01']).parcels[0].scanned))
          throw Error('wrong side')
        await p.keyboard.press('r')
        await p.waitForTimeout(3100)
      }
      await p.screenshot({ path: 'Test' + n + '.jpg', quality: 92 })
      if (n === 'Scanner') {
        await p.mouse.click(640, 360)
        if (!(await p.evaluate(() => JSON.parse(localStorage['NS1:Neustadt 01']).parcels[0].scanned)))
          throw Error('no scan')
      }
      console.log(n)
      await p.close()
    }
  } finally {
    await b.close()
  }
})()
