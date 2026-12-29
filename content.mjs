export const clinic={name:'The KL Sky Clinic',positioning:'Lifestyle and wellness care in Kuala Lumpur',phone:'+60 16-282 3679',whatsapp:'60162823679',address:'B1-36-2, Soho Suites KLCC, Jalan Perak, 50450 Kuala Lumpur, Malaysia',preview:'https://sky-clinic-redesign.vercel.app',official:'https://skyclinic.com.my'};
export const doctors=[
 {name:'Dr Roland Victor',image:'roland.webp',alt:'Official portrait of Dr Roland Victor',focus:'General practice, men’s health and hormones',credentials:'Dr Roland is a resident doctor at the clinic. His work in preventive care draws on more than 15 years in Malaysian public and private practice.',source:'https://skyclinic.com.my/about-us/'},
 {name:'Dr Shashi Kumar',image:'shashi.webp',alt:'Official portrait of Dr Shashi Kumar',focus:'Weight management, nutrition and hormonal health',credentials:'As a clinic director, Dr Shashi oversees staff training and patient education. He also has an interest in cell therapy.',source:'https://skyclinic.com.my/about-us/'}
];

// Sources for each assessment are linked on its detail page.
export const assessments=[
 {slug:'blood-screening',topic:'Blood screening',name:'Blood screening',tagline:'Over 60 markers',
  description:'The clinic’s comprehensive blood screening checks blood sugar, cholesterol, organ function, hormones and nutrients.',
  detail:'Blood screening covers more than 60 markers. Examples include glucose, insulin, HbA1c, cholesterol, vitamin D, vitamin B12, iron and magnesium.',
  advice:'The clinic offers blood collection through more than 70 laboratory locations across Malaysia. You can review your results with a doctor in person or online.',
  image:'screening-modern.webp',alt:'Illustrative precision laboratory equipment',
  inclusions:['Glucose, insulin, HbA1c and cholesterol','Full blood count, liver and kidney function'],
  price:'Ask about the blood screening fee.',
  source:'https://skyclinic.com.my/ujiandarah/',
  question:['How do I get my results?','The clinic provides a report and a personal consultation. You can discuss nutrition, lifestyle and supplements in light of your results.']},
 {slug:'hormone-testing',topic:'Hormone testing',name:'Hormone tests',tagline:'Thyroid and sex hormones',
  description:'The clinic offers testosterone, oestrogen and thyroid testing. Talk to a doctor about changes in energy, mood or libido.',
  detail:'The clinic’s hormone assessments cover sex hormones such as testosterone and oestrogen, as well as thyroid and adrenal hormones.',
  advice:'Thyroid testing may include TSH, T3 and T4. Your doctor can explain how the findings relate to your symptoms.',
  image:'women-care.webp',alt:'Illustrative portrait of a woman in a calm setting',
  inclusions:['Testosterone and oestrogen','Thyroid hormones and cortisol'],
  price:'Ask about fees for the tests you need.',
  source:'https://skyclinic.com.my/hormone-balancing-at-the-kl-sky-clinic/',
  question:['Does the clinic check testosterone?','Yes. The clinic offers a blood test to measure testosterone levels as part of its men’s health services.']},
 {slug:'iron-testing',topic:'Iron testing',name:'Iron tests',tagline:'Iron levels and anaemia',
  description:'The clinic uses blood tests to assess iron levels and investigate possible causes of iron deficiency anaemia.',
  detail:'Iron is a component of haemoglobin, which carries oxygen in the blood. Low iron can contribute to anaemia, with symptoms such as tiredness and weakness.',
  advice:'The clinic assesses iron levels and possible causes of deficiency, including diet and menstrual blood loss. Treatment depends on the assessment.',
  image:'iron-assessment.webp',alt:'Illustrative sealed lab specimen tubes',
  inclusions:['Iron levels and haemoglobin','Possible causes of iron deficiency'],
  price:'Ask about the fee for iron testing.',
  source:'https://skyclinic.com.my/reviving-vitality-conquering-low-iron-anemia-in-women/',
  question:['What is the difference between an iron test and an iron drip?','A blood test measures iron levels. An iron drip is a separate treatment the clinic offers for diagnosed iron deficiency anaemia.']}
];

