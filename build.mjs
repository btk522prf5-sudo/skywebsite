import {buildSync} from 'esbuild';
import {writeFileSync,mkdirSync,cpSync,copyFileSync,readFileSync,rmSync} from 'node:fs';
import {clinic,doctors,assessments,otherServices,wellness,journey,products,copy,lines,articles,blood,bodyCopy,homeCopy as H,aboutCopy as A,intro,popular,men,women,nutrition,food} from './content.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const img=(asset,alt,cls='',priority=false)=>`<img class="${cls}" src="/assets/${esc(asset)}" alt="${esc(alt)}" decoding="async" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const illustrative='<span class="image-note">Illustrative image</span>';
const button=(topic='General consultation',label='Book Consultation',light=false)=>`<button class="btn ${light?'btn-light':'btn-primary'}" data-book data-topic="${esc(topic)}">${esc(label)} <span aria-hidden="true">↗</span></button>`;
const link=(href,label,kind='btn-outline')=>`<a class="btn ${kind}" href="${esc(href)}">${esc(label)} <span aria-hidden="true">→</span></a>`;
const nav=[['Consultations','/consultations'],['Health Assessments','/health-assessments'],['Treatments','/treatments'],['Longevity','/longevity'],['Our Doctors','/our-doctors'],['About SKY','/about-sky']];
const doctorSchema=doctors.map(d=>({'@type':'Person',name:d.name,jobTitle:'Medical doctor',image:clinic.preview+'/assets/'+d.image,worksFor:{'@id':clinic.preview+'/#clinic'}}));
const medicalClinic={'@type':'MedicalClinic','@id':clinic.preview+'/#clinic',name:clinic.name,url:clinic.official,telephone:clinic.phone,logo:clinic.preview+'/assets/sky-logo.svg',address:{'@type':'PostalAddress',streetAddress:'B1-36-2, Soho Suites KLCC, Jalan Perak',addressLocality:'Kuala Lumpur',postalCode:'50450',addressCountry:'MY'}};
const allTopics=[...new Set(['General consultation','Health screening','Mental Health Consultation',...assessments.map(s=>s.topic),...otherServices.map(s=>s.topic),...wellness.map(s=>s.topic),...doctors.map(d=>'Consultation with '+d.name)])];
const topicOptions=allTopics.map(t=>`<option>${esc(t)}</option>`).join('');
const doctorOptions=doctors.map(d=>`<option>${esc(d.name)}</option>`).join('');
function header(active,topic){
 return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="nav-shell"><a class="brand" aria-label="The KL Sky Clinic home" href="/">${img('sky-logo.svg','The KL Sky Clinic','brand-logo',true)}</a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button><nav id="primary-nav" aria-label="Main navigation">${nav.map(([label,url])=>`<a href="${url}" ${active===url?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${button(topic,'Book Consultation')}</div></header>`;
}
function footer(){
 return `<footer class="site-footer"><div class="footer-primary wrap"><div><a class="footer-logo" href="/" aria-label="The KL Sky Clinic home">${img('sky-logo.svg','The KL Sky Clinic')}</a><p>${clinic.positioning}</p><p>${clinic.address}</p><a href="tel:+60162823679">${clinic.phone}</a></div><nav aria-label="Footer navigation">${nav.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}<a href="https://skyclinic.com.my/shop/">Wellness Store ↗</a></nav><div class="footer-contact"><a class="btn btn-outline" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a><a href="https://www.google.com/maps/search/?api=1&query=The+KL+Sky+Clinic+Soho+Suites+KLCC">Get directions ↗</a><a href="https://www.instagram.com/theklskyclinicofficial/">Instagram ↗</a></div></div><div class="footer-legal wrap"><span>© <span id="year">2026</span> RCS Health Services Sdn Bhd.</span><div><a href="https://skyclinic.com.my/privacy-policy/">Privacy</a><a href="https://skyclinic.com.my/terms-of-service/">Terms</a><a href="https://skyclinic.com.my/return-policy/">Return policy</a></div><span>Information is not a substitute for medical advice.</span></div></footer>`;
}
function dialog(){
 return `<dialog id="booking-dialog" aria-labelledby="booking-title"><div class="dialog-content"><button class="close" data-close aria-label="Close booking">×</button><p class="overline">Appointment request</p><h2 id="booking-title">Make Appointment</h2><p>Choose a service and a preferred doctor. Continue to WhatsApp to request an appointment. Our team will confirm availability, fees and next steps.</p><form id="booking-form"><label for="topic">I am interested in</label><select id="topic" name="topic">${topicOptions}</select><label for="doctor">Preferred doctor (optional)</label><select id="doctor" name="doctor"><option>No preference</option>${doctorOptions}</select><button class="btn btn-primary" type="submit">Continue to WhatsApp ↗</button><p class="fine-print">No information is submitted on this website. WhatsApp opens a draft message; you choose whether to send it. Avoid sharing sensitive medical details in your initial enquiry.</p></form></div></dialog>`;
}
function shell({title,desc,slug='',active='',topic='General consultation',body,service=false,og='hero.webp'}){
 const url=clinic.preview+(slug?'/'+slug:'/'); const graph=[medicalClinic,{'@type':'WebPage','@id':url+'#page',url,name:title,description:desc,about:{'@id':clinic.preview+'/#clinic'}},...doctorSchema];if(service)graph.push({'@type':'Service',name:topic,description:desc,provider:{'@id':clinic.preview+'/#clinic'},areaServed:{'@type':'City',name:'Kuala Lumpur'},url});
 return `<!doctype html><html lang="en-MY"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f8f8f5"><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex,follow"><title>${esc(title)} | The KL Sky Clinic</title><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} | The KL Sky Clinic"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${clinic.preview}/assets/${og}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/sky-logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script><script defer src="/app.js"></script>${!slug?'<link rel="stylesheet" href="/sky.css"><script defer src="/sky.bundle.js"></script>':''}</head><body data-topic="${esc(topic)}"${!slug?' data-layout="home"':slug==="medical-consultation"?' data-layout="functional"':''}>${header(active,topic)}<main id="main">${body}</main>${footer()}<div class="mobile-book">${button(topic,'Book Consultation')}<a href="https://wa.me/${clinic.whatsapp}" data-contact class="btn btn-outline">WhatsApp <span aria-hidden="true">↗</span></a></div>${dialog()}<noscript><div class="no-script"><a href="https://wa.me/${clinic.whatsapp}">Request an appointment via WhatsApp ↗</a></div></noscript></body></html>`;
}
const hero=({title,tagline,description='',image='hero.webp',alt='Illustrative consultation in a premium clinic',topic='General consultation',secondary='/medical-consultation',secondaryLabel='Learn More',small='',classname='',h='h1'})=>`<section class="hero ${classname}"${classname==='hero-functional'?' data-flow-hero':''}><div class="hero-media">${img(image,alt,'',true)}</div><div class="hero-shade"></div><div class="hero-inner wrap"><div class="hero-copy">${small?`<p class="overline">${esc(small)}</p>`:''}<${h}>${title}</${h}><p class="hero-tagline">${esc(tagline)}</p>${description?`<p class="hero-description">${esc(description)}</p>`:''}<div class="actions">${button(topic,'Book Consultation',true)}${link(secondary,secondaryLabel,'btn-outline-light')}</div></div></div>${illustrative}</section>`;
const finalCTA=(topic='General consultation')=>`<section class="final-cta dark"><div class="narrow reveal"><h2>Be a better and healthier version of you</h2><p>${H[1]}</p><div class="actions centered">${button(topic,'Book Consultation',true)}<a class="btn btn-outline-light" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a></div><p class="fine-print">For urgent medical concerns, seek urgent care or call 999.</p></div></section>`;
const heading=(title,desc='',href='',label='Explore all')=>`<div class="section-head reveal"><div><h2>${title}</h2>${desc?`<p>${esc(desc)}</p>`:''}</div>${href?link(href,label,'btn-text'):''}</div>`;
function assessCards(){
 return `<div class="assessment-grid">${assessments.map((s,i)=>`<article class="assessment-card reveal"><div class="assessment-image">${img(s.image,s.alt)}${illustrative}</div><div class="card-body"><h3>${esc(s.name)}</h3><p class="card-tagline">${esc(s.tagline)}</p><p>${esc(s.description)}</p><div class="actions">${link('/'+s.slug,'Learn More','btn-outline')}${button(s.topic,'Book Consultation')}</div></div></article>`).join('')}</div>`;
}
function serviceTile(s){return `<article class="service-tile reveal"><div class="tile-photo">${img(s.image,s.alt)}${illustrative}</div><div class="tile-copy"><h3>${esc(s.name)}</h3><p class="card-tagline">${esc(s.tagline)}</p><p>${esc(s.description)}</p><div class="actions">${link('/'+s.slug,'Learn More','btn-outline')}${button(s.topic,'Book Consultation')}</div></div></article>`}
function doctorCards(){return `<div class="doctor-grid">${doctors.map(d=>`<article class="doctor-card reveal"><div class="doctor-photo">${img(d.image,d.alt)}</div><div class="doctor-copy"><h3>${esc(d.name)}</h3><p class="credential">${esc(d.credentials)}</p><a class="source-link" href="${d.instagram}">Instagram ↗</a><button class="btn btn-text" data-book data-topic="${esc('Consultation with '+d.name)}" data-doctor="${esc(d.name)}">Request consultation ↗</button></div></article>`).join('')}</div>`}
function wellnessCards(){return `<div class="programme-grid">${wellness.map(p=>`<article class="programme-card reveal"><h3>${p.name}</h3><p>${esc(p.description)}</p><p class="fine-print"><a href="${p.source}">Learn More ↗</a></p>${button(p.topic,'Enquire')}</article>`).join('')}</div>`}
/* The homepage is an editorial, progressively enhanced scroll story.
   All service details and links remain usable without animation or JavaScript. */
const specialties=[
 ['weight-loss-and-nutrition','Nutrition','M20.8 5.6A5.4 5.4 0 0 0 12 6.4 5.4 5.4 0 0 0 3.2 5.6C-.5 10 4 15.6 12 21c8-5.4 12.5-11 8.8-15.4ZM3 12h5l2-4 3 8 2-4h6'],
 ['hormone-testing','Hormones','M7 4h4l3 5-3 5H5L2 9l3-5h2ZM14 9h5l3 5-3 5h-6l-2.5-4M7 7H6l-1.3 2M16 16h1.5l1.2-2'],
 ['gut-health','Gut health','M9 2v4c0 2 2 3 3 1 3-5 10-3 10 4 0 6-5 10-11 8-3-1-5-2-5 3M5 2v4c0 4 4 5 3 7-1 2-6 0-6 9M13 16q5 0 6-5'],
 ['joint-health','Joint health','M7 2v3c0 1-3 2-3 5a3 3 0 0 0 5 2l1-1a3.5 3.5 0 1 0 3-6V2M17 22v-3c0-1 3-2 3-5a3 3 0 0 0-5-2l-1 1a3.5 3.5 0 1 0-3 6v3'],
 ['longevity','Longevity','M3 21 16 8M6 18C1 6 13 6 21 3c-1 10-3 19-15 15ZM11 13h5M11 13V9']
];
const careIcon=path=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="${path}"/></svg>`;
function careCard(href,title,description,icon){
 return `<a class="care-card" href="/${href}"><div aria-hidden="true">${careIcon(icon)}${careIcon('M5 19 19 5M5 5h14v14')}</div><h3>${title}</h3><p>${description}</p></a>`;
}
const clinicalHero=`<div class="flight" id="home">
<section class="sky-view" data-sky-hero aria-label="The KL Sky Clinic, Kuala Lumpur">
<div class="scene" aria-hidden="true"><video muted playsinline loop></video><canvas></canvas></div>
<div class="intro">
<h1>The KL <i>Sky</i> Clinic</h1>
<p>Men's Health <b></b> Women's Health <b></b> Other Services</p>
</div>
<div class="controls">
<span class="location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22Q4 14 4 9a8 8 0 0 1 16 0Q20 14 12 22Z"/><circle cx="12" cy="9" r="2.8"/></svg>Kuala Lumpur, MY</span>
<a href="#approach" class="explore"><span>Scroll to explore</span><svg viewBox="0 0 24 30" stroke="currentColor" fill="none"><path d="M12 1v27M4 20l8 8 8-8"/></svg></a>
<button class="pause" aria-label="Pause animation"><span></span></button>
</div>
</section></div>
<section class="sky-care" id="approach" aria-labelledby="care-title">
<nav class="care-topics" aria-label="Explore health topics">${specialties.map(([slug,name,icon])=>`<a href="/${slug}">${careIcon(icon)}${name}</a>`).join('')}</nav>
<div class="care-panel">
 <div class="care-portrait">${doctors.map(d=>`<figure>${img(d.image,d.alt)}<figcaption>${esc(d.name)}</figcaption></figure>`).join('')}</div>
 <div class="care-content">
  <div class="care-opening">
   <p class="care-label">Your Wellness Doctor</p>
   <h2 id="care-title"><span>Be a better and</span> <span>healthier version of you</span></h2>
   <p>${H[1]}</p>
  </div>
  <div class="care-options">
   ${careCard('medical-consultation','Consultations','Feel better from the inside out','M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 10.5h6m-3-3v6')}
   ${careCard('health-assessments','Health assessments','A Holistic Approach to Health Assessment','M2 12h5l3-9 4 18 3-9h5')}
  </div>
 </div>
</div>
<div class="care-invitation">
<h2><span>Feel better from</span> <span>the inside out</span></h2>
<p>${H[10]}</p>
<div class="actions">${button("General consultation",H[2])}${link('/medical-consultation','Learn More')}</div>
</div>
</section>`;
const lineHeading=(first,second)=>`<h2><span>${first}</span> <span>${second}</span></h2>`;
const plus=careIcon('M4 12h16M12 4v16');
function popover(id,label,body){
 return `<dialog class="care-detail" id="${id}" aria-label="${esc(label)}"><form method="dialog"><button class="close" aria-label="Close details">×</button></form>${body}</dialog>`;
}
function screening(){
 const symbols=['M2 12h5l3-8 4 16 3-8h5',specialties[1][2],'M12 2C9 7 5 11 5 15a7 7 0 1 0 14 0c0-4-4-8-7-13ZM8.5 15q0 3 3 3.5'];
 return `<section id="assessments" aria-label="Health assessments">
  <div class="phone-scene">
   <div class="phone-stage">
    <div class="handset" aria-hidden="true">
     ${img('handset.webp','','phone-cutout')}
     <div class="phone-screen">
      <div class="phone-cover"><b>The KL <i>Sky</i> Clinic</b></div>
      <strong>Health assessments</strong>
      ${assessments.map((s,i)=>`<div class="phone-row">${careIcon(symbols[i])}${s.name}${careIcon('M10 6l6 6-6 6')}</div>`).join('')}
      <div class="phone-brand">${img('sky-logo.svg','')}</div>
     </div>
    </div>
    <div class="test-options">
    ${assessments.map((s,i)=>`<a class="test-choice" data-detail="test-${i}" data-story-chapter="${i}" href="/${s.slug}">
     ${careIcon(symbols[i])}<div><h3>${esc(s.name)}</h3><p>${esc(s.tagline)}</p></div>${plus}
${i===0?`<svg aria-hidden="true" viewBox="0 0 260 54" class="test-pulse"><path d="M1 32H48q5 0 9-9t9 0l5 9h13l10-28 13 47 10-29 6 10h10q5-20 15-3l3 3h23l5-8 6 8h12l8-23 10 36 8-16 4 3h32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`:''}
    </a>`).join('')}
    </div>
   </div>
  </div>
  ${assessments.map((s,i)=>popover('test-'+i,s.name,`<div class="story-inline-photo" data-story-image="${i}">${img(s.image,s.alt)}${illustrative}</div>
   <div class="detail-copy"><h3>${s.name}</h3><strong>${esc(s.tagline)}</strong><p>${esc(s.description)}</p>
   <div class="actions">${link('/'+s.slug,'Learn More')}${button(s.topic)}</div>
   <p class="fine-print">${H[3]}</p></div>`)).join('')}
  <div class="chapter-copy">
   ${lineHeading('Stop guessing.','Start testing')}
   <p>At The KL Sky Clinic, we believe that understanding your health goes beyond just addressing symptoms.</p>
   <div class="actions">${link('/health-assessments','Explore assessments','btn-text')}</div>
  </div>
 </section>`;
}
function treatments(){
 const options=otherServices.filter(s=>s.category==='Treatments');
 return `<section class="clinic-grid" id="treatments" aria-label="Treatments and doctors">
  <div class="clinic-block overview">
   <div class="mini-brand">${img('sky-logo.svg','')}<span>The KL Sky Clinic<small>Kuala Lumpur, MY</small></span></div>
   <div><p class="tile-label">Treatments &amp; therapies</p><h2>Your Body</h2><p>We provide a holistic approach to addressing the body, mind and soul.</p></div>
   <div class="actions">${link('/treatments','Explore treatments','btn-primary')}</div>
  </div>
  ${options.map((s,i)=>`<article class="clinic-block procedure ${s.slug}">
   <div class="procedure-art" aria-hidden="true">${img('procedure-'+i+'.webp','')}</div>
   <div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></div>
   <div class="actions">${link('/'+s.slug,'Learn More','btn-text')}${button(s.topic)}</div>
  </article>`).join('')}
  <section class="clinic-block team-tile" id="doctors">
   <div><p class="tile-label">Our doctors</p><h2>Your Wellness Doctor</h2><p>The KL Sky Clinic, your holistic lifestyle destination clinic.</p></div>
   <div class="team-list">${doctors.map((d,i)=>`<a href="/our-doctors" data-detail="doctor-${i}">${img(d.image,'')}${d.name}${plus}</a>`).join('')}</div>
   <div class="actions">${link('/our-doctors','Meet our doctors','btn-text')}</div>
  </section>
  ${doctors.map((d,i)=>popover('doctor-'+i,d.name,`<div class="detail-copy">${img(d.image,d.alt,'portrait-thumb')}
  <h3>${d.name}</h3><p>${esc(d.credentials)}</p>
  <div class="actions"><button class="btn btn-primary" data-book data-topic="${esc('Consultation with '+d.name)}" data-doctor="${esc(d.name)}">Request consultation <span aria-hidden="true">↗</span></button></div></div>`)).join('')}
 </section>`;
}
const longevityScene=`<section class="passing-scene" id="longevity" aria-label="Health and wellness">
 <div class="passing-stage">
  ${img('offer.webp','','offering')}${img('receive.webp','','receiving')}
  <div class="chapter-copy">
   <p class="tile-label">Health and wellness</p>
   ${lineHeading('Your Health,','Your Future')}
   <p>${nutrition[1]}</p>
   <div class="actions">${link('/longevity','Explore services','btn-light')}${button('General consultation','Enquire')}</div>
  </div>
 </div></section>`;

// Source sections use the existing disclosure and editorial styles.
const para=t=>`<p>${esc(t)}</p>`;
const prose=rows=>`<div class="prose">${rows.map(t=>t.length<92 && !/[.!?]$/.test(t)?`<p><strong>${esc(t)}</strong></p>`:para(t)).join('')}</div>`;
const list=rows=>`<ul>${rows.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
const row=(label,body,id='')=>`<details${id?' id="'+id+'"':''}><summary>${esc(label)}<span aria-hidden="true">+</span></summary><div class="answer">${body}</div></details>`;
const panel=(title,body,id='',sub='')=>`<section class="section wrap faq-section copy-panel"${id?' id="'+id+'"':''}><div><h2>${esc(title)}</h2>${sub}</div><div class="faq-list">${body}</div></section>`;
const reading=(title,body,id='')=>`<section class="wrap section reading"${id?' id="'+id+'"':''}><h2>${esc(title)}</h2>${body}</section>`;
const directory=items=>`<div class="directory">${items.map(([name,url])=>`<a href="${esc(url)}">${esc(name)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`;
const articleLink=k=>[lines(k)[0],'/articles/'+k];
const services=[['/mens-health',11,18],['/womens-health',18,22],['/treatments',22,38]];
const expertise=services.map(([url,i,j])=>row(H[i],list(H.slice(i+1,j))+link(url,'Learn More','btn-text'))).join('');
const drips=[39,46,53,60,67].map(i=>row(H[i],[1,3,5].map(j=>`<h3>${H[i+j]}</h3>${para(H[i+j+1])}`).join('')+button('IV therapy',H[74]))).join('');
const reviews=[[77,78],[79,83],[84,86],[87,88]].map(([i,j])=>row(H[j],`<blockquote>${H.slice(i,j).map(para).join('')}</blockquote>`)).join('');
const videos=directory(['cc2EWuFgKH8','DYqnARbUYMU','uJPBynr6D-s','tsVX0SfTkgw','Hl9JRnz_Mg0'].map((id,i)=>[H[92+i*2]+' · '+H[93+i*2],'https://www.youtube.com/watch?v='+id]));
const explore=directory([['Articles','/articles'],['Shop','/shop'],['Event','/events'],['About Us','/about-sky'],['Psychology And Mental Health Consultation','/mental-health']]);
const home=clinicalHero+`<div class="care-journey">${screening()}${treatments()}${longevityScene}
${panel('Consultations',expertise+row(H[38],drips)+row(H[75],para(H[76])+reviews)+row(H[89],para(H[91])+videos)+explore,'directory',para(H[3]))}
<section class="chapter-copy closing">
 ${lineHeading('Book your','appointment today')}
 <p>${H[102]}</p>
 <div class="actions">${button()}<a class="btn btn-text" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a></div>
 <p class="fine-print">For urgent medical concerns, seek urgent care or call 999.</p>
</section></div>`;

const storeList=products.map(k=>`<p><a href="${copy[k].url}"><strong>${esc(lines(k)[0])}</strong> ↗</a></p>`).join('');
const faqSection=()=>panel(food[0],row(food[3],para(food[4])+para(food[5]))+
 row(food[7],prose(food.slice(8,14)))+row(food[14],prose(food.slice(15,24))+link('/gut-health',food[0],'btn-text'))+
 row('Shop',storeList+link('/shop','Learn More','btn-text'),'store-products'),'faq');
const functional=hero({title:'Consultations',tagline:intro[11],description:H[1],classname:'hero-functional',secondary:'#understand',small:clinic.name})+
`<nav class="page-nav" aria-label="On this page"><div class="wrap"><a href="#understand">Your Body</a><a href="#approach">About Us</a><a href="#experience">Ujian Darah</a><a href="#expertise">Doctors</a><a href="#options">Assessments</a><a href="#faq">FAQs</a></div></nav>
<section class="section wrap recognition" id="understand"><div class="flow-editorial"><div class="reveal"><h2>Your Body</h2></div><div class="flow-editorial-copy reveal">${para(H[10])}</div></div>
<div class="concern-grid reveal">${[2,8,11,17].map(i=>`<article><h3>${bodyCopy[i]}</h3>${para(bodyCopy[i+1])}</article>`).join('')}</div><div class="text-center">${button()}</div></section>
<section class="feature differentiation dark" id="approach"><div class="feature-media" data-flow-media>${img('screening-modern.webp','Illustrative precision laboratory equipment','flow-photo')}${illustrative}</div><div class="feature-copy reveal"><h2>About Us</h2>${para(A[1])}${button('General consultation','Book Consultation',true)}</div></section>
<section class="section wrap patient-journey" lang="ms" id="experience"><div class="journey-intro reveal"><h2>${blood[30]}</h2>${para(blood[12])}<div class="journey-photo" data-flow-media>${img('hero.webp','Illustrative consultation','flow-photo')}${illustrative}</div></div><ol class="journey-list">${journey.map(([t,d],i)=>`<li class="reveal"><span class="step-number">0${i+1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol></section>
<section class="section soft"><div class="wrap" id="expertise">${heading('Our Doctors','','/our-doctors','Meet our doctors')}${doctorCards()}</div></section>
<section class="section wrap" id="options">${heading(H[23])}${assessCards()}</section>`+faqSection()+finalCTA();

const serviceRows=(data,topic)=>panel(data[0],data.slice(2).map((t,i)=>i%3?'':row(t,para(data[i+3])+button(topic,data[i+4]))).join(''),'',para(data[1]));
const articleRows=(keys)=>directory(keys.map(articleLink));
const articleBody=k=>reading(lines(k)[0],prose(lines(k).slice(1))+link(copy[k].url,clinic.name,'btn-text'));
const moreMen=lines('menv2');
const menLinks=moreMen.slice(1).concat(lines('testosterone')).map(text=>{
 const article=articles.find(key=>lines(key)[0]===text);
 return article?directory([articleLink(article)]):para(text);
}).join('');
const menArticles=[18,21,24,27].map(i=>{
 const key=articles.find(k=>lines(k)[0]===men[i]);
 if(!key)throw Error(men[i]);
 return row(men[i],para(men[i+1])+link('/articles/'+key,men[i+2],'btn-text'));
}).join('');
const menPage=serviceRows(men.slice(0,17),'Men’s health')+panel(men[17],menArticles)+
 reading(moreMen[0],menLinks);
const womenPage=serviceRows(women,'Women’s health')+panel(men[17],articleRows(articles.filter(k=>/women|female|pcos|estrogen|nurturing-fertility/.test(k))));
const bloodPage=`<div lang="ms">${reading(blood.slice(0,2).join(' '),para(blood.slice(2,4).join(' '))+link(copy.ujiandarah.url+'#contact',blood[4])+
 prose([blood[5]])+list(blood.slice(6,10))+para(blood[10]))}
 ${panel(blood[11],row(blood[13],prose(blood.slice(14,25)))+row(blood[25],list(blood.slice(26,30)))+
 row(blood[30],prose(blood.slice(31,37)))+row(blood[37],list(blood.slice(38,42)))+row(blood[42],prose(blood.slice(43,51))),'',para(blood[12]))}
 ${reading(blood[51],prose(blood.slice(52,58))+link(copy.ujiandarah.url+'#contact',blood[58]))}</div>`;
const foodURL=copy.foodintolerancetest.url+'#fluentform_22';
const gutPage=reading(food[0],para(food[1])+link(foodURL,food[2])+prose(food.slice(3,6))+directory([[food[6],'https://www.youtube.com/watch?v=CwP9bEWyhDw']]))+
 panel(food[7],row(food[8],para(food[9]))+row(food[10],para(food[11]))+row(food[12],para(food[13]))+row(food[14],prose(food.slice(15,24)))+row(food[24],prose(food.slice(25,31))))+
 panel(food[34],[35,37,39].map(i=>row(food[i],para(food[i+1]))).join(''),'',para('The clinic has not specified these times. Confirm preparation and turnaround with the clinic.'))+
 reading(food[31],para(food[32])+prose(food.slice(41))+link(foodURL,food[33]));
const detailSections={
 'mens-health':menPage,'womens-health':womenPage,'weight-loss-and-nutrition':serviceRows(nutrition,'Weight loss and nutrition'),
 'gut-health':gutPage,'blood-screening':bloodPage,'iv-therapy':panel(H[38],drips),
 'joint-health':reading(bodyCopy[29],para(bodyCopy[30]))
};
function detail(s){
 const group=s.category||'Health Assessments';
 return hero({title:esc(s.name),tagline:s.tagline,description:s.description,topic:s.topic,image:s.image,alt:s.alt,secondary:'#details',small:group,classname:'hero-short'})+
 `<div id="details">${detailSections[s.slug]||''}${s.article?articleBody(s.article):''}</div>`+
 panel('Articles',directory([['Articles','/articles'],['All '+group.toLowerCase(),nav.find(([n])=>n===group)[1]],['Shop','/shop']]))+finalCTA(s.topic);
}
const consultationRoutes=['/mens-health','/womens-health','/treatments','/weight-loss-and-nutrition','/mental-health'];
const consultationCopy=panel(intro[10],consultationRoutes.map((url,i)=>row(intro[12+i*3],para(intro[13+i*3])+link(url,intro[14+i*3],'btn-text'))).join(''));
const groupPage=(name,desc,visual,topic='General consultation')=>hero({title:esc(name),tagline:desc,image:visual,alt:'Illustrative healthcare imagery',topic,secondary:'#services',secondaryLabel:'Explore services',classname:'hero-short'})+
 `<section class="section wrap" id="services">${name==='Consultations'?`<div class="featured-functional reveal"><div><h2>${intro[10]}</h2>${para(intro[11])}<div class="actions">${link('/medical-consultation','Learn More')}${button()}</div></div><div class="feature-mini-img">${img('hero.webp','Illustrative clinical consultation')}${illustrative}</div></div>`:''}
 ${name==='Health Assessments'?assessCards():`<div class="tile-grid">${otherServices.filter(s=>s.category===name).map(serviceTile).join('')}</div>`}</section>`+
 (name==='Consultations'?consultationCopy:name==='Treatments'?serviceRows(bodyCopy,'General consultation')+panel(H[38],drips):panel(H[23],articleRows(articles.filter(k=>/test|screening/.test(k)))))+finalCTA(topic);
const longevity=hero({title:'Health &amp;<br>Wellness',tagline:intro[11],description:nutrition[1],image:'hero-modern.webp',alt:'Illustrative couple in a bright contemporary space',secondary:'#programmes',secondaryLabel:'Explore services',classname:'hero-short'})+
 `<section class="section wrap" id="programmes">${heading(popular[0])}${wellnessCards()}</section>`+
 panel(clinic.positioning,['/blood-screening','/mens-health','/womens-health'].map((url,i)=>row(popular[1+i*3],para(popular[2+i*3])+link(url,popular[3+i*3],'btn-text'))).join(''))+finalCTA();
const simple=(title,desc='')=>`<section class="simple-hero"><div class="wrap"><h1>${esc(title)}</h1>${desc?para(desc):''}</div></section>`;
const doctorPage=simple('Our Doctors',A[1])+`<section class="section wrap">${doctorCards()}<a class="btn btn-text" href="https://skyclinic.com.my/about-us/">Original doctor profiles ↗</a></section>`+finalCTA();
const about=simple(A[0],A[1])+`<section class="feature"><div class="feature-media">${img('hero-modern.webp','Illustrative Kuala Lumpur lifestyle scene')}${illustrative}</div><div class="feature-copy"><h2>${A[8]}</h2>${para(A[9])}<div class="actions">${link('/our-doctors','Our Doctors')}${button()}</div></div></section>`+
 reading(clinic.name,prose(A.slice(10)))+`<section class="section wrap">${doctorCards()}</section>`+
 panel(clinic.positioning,directory(lines('front-page').slice(1).map((name,i)=>[name,consultationRoutes[i]]))+
 directory([['Telegram','https://t.me/theklskyclinic'],['Tiktok','https://www.tiktok.com/@klskyclinic'],['Facebook','https://www.facebook.com/theklskyclinicofficial/'],['Instagram','https://www.instagram.com/theklskyclinicofficial/'],['Youtube','https://www.youtube.com/@theklskyclinic'],['Event','https://linktr.ee/DrRolandVictorMD']]))+
 panel(popular[10],reviews)+panel('Videos',videos)+finalCTA();
const mentalTitle=lines('psychology-and-mental-health-consultation')[0];
const mental=simple(mentalTitle)+reading(intro[24],para(intro[25])+button('Mental Health Consultation','Make Appointment'))+finalCTA('Mental Health Consultation');
const shop=simple('Shop',lines('shop')[1])+panel('Shop',products.map(k=>{
 const data=lines(k);
 return row(data[0],para('Published listing · '+data[1]+' · '+lines('shop')[3])+para('Store status when published · '+data[2])+prose(data.slice(3,-2))+
   directory([[data.at(-2)+' · '+data.at(-1),copy[k].url]]),k);
}).join(''),'listings',para('These are the original store listings. Some expiry dates have passed. Confirm the current batch, expiry, price and availability with the clinic before purchasing.')+link(copy.shop.url,'Shop','btn-text'));
const events=simple('Event archive')+panel('2024',Object.entries({'workshop':'Workshop','kuala-lumpur':'Kuala Lumpur','kota-bharu':'Kota Bharu','kedah':'Kedah','sabah':'Sabah','johor':'Johor','kucing':'Kuching'}).map(([k,n])=>row(n,prose(lines(k))+link(copy[k].url,'Read More','btn-text'))).join(''));
const policies=['privacy-policy','terms-of-service','return-policy'];
const articleIndex=simple('Articles')+panel(clinic.name,articleRows(articles))+panel('Event',directory([['Event archive','/events'],...policies.map(k=>[lines(k)[0],'/'+k])]));
const page=(slug,title,desc,body,options={})=>({slug,title,desc,body,active:'/'+slug,...options});
const pages=[
 page('','The KL Sky Clinic - KL Premier Holistic Clinic',H[1],home,{og:'sky/wide.jpg'}),
 page('medical-consultation','Consultations',intro[11],functional,{active:'/consultations',service:true}),
 page('consultations','Consultations',H[10],groupPage('Consultations',intro[11],'hero.webp')),
 page('health-assessments','Health Assessments',popular[2],groupPage('Health Assessments',H[23],'screening-modern.webp','Health screening'),{topic:'Health screening',og:'screening-modern.webp',service:true}),
 page('treatments','Treatments',bodyCopy[1],groupPage('Treatments',bodyCopy[0],'iv-therapy.webp')),
 page('longevity','Health and Wellness',nutrition[1],longevity,{og:'hero-modern.webp'}),
 page('our-doctors','Our Doctors',A[1],doctorPage),
 page('about-sky',A[0],A[1],about),
 page('mental-health',mentalTitle,intro[25],mental,{topic:'Mental Health Consultation',active:'/consultations'}),
 page('shop','Shop',lines('shop')[1],shop),
 page('events','Event archive',lines('workshop')[0],events),
 page('articles','Articles',H[1],articleIndex),
 ...policies.map(k=>page(k,lines(k)[0],lines(k)[1],simple(lines(k)[0])+`<article class="wrap section reading">${prose(lines(k).slice(1))}${link(copy[k].url,clinic.name,'btn-text')}</article>`)),
 ...[...assessments,...otherServices].map(s=>page(s.slug,s.name,s.description,detail(s),{active:s.category?'/'+s.category.toLowerCase():'/health-assessments',topic:s.topic,og:s.image,service:true})),
 ...articles.map((k,i)=>page('articles/'+k,lines(k)[0],lines(k)[1],simple(lines(k)[0])+
  `<article class="wrap section reading">${prose(lines(k).slice(1))}${link(copy[k].url,clinic.name,'btn-text')}${directory([['Articles','/articles'],...articles.slice(Math.max(i-1,0),i+2).filter(key=>key!==k).map(articleLink)])}</article>`))
];
mkdirSync('public/articles',{recursive:true});
for(const p of pages){
 const path=(p.slug||'index')+'.html';
 const html=shell(p);
 if(!p.slug.includes('/'))writeFileSync(path,html);
 writeFileSync('public/'+path,html);
}
writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+clinic.preview+'/sitemap.xml\n');
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+clinic.preview+(p.slug?'/'+p.slug:'/')+'</loc></url>').join('')+'</urlset>\n');
buildSync({entryPoints:['sky.js'],bundle:true,minify:true,loader:{'.glsl':'text'},outfile:'sky.bundle.js'});
mkdirSync('public',{recursive:true});
// Retired HTML must not shadow the redirects in an incremental build.
for(const {source} of JSON.parse(readFileSync('vercel.json','utf8')).redirects){
 if(/^\/[a-z0-9-]+$/.test(source))rmSync('public'+source+'.html',{force:true});
}
for(const file of ['styles.css','app.js','sky.css','sky.bundle.js','robots.txt','sitemap.xml'])copyFileSync(file,'public/'+file);
cpSync('assets','public/assets',{recursive:true});
if(clinic.preview.endsWith('.vercel.app'))copyFileSync('qa/responsive.html','public/_responsive-check.html');
console.log('Built '+pages.length+' static pages into public/.');
