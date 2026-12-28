import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {setTimeout as wait} from 'node:timers/promises'
import {assessments,doctors} from '../content.mjs'
const server=execFile('python',['-m','http.server','8049','--bind','127.0.0.1','-d','public'])
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--disable-webgl']})
try{
 for(const [width,height] of [[1440,900],[390,844],[820,1100],[1024,768],[320,680]]){
 const reducedMotion=width===1440||width===390?'no-preference':'reduce'
 const page=await browser.newPage({viewport:{width,height},reducedMotion})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('http://127.0.0.1:8049/?utm_source=preview')
 const show=async (sel,name,delay=1250)=>{
  const loc=page.locator(sel)
  await loc.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
  await page.waitForTimeout(reducedMotion==='reduce'?250:delay)
  await page.screenshot({path:'/tmp/'+name+width+'.jpg',quality:91})
 }
 await show('.phone-stage','phone')
 if(width<851)await show('.test-options','choices')
 await show('.clinic-grid','grid')
 await show('.passing-stage','pass')
 await show('.closing','close')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 for(const [i,record] of [...assessments,...doctors].entries()){
   const a=page.locator('[data-detail]').nth(i)
   assert((await a.getAttribute('href')).includes('utm_source=preview'))
   await a.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
   await a.click({timeout:4000})
   await page.locator('.care-detail[open] [data-book]').click({timeout:4000})
   assert.equal(await page.locator('#topic').inputValue(),i<3?record.topic:'Consultation with '+record.name)
   assert.equal(await page.locator('#doctor').inputValue(),i<3?'No preference':record.name)
   await page.keyboard.press('Escape')
   assert.equal(await page.locator('dialog[open]').count(),0)
 }
 assert.deepEqual(errors,[])
 console.log(width,reducedMotion,'passed')
 await page.close()
 }
}finally{await browser.close();server.kill()}
