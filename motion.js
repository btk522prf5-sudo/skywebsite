import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

const find=(s,root=document)=>root.querySelector(s)
const all=(s,root=document)=>Array.from(root.querySelectorAll(s))

// Do not reset in view when someone reverses the wheel or trackpad.
// The next entrance is armed only once the whole element is below the fold.
function entrance(block,threshold=82){
  const tl=gsap.timeline({paused:true,defaults:{duration:.55,ease:'power3.out'}})
  ScrollTrigger.create({
    trigger:block,start:'top 104%',end:'top '+threshold+'%',
    animation:tl,toggleActions:'none play none reset'
  })
  return tl
}
const rise={opacity:0,y:22}
const soft={opacity:0,y:17,filter:'blur(8px)',duration:.44,ease:'power2.out'}
function splitHeading(el){
  const words=el.textContent.trim().split(/\s+/)
  el.replaceChildren()
  for(const word of words){
    if(el.firstChild)el.append(' ')
    const part=document.createElement('span')
    part.className='motion-word'
    part.textContent=word
    el.append(part)
  }
  return Array.from(el.children)
}
function lines(block,tl,time=0){
  const title=find('h2',block)
  Array.from(title.children).forEach((line,i)=>{
    tl.from(splitHeading(line),{...soft,y:24,stagger:.033},time+i*.255)
  })
  tl.from(title.nextElementSibling,{...rise,filter:'blur(4px)'},time+.46)
  const buttons=all('.actions>*',block)
  if(buttons.length)tl.from(buttons,{...rise,stagger:.065},time+.57)
  const note=find('.fine-print',block)
  if(note)tl.from(note,rise,time+.69)
}
function welcome(wide){
  entrance(find('.care-topics'),94).from('.care-topics a',{...rise,y:12,stagger:.055})
  // In the reference the portrait is still pulling back after scrolling stops.
  entrance(find('.care-portrait'),wide?66:84).from('.care-portrait img',{
    scale:wide?1.14:1.28,transformOrigin:'50% 18%',duration:1.12,ease:'power2.inOut'
  })
  for(const block of all('.care-opening,.care-invitation,#assessments .chapter-copy,.closing')){
    lines(block,entrance(find('h2',block),block.matches('.care-opening')?72:79))
  }
  all('.care-card').forEach((card,i)=>{
    const delay=wide?i*.08:0
    const tl=entrance(card,94)
    tl.fromTo(card,{opacity:0,y:36,clipPath:'inset(0 0 90% 0 round 14px)'},{opacity:1,y:0,clipPath:'inset(0 0 0% 0 round 14px)',duration:.55,clearProps:'clipPath'},delay)
      .from(find('div',card),{...rise,scale:.96},delay+.08)
      .from(splitHeading(find('h3',card)),{...soft,stagger:.06},delay+.15)
      .from(find('p',card),rise,delay+.27)
  })
}
function phone(wide){
  // One transform carries the photograph and its HTML screen together.
  gsap.fromTo('.handset',{yPercent:18,rotation:-4.5,transformOrigin:'76% 95%'},
    {yPercent:0,rotation:0,ease:'power1.out',
     scrollTrigger:{trigger:'.phone-scene',start:'top 96%',end:'top 28%',scrub:.32}})
  const cards=all('.test-choice')
  const group=wide?entrance(find('.phone-scene'),45):null
  const phone=entrance(find('.handset'),73)
  phone.from('.phone-row',{y:12,opacity:0,stagger:.075,duration:.42},.14)
  // Top right first, then the chart, then the lower right panel.
  const order=wide?[cards[1],cards[0],cards[2]]:cards
  order.forEach((card,i)=>{
    const tl=group||entrance(card,90)
    const t=wide?i*.15:0
    tl.from(card,{opacity:0,y:wide?48:32,duration:.52,ease:'power2.out'},t)
      .from(find('svg',card),{scale:.62,opacity:0,transformOrigin:'50% 50%'},t+.04)
      .from(find('div',card),{opacity:0,y:9},t+.09)
    const trace=find('.test-pulse path',card)
    if(trace&&wide){
      const length=trace.getTotalLength()
      tl.fromTo(trace,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'power1.inOut',duration:.72},t+.12)
    }
  })
}
function features(){
  for(const block of all('.clinic-block')){
    const tl=entrance(block,86)
    const label=find('.tile-label',block)
    if(label)tl.from(label,rise,.12)
    const brand=find('.mini-brand',block)
    if(brand)tl.from(brand,{opacity:0,y:28,duration:.62},0)
    const art=find('.procedure-art',block)
    if(art)tl.from(art,{opacity:0,yPercent:block.matches('.iv-therapy')?-26:28,duration:.84},0)
    tl.from(splitHeading(find('h2,h3',block)),{...soft,stagger:.065},.21)
      .from(find('p:not(.tile-label)',block),rise,.4)
    const doctors=all('.team-list a',block)
    if(doctors.length)tl.from(doctors,{opacity:0,x:48,stagger:.105,duration:.6},.24)
    tl.from(all('.actions>*',block),{...rise,stagger:.08},.5)
  }
}
function handoff(wide){
  const stage=find('.passing-stage')
  const tl=entrance(stage,77)
  // The objects are already in sight at opposite edges before the copy enters.
  tl.from('.offering',{xPercent:53,yPercent:-9,duration:.93,ease:'power2.inOut'},0)
    .from('.receiving',{xPercent:-54,yPercent:15,duration:.96,ease:'power2.inOut'},0)
  const copy=find('.chapter-copy',stage)
  const words=wide?tl:entrance(copy,80)
  const at=wide ? .5 : .08
  words.from(find('.tile-label',copy),rise,at-.08)
  lines(copy,words,at)
}
export function animateBody(){
  const media=gsap.matchMedia()
  media.add({motion:'(prefers-reduced-motion: no-preference)',wide:'(min-width:851px)'},ctx=>{
    if(!ctx.conditions.motion)return
    const headings=all('.care-opening h2 span,.care-invitation h2 span,.chapter-copy h2 span,.care-card h3,.clinic-block h2,.clinic-block h3')
    const content=headings.map(el=>el.textContent)
    welcome(ctx.conditions.wide)
    phone(ctx.conditions.wide)
    features()
    handoff(ctx.conditions.wide)
    // A keyboard jump should expose the focused control immediately.
    const revealFocus=e=>{
      if(!e.target.matches(':focus-visible'))return
      for(const st of ScrollTrigger.getAll()){
        if(st.trigger?.contains(e.target)&&st.animation?.paused()&&!st.vars.scrub)
          st.animation.progress(1)
      }
    }
    document.addEventListener('focusin',revealFocus)
    return ()=>{
      document.removeEventListener('focusin',revealFocus)
      headings.forEach((el,i)=>{el.textContent=content[i]})
    }
  })
}

