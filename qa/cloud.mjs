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
 assert(await p.locator('dialog').isVisible())
 await p.keyboard.press('Escape')
 await p.locator('.explore').click()
 await p.waitForFunction(()=>document.querySelector('#approach').getBoundingClientRect().top<120)
 await wait(700)
 await p.screenshot({path:'/tmp/care-'+width+'.jpg'})
 assert(!await p.locator('body').evaluate(el=>el.classList.contains('on-sky')))
 assert.equal(errors.length,0,errors.join(' '))
 console.log('Cloud reveal, booking and handoff passed',width)
 await p.close()
 }
}finally{server.kill();await browser.close()}
