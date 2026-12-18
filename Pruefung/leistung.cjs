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
    for (let drive of [false, true]) {
      let p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url())
      })
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      let fixture = null
      if (drive) {
        const { shift, move } = await import('../release/tour.js')
        const state = shift()
        delete state.city
        move(state, state.parcels[0], 'Regal')
        Object.assign(state, { phase: 5, driving: true, secured: true, money: 134, xp: 5 })
        Object.assign(state.v, { x: 300, z: -180, motor: true, belt: true })
        fixture = JSON.parse(JSON.stringify(state))
      }
      await p.addInitScript(
        ([s, low]) => {
          localStorage.setItem('NS-settings', JSON.stringify({ low, fps: true }))
          if (s) localStorage.setItem('NS1:Karriere', JSON.stringify(s))
        },
        [fixture, !!process.env.LOW],
      )
      await p.goto(process.env.URL || 'http://127.0.0.1:8080/')
      await p.click(drive ? '#resume' : '#new')
      await p.waitForTimeout(1000)
      console.log(
        await p.evaluate(async () => {
          const { scene, free, update } = await import('./world.js'),
            { sites } = await import('./streets.js')
          const { shift } = await import('./tour.js')
          let signs = [],
            nos = [],
            materials = new Set()
          scene.traverse((o) => {
            if (o.userData.text) signs.push(o.userData.text)
            if (o.userData.house) {
              nos.push(o.userData.text)
              materials.add(o.material.uuid)
            }
          })
          if (signs.some((t) => t.includes('Neubaugebiet')) || nos.length !== 79 || materials.size < 12)
            throw Error('Fassade')
          for (let [x, z] of sites.slice(1)) {
            let s = { v: { x, z, a: 0 }, gate: true, x: x + 2, z: z + 4 }
            for (let [X, Z] of [
              [x + 5, z + 4],
              [x + 5, z],
              [x + 11.25, z],
            ]) {
              let a = s.x,
                b = s.z
              for (let i = 1; i <= 35; i++) {
                const u = a + ((X - a) * i) / 35,
                  v = b + ((Z - b) * i) / 35
                if (x === 54 && z === -118 && u >= 58) {
                  const state = shift()
                  Object.assign(state, { x: s.x, z: s.z, v: { ...state.v, x, z } })
                  update(state, 0.04, false, false)
                }
                if (!free(s, u, v)) throw Error('Weg ' + u + ' ' + v)
                s.x = u
                s.z = v
              }
            }
          }
          return [signs.length, nos, !!document.pointerLockElement, view.width, view.height]
        }),
      )
      if (drive) {
        let [orig, m] = await p.evaluate(() =>
          ['NS1:Karriere.vorStadt', 'NS1:Karriere'].map((k) => JSON.parse(localStorage[k])),
        )
        assert.deepEqual(orig, fixture)
        for (let k of ['money', 'xp', 'rack', 'proof', 'parcels', 'day', 'phase'])
          assert.deepEqual(orig[k], m[k])
        assert.equal(m.v.z, -43)
        assert.equal(m.city, 2)
        console.log('Migration OK')
        await p.keyboard.press('b')
        await p.keyboard.down('w')
      }
      let result = await p.evaluate(async () => {
        let now = performance.now(),
          n = 0
        await new Promise((done) => {
          function go() {
            n++
            if (performance.now() - now >= 5000) done()
            else requestAnimationFrame(go)
          }
          requestAnimationFrame(go)
        })
        const elapsed = performance.now() - now
        return {
          frames: n,
          ms: elapsed,
          fps: ((n * 1000) / elapsed).toFixed(1),
          pos: JSON.parse(localStorage['NS1:Karriere']).v.z,
        }
      })
      console.log(drive ? 'Fahrt' : 'Hof', result)
      if (drive) {
        await p.keyboard.up('w')
        assert(result.pos < -43)
      }
      await p.keyboard.press('Escape')
      await p.waitForTimeout(400)
      await p.close()
    }
    console.log(errors)
    assert.equal(errors.length, 0)
  } finally {
    await browser.close()
  }
})()