// Opt-in review link only. The normal homepage never scrolls itself.
// Match the recording's pauses, interpolate actual element positions and stop
// immediately on input. Small screens need extra stops for stacked content.
export async function previewMotion(){
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const abort=new AbortController()
  let tour
  function cancel(){
    tour?.kill()
    abort.abort()
  }
  const options={passive:true,signal:abort.signal}
  for(const event of ['wheel','touchstart','pointerdown','keydown','orientationchange','hashchange'])
    window.addEventListener(event,cancel,options)
  reduce.addEventListener('change',cancel,options)
  await document.fonts.ready
  if(abort.signal.aborted)return
  const w=innerWidth
  const stops=w>=851?[
    ['.care-topics',.715],['.care-panel',.5,2.5],['.care-invitation',.61,2.5],
    ['.phone-scene',.5,2.5],['#assessments .chapter-copy',.66,2.5],
    ['.clinic-grid',.5,3],['.passing-stage',.5,2.5],['.closing',.61,3],['footer',.5,2.1]
  ]:[
    ['.care-topics',.33],['.care-opening',.56,2.1],['.care-options',.5,2.2],
    ['.care-invitation',.5,2.2],['.handset',.5,2],['.test-options',.48,2.1],
    ['#assessments .chapter-copy',.5,2],['.overview',.45,2],['.iv-therapy',.5,2],
    ['.joint-health',.5,2],['.team-tile',.5,2],['.passing-stage',.5,2.6],['.closing',.5,2.3],['footer',.5,1.8]
  ]
  const locate=(selector,fraction)=>{
    const r=find(selector).getBoundingClientRect()
    const top=find('.site-header').offsetHeight
    const space=innerHeight-top-find('.mobile-book').offsetHeight
    return Math.min(document.documentElement.scrollHeight-innerHeight,scrollY+r.top+r.height/2-top-space*fraction)
  }
  const position={y:locate(...stops[0])}
  const draw=()=>window.scrollTo({top:position.y,behavior:'instant'})
  draw()
  if(reduce.matches){cancel();return}
  tour=gsap.timeline({delay:1.42,onUpdate:draw,onComplete:cancel})
  for(const [selector,fraction,seconds] of stops.slice(1)){
    const y=locate(selector,fraction)
    tour.to(position,{y,duration:seconds===3?1.08:.96,ease:'power2.inOut'})
      .to({}, {duration:seconds-(seconds===3?1.08:.96)})
  }
}
