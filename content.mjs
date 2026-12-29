import {readFileSync} from 'node:fs';

// Original public page bodies. Keep wording, spelling and language as published.
export const copy=JSON.parse(readFileSync(new URL('./clinic-copy.json',import.meta.url)));
export const lines=key=>copy[key].lines;
export const homeCopy=lines('home'), aboutCopy=lines('about-us'), blood=lines('ujiandarah'),
  bodyCopy=lines('your-body'), popular=lines('v2'), intro=lines('homepage'),
  men=lines('health-and-wellness-for-men'), women=lines('health-and-wellness-for-woman'),
  nutrition=lines('weight-loss-and-nutrition'), food=lines('foodintolerancetest');
export const articles=Object.keys(copy).filter(k=>copy[k].kind==='post');
export const products=['andro-plus','cardiberry','ecosenna','nattogutt','somaplus'];
export const clinic={name:'The KL Sky Clinic',positioning:lines('front-page')[0],phone:'+60 16-282 3679',whatsapp:'60162823679',address:'B1-36-2, Soho Suites KLCC, Jalan Perak, 50450 Kuala Lumpur, Malaysia',preview:'https://sky-clinic-redesign.vercel.app',official:'https://skyclinic.com.my'};
export const doctors=['roland','shashi'].map((key,i)=>({
 name:aboutCopy[2+i*3],image:key+'.webp',alt:aboutCopy[2+i*3],credentials:aboutCopy[3+i*3],
 instagram:'https://www.instagram.com/'+['drrolandvictormd','drshashi_kumarmd'][i]+'/'
}));
export const assessments=[
 {slug:'blood-screening',topic:'Blood screening',name:'Blood Screening',tagline:'Comprehensive Insights',description:popular[2],image:'screening-modern.webp',alt:'Illustrative precision laboratory equipment',article:'a-comprehensive-blood-screening-at-the-kl-sky-clinic'},
 {slug:'hormone-testing',topic:'Hormone testing',name:'Hormone Balancing',tagline:'Addressing Hormonal Imbalances',description:'The KL Sky Clinic understands the importance of harmonizing these vital messengers to ensure optimal function and vitality.',image:'women-care.webp',alt:'Illustrative portrait of a woman in a calm setting',article:'hormone-balancing-at-the-kl-sky-clinic'},
 {slug:'iron-testing',topic:'Iron testing',name:'Low Iron Anemia',tagline:'The Power of Iron',description:'Iron is a cornerstone of your well-being, essential for energy production, immune function, and overall health.',image:'iron-assessment.webp',alt:'Illustrative sealed lab specimen tubes',article:'reviving-vitality-conquering-low-iron-anemia-in-women'}
];
export const otherServices=[
 {slug:'mens-health',topic:'Men’s health',name:homeCopy[11],tagline:men[0],description:men[1],image:'men-care.webp',alt:'Illustrative portrait of a man',category:'Consultations'},
 {slug:'womens-health',topic:'Women’s health',name:homeCopy[18],tagline:women[0],description:women[1],image:'women-care.webp',alt:'Illustrative portrait of a woman',category:'Consultations'},
 {slug:'weight-loss-and-nutrition',topic:'Weight loss and nutrition',name:nutrition[0],tagline:nutrition[1],description:nutrition[6],image:'screening-modern.webp',alt:'Illustrative clinical laboratory scene',category:'Consultations',article:'unveiling-weight-loss-and-low-metabolism-strategies-for-effective-management'},
 {slug:'gut-health',topic:'Gut health',name:'Gut health',tagline:food[1],description:food[5],image:'hero.webp',alt:'Illustrative patient consultation',category:'Consultations',article:'nurturing-gut-health-exploring-the-gut-brain-axis-prebiotics-probiotics-and-beneficial-bacteria'},
 {slug:'iv-therapy',topic:'IV therapy',name:homeCopy[28],tagline:homeCopy[38],description:'IV drips allow for direct delivery of medication, vitamins, and other nutrients directly into the bloodstream.',image:'iv-therapy.webp',alt:'Illustrative IV infusion equipment in a treatment suite',category:'Treatments',article:'iv-vitamin-therapy-at-the-kl-sky-clinic'},
 {slug:'joint-health',topic:'Joint health',name:'Joint Health',tagline:lines('joint-health')[1],description:homeCopy[35],image:'joint-health.webp',alt:'Illustrative knee care',category:'Treatments',article:'joint-health'}
];
export const wellness=[
 {name:homeCopy[23],description:popular[2],topic:'Blood screening',source:'/blood-screening'},
 {name:nutrition[5],description:nutrition[6],topic:'Weight loss and nutrition',source:'/weight-loss-and-nutrition'},
 {name:nutrition[2],description:nutrition[3],topic:'Weight loss and nutrition',source:'/weight-loss-and-nutrition'}
];
export const journey=[31,33,35].map(i=>[blood[i],blood[i+1]]);
