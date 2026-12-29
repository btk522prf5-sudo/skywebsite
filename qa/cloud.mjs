import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {setTimeout as wait} from 'node:timers/promises'
const server=execFile('python',['-m','http.server','8047','--bind','127.0.0.1','-d','public'])
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [width,height] of [[1440,900],[390,844]]){
 const p=await browser.newPage({viewport:{width,height}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('http://127.0.0.1:8047/')
 await p.waitForFunction(()=>document.querySelector('canvas').style.visibility==='visible')
 await p.screenshot({path:'/tmp/flight-'+width+'.jpg'})
 await p.locator('.pause').click()
 await p.getByLabel('Play animation').click()
 await p.locator('.explore').click()
 await p.waitForFunction(()=>document.querySelector('.explore span').textContent.includes('explore'))
 await wait(500)
 await p.screenshot({path:'/tmp/city-'+width+'.jpg'})
 await p.locator('.nav-shell [data-book]').click()
 assert(await p.locator('#booking-dialog').isVisible())
 await p.keyboard.press('Escape')
 await p.locator('.explore').click()
 await p.waitForFunction(()=>document.querySelector('#approach').getBoundingClientRect().top<120)
 await wait(700)
 await p.screenshot({path:'/tmp/care-'+width+'.jpg'})
 assert(!await p.locator('body').evaluate(el=>el.classList.contains('on-sky')))
 const panel=p.locator('.care-panel')
 // On phones the second card sits below the initial viewport.
 if(width<850)await p.locator('.care-options').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
 else await panel.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'start'}))
 await p.waitForFunction(()=>[...document.querySelectorAll('.care-card, #care-title span')].every(el=>getComputedStyle(el).opacity==='1'))
 const portraits=p.locator('.care-portrait img')
 const photos=await portraits.evaluateAll(images=>Promise.all(images.map(async image=>{
  await image.decode()
  return [image.getAttribute('src'),image.alt]
 })))
 assert.deepEqual(photos,[['/assets/roland.webp','Dr Roland Victor'],['/assets/shashi.webp','Dr Shashi Kumar']])
 if(width<850)await p.screenshot({path:'/tmp/panel-'+width+'.png'})
 else await panel.screenshot({path:'/tmp/panel-'+width+'.png'})
 const links=await p.locator('.care-card').evaluateAll(els=>els.map(a=>a.pathname))
 assert.deepEqual(links,['/medical-consultation','/health-assessments'])
 await p.locator('.care-invitation').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
 await p.waitForFunction(()=>[...document.querySelectorAll('.care-invitation h2 span')].every(el=>getComputedStyle(el).opacity==='1'))
 await p.screenshot({path:'/tmp/invitation-'+width+'.jpg'})
 await p.locator('.care-invitation [data-book]').click()
 assert.equal(await p.locator('#topic').inputValue(),'General consultation')
 assert(await p.locator('#booking-dialog').isVisible())
 assert.equal(errors.length,0,errors.join(' '))
 console.log('Cloud reveal, booking and handoff passed',width)
 await p.close()
 }
}finally{server.kill();await browser.close()}
