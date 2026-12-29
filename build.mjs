import {buildSync} from 'esbuild';
import {writeFileSync,mkdirSync,cpSync,copyFileSync} from 'node:fs';
import {clinic,doctors,assessments,otherServices,programmes,journey,faq,products} from './content.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const img=(asset,alt,cls='',priority=false)=>`<img class="${cls}" src="/assets/${esc(asset)}" alt="${esc(alt)}" decoding="async" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const illustrative='<span class="image-note">Illustrative image</span>';
const button=(topic='Functional consultation',label='Book Consultation',light=false)=>`<button class="btn ${light?'btn-light':'btn-primary'}" data-book data-topic="${esc(topic)}">${esc(label)} <span aria-hidden="true">↗</span></button>`;
const link=(href,label,kind='btn-outline')=>`<a class="btn ${kind}" href="${esc(href)}">${esc(label)} <span aria-hidden="true">→</span></a>`;
const nav=[['Consultations','/consultations'],['Health Assessments','/health-assessments'],['Treatments','/treatments'],['Longevity','/longevity'],['Our Doctors','/our-doctors'],['About SKY','/about-sky']];
const doctorSchema=doctors.slice(0,2).map(d=>({'@type':'Person',name:d.name,jobTitle:'Medical doctor',image:clinic.preview+'/assets/'+d.image,worksFor:{'@id':clinic.preview+'/#clinic'}}));
const medicalClinic={'@type':'MedicalClinic','@id':clinic.preview+'/#clinic',name:clinic.name,url:clinic.official,telephone:clinic.phone,logo:clinic.preview+'/assets/sky-logo.svg',address:{'@type':'PostalAddress',streetAddress:'B1-36-2, Soho Suites KLCC, Jalan Perak',addressLocality:'Kuala Lumpur',postalCode:'50450',addressCountry:'MY'}};
const allTopics=['General consultation','Functional consultation','Health screening',...assessments.map(s=>s.topic),...otherServices.map(s=>s.topic),'Longevity programmes',...programmes.map(p=>p.name+' longevity programme'),...doctors.map(d=>'Consultation with '+d.name)];
const topicOptions=allTopics.map(t=>`<option>${esc(t)}</option>`).join('');
const doctorOptions=doctors.map(d=>`<option>${esc(d.name)}</option>`).join('');
function header(active,topic){
 return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="nav-shell"><a class="brand" aria-label="The KL Sky Clinic home" href="/">${img('sky-logo.svg','The KL Sky Clinic','brand-logo',true)}</a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button><nav id="primary-nav" aria-label="Main navigation">${nav.map(([label,url])=>`<a href="${url}" ${active===url?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${button(topic,'Book Consultation')}</div></header>`;
}
function footer(){
 return `<footer class="site-footer"><div class="footer-primary wrap"><div><a class="footer-logo" href="/" aria-label="The KL Sky Clinic home">${img('sky-logo.svg','The KL Sky Clinic')}</a><p>${clinic.positioning}</p><p>${clinic.address}</p><a href="tel:+60162823679">${clinic.phone}</a></div><nav aria-label="Footer navigation">${nav.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}<a href="https://skyclinic.com.my/shop/">Wellness Store ↗</a></nav><div class="footer-contact"><a class="btn btn-outline" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a><a href="https://www.google.com/maps/search/?api=1&query=The+KL+Sky+Clinic+Soho+Suites+KLCC">Get directions ↗</a><a href="https://www.instagram.com/theklskyclinicofficial/">Instagram ↗</a></div></div><div class="footer-legal wrap"><span>© <span id="year">2026</span> RCS Health Services Sdn Bhd.</span><div><a href="https://skyclinic.com.my/privacy-policy/">Privacy</a><a href="https://skyclinic.com.my/terms-of-service/">Terms</a><a href="https://skyclinic.com.my/return-policy/">Return policy</a></div><span>Information is not a substitute for medical advice.</span></div></footer>`;
}
function dialog(){
 return `<dialog id="booking-dialog" aria-labelledby="booking-title"><div class="dialog-content"><button class="close" data-close aria-label="Close booking">×</button><p class="overline">Appointment request</p><h2 id="booking-title">Let’s talk about your health.</h2><p>Choose a service and a preferred doctor. Continue to WhatsApp to request an appointment. Our team will confirm availability, fees and next steps.</p><form id="booking-form"><label for="topic">I am interested in</label><select id="topic" name="topic">${topicOptions}</select><label for="doctor">Preferred doctor (optional)</label><select id="doctor" name="doctor"><option>No preference</option>${doctorOptions}</select><button class="btn btn-primary" type="submit">Continue to WhatsApp ↗</button><p class="fine-print">No information is submitted on this website. WhatsApp opens a draft message; you choose whether to send it. Avoid sharing sensitive medical details in your initial enquiry.</p></form></div></dialog>`;
}
function shell({title,desc,slug='',active='',topic='Functional consultation',body,service=false,og='hero.webp'}){
 const url=clinic.preview+(slug?'/'+slug:'/'); const graph=[medicalClinic,{'@type':'WebPage','@id':url+'#page',url,name:title,description:desc,about:{'@id':clinic.preview+'/#clinic'}},...doctorSchema];if(service)graph.push({'@type':'Service',name:topic,description:desc,provider:{'@id':clinic.preview+'/#clinic'},areaServed:{'@type':'City',name:'Kuala Lumpur'},url});
 return `<!doctype html><html lang="en-MY"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f8f8f5"><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex,follow"><title>${esc(title)} | The KL Sky Clinic</title><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} | The KL Sky Clinic"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${clinic.preview}/assets/${og}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/sky-logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script><script defer src="/app.js"></script>${!slug?'<link rel="stylesheet" href="/sky.css"><script defer src="/sky.bundle.js"></script>':''}</head><body data-topic="${esc(topic)}"${!slug?' data-layout="home"':slug==="functional-consultation"?' data-layout="functional"':''}>${header(active,topic)}<main id="main">${body}</main>${footer()}<div class="mobile-book">${button(topic,'Book Consultation')}<a href="https://wa.me/${clinic.whatsapp}" data-contact class="btn btn-outline">WhatsApp <span aria-hidden="true">↗</span></a></div>${dialog()}<noscript><div class="no-script"><a href="https://wa.me/${clinic.whatsapp}">Request an appointment via WhatsApp ↗</a></div></noscript></body></html>`;
}
const hero=({title,tagline,description='',image='hero.webp',alt='Illustrative consultation in a premium clinic',topic='Functional consultation',secondary='/functional-consultation',secondaryLabel='Learn More',small='',classname='',h='h1'})=>`<section class="hero ${classname}"${classname==='hero-functional'?' data-flow-hero':''}><div class="hero-media">${img(image,alt,'',true)}</div><div class="hero-shade"></div><div class="hero-inner wrap"><div class="hero-copy">${small?`<p class="overline">${esc(small)}</p>`:''}<${h}>${title}<span>.</span></${h}><p class="hero-tagline">${esc(tagline)}</p>${description?`<p class="hero-description">${esc(description)}</p>`:''}<div class="actions">${button(topic,'Book Consultation',true)}${link(secondary,secondaryLabel,'btn-outline-light')}</div></div></div>${illustrative}</section>`;
const finalCTA=(topic='Functional consultation')=>`<section class="final-cta dark"><div class="narrow reveal"><h2>Your health.<br>A better understanding<span>.</span></h2><p>Request a consultation at Soho Suites KLCC or ask about an online review.</p><div class="actions centered">${button(topic,'Book Consultation',true)}<a class="btn btn-outline-light" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a></div><p class="fine-print">For urgent medical concerns, seek urgent care or call 999.</p></div></section>`;
const heading=(title,desc='',href='',label='Explore all')=>`<div class="section-head reveal"><div><h2>${title}</h2>${desc?`<p>${esc(desc)}</p>`:''}</div>${href?link(href,label,'btn-text'):''}</div>`;
function assessCards(full=false){
 return `<div class="assessment-grid">${assessments.map((s,i)=>`<article class="assessment-card reveal"><div class="assessment-image">${img(s.image,s.alt)}${illustrative}</div><div class="card-body"><h3>${esc(s.name)}<span>.</span></h3><p class="card-tagline">${esc(s.tagline)}</p><p>${esc(s.description)}</p>${full?`<div class="inclusions"><h4>Questions to ask</h4><ul>${s.inclusions.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><p class="price">${esc(s.price)}</p>`:''}<div class="actions">${link('/'+s.slug,'Learn More','btn-outline')}${button(s.topic,'Book Consultation')}</div></div></article>`).join('')}</div>`;
}
function serviceTile(s){return `<article class="service-tile reveal"><div class="tile-photo">${img(s.image,s.alt)}${illustrative}</div><div class="tile-copy"><h3>${esc(s.name)}<span>.</span></h3><p class="card-tagline">${esc(s.tagline)}</p><p>${esc(s.description)}</p><div class="actions">${link('/'+s.slug,'Learn More','btn-outline')}${button(s.topic,'Book Consultation')}</div></div></article>`}
function doctorCards(){return `<div class="doctor-grid">${doctors.map(d=>`<article class="doctor-card reveal">${d.image?`<div class="doctor-photo">${img(d.image,d.alt)}</div>`:`<div class="doctor-photo doctor-placeholder"><span>IA</span><small>Official portrait pending</small></div>`}<div class="doctor-copy"><h3>${esc(d.name)}</h3><p class="doctor-focus">${esc(d.focus)}</p><p class="credential">${esc(d.credentials)}</p><button class="btn btn-text" data-book data-topic="${esc('Consultation with '+d.name)}" data-doctor="${esc(d.name)}">Request consultation ↗</button></div></article>`).join('')}</div>`}
function faqSection(service){
 const questions=faq.slice()
 if(service)questions[0]=service.question
 return `<section class="section wrap faq-section" id="faq"><div><h2>Frequently asked questions.</h2></div><div class="faq-list">${questions.map(([q,a])=>`<details><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join('')}<details id="store-products"><summary>What’s in each store product?<span aria-hidden="true">+</span></summary><p>Choose a name to open the Wellness Store listing and check the full ingredient list.</p>${products.map(item=>`<p><a href="https://skyclinic.com.my/product/${item.slug}/"><strong>${esc(item.name)}</strong></a> contains ${esc(item.ingredients)}.</p>`).join('')}<p>Check allergens and the batch expiry with the clinic. Ask a doctor or pharmacist about interactions with your medicines.</p></details></div></section>`}
function programmeCards(){return `<div class="programme-grid">${programmes.map(p=>`<article class="programme-card reveal"><h3>${p.name}<span>.</span></h3><p>${esc(p.description)}</p><p class="fine-print">${esc(p.query)}</p>${button(p.name+' longevity programme','Enquire')}</article>`).join('')}</div>`}
/* The homepage is an editorial, progressively enhanced scroll story.
   All service details and links remain usable without animation or JavaScript. */
const specialties=[
 ['metabolic-heart-health','Heart health','M20.8 5.6A5.4 5.4 0 0 0 12 6.4 5.4 5.4 0 0 0 3.2 5.6C-.5 10 4 15.6 12 21c8-5.4 12.5-11 8.8-15.4ZM3 12h5l2-4 3 8 2-4h6'],
 ['hormone-panel','Hormones','M7 4h4l3 5-3 5H5L2 9l3-5h2ZM14 9h5l3 5-3 5h-6l-2.5-4M7 7H6l-1.3 2M16 16h1.5l1.2-2'],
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
<p>Functional Medicine <b></b> Longevity <b></b> Human Performance</p>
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
 <div class="care-portrait">${img('morning-run.webp','Illustration of a smiling runner lifting her visor in the morning sun')}</div>
 <div class="care-content">
  <div class="care-opening">
   <p class="care-label">Welcome to The KL Sky Clinic</p>
   <h2 id="care-title"><span>Health for the life</span> <span>you want to live.</span></h2>
   <p>Whether you’re dealing with fatigue, weight changes or digestive symptoms, start with a doctor at our KLCC clinic.</p>
  </div>
  <div class="care-options">
   ${careCard('functional-consultation','Consultations','Discuss men’s and women’s health, nutrition or mental wellbeing.','M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 10.5h6m-3-3v6')}
   ${careCard('health-assessments','Health assessments','Explore blood screening, hormone testing and iron assessments.','M2 12h5l3-9 4 18 3-9h5')}
  </div>
 </div>
</div>
<div class="care-invitation">
<h2><span>What would you like</span> <span>more energy for?</span></h2>
<p>If you still feel tired after a full night’s sleep, talk to a doctor about your routine, your symptoms and any recent blood tests.</p>
<div class="actions">${button()}${link('/functional-consultation','Learn More')}</div>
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
   <p class="fine-print">Ask the clinic for the current test list, preparation instructions and fee before booking.</p></div>`)).join('')}
  <div class="chapter-copy">
   ${lineHeading('A clearer picture.','Of your health.')}
   <p>The clinic’s comprehensive blood screening covers over 60 markers. Ask which tests are part of each assessment.</p>
   <div class="actions">${link('/health-assessments','Explore assessments','btn-text')}</div>
  </div>
 </section>`;
}
function treatments(){
 const options=otherServices.filter(s=>s.category==='Treatments');
 return `<section class="clinic-grid" id="treatments" aria-label="Treatments and doctors">
  <div class="clinic-block overview">
   <div class="mini-brand">${img('sky-logo.svg','')}<span>The KL Sky Clinic<small>Kuala Lumpur, MY</small></span></div>
   <div><p class="tile-label">Treatments &amp; therapies</p><h2>Care that fits your needs.</h2><p>Ask about IV infusions and care for joint pain or stiffness.</p></div>
   <div class="actions">${link('/treatments','Explore treatments','btn-primary')}</div>
  </div>
  ${options.map((s,i)=>`<article class="clinic-block procedure ${s.slug}">
   <div class="procedure-art" aria-hidden="true">${img('procedure-'+i+'.webp','')}</div>
   <div><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></div>
   <div class="actions">${link('/'+s.slug,'Learn More','btn-text')}${button(s.topic)}</div>
  </article>`).join('')}
  <section class="clinic-block team-tile" id="doctors">
   <div><p class="tile-label">Our doctors</p><h2>Expertise you can trust.</h2><p>Meet the people behind your care.</p></div>
   <div class="team-list">${doctors.map((d,i)=>`<a href="/our-doctors" data-detail="doctor-${i}">${d.image?img(d.image,''):'<span aria-hidden="true">IA</span>'}${d.name}${plus}</a>`).join('')}</div>
   <div class="actions">${link('/our-doctors','Meet our doctors','btn-text')}</div>
  </section>
  ${doctors.map((d,i)=>popover('doctor-'+i,d.name,`<div class="detail-copy">${d.image?img(d.image,d.alt,'portrait-thumb'):'<small>Official portrait pending</small>'}
  <h3>${d.name}</h3><strong>${d.focus}</strong><p>${d.credentials}</p>
  <div class="actions"><button class="btn btn-primary" data-book data-topic="${esc('Consultation with '+d.name)}" data-doctor="${esc(d.name)}">Request consultation <span aria-hidden="true">↗</span></button></div></div>`)).join('')}
 </section>`;
}
const longevityScene=`<section class="passing-scene" id="longevity" aria-label="Longevity programmes">
 <div class="passing-stage">
  ${img('offer.webp','','offering')}${img('receive.webp','','receiving')}
  <div class="chapter-copy">
   <p class="tile-label">Longevity programmes</p>
   ${lineHeading('Live well.','For the long run.')}
   <p>Review your blood results, nutrition and daily habits with a doctor. Decide what to change and when to check your progress.</p>
   <div class="actions">${link('/longevity','Explore Programmes','btn-light')}${button('Longevity programmes','Enquire')}</div>
  </div>
 </div></section>`;
const home=clinicalHero+`<div class="care-journey">${screening()}${treatments()}${longevityScene}
<section class="chapter-copy closing">
 ${lineHeading('Your health.','A better understanding.')}
 <p>Request a consultation at Soho Suites KLCC or ask about an online review.</p>
 <div class="actions">${button()}<a class="btn btn-text" href="https://wa.me/${clinic.whatsapp}" data-contact>Speak to Our Team ↗</a></div>
 <p class="fine-print">For urgent medical concerns, seek urgent care or call 999.</p>
