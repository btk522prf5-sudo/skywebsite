export const clinic={name:'The KL Sky Clinic',positioning:'Kuala Lumpur’s First Lifestyle Clinic',phone:'+60 16-282 3679',whatsapp:'60162823679',address:'B1-36-2, Soho Suites KLCC, Jalan Perak, 50450 Kuala Lumpur, Malaysia',preview:'https://sky-clinic-redesign.vercel.app',official:'https://skyclinic.com.my'};
export const doctors=[
 {name:'Dr Roland Victor',image:'roland.webp',alt:'Official portrait of Dr Roland Victor',focus:'General practice, men’s health and hormones',credentials:'Dr Roland is a resident doctor at the clinic. His work in preventive care draws on more than 15 years in Malaysian public and private practice.',source:'https://skyclinic.com.my/about-us/'},
 {name:'Dr Shashi Kumar',image:'shashi.webp',alt:'Official portrait of Dr Shashi Kumar',focus:'Weight management, nutrition and hormonal health',credentials:'As a clinic director, Dr Shashi oversees staff training and patient education. His clinical interests include preventive and functional medicine.',source:'https://skyclinic.com.my/about-us/'},
 {name:'Dr Iswaran Ampalakan',image:null,focus:'Consultation enquiries',credentials:'Please check with our team about availability and whether Dr Iswaran sees patients for your concern.'}
];

// The clinic publishes screening examples, not a fixed set of tests for each booking label.
export const assessments=[
 {slug:'sky-2',topic:'Sky 2 health screening',name:'Sky 2',tagline:'General blood screening',
  description:'Review your blood sugar, cholesterol and organ health with a doctor. Ask which tests the current Sky 2 package covers.',
  detail:'The clinic’s comprehensive blood screening looks at more than 60 markers. These include glucose, HbA1c, cholesterol, vitamins and markers of inflammation. The tests in Sky 2 may differ.',
  advice:'Start with your health history and any previous reports. Your doctor can explain which results matter for you and what to follow up.',
  image:'screening-modern.webp',alt:'Illustrative precision laboratory equipment',
  inclusions:['Which blood count, liver and kidney tests are included?','Does the fee cover a results consultation?'],
  price:'Ask for the current Sky 2 test list and fee.',
  source:'https://skyclinic.com.my/ujiandarah/',
  question:['Can I have blood drawn near home?','The clinic lists more than 70 laboratory locations across Malaysia for its blood-testing service. Ask which locations can collect your samples and whether you need to fast.']},
 {slug:'hormone-panel',topic:'Hormone Panel',name:'Hormone Panel',tagline:'Thyroid and sex hormones',
  description:'Discuss changes in energy, libido or menstrual cycles. Your doctor can help you decide which hormones to check.',
  detail:'The clinic offers testosterone, oestrogen and thyroid testing. A thyroid assessment may include TSH, T3 and T4. Your symptoms and medical history guide the choice of tests.',
  advice:'Tell your doctor about any medicines, supplements or hormone treatment you use. Ask whether the time of day or the stage of your menstrual cycle matters for your test.',
  image:'women-care.webp',alt:'Illustrative portrait of a woman in a calm setting',
  inclusions:['Which thyroid or sex hormones are relevant to my symptoms?','When should I have my blood drawn?'],
  price:'Ask for a quote for the selected tests.',
  source:'https://skyclinic.com.my/hormone-balancing-at-the-kl-sky-clinic/',
  question:['Does a hormone test mean I need treatment?','Your doctor will consider your results alongside your symptoms, age and medical history. Discuss whether further tests, a review or treatment would be useful.']},
 {slug:'iron-panel',topic:'Iron Panel',name:'Iron Panel',tagline:'Iron levels and anaemia',
  description:'If you feel unusually tired or have had low iron before, ask whether an iron assessment could help explain your symptoms.',
  detail:'A blood count measures haemoglobin, the protein that carries oxygen in your blood. Iron tests help your doctor investigate whether a low result could be related to iron deficiency.',
  advice:'Bring any past blood results. Your doctor may ask about your diet, heavy periods or other blood loss before discussing further tests or iron replacement.',
  image:'iron-assessment.webp',alt:'Illustrative sealed lab specimen tubes',
  inclusions:['Should I have a full blood count as well as iron tests?','What could explain a low result?'],
  price:'Ask which blood tests the quoted fee covers.',
  source:'https://skyclinic.com.my/reviving-vitality-conquering-low-iron-anemia-in-women/',
  question:['Is an iron panel the same as an iron drip?','An iron panel is a blood test. An iron drip is a separate treatment that a doctor may consider after confirming iron deficiency and reviewing the cause, risks and alternatives.']}
];