export const otherServices=[
 {slug:'mens-health',topic:'Men’s health',name:'Men’s Health',tagline:'Sexual health, hormones and fertility.',
  description:'Discuss changes in libido, erectile dysfunction, premature ejaculation, fertility or prostate health.',
  detail:'The clinic offers testosterone checks, sexual health screening and assessment of prostate concerns. The team also assesses erectile dysfunction and changes in libido.',
  advice:'For fertility concerns, the clinic offers sperm assessment and hormone testing.',
  image:'men-care.webp',alt:'Illustrative portrait of a man',category:'Consultations',
  areas:['Erectile dysfunction and premature ejaculation','Testosterone testing and fertility','Prostate symptoms and STI screening'],source:'https://skyclinic.com.my/health-and-wellness-for-men/',
  question:['Can I ask about low testosterone?','Yes. The clinic offers blood testing for testosterone. Your doctor will review your symptoms and discuss whether other causes or further tests need attention.']},
 {slug:'womens-health',topic:'Women’s health',name:'Women’s Health',tagline:'Periods, fertility and menopause.',
  description:'Discuss irregular cycles, pelvic pain, fertility concerns or changes around menopause.',
  detail:'The clinic assesses polycystic ovary syndrome (PCOS) and offers hormone and sexual health testing. You can also discuss symptoms of endometriosis and options for further care.',
  advice:'Other areas of care include menopause management, fertility concerns and testing for sexually transmitted infections.',
  image:'women-care.webp',alt:'Illustrative portrait of a woman',category:'Consultations',
  areas:['PCOS and irregular periods','Endometriosis symptoms and fertility','Menopause and sexual health screening'],source:'https://skyclinic.com.my/',
  question:['Can I discuss both cycle changes and fertility?','Yes. The clinic offers PCOS assessment and care for women with fertility concerns.']},
 {slug:'weight-loss-and-nutrition',topic:'Weight loss and nutrition',name:'Weight Loss & Nutrition',tagline:'Understand your diet.',
  description:'The clinic offers personalised weight loss programmes, nutrition analysis and support for your health and fitness goals.',
  detail:'A nutrition analysis helps you understand your diet and make informed decisions about what you eat.',
  advice:'You can also discuss your weight loss goals with the clinic and ask about personalised support.',
  image:'screening-modern.webp',alt:'Illustrative clinical laboratory scene',category:'Consultations',
  areas:['Your current diet','Health and fitness goals','Weight loss support'],source:'https://skyclinic.com.my/weight-loss-and-nutrition/',
  question:['What does nutrition analysis cover?','The clinic reviews your diet to help you understand your eating habits and make choices that suit your health goals.']},
 {slug:'gut-health',topic:'Gut health',name:'Gut Health',tagline:'Reflux, bloating and bowel changes.',
  description:'Talk through recurring heartburn, stomach discomfort, constipation or diarrhoea and any patterns you notice after meals.',
  detail:'Your doctor can review reflux symptoms, changes in bowel habits and possible food triggers. The clinic also offers food intolerance testing.',
  advice:'The food intolerance service involves a blood sample, a report and a consultation to discuss dietary recommendations.',
  image:'hero.webp',alt:'Illustrative patient consultation',category:'Consultations',
  areas:['Gastric discomfort and acid reflux (GERD)','Constipation and diarrhoea','Food reactions and dietary advice'],source:'https://skyclinic.com.my/',
  question:['Are food intolerance and food allergy the same?','No. The clinic describes food intolerance and food allergy as separate concerns and offers assessments for both.']},
 {slug:'iv-therapy',topic:'IV therapy',name:'IV Therapy',tagline:'Before you book an infusion.',
  description:'Ask about iron infusions, Myers’ Cocktail and antioxidant drips, and whether any are suitable for you.',
  detail:'An IV drip delivers fluid and its ingredients into a vein. The clinic lists iron infusions, Myers’ Cocktail, antioxidant drips and options for men and women.',
  advice:'Myers’ Cocktail contains vitamins, minerals and amino acids. Iron infusions are for people with iron deficiency anaemia diagnosed by a healthcare professional.',
  image:'iv-therapy.webp',alt:'Illustrative IV infusion equipment in a treatment suite',category:'Treatments',
  areas:['Iron deficiency anaemia and iron replacement','What each infusion contains','Drip options for men and women'],source:'https://skyclinic.com.my/your-body/',
  question:['Can I book an iron infusion for tiredness?','The clinic lists iron infusions for diagnosed iron deficiency anaemia. A doctor can investigate tiredness and assess your iron levels.']},
 {slug:'joint-health',topic:'Joint health',name:'Joint Health',tagline:'Knee, shoulder and elbow care.',
  description:'Discuss knee osteoarthritis, frozen shoulder or elbow pain and how it affects your movement.',
  detail:'Tell your doctor which movements hurt and what you have tried so far. The clinic sees people with knee stiffness, restricted shoulder movement, tennis elbow and golfer’s elbow.',
  advice:'For knee problems, your doctor can discuss whether injections such as platelet-rich plasma (PRP) or hyaluronic acid are appropriate, along with the evidence, risks and other options.',
  image:'joint-health.webp',alt:'Illustrative conversation about a knee anatomy model',category:'Treatments',
  areas:['Knee pain and osteoarthritis','Frozen shoulder and limited movement','Tennis elbow and golfer’s elbow'],source:'https://skyclinic.com.my/joint-health/',
  question:['Which joints does the clinic offer PRP for?','The clinic lists platelet-rich plasma (PRP) therapy for knees only. A doctor will assess your knee and explain the options before you decide.']}
];

