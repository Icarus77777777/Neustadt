const { firefox } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  let b = process.env.CHROMIUM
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
    for (let name of ['Tag', 'Nacht', 'Regen']) {
      let p = await b.newPage({ viewport: { width: 1280, height: 720 } })
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url())
      })
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      await p.goto(process.env.URL || 'http://127.0.0.1:8080/')
      await p.evaluate(async (name) => {
        const { shift } = await import('./tour.js')
        let s = shift()
        Object.assign(s, {
          driving: true,
          phase: 5,
          gate: true,
          a: 0,
          pitch: -0.18,
          wet: +(name === 'Regen'),
          time: name === 'Nacht' ? 1200 : 480,
          rain: name === 'Regen',
          secured: true,
        })
        s.rack = [s.parcels[0].id]
        s.parcels[0].loc = 'Regal'
        Object.assign(s.v, { z: -34, motor: true, park: false, belt: true })
        localStorage['NS1:Karriere'] = JSON.stringify(s)
        localStorage['NS-settings'] = JSON.stringify({ freeMouse: true })
      }, name)
      await p.reload()
      await p.click('#resume')
      if (name === 'Nacht') await p.keyboard.press('l')
      if (name === 'Regen') await p.keyboard.press('v')
      await p.keyboard.press('j')
      await p.waitForTimeout(1000)
      await p.keyboard.down('w')
      await p.waitForTimeout(1300)
      await p.screenshot({ path: 'Fahrt' + name + '.jpg', quality: 90 })
      await p.keyboard.up('w')
      await p.keyboard.press('x')
      let first = await p.evaluate(() => JSON.parse(localStorage['NS1:Karriere']).v)
      assert(first.s > 0 && first.z < -34)
      await p.keyboard.press('i')
      await p.keyboard.press('r')
      await p.keyboard.press('b')
      await p.waitForTimeout(1750)
      let state = await p.evaluate(async () => {
        const { van, light, wiper } = await import('./world.js')
        const blink = []
        for (let i = 0; i < 15; i++) {
          await new Promise((r) => requestAnimationFrame(r))
          blink.push(
            van.children.filter(
              (o) => o.isMesh && o.material.isMeshBasicMaterial && o.material.color.getHex() === 0xffbe05,
            ).length,
          )
        }
        return {
          blink,
          motor: JSON.parse(localStorage['NS1:Karriere']).v.motor,
          light: light.visible,
          wipe: wiper.rotation.z,
        }
      })
      console.log(name, first.z, state)
      assert(state.motor && Math.max(...state.blink) >= 4 && Math.min(...state.blink) === 0)
      await p.keyboard.press('f')
      await p.keyboard.down('d')
      await p.waitForTimeout(540)
      await p.keyboard.up('d')
      await p.keyboard.press('x')
      const prev = await p.evaluate(() => JSON.parse(localStorage['NS1:Karriere']))
      await p.keyboard.down('w')
      await p.waitForTimeout(610)
      await p.screenshot({ path: 'Weg' + name + '.jpg', quality: 90 })
      await p.keyboard.up('w')
      await p.keyboard.press('x')
      let s = await p.evaluate(() => JSON.parse(localStorage['NS1:Karriere']))
      assert(!s.driving && !s.v.motor && Math.hypot(s.x - prev.x, s.z - prev.z) > 0.5)
      await p.close()
    }
    console.log(errors)
    assert.equal(errors.length, 0)
  } finally {
    await b.close()
  }
})()