export const otherServices=[
 {slug:'mens-health',topic:'Men’s health',name:'Men’s Health',tagline:'Sexual health, hormones and fertility.',
  description:'Speak privately about changes in libido, erections, ejaculation, fertility or urinary symptoms.',
  detail:'The clinic offers testosterone checks, sexual health screening and assessment of prostate concerns. Describe what has changed and when you first noticed it.',
  advice:'If you are planning a family, mention this before discussing hormone treatment. Your doctor can explain when a hormone test or semen analysis might be useful.',
  image:'men-care.webp',alt:'Illustrative portrait of a man',category:'Consultations',
  areas:['Erectile dysfunction and premature ejaculation','Testosterone testing and fertility','Prostate symptoms and STI screening'],source:'https://skyclinic.com.my/health-and-wellness-for-men/',
  question:['Can I ask about low testosterone?','Yes. The clinic offers blood testing for testosterone. Your doctor will review your symptoms and discuss whether other causes or further tests need attention.']},
 {slug:'womens-health',topic:'Women’s health',name:'Women’s Health',tagline:'Periods, fertility and menopause.',
  description:'Discuss irregular cycles, pelvic pain, fertility concerns or changes around menopause.',
  detail:'The clinic assesses polycystic ovary syndrome (PCOS) and offers hormone and sexual health testing. You can also discuss symptoms of endometriosis and options for further care.',
  advice:'It can help to bring your period dates, notes on pain or bleeding and any previous reports. Tell your doctor if you are trying to conceive.',
  image:'women-care.webp',alt:'Illustrative portrait of a woman',category:'Consultations',
  areas:['PCOS and irregular periods','Endometriosis symptoms and fertility','Menopause and sexual health screening'],source:'https://skyclinic.com.my/',
  question:['Can I discuss both cycle changes and fertility?','Yes. Let your doctor know your priorities so you can discuss the right investigations and the timing of any tests together.']},
 {slug:'metabolic-heart-health',topic:'Metabolic & heart health',name:'Metabolic & Heart Health',tagline:'Blood sugar, cholesterol and weight.',
  description:'Review your blood pressure and blood results alongside your eating habits, activity and family history.',
  detail:'The clinic’s blood screening can include glucose, insulin, HbA1c and cholesterol. HbA1c gives a picture of your average blood sugar over the past two to three months.',
  advice:'Bring earlier readings if you have them. Your doctor can compare changes over time and discuss nutrition analysis or personalised weight management.',
  image:'screening-modern.webp',alt:'Illustrative clinical laboratory scene',category:'Consultations',
  areas:['Blood sugar and insulin resistance','Cholesterol and blood pressure','Nutrition analysis and weight management'],source:'https://skyclinic.com.my/weight-loss-and-nutrition/',
  question:['Can I discuss nutrition without booking a weight loss programme?','The clinic lists nutrition analysis and weight management separately. Tell the team which service you want when you request an appointment.']},
 {slug:'gut-health',topic:'Gut health',name:'Gut Health',tagline:'Reflux, bloating and bowel changes.',
  description:'Talk through recurring heartburn, stomach discomfort, constipation or diarrhoea and any patterns you notice after meals.',
  detail:'Your doctor can review reflux symptoms, changes in bowel habits and possible food triggers. A short record of meals and symptoms can be useful at the first visit.',
  advice:'The clinic offers food intolerance and allergy assessments. Ask what a proposed test can tell you and whether you need further evaluation before changing your diet.',
  image:'hero.webp',alt:'Illustrative patient consultation',category:'Consultations',
  areas:['Gastric discomfort and acid reflux (GERD)','Constipation and diarrhoea','Food reactions and dietary advice'],source:'https://skyclinic.com.my/',
  question:['Are food intolerance and food allergy the same?','A food allergy involves the immune system and can be serious. Food intolerance often causes digestive symptoms. Describe the reaction and how soon it happens so your doctor can advise on assessment.']},
 {slug:'iv-therapy',topic:'IV therapy',name:'IV Therapy',tagline:'Before you book an infusion.',
  description:'Ask about iron infusions, Myers’ Cocktail and antioxidant drips, and whether any are suitable for you.',
  detail:'An IV drip delivers fluid and its ingredients into a vein. The clinic lists iron infusions, Myers’ Cocktail, antioxidant drips and options for men and women.',
  advice:'Bring recent blood results and a list of medicines and allergies. Ask about the ingredients, the medical reason for an infusion, possible side effects and alternatives.',
  image:'iv-therapy.webp',alt:'Illustrative IV infusion equipment in a treatment suite',category:'Treatments',
  areas:['Iron deficiency anaemia and iron replacement','What each infusion contains','Risks, alternatives and monitoring'],source:'https://skyclinic.com.my/your-body/',
  question:['Can I book an iron infusion for tiredness?','Tiredness has many possible causes. A doctor should review your symptoms and blood results to confirm whether you have iron deficiency and whether an infusion is appropriate.']},
 {slug:'joint-health',topic:'Joint health',name:'Joint Health',tagline:'Knee, shoulder and elbow care.',
  description:'Discuss knee osteoarthritis, frozen shoulder or elbow pain and how it affects your movement.',
  detail:'Tell your doctor which movements hurt and what you have tried so far. The clinic sees people with knee stiffness, restricted shoulder movement, tennis elbow and golfer’s elbow.',
  advice:'For knee problems, your doctor can discuss whether injections such as platelet-rich plasma (PRP) or hyaluronic acid are appropriate, along with the evidence, risks and other options.',
  image:'joint-health.webp',alt:'Illustrative conversation about a knee anatomy model',category:'Treatments',
  areas:['Knee pain and osteoarthritis','Frozen shoulder and limited movement','Tennis elbow and golfer’s elbow'],source:'https://skyclinic.com.my/joint-health/',
  question:['Which joints does the clinic offer PRP for?','The clinic lists platelet-rich plasma (PRP) therapy for knees only. A doctor will assess your knee and explain the options before you decide.']}
];