// These are individual services, not bundled membership tiers.
export const wellness=[
 {name:'Blood screening',topic:'Blood screening',description:'Review blood sugar, cholesterol, organ function and nutrients with a doctor.',source:'https://skyclinic.com.my/ujiandarah/'},
 {name:'Nutrition analysis',topic:'Nutrition analysis',description:'Understand your diet and discuss food choices that fit your health goals.',source:'https://skyclinic.com.my/weight-loss-and-nutrition/'},
 {name:'Weight loss',topic:'Weight loss',description:'Discuss your health and fitness goals and ask about personalised weight loss support.',source:'https://skyclinic.com.my/weight-loss-and-nutrition/'}
];
export const journey=[
 ['Initial consultation','Discuss symptoms such as tiredness, changes in weight or difficulty concentrating.'],
 ['Your goals','Explain what you want to understand about your health or physical performance.'],
 ['Blood collection','The clinic lists more than 70 laboratory locations across Malaysia.'],
 ['Your report','Review blood markers related to metabolism, nutrition, hormones and organ function.'],
 ['Results consultation','Discuss the report with a doctor in person or online.'],
 ['Your personal plan','Explore changes to nutrition and lifestyle based on your results.']
];
export const products=[
 {name:'Andro Plus',slug:'andro-plus',ingredients:'Eurycoma longifolia Jack'},
 {name:'Cardiberry',slug:'cardiberry',ingredients:'goji, sea buckthorn, strawberry, cranberry and coenzyme Q10'},
 {name:'ECOSENNA',slug:'ecosenna',ingredients:'cranberry, blackcurrant, beta-carotene and beetroot'},
 {name:'NATTOGUTT',slug:'nattogutt',ingredients:'Bifidobacterium longum BB536, saffron extract, soy milk powder and bamboo fibre'},
 {name:'SOMAPLUS',slug:'somaplus',ingredients:'fermented Japanese soy, rice and sweet potato'}
];
export const faq=[
 ['What can I discuss with a doctor?','The clinic offers consultations on men’s and women’s health, weight loss, nutrition, mental health, fatigue and digestive concerns.'],
 ['What does comprehensive blood screening cover?','The clinic checks more than 60 markers across metabolism, nutrients, hormones, organ function and inflammation.'],
 ['Where can I have blood drawn?','The clinic lists more than 70 laboratory locations across Malaysia for its blood screening service. Contact the team to find a location near you.'],
 ['Can I discuss my results online?','Yes. The clinic offers in-person and online consultations for its comprehensive blood screening service.'],
 ['How can I request an appointment?','Choose Book Consultation and select your area of interest. You can send your request to the clinic via WhatsApp.']
];
