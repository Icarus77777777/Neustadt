const {firefox}=require('playwright')
;(async()=>{
let b=await firefox.launch({headless:false,firefoxUserPrefs:{'webgl.force-enabled':true,'gfx.webrender.software':true}})
for (let [n,m] of [['night','Nachtschicht'],['rain','Regentag']]){
let p=await b.newPage({viewport:{width:960,height:600}})
p.on('pageerror',e=>{throw e})
await p.addInitScript(([s,m])=>{s.mode=m;s.time=m==='Nachtschicht'?1200:480;s.rain=s.time===480;s.wet=+s.rain;s.v.z=-24;s.v.light=true;localStorage.setItem('NS1:'+m,JSON.stringify(s))},[require('./driver.json'),m])
await p.goto('http://127.0.0.1:8123/Neustadt/release/')
await p.selectOption('#mode',m);await p.click('#resume');await p.waitForTimeout(500);await p.keyboard.press('v');await p.waitForTimeout(650)
await p.screenshot({path:'work/'+n+'.jpg'})
await p.close()}
await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
