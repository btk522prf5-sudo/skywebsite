import {animateBody,previewMotion} from "./motion.js"
import * as T from 'three'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import shader from './sky.glsl'
gsap.registerPlugin(ScrollTrigger)
const asset=path=>'/assets/sky/'+path
const $=q=>document.querySelector(q)
const canvas=$('canvas'), scene=$('.scene'), video=$('video'), pause=$('.pause')
const windSeconds=14
const fps=24, lastFrame=174
const slide={progress:0}
const explore=$('.explore')
const cue=$('.explore span')
const hero=$('.sky-view')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const uniforms={phase:{value:.25},aspect:{value:1},daylight:{value:0},reveal:{value:reduced.matches?1:0},travel:{value:0},pan:{value:new T.Vector2()}}
let paused=reduced.matches, visible=true, draw, fallback=false, dirty=true
function sync(){
  scene.style.setProperty('--wind',paused||!visible?'paused':'running')
  pause.classList.toggle('play',paused)
  pause.setAttribute('aria-label',paused?'Play animation':'Pause animation')
}
pause.onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;sync();syncSlide();ScrollTrigger.refresh()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene)
sync()

// A local media URL allows frame-accurate seeking even on servers that ignore
// byte ranges. Only browsers without WebGL download the short selected clip.
let pendingClip,clipUrl
async function loadClip(name){
  pendingClip?.abort()
  const request=pendingClip=new AbortController()
  video.onerror=null
  video.removeAttribute('src')
  video.poster=asset(name+'.jpg')
  video.load()
  if(clipUrl)URL.revokeObjectURL(clipUrl)
  const formats=video.canPlayType('video/webm; codecs="vp9"')?['webm','mp4']:['mp4']
  async function next(){
    if(request.signal.aborted || !formats.length)return
    try{
      const response=await fetch(asset(name+'.'+formats.shift()),{signal:request.signal})
      if(!response.ok)throw Error('Video unavailable')
      const data=await response.blob()
      if(request.signal.aborted)return
      video.onerror=next
      video.src=clipUrl=URL.createObjectURL(data)
    }catch{
      if(!request.signal.aborted)next()
    }
  }
  await next()
}
function resize(){
  const {clientWidth:w,clientHeight:h}=scene
  uniforms.aspect.value=w/h
  if(fallback){
    const name=w<h?'mobile':'wide'
    if(video.dataset.size!==name){
      video.dataset.size=name
      loadClip(name)
    }
  }
  dirty=true
}
// Decode at most one seek at a time. A fast swipe replaces the pending
// target, so a slow decoder never has to replay a queue of older positions.
let wantedFrame=0,sentFrame=-1
function seekLight(){
  if(video.readyState<1 || video.seeking || sentFrame===wantedFrame)return
  sentFrame=wantedFrame
  const seconds=wantedFrame/fps
  if(Math.abs(video.currentTime-seconds)>.5/fps)video.currentTime=seconds
}
function syncSlide(){
  const progress=slide.progress
  const reveal=reduced.matches?1:Math.sin(Math.min(1,progress/.65)*Math.PI/2)
  const warmth=T.MathUtils.clamp((progress-.21)/.79,0,1)
  uniforms.reveal.value=reveal
  uniforms.daylight.value=warmth*lastFrame/(windSeconds*fps)
  setCue(reduced.matches||progress>=.985)
  hero.style.setProperty('--contrast',1-reveal)
  if(fallback){
    wantedFrame=Math.round(warmth*lastFrame)
    seekLight()
    scene.style.setProperty('--drop', (reveal*12)+'%')
    scene.style.setProperty('--veil',Math.pow(1-reveal,1.35))
    scene.style.opacity=1-uniforms.travel.value
  }
  if(paused&&draw)draw()
}
function useVideo(){
  if(fallback)return
  fallback=true
  draw=null
  canvas.hidden=true
  scene.classList.add("fallback")
  video.addEventListener('loadedmetadata',()=>{sentFrame=-1;seekLight()})
  video.addEventListener('seeked',seekLight)
  resize()
  syncSlide()
}
canvas.addEventListener('webglcontextlost',useVideo)
async function setup(){
  if(!canvas.getContext('webgl2',{alpha:false}))return useVideo()
  const renderer=new T.WebGLRenderer({canvas,alpha:false})
  renderer.debug.onShaderError=()=>{throw Error('Scene shader could not compile')}
  const world=new T.Scene(),camera=new T.Camera(),loader=new T.TextureLoader()
  await Promise.all(['city','sky','deck','mist','flow'].map(async name=>{
    const tex=await loader.loadAsync(asset(name+'.webp'))
    if(name==='flow')tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.flipY=false
    tex.generateMipmaps=false
    tex.minFilter=T.LinearFilter
    uniforms[name]={value:tex}
  }))
  const material=new T.RawShaderMaterial({
    uniforms,glslVersion:T.GLSL3,
    vertexShader:'precision highp float; in vec3 position; out vec2 pos; void main(){pos=vec2(position.x,-position.y)*.5+.5;gl_Position=vec4(position,1.);}',
    fragmentShader:'precision highp float;\n'+shader
  })
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),material)
  plane.frustumCulled=false
  world.add(plane)
  let pixelRatio=Math.min(devicePixelRatio,1.6)
  draw=()=>{
    if(dirty){
      const w=scene.clientWidth,h=scene.clientHeight
      const ratio=Math.min(pixelRatio,Math.sqrt(2350000/(w*h)))
      renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false)
      dirty=false
    }
    renderer.render(world,camera)
  }
  draw()
  canvas.style.visibility="visible"
  let last=performance.now(),slow=0
  function tick(now){
    const dt=now-last
    if(draw && dt>=30){
      last=now
      if(visible&&(!paused||dirty)){
        if(!paused)uniforms.phase.value=(uniforms.phase.value+Math.min(dt,180)/(windSeconds*1000))%1
        slow=dt>65?slow+1:Math.max(0,slow-1)
        if(slow>10 && pixelRatio>.72){
          pixelRatio*=.78
          dirty=true
          slow=0
        }
        draw()
      }
    }
    if(draw)requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
syncSlide()
new ResizeObserver(resize).observe(scene)
resize()
setup().catch(e=>{console.warn(e);useVideo()})
$('.sky-view').addEventListener('pointermove',e=>{
  if(!paused&&e.pointerType==='mouse')gsap.to(uniforms.pan.value,{x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1,duration:1.7,overwrite:true})
})
function setCue(ready){
  const label=ready?'Scroll to explore':'Scroll to reveal'
  if(cue.textContent!==label)cue.textContent=label
}
explore.addEventListener('click',event=>{
  if(!reduced.matches && slide.progress<.985){
    event.preventDefault()
    const flight=$('.flight')
    window.scrollTo({top:flight.getBoundingClientRect().top+scrollY+$('.sky-view').offsetHeight*1.03,behavior:'smooth'})
  }
})
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const tl=gsap.timeline({
   scrollTrigger:{trigger:'.flight',start:'top top',end:'bottom bottom',scrub:.22},
   defaults:{ease:'none'},onUpdate:syncSlide
 })
 // First viewport: sunny reveal, then sunset. The last 0.42 viewport holds
 // golden hour before descending through the foreground clouds.
 tl.fromTo(slide,{progress:0},{progress:1,duration:1},0)
   .to(uniforms.travel,{value:1,duration:.78},1.42)
   .to('.controls',{autoAlpha:0,duration:.10},1.42)
   .to('.intro',{autoAlpha:0,y:'-12vh',duration:.30},1.42)
 syncSlide()
 return ()=>{slide.progress=0;uniforms.travel.value=0;syncSlide();dirty=true}
})

// Keep the clinic's shared navigation and booking dialog available throughout.
function navSurface(){
 document.body.classList.toggle('on-sky',hero.parentElement.getBoundingClientRect().top > -hero.offsetHeight*(reduced.matches ? .78 : 1.68))
}
window.addEventListener('scroll',navSurface,{passive:true})
window.addEventListener('resize',navSurface)
reduced.addEventListener('change',navSurface)
navSurface()

// Preserve the underlying detail URLs for new tabs and browsers without JS.
document.querySelectorAll('[data-detail]').forEach(link=>{
 const detail=document.getElementById(link.dataset.detail)
 if(!detail?.showModal)return
 link.setAttribute('aria-haspopup','dialog')
 link.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
   e.preventDefault()
   detail.showModal()
 })
 detail.addEventListener('click',e=>{
   if(e.target===detail){
     const r=detail.getBoundingClientRect()
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()
   }
 })
 // Close the profile before the shared booking listener transfers focus.
 detail.addEventListener('click',e=>{if(e.target.closest('[data-book]'))detail.close()},true)
})

animateBody()
if(location.hash==='#motion')previewMotion()
