const { chromium } = require('playwright'),
  assert = require('node:assert')
;(async () => {
  let mode = process.argv[2] || 'Karriere',
    full = mode === 'Neustadt 01'
  const browser = process.env.FF
    ? await require('playwright').firefox.launch({
        headless: false,
        firefoxUserPrefs: { 'webgl.force-enabled': true, 'gfx.webrender.software': true },
      })
    : await chromium.launch({
        executablePath: '/usr/bin/chromium',
        args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
      })
  let page = await browser.newPage({ viewport: { width: 520, height: 340 } })
  page.on('pageerror', (e) => {
    console.error(e)
    process.exit(1)
  })
  await page.addInitScript((draw) => {
    window.fullDraw = draw
    let callback, now
    for (let method of [
      'drawArrays',
      'drawElements',
      'drawArraysInstanced',
      'drawElementsInstanced',
      'clear',
    ]) {
      let proto = WebGL2RenderingContext.prototype,
        orig = proto[method]
      proto[method] = function (...args) {
        if (window.paint || window.fullDraw) return orig.apply(this, args)
      }
    }
    window.requestAnimationFrame = (f) => (callback = f)
    window.tick = (n = 1) => {
      now = Math.max(now || 0, performance.now())
      while (n-- > 0) callback((now += 101))
    }
    localStorage.setItem('NS-settings', JSON.stringify({ low: true }))
  }, !!process.env.DRAW)
  let ev = (f, x) => page.evaluate(f, x)
  await page.goto('http://127.0.0.1:8123/Neustadt/release/')
  await ev((m) => {
    let o = document.querySelector('#mode')
    o.value = m
    o.onchange({ target: o })
    document.querySelector('#new').click()
    tick()
  }, mode)
  let state = () => ev((m) => JSON.parse(localStorage['NS1:' + m]), mode)
  let tick = (n) => ev((n) => tick(n), n)
  let shot = async (n) => {
    await page.setViewportSize({ width: 980, height: 600 })
    await page.waitForTimeout(140)
    await ev(() => {
      window.paint = true
      tick()
    })
    await page.screenshot({ path: 'work/' + (process.env.FF?'ff-':'') + n + '.jpg' })
    await ev(() => (window.paint = false))
    await page.setViewportSize({ width: 520, height: 340 })
  }
  async function key(k, n = 0) {
    await ev(
      ([code, n]) => {
        if (code === 'Click') {
          view.dispatchEvent(new MouseEvent('mousedown'))
          window.dispatchEvent(new MouseEvent('mouseup'))
          return
        }
        window.dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true }))
        if (n) tick(n)
        window.dispatchEvent(new KeyboardEvent('keyup', { code }))
      },
      [k.length === 1 ? 'Key' + k : k, n],
    )
  }
  let act = async (k = 'F') => {
    await key('X')
    await tick()
    let t = await ev(() => document.querySelector('#prompt').innerText)
    console.log(t)
    if (!t || !(await ev(() => !!document.querySelector('#prompt kbd')))) {
      let s = await state()
      console.log(s.x, s.z, s.v, s.phase, s.rack)
      await shot('error')
      throw Error('Aktion nicht bereit')
    }
    await key(k)
  }
  let walk = async (x, z) => {
    await key('X')
    let a = await state()
    let angle = Math.atan2(a.x - x, a.z - z)
    await ev((d) => {
      view.dispatchEvent(new MouseEvent('mousedown', { button: 2 }))
      window.dispatchEvent(new MouseEvent('mousemove', { movementX: Math.round(d / 0.002) }))
      window.dispatchEvent(new MouseEvent('mouseup'))
    }, a.a - angle)
    let length = Math.hypot(a.x - x, a.z - z)
    await key('W', Math.round(length / 0.4))
    await key('X')
  }
  for (let i = 0; i < 4; i++) await act()
  if (full) {
    await key('Tab')
    await ev(() => {
      document.querySelector('#up1').click()
      document.querySelector('#up1').click()
      document.querySelector('#full').click()
      document.querySelector('#pick0').click()
    })
  }
  for (let i = 0; i < (full ? 8 : 1); i++) {
    await walk(-2, 3.8)
    await act()
    if (i === 0) {
      await page.reload()
      await ev((m) => {
        mode.value = m
        mode.onchange({ target: mode })
        resume.click()
        tick()
      }, mode)
      assert((await state()).parcels.some((p) => p.loc === 'Hand'))
    }
    await walk(-0.3, 3.9)
    if (!i) await act()
    await act()
  }
  if (full) {
    for (let i = 0; i < 8; i++) {
      await act()
      let s = await state()
      if (!s.rack.length) break
      // Manually continue unloading before refilling
      await key('Tab')
      await ev(() => document.querySelector('#unload').click())
    }
    for (let i = 0; i < 8; i++) {
      await walk(-2, 3.8)
      await act()
      await walk(-0.3, 3.9)
      await act()
    }
  }
  await act()
  await act()
  async function driver() {
    let { v } = await state()
    await walk(-1.85, v.z + 3.45)
    await walk(-1.85, v.z - 1)
    await act()
    await key('I')
    await key('U')
    await key('B')
    assert((await state()).driving)
  }
  async function drive(z) {
    let v = (await state()).v,
      dir = z < v.z ? 'W' : 'S',
      r = Math.abs(z - v.z)
    let i = 0
    while (r > Math.max(1.3, v.s * v.s * 0.07) && i++ < 100) {
      let n = Math.max(1, Math.min(15, Math.floor((r - v.s * v.s * 0.07) / 1.45)))
      await key(dir, n)
      await key('X')
      v = (await state()).v
      r = Math.abs(z - v.z)
    }
    await key('B')
    await tick(16)
    await key('X')
    v = (await state()).v
    console.log('Halt', v.z, z)
    assert(Math.abs(v.z - z) < 6)
    await act()
    await walk(-1.92, v.z + 3.95)
  }
  await driver()
  await shot('cockpit')
  let zs = full ? [-24, -24, -42, -62, -84, -106, -128, -150] : [-24]
  async function scan() {
    if (!(await state()).scanner) await act('ShiftLeft')
    await page.waitForTimeout(300)
    await act('Click')
  }
  for (let [i, z] of zs.entries()) {
    if (!i || z !== zs[i - 1]) await drive(z)
    let { v } = await state(),
      back = async () => {
        await walk(2, v.z + 4)
        await walk(0.05, v.z + 4.12)
      }
    await walk(-0.2, v.z + 4.1)
    if (!i || z !== zs[i - 1]) {
      await act()
      await act()
    }
    if (i === 0) {
      await tick(4)
      await shot('cargo')
      if (full) {
        await key('O')
        await scan()
        assert((await ev(() => toast.textContent)).includes('statt'))
        await key('G')
      }
    }
    await act()
    await scan()
    if (i === 0) {
      await key('ShiftLeft')
      await shot('scanner')
      await key('ShiftLeft')
    }
    await walk(2, v.z + 4)
    if (z === -84) {
      await walk(9.1, z + 3)
      await act()
    }
    await walk(10.85, z)
    await act()
    if (z === -42) {
      await walk(10.7, z + 4)
      await act()
      await ev(() => (window.paint = true))
      await scan()
      await page.waitForTimeout(200)
      await ev(() => (window.paint = false))
    } else if (z === -62) {
      await walk(10.7, z + 4)
      await act()
      await scan()
      await tick(18)
      await key('F')
      assert.equal((await state()).parcels[3].stage, 'Nachbarkarte')
      await walk(11, z + 1.4)
      await act()
    } else if (z === -150) {
      await walk(11, z + 1.4)
      await act()
    } else {
      if (z === -128) await scan()
      await scan()
      if (!i) {
        await key('Click')
        await tick(5)
        await shot('signature')
      }
      await tick(18)
      if (z === -128) await scan()
    }
    await back()
    if ([-106, -128, -150].includes(z)) await act()
    if (z !== zs[i + 1]) {
      if ((await state()).rack.length || (await state()).parcels.some((p) => p.loc === 'Transport'))
        await act()
      await act()
      await driver()
    }
  }
  if (full) {
    await drive(-174)
    let { v } = await state()
    await walk(0, v.z + 4)
    await act()
    await act()
    for (let j = 0; j < 2; j++) {
      await act()
      await walk(2, v.z + 4)
      await walk(10.6, -173 + j * 1.4)
      await scan()
      await act()
      await walk(2, v.z + 4)
      await walk(0.05, v.z + 4)
    }
    await act()
    await act()
    await driver()
  }
  await drive(0)
  if (full) {
    await walk(-2, 3.9)
    await act()
  }
  await walk(-3, 3.6)
  await act()
  await act()
  let end = await state()
  if (full) {
    assert.equal(end.proof.filter((e) => e.kind.startsWith('Unterschrift')).length, 5)
    assert.deepEqual(
      end.parcels.filter((e) => e.slot != null).map((e) => e.slot),
      [2, 3],
    )
    assert(end.cashout)
    assert(end.proof.find((e) => e.photo))
  }
  assert.equal(end.phase, 6)
  console.log(end.bill)
  assert.equal(end.money, full ? 109 : 91)
  await page.reload()
  await ev((m) => {
    mode.value = m
    mode.onchange({ target: mode })
    resume.click()
    next.click()
    tick()
  }, mode)
  assert.equal((await state()).day, 2)
  assert.equal((await state()).money, end.money)
  console.log('PASS', mode)
  await browser.close()
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