</section></div>`;
const functional=hero({title:'Functional<br>Consultation',tagline:'Discuss your symptoms, history and daily habits.',description:'Bring your questions about energy, digestion, weight or hormones.',classname:'hero-functional',secondary:'#understand',small:'Consultations'})+
`<nav class="page-nav" aria-label="On this page"><div class="wrap"><a href="#understand">Understand</a><a href="#approach">Our approach</a><a href="#experience">Your experience</a><a href="#expertise">Doctors</a><a href="#options">Assessments</a><a href="#faq">FAQs</a></div></nav>
<section class="section wrap recognition" id="understand"><div class="flow-editorial"><div class="reveal"><h2>Your body is telling you something<span>.</span></h2></div><div class="flow-editorial-copy reveal"><p>Sometimes, the questions you have about your health are more complex than a single symptom. Start by talking through what you have noticed.</p></div></div><div class="concern-grid reveal"><article><h3>Fatigue</h3><p>Tiredness that persists even after a full night’s sleep.</p></article><article><h3>Hormonal changes</h3><p>Changes in your cycle, libido or energy.</p></article><article><h3>Digestive discomfort</h3><p>Reflux, bloating or changes in bowel habits.</p></article><article><h3>Metabolic health</h3><p>Changes in weight, blood sugar or cholesterol.</p></article></div><div class="text-center">${button()}</div></section>
<section class="feature differentiation dark" id="approach"><div class="feature-media" data-flow-media>${img('screening-modern.webp','Illustrative precision laboratory equipment','flow-photo')}${illustrative}</div><div class="feature-copy reveal"><h2>A deeper understanding of your health<span>.</span></h2><p>We begin with a personalised clinical consultation. Your doctor considers your history, symptoms, lifestyle and goals, and discusses appropriate diagnostic assessments with you.</p><p>Rather than assuming a particular test or treatment is right for everyone, we work with you to understand the findings and consider suitable next steps.</p>${button('Functional consultation','Book Consultation',true)}</div></section>
<section class="section wrap patient-journey" id="experience"><div class="journey-intro reveal"><h2>Designed<br>around you<span>.</span></h2><p>If your doctor recommends blood tests, ask about collection at a nearby lab. The clinic lists more than 70 locations across Malaysia.</p><div class="journey-photo" data-flow-media>${img('hero.webp','Illustrative consultation','flow-photo')}${illustrative}</div></div><ol class="journey-list">${journey.map(([t,d],i)=>`<li class="reveal"><span class="step-number">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol></section>
<section class="section soft"><div class="wrap" id="expertise">${heading('Expertise you can trust<span>.</span>','Doctor-led care grounded in individual clinical needs.','/our-doctors','Meet our doctors')}${doctorCards()}</div></section>
<section class="section wrap" id="options">${heading('Find the right assessment for you<span>.</span>','Discuss your priorities with our team. Your doctor can help determine whether an assessment is appropriate.')}${assessCards(true)}<p class="fine-print after-note">The examples above are topics to discuss. Check the exact tests, preparation and review fees with the clinic before booking.</p></section>`+faqSection()+finalCTA();
const groupPage=(name,desc,list,visual,active,topic)=>hero({title:esc(name),tagline:desc,image:visual,alt:'Illustrative healthcare imagery',topic,secondary:'#services',secondaryLabel:'Explore services',classname:'hero-short'})+`<section class="section wrap" id="services">${name==='Consultations'?'<div class="featured-functional reveal"><div><h2>Functional Consultation<span>.</span></h2><p>Discuss your symptoms, history and daily habits.</p><div class="actions">'+link('/functional-consultation','Learn More','btn-outline')+button()+'</div></div><div class="feature-mini-img">'+img('hero.webp','Illustrative clinical consultation')+illustrative+'</div></div>':''}${heading('Explore '+esc(name.toLowerCase())+'<span>.</span>')}${name==='Health Assessments'?assessCards(true):`<div class="tile-grid">${list.map(serviceTile).join('')}</div>`}</section>`+finalCTA(topic);
function detail(s,category){
 const isAssessment=category==='Health Assessments'; const groupSlug=category==='Health Assessments'?'health-assessments':category==='Treatments'?'treatments':'consultations';
 return hero({title:esc(s.name),tagline:s.tagline,description:s.description,topic:s.topic,image:s.image,alt:s.alt,secondary:'#details',small:category,classname:'hero-short'})+
 `<section class="section wrap detail-layout" id="details"><div><h2>${isAssessment?'Understand your options':'A personalised approach'}<span>.</span></h2><p>${esc(s.detail)}</p><p>${esc(s.advice)}</p><div class="actions">${button(s.topic)}${link('/'+groupSlug,'All '+category.toLowerCase(),'btn-outline')}</div></div><div class="detail-info"><h3>${isAssessment?'Questions to ask':'What to discuss'}</h3><ul>${(isAssessment?s.inclusions:s.areas).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="price">${isAssessment?esc(s.price):'Ask the clinic for fees and available times.'}</p>${s.source?`<a class="source-link" href="${esc(s.source)}">More from The KL Sky Clinic ↗</a>`:''}</div></section>`+faqSection(s)+finalCTA(s.topic);
}
const longevity=hero({title:'Longevity<br>Programmes',tagline:'Live well. For the long run.',description:'Discuss blood screening, weight management and nutrition with your doctor.',image:'hero-modern.webp',alt:'Illustrative couple in a bright contemporary space',topic:'Longevity programmes',secondary:'#programmes',secondaryLabel:'Explore Programmes',classname:'hero-short'})+`<section class="section wrap" id="programmes">${heading('Find your starting point<span>.</span>','Ask the team which options are available and how they differ.')}${programmeCards()}<p class="fine-print after-note">Before you book, confirm the duration, total fee and which tests and consultations are included.</p></section>`+finalCTA('Longevity programmes');
const doctorPage=`<section class="simple-hero"><div class="wrap"><h1>Expertise you can trust<span>.</span></h1><p>Meet the doctors behind The KL Sky Clinic.</p></div></section><section class="section wrap">${doctorCards()}<p class="fine-print after-note">For current schedules and appointment availability, contact the clinic. You can request a preferred doctor when you book.</p><a class="btn btn-text" href="https://skyclinic.com.my/about-us/">Original doctor profiles ↗</a></section>`+finalCTA();
const about=`<section class="simple-hero"><div class="wrap"><p class="overline">${clinic.positioning}</p><h1>About SKY<span>.</span></h1><p>Lifestyle medicine, screening and preventive care at Soho Suites KLCC.</p></div></section><section class="feature"><div class="feature-media">${img('hero-modern.webp','Illustrative Kuala Lumpur lifestyle scene')}${illustrative}</div><div class="feature-copy"><h2>Healthcare, centred on you<span>.</span></h2><p>Our doctors see patients for men’s and women’s health, weight management, nutrition and mental health consultations. You can also ask about blood screening, DNA testing and allergy assessment.</p><p>Visit us at ${clinic.address}.</p><div class="actions">${link('/our-doctors','Our Doctors')}${button()}</div></div></section>`+finalCTA();
const pages=[{slug:'',title:'Functional Consultation & Lifestyle Medicine',desc:'Explore doctor-led functional consultations, health assessments, treatments and longevity programmes at The KL Sky Clinic in Kuala Lumpur.',body:home,og:'sky/wide.jpg'},{slug:'functional-consultation',title:'Functional Consultation in Kuala Lumpur',desc:'Understand your health beyond the symptoms with a personalised doctor-led functional consultation at The KL Sky Clinic.',active:'/consultations',body:functional,service:true},{slug:'consultations',title:'Consultations',desc:'Discover functional consultations, men’s health, women’s health and other clinical consultations.',active:'/consultations',body:groupPage('Consultations','Men’s and women’s health, nutrition, digestion and mental wellbeing.',otherServices.filter(s=>s.category==='Consultations'),'hero.webp','/consultations','Functional consultation')},{slug:'health-assessments',title:'Health Assessments',desc:'Explore doctor-guided health assessment options and enquire about available screening packages.',active:'/health-assessments',topic:'Health screening',og:'screening-modern.webp',body:groupPage('Health Assessments','Blood screening, hormone testing and iron assessment.',assessments,'screening-modern.webp','/health-assessments','Health screening'),service:true},{slug:'treatments',title:'Treatments & Therapies',desc:'Discuss treatment options, including IV therapy and joint health care, with the clinic.',active:'/treatments',body:groupPage('Treatments','IV infusions and joint care after a medical assessment.',otherServices.filter(s=>s.category==='Treatments'),'iv-therapy.webp','/treatments','General consultation')},{slug:'longevity',title:'Longevity Programmes',desc:'Compare questions about screening, nutrition and follow-up care before choosing a longevity programme.',active:'/longevity',topic:'Longevity programmes',og:'hero-modern.webp',body:longevity,service:true},{slug:'our-doctors',title:'Our Doctors',desc:'Meet the medical team at The KL Sky Clinic in Kuala Lumpur.',active:'/our-doctors',body:doctorPage},{slug:'about-sky',title:'About SKY',desc:'Learn about The KL Sky Clinic, its lifestyle healthcare approach and location in Kuala Lumpur.',active:'/about-sky',body:about},...assessments.map(s=>({slug:s.slug,title:s.name+' Health Assessment',desc:s.description,active:'/health-assessments',topic:s.topic,og:s.image,body:detail(s,'Health Assessments'),service:true})),...otherServices.map(s=>({slug:s.slug,title:s.name+' in Kuala Lumpur',desc:s.description,active:s.category==='Treatments'?'/treatments':'/consultations',topic:s.topic,og:s.image,body:detail(s,s.category),service:true}))];
for(const p of pages)writeFileSync((p.slug||'index')+'.html',shell(p));
writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+clinic.preview+'/sitemap.xml\n');
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+clinic.preview+(p.slug?'/'+p.slug:'/')+'</loc></url>').join('')+'</urlset>\n');
buildSync({entryPoints:['sky.js'],bundle:true,minify:true,loader:{'.glsl':'text'},outfile:'sky.bundle.js'});
mkdirSync('public',{recursive:true});
for(const page of pages)copyFileSync((page.slug||'index')+'.html','public/'+(page.slug||'index')+'.html');
for(const file of ['styles.css','app.js','sky.css','sky.bundle.js','robots.txt','sitemap.xml'])copyFileSync(file,'public/'+file);
cpSync('assets','public/assets',{recursive:true});
if(clinic.preview.endsWith('.vercel.app'))copyFileSync('qa/responsive.html','public/_responsive-check.html');
console.log('Built '+pages.length+' static pages into public/.');
