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
      let read = () => JSON.parse(localStorage['NS1:Karriere'])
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
      if (test === 'buttons' || test === 'drive' || test === 'pack' || +test > 1) {
        let s = shift()
        s.driving = true
        s.phase = 5
        s.a = 0
        s.pitch = -0.18
        s.gate = true
        s.parcels[0].loc = 'Regal'
        s.rack = [s.parcels[0].id]
        s.secured = true
        if (test === 'pack') {
          s.parcels[0].n = 7
          s.parcels[0].type = 'Standard'
          s.v.x = 108
          s.v.z = -118
        }
        if (+test > 1) {
          const n = +test
          let p = shift('Neustadt 01').parcels.find((e) => e.n === n)
          p.loc = 'Regal'
          s.parcels = [p]
          s.rack = [p.id]
          const [x, z] = (await import('./streets.js')).sites[n]
          Object.assign(s.v, { x, z })
        }
        if (test === 'drive') s.detour = true
        localStorage['NS1:Karriere'] = JSON.stringify(s)
        mode.dispatchEvent(new Event('change'))
        resume.click()
        tick()
      } else if (test === 'resume') {
        document.querySelector('#resume').click()
        tick()
        if (!read().rack.length) throw Error('reload')
      } else {
        document.querySelector('#new').click()
        tick()
      }
      window.operate = async (k, undo = true) => {
        turn(0, -0.18)
        let [x, y] = project(k)
        let f = innerHeight / 2 / Math.tan(Math.PI / 5)
        let pitch = -0.18 + Math.atan2(innerHeight / 2 - y, f)
        let angle = Math.atan2(innerWidth / 2 - x, f)
        if (k === 'KeyB' || k === 'KeyY' || y > innerHeight - 30 || x < 15 || x > innerWidth - 15)
          turn(angle, pitch)
        ;[x, y] = project(k)
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y }))
        console.log(k, x.toFixed(), y.toFixed(), focus())
        if (focus() !== k || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false
        mouse(x, y)
        tick(2)
        if (k === 'KeyN') {
          document.querySelector('#visits').click()
          document.querySelector('#route').click()
          document.querySelector('#leave').click()
        } else if (undo && k.startsWith('Key') && k !== 'KeyH') {
          key(k)
          tick()
        }
        return true
      }
      if (test === 'buttons') for (let k of switches) if (!(await operate(k))) console.log('MISS ' + k)
    }
    await p.evaluate(install, process.argv[2] || 'first')
    if (!process.argv[2]) {
      await p.evaluate(async (kind) => {
        walk(-12, 5.2)
        await act()
        walk(-8.3, 5.35)
        await act()
        walk(-6.5, 5.35)
        await act()
        await act()
        if (kind) {
          key('Tab')
          document.getElementById('vanChoice').value = kind
          document.getElementById('vanChoice').dispatchEvent(new Event('change'))
          document.querySelector('#optimize').click()
          document.getElementById('continue').click()
          if (read().v.kind !== kind) throw Error('Fahrzeugwahl')
        }
        walk(-2.2, 4.7)
        await act()
        walk(-2, 5.86)
        await act()
        walk(0, 4.38)
        await act()
        await act()
        walk(0, 1.96)
        if (read().z > 2.32) throw Error('Laderaum ' + read().z)
        console.log('Im Laderaum', read().z)
        walk(0, 4.38)
        await act()
        await act()
        walk(-1.96, 4)
        walk(-1.96, -1.2)
        await act()
        console.log('LOAD', read().rack, read().driving)
      }, process.env.KIND)
      await p.reload()
      await p.evaluate(install, 'resume')
    }
    if (process.argv[2] !== 'buttons')
      await p.evaluate(async (test) => {
        if (test !== 'pack' && !(+test > 1)) {
          for (let k of ['KeyI', 'KeyU', 'KeyB']) if (!(await operate(k, false))) throw Error(k)
          key('X')
        }
      }, process.argv[2])
    if (process.argv[2] !== 'buttons') {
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
          let ring = async () => {
            await at()
            await at()
            await at()
            await at()
            await at()
          }
          if (test === 'drive') {
            await drive('alt')
            if (Math.abs(read().v.z + 43) > 2) throw Error('Umleitung')
            return
          }
          if (test !== 'pack' && !(+test > 1)) await drive('direct')
          await at()
          let v = read().v
          function relative(x, z) {
            walk(v.x + x * Math.cos(v.a) + z * Math.sin(v.a), v.z - x * Math.sin(v.a) + z * Math.cos(v.a))
          }
          relative(-1.93, 4.2)
          relative(0, 4.16)
          await ring()
          if (+test > 1) {
            const n = +test
            relative(2.4, 4.14)
            relative(5, 3.8)
            if (n === 4) {
              relative(9.3, 3)
              await at()
              relative(8, 3)
            }
            relative(5, 0)
            relative(n === 4 ? 11.8 : 10.7, 0)
            await at()
            if (n === 2) {
              relative(10.3, 4)
              await at()
              await at()
              await at()
              await new Promise((r) => setTimeout(r, 450))
            }
            if (n === 3) {
              relative(10.7, 4)
              await at()
              await at()
              await at()
              tick(17)
              relative(10.8, 1.43)
              await at()
            }
            if (n === 4) {
              await at()
              await at()
              tick(17)
            }
            if (n === 5) {
              await at()
              await at()
            }
            if (n === 6) {
              await at()
              await at()
              await at()
              tick(17)
              await at()
              await at()
            }
            const q = read().parcels
            console.log(n, q.map((p) => p.stage).join(','))
            if (n === 6 ? q.at(-1).stage !== 'Rücknahme' : n === 5 ? !q[0].secure : q[0].stage !== 'fertig')
              throw Error('Auftrag ' + n)
            return
          }
          relative(2.4, 4.14)
          walk(v.x + 10.7, test === 'pack' ? -118 : -43)
          await at()
          if (test === 'pack') {
            walk(119, -116.6)
            await at()
          } else {
            await at()
            await at()
            tick(17)
          }
          if (test === 'pack') walk(114, -117.8)
          relative(2.4, 4.14)
          relative(0, 4.16)
          if (test === 'pack') {
            await at()
            await at()
          }
          await at()
          relative(-2, 4.1)
          relative(-2, -1)
          await at()
          for (let k of ['I', 'U', 'B']) key(k)
          if (test === 'pack') {
            await drive('pack')
            await at()
            v = read().v
            relative(-2, 4.1)
            relative(0, 4.1)
            await at()
            await at()
            await at()
            relative(-2.2, 4.1)
            walk(10.65, -121)
            await at()
            await at()
            await at()
            if (!read().parcels[0].loc.startsWith('Fach')) throw Error('Fach')
            return
          }
          await drive('home')
          key('B')
          key('R')
          await drive('dock')
          await at()
          walk(-1.85, -2.36)
          key('Z')
          if (read().v.fuel !== 100) throw Error('Füllen')
          walk(-2.06, 4.62)
          walk(-12, 5.15)
          await at()
          await at()
          if (read().phase !== 6) throw Error('Schichtende')
          document.querySelector('#next').click()
          tick()
          if (read().day !== 2) throw Error('Tag')
          console.log('PASS Tag 2', read().money)
        },
        [process.argv[2], routes],
      )
    }
    if (errors.length) throw Error(errors)
  } catch (e) {
    await p.screenshot({ path: 'testerror.jpg' })
    console.log(e)
    process.exitCode = 1
  } finally {
    await b.close()
  }
})()