// Existing programme choices remain enquiries until the clinic confirms the current terms.
export const programmes=[
 {name:'Essential',description:'Starting with a health review? Ask which screening tests and consultations the Essential option covers.',query:'Check the current fee and what to bring.'},
 {name:'Advance',description:'If you have earlier results, ask how the Advance option handles repeat testing and reviews with a doctor.',query:'Check the review schedule and any extra fees.'},
 {name:'Elite',description:'Discuss your longer-term goals and ask how the Elite option compares with Essential and Advance.',query:'Request a written comparison and total cost.'}
];
export const journey=[
 ['Your first conversation','Tell your doctor when your symptoms began and what you would like to change.'],
 ['Your health history','Review previous results, medicines, supplements, family history, sleep and eating habits.'],
 ['Choosing tests','Discuss whether blood tests or another assessment would help answer your questions.'],
 ['Reviewing your report','Go through your results with a doctor in person or online, where appropriate.'],
 ['Your next steps','Agree on practical changes to nutrition and daily routines. Discuss treatment or supplements if needed.'],
 ['Checking progress','Decide when to review your symptoms and whether to repeat any tests.']
];
export const products=[
 {name:'Andro Plus',slug:'andro-plus',ingredients:'Eurycoma longifolia (tongkat ali)'},
 {name:'Cardiberry',slug:'cardiberry',ingredients:'goji, sea buckthorn, strawberry, cranberry and coenzyme Q10'},
 {name:'ECOSENNA',slug:'ecosenna',ingredients:'cranberry, blackcurrant, beta-carotene and beetroot'},
 {name:'NATTOGUTT',slug:'nattogutt',ingredients:'probiotic cultures, digestive enzymes, soy milk powder and bamboo fibre'},
 {name:'SOMAPLUS',slug:'somaplus',ingredients:'fermented Japanese soy, rice and sweet potato'}
];
export const faq=[
 ['What is a functional consultation?','Your doctor looks at symptoms alongside your medical history, diet, sleep and daily routine. You can discuss fatigue, weight changes, digestive symptoms or hormonal concerns and decide what to investigate.'],
 ['How should I prepare?','Bring recent test reports and a list of medicines and supplements. If you expect to have blood drawn, ask about fasting and timing before your visit.'],
 ['Do I need blood tests before I visit?','You can start with a consultation. Your doctor can review existing reports and explain what any additional test would help clarify.'],
 ['Can I book online?','Choose Book Consultation to prepare a WhatsApp enquiry. You decide when to send it. The clinic will confirm the appointment and advise whether an online or in-person review is suitable.'],
 ['How long is a visit and will I need a follow-up?','The team can advise on appointment length and fees once you tell them what you want to discuss. Your doctor will explain when to return and whether to repeat any tests.']
];
