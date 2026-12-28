import * as T from 'three'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import shader from './sky.glsl'
gsap.registerPlugin(ScrollTrigger)
const asset=path=>'/assets/sky/'+path
const $=q=>document.querySelector(q)
const canvas=$('canvas'), scene=$('.scene'), video=$('video'), pause=$('.pause')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const uniforms={phase:{value:.25},aspect:{value:1},reveal:{value:reduced.matches?1:0},travel:{value:0},pan:{value:new T.Vector2()}}
let paused=reduced.matches, visible=true, draw, fallback=false, dirty=true
function sync(){
  scene.style.setProperty('--wind',paused?'paused':'running')
  pause.classList.toggle('play',paused)
  pause.setAttribute('aria-label',paused?'Play animation':'Pause animation')
  if(fallback){
    if(paused||!visible)video.pause()
    else video.play().catch(error=>{if(error.name==='NotAllowedError'){paused=true;sync()}})
  }
}
pause.onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;sync();ScrollTrigger.refresh()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scene)
sync()

function resize(){
  const {clientWidth:w,clientHeight:h}=scene
  uniforms.aspect.value=w/h
  if(fallback){
    const name=w<h?'mobile':'wide'
    if(video.dataset.size!==name){
      video.dataset.size=name
      video.poster=asset(name+'.jpg')
      const webm=video.canPlayType('video/webm; codecs="vp9"')
      video.src=asset(name+(webm?'.webm':'.mp4'))
      video.onerror=()=>{video.onerror=null;if(webm)video.src=asset(name+'.mp4')}
      sync()
    }
  }
  dirty=true
}
function useVideo(){
  fallback=true
  draw=null
  canvas.hidden=true
  scene.classList.add("fallback")
  resize()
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
        if(!paused)uniforms.phase.value=(uniforms.phase.value+Math.min(dt,80)/14000)%1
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
new ResizeObserver(resize).observe(scene)
resize()
setup().catch(e=>{console.warn(e);useVideo()})
$('.sky-view').addEventListener('pointermove',e=>{
  if(!paused&&e.pointerType==='mouse')gsap.to(uniforms.pan.value,{x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1,duration:1.7,overwrite:true})
})
const explore=$('.explore')
const cue=$('.explore span')
const hero=$('.sky-view')
function setCue(ready){
  const label=ready?'Scroll to explore':'Scroll to reveal'
  if(cue.textContent!==label)cue.textContent=label
}
explore.addEventListener('click',event=>{
  if(!reduced.matches && uniforms.reveal.value<.985){
    event.preventDefault()
    const flight=$('.flight')
    window.scrollTo({top:flight.getBoundingClientRect().top+scrollY+$('.sky-view').offsetHeight*1.03,behavior:'smooth'})
  }
})
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const tl=gsap.timeline({scrollTrigger:{trigger:'.flight',start:'top top',end:'bottom bottom',scrub:.42},defaults:{ease:'none'}})
 const update=()=>{
   const r=uniforms.reveal.value
   setCue(r>=.985)
   hero.style.setProperty('--contrast',1-r)
   scene.style.setProperty('--drop', (r*12)+'%')
   scene.style.setProperty('--veil',Math.pow(1-r,1.35))
   scene.style.opacity=fallback?1-uniforms.travel.value:1
   if(paused&&draw)draw()
 }
 // Each timeline unit is one small viewport height.
 tl.fromTo(uniforms.reveal,{value:0},{value:1,ease:'sine.out',duration:.82,onUpdate:update},0)
   .to(uniforms.travel,{value:1,duration:.78,onUpdate:update},1.42)
   .to('.controls',{autoAlpha:0,duration:.10},1.42)

   .to('.intro',{autoAlpha:0,y:'-12vh',duration:.30},1.42)
 update()
 return ()=>{uniforms.reveal.value=1;uniforms.travel.value=0;update();dirty=true}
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

// The page scrolls natively. Only the photo and the phone track scroll distance.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const once=(trigger,start='top 88%')=>({trigger,start,once:true})
 const lift={opacity:0,y:20,duration:.58,ease:'power3.out',clearProps:'opacity,transform'}
 const sharpen={...lift,filter:'blur(8px)',duration:.54,clearProps:'opacity,transform,filter'}
 const groups=document.querySelectorAll('.care-opening,.care-invitation,.chapter-copy')
 for(const block of groups){
   const title=block.querySelector('h2')
   const tl=gsap.timeline({scrollTrigger:once(title,'top 85%')})
   tl.from(title.children,{...sharpen,stagger:.245})
   if(title.nextElementSibling)tl.from(title.nextElementSibling,lift,.4)
   const links=block.querySelector('.actions')
   if(links)tl.from(links,lift,.52)
 }
 gsap.from('.care-topics a',{...lift,y:10,stagger:.045,scrollTrigger:once('.care-topics')})
 gsap.from('.care-portrait img',{
   scale:1.37,transformOrigin:'45% 40%',ease:'power2.out',
   scrollTrigger:{trigger:'.care-portrait',start:'top 96%',end:'top 22%',scrub:.38}
 })
 document.querySelectorAll('.care-card').forEach((card,i)=>{
   gsap.from(card,{...lift,y:34,delay:i*.07,scrollTrigger:once(card,'top 94%')})
 })
 gsap.from('.handset',{yPercent:10,ease:'power2.out',
  scrollTrigger:{trigger:'.phone-scene',start:'top 95%',end:'top 27%',scrub:.35}})
 const wide=matchMedia('(min-width:851px)').matches
 if(wide){
   gsap.from(['.test-choice:nth-child(2)','.test-choice:first-child','.test-choice:nth-child(3)'].map($),{
     ...lift,y:34,stagger:.14,scrollTrigger:once('.phone-stage','top 46%')
   })
 }else{
   document.querySelectorAll('.test-choice').forEach(el=>gsap.from(el,{...lift,scrollTrigger:once(el)}))
 }
 document.querySelectorAll('.clinic-block').forEach(block=>{
   gsap.from(block.children,{...lift,stagger:.09,scrollTrigger:once(block,'top 83%')})
 })
 const pass=gsap.timeline({scrollTrigger:once('.passing-stage','top 68%'),defaults:{
   duration:.96,ease:'power3.out',opacity:0,clearProps:'opacity,transform'
 }})
 pass.from('.offering',{xPercent:52},0).from('.receiving',{xPercent:-52},0)
})
