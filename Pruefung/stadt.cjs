const assert = require('node:assert/strict')
const { chromium } = require('playwright')
;(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader'],
  })
  let p = await b.newPage({ viewport: { width: 1280, height: 720 } }),
    errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e.message)
  })
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  let go = (key) => p.keyboard.press(key),
    hit = (id) => p.locator('#' + id).click({ timeout: 4500 }),
    wait = (n) => p.waitForTimeout(n)
  const shot = async (n) => {
    await wait(430)
    await p.screenshot({ path: 'Neu' + n + '.jpg', quality: 90 })
  }
  const read = () => p.evaluate(() => JSON.parse(localStorage['NS1:Stammbezirk']))
  const action = async () => {
    await go('x')
    await wait(220)
    console.log(await p.locator('#prompt').innerText())
    await go('f')
    await wait(260)
  }
  try {
    await p.addInitScript(
      () => (localStorage['NS-settings'] = JSON.stringify({ freeMouse: true, low: true })),
    )
    await p.goto(process.env.URL || 'http://127.0.0.1:8080/')
    await shot('Start')
    await hit('help')
    await hit('back')
    await hit('profiles')
    await hit('profile1')
    await hit('new')
    await wait(460)
    assert(await p.evaluate(() => !!localStorage['NS1:P1:Karriere']))
    await p.reload()
    await p.selectOption('#mode', 'Stammbezirk')
    await hit('new')
    await shot('Besprechung')
    await hit('accept')
    await go('Tab')
    await hit('planMap')
    await shot('Plan')
    await hit('back')
    await hit('continue')
    await go('1')
    await hit('forecast')
    await shot('Scanner')
    await hit('closePhone')
    async function load(n, extra = {}, a = {}) {
      await p.reload()
      await p.evaluate(
        async ([n, extra, a]) => {
          const { shift, move, stops } = await import('./tour.js'),
            s = shift('Stammbezirk', { count: 1, area: 2 })
          let item = s.parcels[0]
          item.n = n
          let [, , , z, x] = stops[n]
          Object.assign(s, { phase: 5, x: x + 10.72, z, a: -Math.PI / 2, pitch: -0.08, gate: true }, extra)
          Object.assign(s.v, { x, z })
          move(s, item, 'Hand')
          Object.assign(item, { scanned: true }, a)
          localStorage['NS1:Stammbezirk'] = JSON.stringify(s)
        },
        [n, extra, a],
      )
      await p.selectOption('#mode', 'Stammbezirk')
      await hit('resume')
      await wait(400)
    }
    await load(33, { x: 0, z: -213.6, a: 0, pitch: -0.08 })
    for (const [id, expected] of [
      ['rearLeft', 'left'],
      ['slide', 'left'],
      ['rearRight', true],
      ['rearLeft', 'right'],
      ['rearRight', false],
    ]) {
      await go('2')
      await hit(id)
      await wait(350)
      assert.equal((await read()).doors, expected)
      if (id === 'rearLeft' && expected === 'left') {
        await shot('Heck')
        await p.reload()
        await p.selectOption('#mode', 'Stammbezirk')
        await hit('resume')
        await wait(350)
        assert.equal((await read()).doors, 'left')
      }
    }
    console.log('Hecktüren und Speicherstand OK')
    await load(33, { x: -158, z: -297, a: 0, pitch: -0.05, season: 2 })
    await shot('Kreisel')
    await load(33, { x: -171, z: -313, a: 1.55, season: 2 })
    await shot('Markt')
    await load(33, { x: 2.9, z: -218, a: Math.PI / 2, ice: true, season: 3 })
    await go('2')
    await hit('slide')
    await shot('Seite')
    assert((await read()).v.slide)
    for (const id of ['slide', 'door', 'loadLight', 'fastWipe', 'windowOpen', 'glove']) {
      await go('2')
      await hit(id)
      await wait(300)
      assert.equal((await read()).v[id], id !== 'slide')
    }
    await go('2')
    await p.locator('#seat').focus()
    await go('ArrowRight')
    await hit('closeVan')
    assert(Math.abs((await read()).v.seat - 0.01) < 0.0001)
    await load(33, { x: 3, z: -187, a: 0.1, ice: true, season: 3 })
    await shot('Winter')
    await load(33, { x: 2, z: -208, a: -0.72 })
    await shot('Kastanienring')
    await load(33)
    await shot('Eingang')
    await action()
    await hit('ring1')
    await shot('Haus')
    assert.equal((await read()).inside, 33)
    const walk = async () => {
      for (let i = 0; i < 24; i++) {
        await go('x')
        await wait(80)
        if (await p.locator('#prompt kbd').count()) return
        await p.keyboard.down('w')
        await wait(195)
        await p.keyboard.up('w')
      }
      throw Error('Kein Zugang ' + (await read()).x + '/' + (await read()).z)
    }
    await walk(1740)
    await action()
    await hit('level1')
    assert.equal((await read()).floor, 1)
    await walk(760)
    await action()
    await go('ShiftLeft')
    await wait(400)
    await p.mouse.click(640, 360)
    await p.waitForFunction(
      () => JSON.parse(localStorage['NS1:Stammbezirk']).parcels[0].stage === 'fertig',
      null,
      { timeout: 20000 },
    )
    assert.equal((await read()).parcels[0].stage, 'fertig')
    await walk(700)
    await action()
    await hit('level0')
    await walk(1920)
    await action()
    assert.equal((await read()).inside, null)
    console.log('Aufzug OK')
    await load(45)
    await action()
    await walk()
    await action()
    await shot('Empfang')
    await walk()
    await action()
    await go('ShiftLeft')
    await wait(420)
    await p.mouse.click(640, 360)
    await p.waitForFunction(
      () => JSON.parse(localStorage['NS1:Stammbezirk']).parcels[0].stage === 'fertig',
      null,
      { timeout: 20000 },
    )
    assert.equal((await read()).parcels[0].stage, 'fertig')
    await walk()
    await action()
    await load(35)
    await action()
    await hit('locker')
    await walk()
    await action()
    await p.selectOption('#pickPlace', { label: 'Depot Nord' })
    await hit('write')
    assert((await p.locator('#note').innerText()).includes('Falscher'))
    await p.selectOption('#pickPlace', { label: 'Packstation 01' })
    await hit('write')
    assert.equal((await read()).parcels[0].stage, 'Einladen')
    await load(35)
    await action()
    await shot('Wahl')
    await hit('second')
    assert.equal((await read()).parcels[0].stage, 'Zurückstellen')
    await load(36, { x: 0, z: -293 }, { scanned: false, type: 'Etikett beschädigt' })
    await action()
    await p.fill('#code', 'X')
    await hit('check')
    assert(await p.locator('#err').innerText())
    await p.fill('#code', (await read()).parcels[0].id)
    await hit('check')
    assert((await read()).parcels[0].scanned)
    await go('1')
    await hit('damage')
    await hit('dmg0')
    await wait(800)
    assert((await read()).proof.some((e) => e.photo))
    await go('Tab')
    await hit('pic0')
    await p.locator('#picture img').waitFor({ timeout: 4000 })
    await hit('continue')
    await load(33, { phase: 6, bill: [], money: 120 }, { loc: 'Empfänger', stage: 'fertig' })
    await hit('equipment')
    await hit('shop0')
    await hit('back')
    await hit('evening')
    await shot('Wohnung')
    await walk(950)
    await action()
    await walk(1360)
    await action()
    await walk(1610)
    await action()
    assert.equal((await read()).day, 2)
    assert.deepEqual(errors, [])
    console.log('PASS Stadttour')
  } catch (e) {
    await shot('Fehler')
    console.log(e, errors)
    process.exitCode = 1
  } finally {
    await b.close()
  }
})()
