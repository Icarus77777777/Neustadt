const { firefox } = require('playwright'),
  assert = require('node:assert')
;(async () => {
  let b = await firefox.launch({
    headless: false,
    firefoxUserPrefs: { 'webgl.force-enabled': true, 'gfx.webrender.software': true },
  })
  let p = await b.newPage({ viewport: { width: 960, height: 600 } })
  p.on('pageerror', (e) => {
    throw e
  })
  await p.addInitScript(() => localStorage.setItem('NS-settings', JSON.stringify({ low: true, fps: true })))
  await p.goto('http://127.0.0.1:8123/Neustadt/release/')
  await p.click('#new')
  await p.waitForTimeout(1400)
  console.log(
    await p.evaluate(async () => {
      let gl = view.getContext('webgl2'),
        ext = gl.getExtension('WEBGL_debug_renderer_info'),
        gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unbekannt'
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
      return [
        gpu,
        view.width,
        view.height,
        n,
        ((n * 1000) / (performance.now() - now)).toFixed(1),
        !!document.pointerLockElement,
      ]
    }),
  )
  await p.keyboard.press('f')
  await p.keyboard.down('w')
  await p.evaluate(() => window.dispatchEvent(new Event('blur')))
  let data = await p.evaluate(() => localStorage['NS1:Karriere'])
  await p.waitForTimeout(2300)
  assert.equal(await p.evaluate(() => localStorage['NS1:Karriere']), data)
  await p.keyboard.up('w')
  await p.click('#continue')
  await p.keyboard.press('Tab')
  await p.waitForSelector('#note')
  await p.keyboard.press('Tab')
  await p.waitForSelector('#menu', { state: 'hidden', timeout: 3000 })
  await p.keyboard.press('Escape')
  await p.waitForSelector('#continue', { timeout: 3000 })
  console.log('PASS Pause, Tablet')
  let [download] = await Promise.all([p.waitForEvent('download'), p.click('#export')])
  await download.saveAs('work/archive.json')
  await p.click('#home')
  p.on('dialog', (d) => d.accept())
  let [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('#import')])
  await fc.setFiles('work/archive.json')
  await p.waitForSelector('#menu', { state: 'hidden', timeout: 3000 })
  console.log('PASS Archiv')
  await b.close()
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
