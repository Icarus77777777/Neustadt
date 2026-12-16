const { firefox } = require('playwright')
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
  let p = await b.newPage({ viewport: { width: 896, height: 504 } })
  let errors = []
  p.on('pageerror', (e) => {
    errors.push(e)
    console.log(e)
  })
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
    if (['log', 'error'].includes(m.type())) console.log(m.text().slice(0, 250))
  })
  await p.addInitScript(() => {
    HTMLCanvasElement.prototype.requestPointerLock = () => Promise.resolve()
    localStorage.setItem('NS-settings', JSON.stringify({ low: true }))
    let callback,
      t = 0
    if (location.search.includes('quick'))
      for (let k of ['drawArrays', 'drawArraysInstanced', 'drawElements', 'drawElementsInstanced', 'clear']) {
        let proto = WebGL2RenderingContext.prototype,
          orig = proto[k]
        proto[k] = function (...args) {
          if (!window.fast || window.fast % 24 === 0) return orig.apply(this, args)
        }
      }

    window.requestAnimationFrame = (f) => (callback = f)
    window.tick = (n = 1) => {
      t = Math.max(performance.now(), t)
      while (n-- > 0) {
        window.fast = (window.fast || 0) + 1
        callback((t += 101))
      }
    }
  })
  try {
    await p.goto(process.env.URL || 'http://127.0.0.1:8080/')
    const install = async (test) => {
      const { shift } = await import('./tour.js'),
        { task } = await import('./actions.js'),
        { focus, project, switches } = await import('./cockpit.js')
      let read = () => JSON.parse(localStorage['NS1:Neustadt 01'])
      const key = (k, n = 0) => {
        let code = k.length === 1 ? 'Key' + k : k
        window.dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true }))
        if (n) tick(n)
        window.dispatchEvent(new KeyboardEvent('keyup', { code }))
      }
      let turn = (angle, pitch) => {
        key('X')
        let s = read()
        view.dispatchEvent(new MouseEvent('mousedown', { button: 2 }))
        window.dispatchEvent(
          new MouseEvent('mousemove', {
            movementX: Math.round((s.a - angle) * 500),
            movementY: Math.round((s.pitch - pitch) * 500),
          }),
        )
        window.dispatchEvent(new MouseEvent('mouseup'))
        tick()
      }
      let mouse = (x, y) => {
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y }))
        view.dispatchEvent(new MouseEvent('mousedown', { clientX: x, clientY: y }))
        window.dispatchEvent(new MouseEvent('mouseup'))
      }
      let walk = (x, z) => {
        key('X')
        let s = read()
        turn(Math.atan2(s.x - x, s.z - z), -0.12)
        key('W', Math.round(Math.hypot(x - s.x, z - s.z) / 0.4))
        key('X')
      }
      let act = async () => {
        key('X')
        tick()
        let s = read(),
          a = task(s, {})
        console.log(a.text, document.querySelector('#prompt').innerText)
        if (!document.querySelector('#prompt kbd')) throw Error('Not ready ' + s.x + ' ' + s.z + ' ' + a.pos)
        if (a.key === 'Click') {
          await new Promise((r) => setTimeout(r, 300))
          mouse(410, 240)
        } else key(a.key)
        tick()
      }
      Object.assign(window, { key, read, turn, mouse, walk, act })
      mode.value = 'Neustadt 01'
      mode.dispatchEvent(new Event('change'))
      if (test === 'resume') document.querySelector('#resume').click()
      else document.querySelector('#new').click()
      tick()
    }
    await p.evaluate(install, 'first')
    await p.evaluate(async () => {
      walk(-12, 5.2)
      await act()
      walk(-8.3, 5.35)
      await act()
      walk(-6.5, 5.35)
      await act()
      await act()
      walk(-2.2, 4.7)
      await act()
      walk(-2, 5.86)
      key('Tab')
      document.querySelector('#up1').click()
      document.querySelector('#up1').click()
      document.querySelector('#full').click()
      document.querySelector('#pick0').click()
      await act()
      walk(0, 4.38)
      await act()
      await act()
      key('Tab')
      document.querySelector('#unload').click()
      await act()
      for (let j = 0; j < 8; j++) {
        walk(-2, 5.86)
        await act()
        walk(0, 4.38)
        await act()
      }
      walk(0, 1.96)
      if (read().z > 2.32) throw Error('Laderaum ' + read().z)
      console.log('Im Laderaum', read().z)
      walk(0, 4.38)
      await act()
      await act()
      walk(-1.96, 4)
      walk(-1.96, -1.2)
      await act()
      if (read().rack.length !== 8 || !read().driving) throw Error('Beladung')
    })
    await p.reload()
    await p.evaluate(install, 'resume')
    const { command, routes } = await import('./steer.mjs')
    await p.addScriptTag({ content: 'window.command=' + command.toString() })
    await p.evaluate(
      async ([test, routes]) => {
        let drive = async (n) => {
          let pts = routes[n]
          key('X')
          for (let j = 0; j < 800; j++) {
            let a = command(read().v, pts, n === 'dock')
            if (a.includes('B')) {
              key('B')
              tick(8)
              key('X')
              break
            }
            for (let k of a) window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Key' + k }))
            tick()
            for (let k of a) window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Key' + k }))
            key('X')
            if (j % 45 === 0) await new Promise((r) => setTimeout(r, 5))
          }
          let v = read().v
          console.log('HALT', n, v.x, v.z, v.s)
          if (v.s || !v.park) throw Error('Stau')
        }
        let at = async () => {
          key('X')
          tick()
          await act()
        }

        let many = async (n) => {
          while (n-- > 0) await at()
        }
        let engine = () => {
          for (let k of ['I', 'U', 'B']) key(k)
        }
        engine()
        let list = ['direct', 'two', 'three', 'four', 'five', 'six', 'seven', 'pack']
        for (let [i, name] of list.entries()) {
          const n = i + 1
          await drive(name)
          await at()
          let v = read().v,
            side = Math.sign(Math.cos(v.a))
          function rel(x, z) {
            walk(v.x + x * Math.cos(v.a) + z * Math.sin(v.a), v.z - x * Math.sin(v.a) + z * Math.cos(v.a))
          }
          const park = (x, z) => walk(v.x + x, v.z + z)
          rel(-1.94, 4.25)
          rel(0, 4.25)
          await many(2)
          if (n === 1) {
            key('O')
            await many(2)
            key('G')
          }
          for (let repeat = 0; repeat < ([1, 8].includes(n) ? 2 : 1); repeat++) {
            if (n === 8) {
              await at()
              rel(2.42 * side, 4.25)
              park(5, 0)
              walk(10.65, -121 + (repeat + 2) * 1.4)
              await many(3)
              park(5, 0)
              rel(2.42 * side, 4.25)
              rel(0, 4.25)
              continue
            }
            await many(3)
            rel(2.42 * side, 4.25)
            park(5, 0)
            if (n === 4) {
              walk(-45, -114)
              await at()
              walk(-46, -114)
              walk(-46, -117)
            }
            park(n === 4 ? 11.8 : 10.7, 0)
            await at()
            if (n === 1 || n === 4) {
              await many(2)
              tick(17)
            }
            if (n === 2) {
              walk(10.3, -61)
              await many(3)
              await new Promise((r) => setTimeout(r, 500))
              walk(10.5, -65)
            }
            if (n === 3) {
              walk(-43.3, -51)
              await many(3)
              tick(17)
              walk(-43.2, -53.57)
              await at()
            }
            if (n === 5) await many(2)
            if (n === 6) {
              await many(3)
              tick(17)
              await many(2)
            }
            if (n === 7) {
              walk(119, -116.6)
              await at()
            }
            park(5, 0)
            rel(2.42 * side, 4.25)
            rel(0, 4.25)
            if ([5, 6, 7].includes(n)) await at()
          }
          if (read().rack.length || read().parcels.some((e) => e.loc === 'Transport')) await at()
          await at()
          rel(-1.96, 4.22)
          rel(-1.96, -1)
          await at()
          engine()
        }
        await drive('finish')
        key('B')
        key('R')
        await drive('dock')
        await at()
        walk(-1.98, 4.85)
        walk(3.55, 5.15)
        await at()
        walk(-12, 5.15)
        await many(2)
        const end = read()
        if (
          end.phase !== 6 ||
          end.money !== 109 ||
          ![2, 3].every((slot) => end.parcels.some((p) => p.slot === slot))
        )
          throw Error(JSON.stringify(end))
        document.querySelector('#next').click()
        tick()
        if (read().day !== 2 || read().money !== 109) throw Error('Tag')
        console.log('PASS Neustadt 01 · 109 Euro · Tag 2')
      },
      ['tour', routes],
    )
    if (errors.length) throw Error(errors)
  } catch (e) {
    await p.screenshot({ path: 'testerror.jpg' })
    console.log(e)
    process.exitCode = 1
  } finally {
    await b.close()
  }
})()
