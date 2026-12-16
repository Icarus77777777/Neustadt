const { firefox } = require('playwright')
;(async () => {
  let b = await firefox.launch({
    headless: false,
    firefoxUserPrefs: { 'webgl.force-enabled': true, 'gfx.webrender.software': true },
  })
  let p = await b.newPage({ viewport: { width: 960, height: 600 } })
  p.on('pageerror', (e) => {
    throw e
  })
  await p.addInitScript((s) => {
    localStorage.setItem('NS-settings', JSON.stringify({ low: true, fps: true }))
    localStorage.setItem('NS1:Karriere', JSON.stringify(s))
  }, require('./driver.json'))
  await p.goto('http://127.0.0.1:8123/Neustadt/release/')
  await p.click('#resume')
  await p.waitForTimeout(1200)
  await p.keyboard.down('w')
  console.log(
    await p.evaluate(async () => {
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
        view.width,
        view.height,
        n,
        ((n * 1000) / (performance.now() - now)).toFixed(1),
        JSON.parse(localStorage['NS1:Karriere']).v,
      ]
    }),
  )
  await p.keyboard.up('w')
  await p.keyboard.press('b')
  await p.waitForTimeout(1500)
  await p.screenshot({ path: 'work/drive.jpg' })
  await b.close()
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
