// Verify time of day at the same scroll positions in both directions.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
const server=execFile('python',['-m','http.server','8075','--bind','127.0.0.1','-d','public'])
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [width,height] of [[390,844],[1280,800]]){
  if(process.env.WIDTH && width!==Number(process.env.WIDTH))continue
  for(const mode of ['webgl','fallback']){
   if(process.env.MODE && mode!==process.env.MODE)continue
   const p=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'})
   p.setDefaultTimeout(40000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.addInitScript(mode=>{
    if(mode==='fallback'){
     const getContext=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(kind,...args){
      return kind==='webgl2'?null:getContext.call(this,kind,...args)
     }
     return
    }
    // Observe the rendered shader input without adding test hooks to the site.
    const gl=WebGL2RenderingContext.prototype
    const locate=gl.getUniformLocation,send=gl.uniform1f,keys=new WeakMap()
    gl.getUniformLocation=function(prog,key){
     const slot=locate.call(this,prog,key)
     if(slot)keys.set(slot,key)
     return slot
    }
    gl.uniform1f=function(slot,value){
     if(keys.get(slot)==='daylight')window.sunTime=value*14
     if(keys.get(slot)==='phase')window.wind=value
     return send.call(this,slot,value)
    }
   },mode)
   await p.goto('http://127.0.0.1:8075/',{waitUntil:'domcontentloaded'})
   const shot=label=>p.screenshot({path:'/tmp/slide-'+mode+'-'+width+'-'+label+'.jpg',quality:94})
   const cue=label=>p.waitForFunction(value=>document.querySelector('.explore span').textContent===value,label)
   const click=selector=>p.locator(selector).evaluate(b=>b.click())
   const scroll=percent=>p.evaluate(v=>scrollTo({top:v*innerHeight,behavior:'instant'}),percent)
   const check=async v=>{
    const target=Math.max(0,Math.min(1,(v-.21)/.79))*7.25
    await p.waitForFunction(({target,mode})=>{
     const video=document.querySelector('video')
     const value=mode==='webgl'?window.sunTime:video.currentTime
     return Math.abs(value-target)<.04&&(mode==='webgl'||(!video.seeking&&video.paused&&video.readyState>=2))
    },{target,mode})
    await p.waitForTimeout(310)
    console.log(mode,width,v,await p.evaluate(()=>window.sunTime??document.querySelector('video').currentTime))
   }
   await check(0)
   await cue('Scroll to reveal')
   await shot('start')
   await click('.pause')
   await scroll(.33)
   await check(.33)
   await shot('day')
   await scroll(.61)
   await check(.61)
   await shot('mid')
   await scroll(1.03)
   await check(1.03)
   await cue('Scroll to explore')
   await shot('gold')
   await click('.pause')
   const before=await p.evaluate(()=>window.wind)
   await p.waitForTimeout(1300)
   await check(1.03)
   if(mode==='webgl')assert.notEqual(await p.evaluate(()=>window.wind),before)
   await click('.pause')
   await scroll(.61)
   await check(.61)
   await scroll(0)
   await check(0)
   await cue('Scroll to reveal')
   await click('.explore')
   await cue('Scroll to explore')
   await check(1.03)
   await click('.explore')
   await p.waitForFunction(()=>document.querySelector('#approach').getBoundingClientRect().top<125)
   assert.deepEqual(errors,[])
   console.log(mode,width,'forward, hold, reverse and handoff passed')
   await p.close()
  }
 }
}finally{
 await browser.close()
 server.kill()
}
