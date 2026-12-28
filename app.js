/* Shared booking and consent-safe marketing hooks. No vendor pixels are installed. */
const booking=document.querySelector('#booking-dialog');
const topic=document.querySelector('#topic');
const doctor=document.querySelector('#doctor');
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#primary-nav');
const currentTopic=document.body.dataset.topic||'Functional consultation';
const number='60162823679';
const UTMS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','gclid','gbraid','wbraid','fbclid'];
const storageKey='sky_attribution_v1';
function readAttribution(){
 let values={};
 try{const saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}');for(const key of UTMS){if(typeof saved[key]==='string')values[key]=saved[key].slice(0,200)}}catch{}
 const query=new URLSearchParams(location.search);
 for(const key of UTMS){const val=query.get(key);if(val)values[key]=val.slice(0,200)}
 try{sessionStorage.setItem(storageKey,JSON.stringify(values))}catch{}
 return values;
}
const attribution=readAttribution();
// Retain campaign parameters on internal navigation only. Do not append them to WhatsApp or other third parties.
document.querySelectorAll('a[href]').forEach(a=>{
 const href=a.getAttribute('href');
 if(!href||href.startsWith('#')||!href.startsWith('/'))return;
 const origin=new URL(document.baseURI).origin;
 const url=new URL(href,origin);
 if(url.origin!==origin)return;
 for(const key of UTMS){if(attribution[key]&&!url.searchParams.has(key))url.searchParams.set(key,attribution[key])}
 a.href=url.pathname+url.search+url.hash;
});
/* Vendor integration readiness: generic, non-clinical events only. Vendor tags must require
   approved consent and must not collect page URLs, symptoms, selected service or doctor data.
   A click is not a booked or completed appointment. */
window.dataLayer=window.dataLayer||[];
function event(name){window.dataLayer.push({event:name});document.dispatchEvent(new CustomEvent('sky:marketing',{detail:{event:name}}))}
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')}
function openBooking(selected=currentTopic,preferred='No preference'){
 closeMenu();topic.value=selected;doctor.value=preferred;
 if(!topic.value)topic.value='General consultation';
 if(!doctor.value)doctor.value='No preference';
 if(!booking.open){booking.showModal();topic.focus();event('sky_booking_open')}
}
document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>openBooking(btn.dataset.topic||currentTopic,btn.dataset.doctor||'No preference')));
document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>booking.close()));
booking.addEventListener('click',e=>{if(e.target===booking){const b=booking.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)booking.close()}});
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('#booking-form').addEventListener('submit',e=>{
 e.preventDefault();
 const message='Hello The KL Sky Clinic, I would like to enquire about an appointment.\n\nInterest: '+topic.value+(doctor.value==='No preference'?'':'\nPreferred doctor: '+doctor.value)+'\n\nCould you share available appointment times, current fees and details? Thank you.';
 event('sky_contact_outbound');
 window.open('https://wa.me/'+number+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
 booking.close();
});
document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',()=>event('sky_contact_outbound')));
document.querySelector('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-ready');observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-pending');observer.observe(el)}});
}
