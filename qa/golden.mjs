// Exercise a full automatic reveal and the independent scroll control in Chromium.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {setTimeout as wait} from 'node:timers/promises'
const server=execFile('python',['-m','http.server','8075','--bind','127.0.0.1','-d','public'])
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const modes=['webgl','fallback']
const sizes=[[390,844],[1280,800]]
try{
 for(const [width,height] of sizes){
  if(process.env.WIDTH && width!==Number(process.env.WIDTH))continue
  for(const mode of modes){
   const p=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'})
   p.setDefaultTimeout(65000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   if(mode==='fallback'){
    await p.addInitScript(()=>{
     const getContext=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(kind,...args){
      return kind==='webgl2'?null:getContext.call(this,kind,...args)
     }
    })
   }
   await p.goto('http://127.0.0.1:8075/',{waitUntil:'domcontentloaded'})
   const shot=label=>p.screenshot({path:'/tmp/kl-'+mode+'-'+width+'-'+label+'.jpg',quality:93})
   const cue=label=>p.waitForFunction(value=>document.querySelector('.explore span').textContent===value,label)
   const pause=()=>p.locator('.pause').evaluate(b=>b.click())
   if(mode==='webgl')await p.waitForFunction(()=>document.querySelector('canvas').style.visibility==='visible')
   else await p.waitForFunction(()=>document.querySelector('video').readyState>=2)
   await cue('Scroll to reveal')
   await shot('start')
   await cue('Scroll to explore')
   await wait(1840)
   await pause()
   assert.equal(await p.locator('.pause').getAttribute('aria-label'),'Play animation')
   await shot('gold')
   await wait(350)
   assert.equal(await p.locator('.explore span').textContent(),'Scroll to explore')
   await pause()
   await cue('Scroll to reveal')
   await p.waitForFunction(()=>Number(document.querySelector('.sky-view').style.getPropertyValue('--contrast'))>.95)
   await pause()
   await shot('return')
   await p.locator('.explore').evaluate(b=>b.click())
   await cue('Scroll to explore')
   await shot('revealed')
   await p.locator('.explore').evaluate(b=>b.click())
   await p.waitForFunction(()=>document.querySelector('#approach').getBoundingClientRect().top<125)
   assert.deepEqual(errors,[])
   console.log(mode,width,'loop, pause, resume and scroll passed')
   await p.close()
  }
 }
}finally{
 await browser.close()
 server.kill()
}
