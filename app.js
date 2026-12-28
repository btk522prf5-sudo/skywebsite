const booking = document.querySelector('#booking-dialog');
const serviceDialog = document.querySelector('#service-dialog');
const topic = document.querySelector('#topic');
const doctor = document.querySelector('#doctor');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
const number = '60162823679';
let selectedService = '';
const serviceContent = {
 'Functional consultation': 'Discuss your symptoms, health history, lifestyle, nutrition and health goals with a doctor. Together, consider relevant assessments and a personalised care plan based on your needs.',
 'Men’s health': 'Discuss concerns related to hormones, energy, libido, sexual function and other aspects of men’s health in a confidential consultation.',
 'Women’s health': 'Explore concerns related to menstruation, hormonal changes, fertility and menopause, with an assessment tailored to your individual health history.',
 'Metabolic & heart health': 'Speak with a doctor about cholesterol, blood sugar, blood pressure and other factors that may affect your long-term health.',
 'Gut health': 'Discuss digestive concerns such as reflux, bloating or changes in bowel habits, and whether further assessment is appropriate.',
 'Healthy ageing': 'Review your current health, lifestyle habits and preventive care priorities with a doctor to plan suitable next steps.'
};
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu')}
function openBooking(selected='General consultation',preferred='No preference'){
  if(serviceDialog.open)serviceDialog.close();
  closeMenu(); topic.value = selected;doctor.value = preferred;
  if(!topic.value)topic.value='General consultation';if(!doctor.value)doctor.value='No preference';
  booking.showModal();topic.focus();
}
document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>openBooking(btn.dataset.topic,btn.dataset.doctor)));
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{
  selectedService=btn.dataset.service;
  document.querySelector('#service-title').textContent=selectedService;
  document.querySelector('#service-description').textContent=serviceContent[selectedService];
  serviceDialog.showModal();
}));
document.querySelector('#service-book').addEventListener('click',()=>openBooking(selectedService));
document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}));
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.querySelector('#booking-form').addEventListener('submit',e=>{
  e.preventDefault();
  const message='Hello The KL Sky Clinic, I would like to enquire about an appointment.\n\nInterest: '+topic.value+(doctor.value==='No preference'?'':'\nPreferred doctor: '+doctor.value)+'\n\nCould you share the available appointment times and details? Thank you.';
  window.open('https://wa.me/'+number+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  booking.close();
});
document.querySelector('#year').textContent=new Date().getFullYear();

// Progressive, one-time entrance transitions. Content remains visible without JS or reduced-motion preferences.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('reveal-pending');
      entry.target.classList.add('reveal-ready');
      observer.unobserve(entry.target);
    }
  }), {threshold: .08});
  document.querySelectorAll('.section-heading, .care-card, .doctor-card, .intro-inner, .screening-intro, .screening-card, .approach-copy, .faq-list, .visit-copy').forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
  });
}
