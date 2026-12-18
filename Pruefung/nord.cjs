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
      let read = () => JSON.parse(localStorage['NS1:Stammbezirk'])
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
      mode.value = 'Stammbezirk'
      mode.dispatchEvent(new Event('change'))
      if (test === 'resume') document.querySelector('#resume').click()
      else {
        document.querySelector('#new').click()
        document.querySelector('#amount').value = 2
        document.querySelector('#accept').click()
      }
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
      await act()
      key('Digit3')
      tick()
      key('Tab')
      let bin = document.getElementById('bin')
      bin.value = '3'
      bin.dispatchEvent(new Event('change'))
      document.querySelector('#continue').click()
      walk(0, 4.38)
      await act()
      await act()
      if (read().rack.length !== 2 || read().parcels[1].bin !== 3) throw Error('Stapel')
      await act()
      await act()
      walk(-1.96, 4)
      walk(-1.96, -1.2)
      await act()
      if (read().rack.length !== 2 || !read().driving) throw Error('Beladung')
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
          for (let j = 0; j < 1800; j++) {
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
        routes.direct = [[0, -218]]
        routes.two = [[0, -238]]
        routes.finish = [
          [0, -278],
          [-54, -278],
          [-54, -26],
          [-18, -26],
          [-18, -9],
          [0, -9],
          [0, -16.5],
        ]
        const approach = async () => {
          for (let j = 0; j < 90; j++) {
            key('X')
            tick()
            if (document.querySelector('#prompt kbd')) return await act()
            key('W', 1)
          }
          throw Error(
            'Eingang ' + JSON.stringify([read().x, read().z, document.querySelector('#prompt').innerText]),
          )
        }
        for (let i = 0; i < 2; i++) {
          await drive(i ? 'two' : 'direct')
          await at()
          let v = read().v
          function rel(x, z) {
            walk(v.x + x * Math.cos(v.a) + z * Math.sin(v.a), v.z - x * Math.sin(v.a) + z * Math.cos(v.a))
          }
          rel(-1.94, 4.25)
          rel(0, 4.25)
          await many(5)
          rel(2.42, 4.25)
          walk(5, v.z)
          walk(10.7, v.z)
          await at()
          document.getElementById('ring' + (i + 1)).click()
          tick()
          await approach()
          if (i === 0) {
            document.querySelector('#level1').click()
            tick()
          } else await approach()
          await approach()
          await many(2)
          tick(17)
          if (read().parcels[i].stage !== 'fertig') throw Error('Unterschrift')
          await approach()
          if (i === 0) {
            document.querySelector('#level0').click()
            tick()
          } else await approach()
          await approach()
          if (read().inside) throw Error('Ausgang')
          walk(5, v.z)
          rel(2.42, 4.25)
          rel(0, 4.25)
          if (!i) await at()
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
        walk(-12, 5.15)
        await many(2)
        const end = read()
        if (end.phase !== 6 || end.proof.length !== 2) throw Error('Abrechnung')
        document.querySelector('#rideHome').click()
        tick()
        routes.backHome = [[0, -218]]
        await drive('backHome')
        await at()
        if (!read().flat) throw Error('Heimfahrt')
        await approach()
        await approach()
        await approach()
        tick()
        if (read().day !== 2) throw Error('Tag')
        console.log('PASS Stammbezirk · Tag 2')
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
