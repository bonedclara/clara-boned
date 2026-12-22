/* Español con Clara · código compartido por todas las páginas: idioma ES/EN, palabra del día, menú, formulario, textos legales y avisos */

/* menú en el móvil */
(function(){
var nav=document.querySelector("nav"),btn=document.querySelector(".menu-btn");
if(!nav||!btn)return;
btn.addEventListener("click",function(){var o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",String(o))});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){nav.classList.remove("open");btn.setAttribute("aria-expanded","false");btn.focus()}});
})();
/* enlaces antiguos de la web de una sola página (espanolconclara.com/#empresas, etc.) */
(function(){
var p=location.pathname,h=location.hash.slice(1);
if(!h||!(p==="/"||p===""||/\/index\.html$/.test(p)))return;
var m={"sobre-mi":"sobre-mi.html","metodo":"clases-particulares.html#clase","clase":"clases-particulares.html#clase","opiniones":"sobre-mi.html#opiniones","reservas":"clases-particulares.html#reservar","empresas":"empresas.html","contacto":"contacto.html"};
if(m[h])location.replace(m[h]);
})();
const palabras=[
["sobremesa","Tiempo que se pasa charlando en la mesa después de comer.","“La sobremesa duró más que la comida.”","Time spent chatting at the table after a meal.","“La sobremesa duró más que la comida.” (The chat after the meal lasted longer than the meal.)"],
["estrenar","Usar algo por primera vez.","“Hoy estreno zapatos nuevos.”","To use something for the first time.","“Hoy estreno zapatos nuevos.” (Today I’m wearing my new shoes for the first time.)"],
["ojalá","Expresa un deseo de que algo ocurra.","“Ojalá haga buen tiempo mañana.”","Expresses a wish that something happens.","“Ojalá haga buen tiempo mañana.” (I hope the weather is nice tomorrow.)"],
["madrugar","Levantarse muy temprano.","“Mañana tengo que madrugar.”","To get up very early.","“Mañana tengo que madrugar.” (I have to get up early tomorrow.)"],
["aprovechar","Sacar el mayor partido de algo.","“Aprovecha el día, que va a llover.”","To make the most of something.","“Aprovecha el día, que va a llover.” (Make the most of the day, it’s going to rain.)"],
["quedar","Acordar un encuentro con alguien.","“¿Quedamos a las ocho?”","To arrange to meet someone.","“¿Quedamos a las ocho?” (Shall we meet at eight?)"]
];
const EN={
title:"Clara Boned, Spanish teacher",
n1:"About me",n2:"Method",n3:"What a class is like",n4:"Reviews",n5:"Booking",n6:"Companies",n7:"Contact",
btn_pres:"In-person class",btn_onl:"Online class",r_note:"From 16 December to 9 January, classes are online only.",
av_h:"Before you book",av_bono:"Get the voucher",av_ok:"Continue booking",ag_esp:"Loading the calendar…",ag_q:"Can’t see the calendar?",ag_a:"Open it in a new tab",nt:"Online-only classes from 16 Dec to 9 Jan",
nb:"From <strong>16 December to 9 January</strong> I will teach <strong>online only</strong>, via Google Meet.",
ng:"Book an online class",no:"Got it",close:"Close",bq:"Christmas gift voucher",bt:"Give (or treat yourself to) Spanish classes this Christmas",bk:"5 classes",bb:"You can buy the voucher <strong>until 15 January</strong> and use it whenever you like: <strong>it never expires</strong>. Classes in Valencia and online.",
h1:"<span class=\"nw\">Learn Spanish</span><br>at your own pace,<br><span class=\"hl\">from the book to the street</span>.",
hp:"I’ll guide you in learning Spanish by talking about what we live every day in Valencia, with classes prepared with you in mind.<br>I’m Clara, a passionate and <a class=\"mk-link\" href=\"sobre-mi.html\"><mark class=\"mk\">qualified</mark></a> Spanish teacher.",
btn_priv:"Book your private class",b2:"Classes for companies",
alt_retrato:"Clara Boned, Spanish teacher",alt_sobre:"Clara Boned smiling, wearing green glasses",alt_aula:"Clara Boned with a laptop in a training room",alt_clase:"Clara Boned with a laptop, preparing a class",
wd:"Word of the day",wo:"Another word",
t1b:"Qualified teacher",t1s:"Teacher training and university teaching experience",
t2b:"Own method",t2s:"Dynamic and cultural",
t3b:"5 years teaching Spanish",t3s:"Spanish as a foreign language",
t4b:"University teacher",t4s:"In-person teaching in Valencia",
s_h:"A little about me",
s_p1:"I’m a <em class=\"cur\">qualified teacher</em>, I’ve been teaching Spanish as a foreign language for five years and I’ve created <em class=\"cur\">my own method</em>.",
s_p2:"I currently teach Spanish as a foreign language in person at a university in Valencia, and I also help people who have just arrived in Valencia get by in Spanish, both at work and in their personal lives.",
s_p3:"We’ll talk about your interests and practise while I teach and correct you. We’ll also chat about what’s going on in the city, so you learn grammar and vocabulary at the same time.",
s_p4:"I understand English, so if you get stuck I can help with a word or a quick explanation. But we’ll speak <em class=\"cur\">Spanish all the time</em>, as much as possible: it’s the best way to learn.",
c_len:"If you need support, I speak English, but in class we speak Spanish as much as possible.",
s_b1:"See what a class is like ↓",s_b2:"What my students say",
m_h:"My method",m_lead:"My own method,<br>designed so that learning Spanish is <mark class=\"mk\">useful from the very first class</mark>.",cp_mh:"My own method,",cp_ml:"designed so that learning Spanish<br>is <mark class=\"mk\">useful from the very first class</mark>.",
m1h:"Dynamic",m1p:"You speak and practise from the very first minute.",
m2h:"Tailored to you",m2p:"Classes are tailored to your goals.",
m3h:"With cultural immersion",m3p:"A language makes more sense when you live it.",
c_h:"What a class with Clara is like",
c_lead:"I prepare every class with you in mind. I design a real context so that the grammar explanation comes up naturally, <em class=\"cur\">instead of basing the class on theory</em>.",
aria_dlg:"Example dialogue",
alt_md1:"Façade of the Central Market in Valencia",alt_md2:"Clara with her laptop, ready for an online class",c_nota:"What you just saw is my method",c_ctx:"Valencia, early November. Clara already knows her student and has planned the class to practise “ya”, “todavía no” and “ya no”. To do it, she starts from something real that you can see on the street.",
est:"Student",
c_exh:"What Clara explains",
c_ya:"The action has already happened, sometimes earlier than expected. “Ya están puestas las luces.” (The lights are already up.)",
c_tn:"The action has not happened, but it is expected to. “En mi país todavía no ponen luces.” (In my country they don’t put lights up yet.)",
c_yn:"Something that used to happen and has stopped. “Ya no ponen luces en noviembre” means that they used to put them up before.",
k1h:"It starts from real life",k1p:"The starting point is something you have seen or experienced in the city, not a list of exercises.",
k2h:"Constant correction",k2p:"I correct you in the moment, without interrupting the conversation, so you keep talking.",
k3h:"Grammar comes from mistakes",k3p:"The explanation comes up when the mistake makes it necessary, and you practise it right away.",
o_h:"What my students say",o_nota:"★ 5 out of 5",o_lead:"Reviews from private-class students, translated into English where needed.",op1:"“Learning with her is a lot of fun because the atmosphere is relaxed and dynamic, and Clara is very creative: she always makes an effort to create games that motivate us to think.”",op2:"“She explains grammar to me and we have interesting conversations! It’s like meeting up with a friend, and at the same time I’m learning loads of things.”",op4:"“Clara teaches with empathy and joy. She shares a great deal of wisdom about the Spanish language.”",op5:"“If you want to learn Spanish, I definitely recommend Clara. Her classes are always fun and time flies before you know it.”",op6:"“Clara is great. She started teaching Spanish to our daughter. My daughter is very happy and after the classes she speaks it, sings songs and plays.”",
r_h:"Book your class here:",
r_lead:"Choose the day and time that suit you best. Bookings sync with my calendar, so you will only see free slots.",
r_cb:"Choose a day and time",r_cp:"You will see my free slots instantly.",
r1:"Pick a free slot in the calendar.",
r2:"You will receive a confirmation email with the class details.",
r3:"That same email explains how to pay and how to cancel.",
pt_h:"Prices",pt_p:"Private class: €25 per hour. Each additional student pays €5 more. Companies: €50 per hour.",
pp_h:"Payment",pp_p:"You pay after the class, by Revolut, PayPal, bank transfer or cash. The payment details come in the confirmation email.",
pc_h:"Cancellation",pc_p:"You can cancel or reschedule your class up to 24 hours before.",
e_h:"Spanish for companies",
e_lead:"Spanish classes for the people your company brings to Valencia, in your office or online. When someone gets by in Spanish, they settle in faster, work better and have more reasons to stay.",
e_q:"Your team already works in English. What they need is the Spanish of real day-to-day life in Valencia: booking a doctor’s appointment, talking to the landlord, having coffee with colleagues.",
e1h:"Tailor-made training",e1p:"I assess your team’s level and goals and design a specific programme.",
e2h:"Professional Spanish",e2p:"Vocabulary and workplace situations, taught within the cultural context in which they are used.",
e3h:"Teaching experience",e3p:"Qualified teacher, with in-person university teaching in Valencia.",
pq_h:"Packages",pq_tag:"Recommended",pq1h:"Landing in Valencia",pq1w:"1 newly arrived person",pq1p:"24 one-to-one 60-min classes over 3 months. Spanish for everyday life: the doctor, housing, paperwork and social life.",pq1x:"€1,200 <small>for 3 months</small>",pq2h:"International team",pq2w:"Groups of 3 to 6 people",pq2p:"Two 60-min classes a week for 3 months, grouped by level, in your office or online.",pq2x:"€1,200 <small>per group per quarter</small>",pq3h:"Spanish for work",pq3w:"B1 level or above",pq3p:"Meetings, emails, client calls and the vocabulary of your sector.",pq3x:"€500 <small>10-hour pack</small>",pq4h:"“Surviving Valencia” workshop",pq4w:"Onboarding and events, up to 25 people",pq4p:"2 hours of useful phrases and cultural tips for the first days in the city.",pq4x:"from €150 <small>per workshop</small>",pq_inc:"Always includes a level test, a tailored plan, a progress report for HR and a certificate of attendance. Base rate: €50 per hour. Ask your payroll advisor whether it can be funded with your FUNDAE training credit.",e_cal:"Book a 20-min call",e_btn:"Request a proposal",
e_href:"mailto:hola@espanolconclara.com?subject=Spanish%20training%20for%20companies",
ct_h:"Contact",ct_p:"Tell me what you need and I’ll reply with a plan.",ct_b1:"Send an email",
ig_h:"Follow me on Instagram",ig_p:"Useful phrases, words of the day and Valencian culture to practise every week.",ig1e:"Spanish in Valencia",ig1t:"5 phrases you’ll use this week",ig1a:"¿Me pones un café con leche?",ig1b:"¿Qué me recomiendas?",ig2e:"Word of the day",ig2d:"The time you spend at the table, chatting, after a meal.",ig3e:"Spanish for companies",ig3t:"Your international team speaks Spanish",ig3c:"Own method",
ig1c:"Your first week in Valencia, in 5 phrases. Save it and practise. #learnspanish",ig2c:"Word of the day: sobremesa. Did you know it? #spanishculture",ig3cap:"What’s your personality in Spanish? #learnspanish",
ch_fab:"Any questions?",ch_close:"Close",ch_h:"Have a question?",ch_p:"Write to me and I’ll reply as soon as I can.",ch_n:"Name",ch_e:"Your email",ch_m:"Message",ch_s:"Send message",ch_note:"I’ll only use your details to reply to you.",
f1:"© 2026 Clara Boned. Spanish classes.",f_lema:"Spanish classes online and in Valencia,<br>at your own pace and for real life.",f_c1:"Classes",f_cp:"Private classes",f_res:"Book a class",f_c2:"Get to know me",f_op:"Reviews",f_c3:"Write to me",f2:"Legal notice",f3:"Privacy policy"
};
Object.assign(EN,{
skip:"Skip to content",menu:"Menu",
n_inicio:"Home",n_clases:"Classes",n_empresas:"Companies",n_cultura:"Culture",n_recursos:"Resources",n_sobre:"About me",n_contacto:"Contact",
i_sv_h:"For you or for your company?",i_sv_lead:"I work with two kinds of students: people who live in Valencia and companies bringing over their international team.",
i_p_etq:"For you",i_p_h:"Private classes",i_p_p:"For foreigners of all levels who want to get by better in their daily life.",i_p_l1:"Newcomers, residents, students and families",i_p_l2:"In person in Valencia or online",i_p_l3:"€25 per hour",i_p_l4:"Extra student: +€5 per hour",i_p_b1:"Book a class",i_p_b2:"See private classes",
i_e_etq:"For your company",i_e_h:"Spanish for companies",i_e_p:"For companies bringing in international talent who want their team to communicate with confidence.",i_e_l1:"One-to-one and small-group classes",i_e_l2:"In your office or online, on your schedule",i_e_l3:"Progress report for HR",i_e_l4:"<a class=\"enlace-fino\" href=\"empresas.html#paquetes\">4 programmes</a> or one-off sessions at €50",i_e_l5:"Eligible for FUNDAE funding",i_e_b1:"Request information",sv_tog:"Show more",i_e_b2:"See Spanish for companies",
i_en_h:"A method that works",i_en_voz:"“you learn without even noticing”",i_en_p1:"You learn Spanish to communicate in real situations.",i_en_p2:"And along the way you get to know the local culture better: the customs, the expressions and the way people speak in Valencia.",i_en_b:"Discover my method",i_ops:"See more reviews",
i_m_h:"Valencia, outside the classroom too",i_m1h:"Spanish and culture in Valencia",i_m1p:"Classes outside the classroom: we practise in cafés, markets and shops, and walk around the city speaking Spanish.",i_m1a:"See how they work →",i_m2h:"Just arrived in Valencia?",i_m2p:"A short guide to paperwork, housing, transport, daily life and tips for learning Spanish in the city.",i_m2a:"See resources for living in Valencia →",
cp_k:"Private classes",cp_h1:"Spanish classes <span class=\"nw\"><span class=\"hl-sol\">online</span> <span class=\"hl-rosa\">in Valencia</span></span>",cp_lead:"For foreigners of all levels. You learn the Spanish you need to get by in your daily life, at your own pace and with someone who knows you.",cp_b2:"What a class is like",cp_f1:"In person in Valencia",cp_f2:"Online",cp_f3:"At your own pace",alt_cp_aula:"Bright classroom in Valencia",alt_cp_online:"Clara Boned with a laptop",alt_cp_aula2:"Classroom in Valencia",
cp_pq_h:"Who are they for?",cp_pq1h:"If you’ve just arrived",cp_pq1p:"To start getting around the city with confidence: the doctor, the bank, the landlord or the supermarket.",cp_pq2h:"If you already live here",cp_pq2p:"To take the next step: understand conversations better, gain fluency and stop switching to English.",cp_pq3h:"Students and families",cp_pq3p:"For students who want to make the most of their stay, and for families, children included, who want to learn together.",
cp_md_h:"Formats",cp_md_lead:"Choose how you want to learn. Whatever the format, the content is tailored to you.",cp_md_res:"Book",cp_pol1:"in Valencia",cp_pol2:"online",cp_ch1:"60 min",cp_ch2:"Café or your home",cp_ch3:"Google Meet",cp_md_nota:"<b>More people?</b> As a couple, with family or friends: each extra student pays just €5 more per hour.",cp_md1h:"In person in Valencia",cp_md1p:"In-person 60-minute classes in Valencia, over a good coffee or at your home.",cp_md2h:"Online",cp_md2p:"60-minute classes on Google Meet, wherever you are. Ideal if you travel, live far from the centre or haven’t arrived in Valencia yet.",cp_md3h:"With more people",cp_md3p:"Want to learn as a couple, as a family or with friends? Each additional student pays only €5 more per hour.",cp_md_a:"Fancy learning outside the classroom? See the classes around Valencia →",
cp_ce_h:"How to start",cp_fu_b:"Fancy learning on a walk around Valencia or in a particular place?",cp_fu_s:"I prepare routes for learning Spanish in specific places: a museum you want to visit, doing the shopping, walking your dog or going to the gym.",cp_fu_btn:"Classes around Valencia →",cp_dudas:"Any questions?<br><a href=\"contacto.html\" data-open-chat>Write to me</a> and we’ll see what you need.",
ep_k:"Spanish for companies",ep_h1:"Spanish for international teams",ep_lead:"Spanish classes for the people your company brings to Valencia, in your office or online. So they settle into the team and the city faster.",
ep_pq_h:"Onboarding doesn’t end at the office",ep_pq_lead:"From the first email to a local client to the first coffee with colleagues: I prepare your team to use Spanish inside and outside the office.",ep_pq1h:"They settle in faster",ep_pq1p:"They understand what’s going on around them, in the office and outside it, and stop depending on others for the basics.",ep_pq2h:"They work better",ep_pq2p:"They communicate more confidently with local colleagues, suppliers and clients.",ep_pq3h:"They have more reasons to stay",ep_pq3p:"People who feel at home in Valencia are keener to stay with the company and in the city.",
ep_f_h:"What the training is like",ep_f_lead:"Programmes adapted to each team’s level, needs and schedule.",ep_f2h:"One-to-one or small groups",ep_f2p:"One-to-one classes or small groups, grouped by level, so everyone gets to speak.",ep_f3h:"Schedules that fit",ep_f3p:"In your office or online, at the time that least disrupts your work.",ep_f5h:"Language and culture, together",ep_f5p:"They learn how people really speak in Valencia: the timetables, the customs and what textbooks leave out.",
ep_pk_h:"Programmes and prices",ep_pk_lead:"Four programmes available.<br>If you need something different, I’ll prepare a <a class=\"enlace-fino\" href=\"contacto.html\" data-open-chat>tailor-made proposal</a>.",pq_inc2:"Always includes a level test, a tailored plan, a progress report for HR and a certificate of attendance. Schedules that fit your work and a dynamic, practical method with cultural immersion.",
ep_ct_h:"From the first call to the first class",ep_ct1b:"20-minute call",ep_ct1s:"You tell me how many people there are, their level and what you need.",ep_ct2b:"Proposal",ep_ct2s:"I send you a plan with format, schedule and budget.",ep_ct3b:"Level test",ep_ct3s:"Each person takes a test and gets an adapted plan.",ep_ct4b:"Classes and follow-up",ep_ct4s:"Progress report for HR halfway through and at the end, plus a certificate of attendance.",
ep_f1_fundae:"FUNDAE-eligible",ep_fu2:"I provide the invoice, attendance sheets and course programme.",ep_f6h:"Professional Spanish and culture",ep_f6p:"Workplace vocabulary and how people really speak in Valencia: customs, timetables and what textbooks leave out.",ep_f7h:"A dynamic, practical method",ep_f7p:"They speak from the very first class, with real situations from their daily lives.",ep_b_prog:"See programmes and prices",ep_pk_suelta:"<b>One-off sessions</b> €50 per hour,<br>no fixed programme.",i_p_l6:"Preparation for official exams",i_p_l5:"Or a <a class=\"enlace-fino g\" href=\"espanol-y-cultura-valencia.html\">class out and about</a>: a walk around Valencia or an activity of your choice",ig_puente:"and outside class, we keep learning",ep_fu_h:"Subsidised training?",ep_fu_p:"Ask your payroll advisor whether these classes can be paid for with your company’s FUNDAE training credit. I provide the invoice, attendance sheets and course programme.",
ep_q_h:"Who teaches the classes",ep_q_p1:"I’m Clara Boned, a qualified teacher of Spanish as a foreign language, with in-person university teaching in Valencia.",ep_q_p2:"I’ve studied and lived in more than 5 countries: I know what it’s like to start from scratch in another language.",ep_q_a:"More about me",
ep_cta_h:"Do you run HR or an international team?",ep_cta_p:"Let’s talk for 20 minutes and see what your team needs. If you prefer, write to me with the number of people, their approximate level and your schedules, and I’ll send you a proposal with a quote.",ep_cta_b2:"Request a proposal by email",
vc_k:"Spanish and culture in Valencia",vc_h1:"The city is <span class=\"hl\">your classroom</span> too",vc_lead:"Some classes leave the classroom. We practise Spanish where you will really use it: in a café, at the market, in a shop or walking around the neighbourhood.",vc_b1:"I want a class around Valencia",vc_b2:"Valencian expressions",
vc_fa_h:"Classes outside the classroom",vc_fa_lead:"Everyday situations turned into real practice, with your teacher beside you to help and correct you.",vc_fa1h:"At the café",vc_fa1p:"Order like a local, understand the menu and chat with the waiter. Cortado, café con leche or an almuerzo?",vc_fa2h:"At the market",vc_fa2p:"Ask for prices, order by the kilo or by the piece, and discover produce from the Valencian huerta.",vc_fa3h:"In shops",vc_fa3p:"Try something on, exchange a purchase, explain what you need at the pharmacy or the hardware shop.",vc_fa4h:"City walks",vc_fa4p:"Walks through neighbourhoods like Ciutat Vella, Ruzafa or Cabanyal, talking about their history, their festivals and daily life.",
vc_cf_h:"How it works",vc_cf1b:"We prepare",vc_cf1s:"Before going out, we work on the vocabulary and phrases you will need.",vc_cf2b:"We go out",vc_cf2s:"You use them in a real situation. I’m with you to help if you get stuck.",vc_cf3b:"We review",vc_cf3s:"We talk about what happened, correct mistakes and note down new expressions.",vc_cf_p:"These classes are for individuals and also for company teams: the <a href=\"empresas.html#paquetes\">“Surviving Valencia”</a> workshop is perfect for a new hire’s first days.",
vc_ex_h:"Valencian expressions and customs",vc_ex_lead:"What the textbooks leave out and you’ll hear from day one.",vc_ex1:"The most Valencian word: to get someone’s attention, to show surprise, or both at once. “¡Che, qué calor hace hoy!” (Wow, it’s hot today!)",vc_ex2t:"El almuerzo",vc_ex2:"In Valencia, almuerzo is a mid-morning break: a sandwich, something to nibble and a coffee. In Valencian, l’esmorzar.",vc_ex3t:"La sobremesa",vc_ex3:"The time you spend chatting at the table after a meal. Sometimes it lasts longer than the meal.",vc_ex4t:"Horchata and fartons",vc_ex4:"Horchata is made from tiger nuts grown in the huerta, especially in Alboraya. Drink it ice-cold, with fartons for dipping.",vc_ex5t:"Paella: careful!",vc_ex5:"Valencian paella has chicken, rabbit, green beans and garrofó (a large white bean). No seafood. And the crispy layer at the bottom is the socarrat.",vc_ex6t:"Fallas and the cremà",vc_ex6:"In March the city fills with giant monuments that are burned on the night of the 19th. They have been UNESCO Intangible Heritage since 2016.",vc_ex7t:"Timetables",vc_ex7:"Lunch is around two and dinner from nine. Meeting “after lunch” can mean four o’clock.",vc_ex8t:"Two kisses",vc_ex8:"When you meet someone in an informal setting, people usually greet with two kisses. At work, a handshake is better.",
vc_cta_h:"Shall we go out and practise?",vc_cta_p:"Write to me, tell me your level and what you’d like to practise, and we’ll organise your class around Valencia.",vc_cta_b1:"Write to me",vc_cta_b2:"See private classes",
rc_k:"Resources for living in Valencia",rc_h1:"Your little guide to settling in Valencia",rc_lead:"Practical information and recommendations for people who have just arrived or are planning their move. I keep adding to this guide with what my students ask me.",rc_i1:"Paperwork",rc_i2:"Housing",rc_i3:"Transport",rc_i4:"Live Valencia",rc_i5:"Learning Spanish",
rc_d_tag:"Recommended service",rc_d_h:"Moving to Valencia?",rc_d_p:"If you’ve just arrived or are planning your move, you can count on ValenciaMove, relocation specialists for expats, to help you settle into the city.",rc_d_b:"See ValenciaMove’s relocation services",
rc_t_h:"Paperwork",rc_t_p:"The papers for your first weeks. Always check the official website before you go.",rc_t1h:"Register your address",rc_t1p:"Register your address at the town hall. You need it for almost everything: do it early.",rc_t1w:"<b>Say:</b> «Quiero pedir cita para empadronarme» (I’d like an appointment to register).",rc_t1a:"Valencia City Council →",rc_t2h:"Get your NIE or TIE",rc_t2p:"Your foreigner ID number. The document depends on your country. By appointment.",rc_t2w:"<b>Key phrase:</b> cita previa de extranjería (immigration appointment).",rc_t2a:"Immigration appointments →",rc_t3h:"Get your health card (SIP)",rc_t3p:"To use public healthcare. Ask for it at your health centre.",rc_t3w:"<b>Say:</b> «Vengo a pedir la tarjeta SIP» (I’m here to apply for the SIP card).",rc_t3a:"Regional Health Department →",
rc_v_h:"Housing",rc_v_p:"Finding a home comes first.",rc_v1h:"Moving to Valencia?",rc_v1p:"ValenciaMove helps you with housing, paperwork and settling in.",rc_v1a:"See ValenciaMove",rc_v2h:"Learn the rental vocabulary",rc_v2p:"Understand these words before you sign.",rc_v2w:"<b>fianza</b> (deposit) · <b>casero</b> (landlord) · <b>gastos incluidos</b> (bills included) · <b>contrato</b> (contract) · <b>inmobiliaria</b> (estate agency)",rc_v3h:"Choose a neighbourhood",rc_v3p:"Ruzafa, El Carmen, Benimaclet or Cabanyal: take a walk around each before deciding.",rc_v3a:"City walks →",
rc_m_h:"Transport",rc_m_p:"It’s flat: bike, bus or metro.",rc_m0h:"Register your card with EMT",rc_m0p:"Add your bank card (or phone) on the EMT website and pay for the bus with it. Each trip costs the lowest fare, currently about €0.50, and from your 41st trip of the month it’s free.",rc_m0a:"How MovimEMT works →",rc_m1p:"City buses. Download the «EMT Valencia» app to see live how many minutes until the next bus at your stop.",rc_m1a:"EMT Valencia →",rc_m2p:"Metro and tram, also to the airport and the beach. The «Metrovalencia oficial» app shows the next trains live.",rc_m2a:"Metrovalencia →",rc_m3p:"Public bikes with stations all over the city.",rc_m3a:"Valenbisi →",
rc_vi_h:"Live Valencia",rc_vi_p:"To feel at home sooner.",rc_vi1h:"Shop at the market",rc_vi1p:"Mercado Central, Ruzafa or Cabanyal: fresh produce and plenty of Spanish practice.",rc_vi2h:"Check what’s on",rc_vi2p:"Festivals, exhibitions and concerts every week.",rc_vi2a:"Visit Valencia →",rc_vi3h:"Discover the customs",rc_vi3p:"Almuerzo, sobremesa, Fallas… I explain it all on my culture page.",rc_vi3a:"Spanish and culture in Valencia →",
rc_a_h:"Resources to learn Spanish",rc_a_p:"Practise every day, in and out of class.",rc_a1h:"Order in Spanish",rc_a1p:"At the bar, the bakery or the market. Even if they answer in English.",rc_a2h:"Switch your phone to Spanish",rc_a2p:"You learn everyday vocabulary without noticing.",rc_a3h:"Follow me on Instagram",rc_a3p:"Useful phrases, words of the day and Valencian culture.",rc_a4h:"Book a class",rc_a4p:"Tailor-made classes to progress faster.",rc_a4a:"Private classes",rc_a5h:"Play and learn",rc_a5p:"A video game made in Valencia with local stories. You listen, speak and pick up street expressions. The first chapter is free.",rc_a5a:"Play for free",rc_a6h:"Listen to my podcast",rc_a6p:"Michael and I chat on Good Roll Podcast: real Spanish and English.",rc_a6a:"Listen on YouTube",rc_fr_s:"Useful phrases",rc_fr_ss:"6 phrases for when your mind goes blank",rc_fr_k:"Save these",rc_fr_h:"Phrases for when your mind <em>goes blank.</em>",rc_fr_p:"For your first weeks in Valencia: at the bar, at work or with your neighbours. Say them out loud a couple of times and keep them handy.",rc_pv_j:"Chapter 1 · free",
rc_av_q:"Are you a professional or a company helping newcomers to Valencia and think your resource fits here?",rc_av_n:"I only recommend what can really be useful to my students.",rc_av_b:"Write to me",
s_b1b:"See what a class is like",sm_ex_h:"Experience and training",sm_ex4b:"International experience",sm_ex4s:"I’ve studied and lived in more than 5 countries",
sm_mo_h:"Why I teach Spanish",sm_mo_k:"My method",sm_mo_voz:"Spanish from the very first minute.",sm_mo_p:"Dynamic classes, tailored to you, with cultural immersion.",sm_mo_a:"My method",sm_mo_p1:"I’ve lived and worked in other countries, so I know what it’s like to <em class=\"cur\">start from scratch</em> in another language: not understanding the doctor, not knowing how to ask for something in a shop, or being left out of the conversation.",sm_mo_p2:"That’s why my classes focus on the Spanish you really need to <em class=\"cur\">feel at home in Valencia</em>. What I enjoy most is watching my students <em class=\"cur\">gain confidence</em> and start enjoying the city in Spanish.",sm_mo1h:"My method, in one sentence",sm_mo1p:"Dynamic classes, tailored to you, with cultural immersion. <a class=\"explica\" href=\"clases-particulares.html#clase\">Here’s how it works <span aria-hidden=\"true\">→</span></a>",sm_cta_h:"Shall we start?",
ct_h1:"Shall we talk?",ct_p_h:"Private classes",ct_m1:"Book a class →",ct_e_h:"Companies",ct_m2:"20-minute call →",ct_o_h:"You can also find me here",ct_seg:"Follow",ct_li:"Spanish for companies",ct_o1:"Email"
});

let lang="es",i=0,TITLE_ES=null;
function pintaPalabra(){
const p=palabras[i],en=lang==="en";
if(!document.getElementById("w-palabra"))return;
document.getElementById("w-palabra").textContent=p[0];
document.getElementById("w-def").textContent=en?p[3]:p[1];
document.getElementById("w-ej").textContent=en?p[4]:p[2];
}
function setLang(l){
lang=l;
const en=l==="en";
document.documentElement.lang=l;
document.querySelectorAll("[data-i]").forEach(el=>{if(el.dataset.es===undefined)el.dataset.es=el.innerHTML;el.innerHTML=en?EN[el.dataset.i]:el.dataset.es;});
document.querySelectorAll("[data-i-alt]").forEach(el=>{if(el.dataset.esAlt===undefined)el.dataset.esAlt=el.alt;el.alt=en?EN[el.dataset.iAlt]:el.dataset.esAlt;});
document.querySelectorAll("[data-i-aria]").forEach(el=>{if(el.dataset.esAria===undefined)el.dataset.esAria=el.getAttribute("aria-label");el.setAttribute("aria-label",en?EN[el.dataset.iAria]:el.dataset.esAria);});
document.querySelectorAll("[data-i-href]").forEach(el=>{if(el.dataset.esHref===undefined)el.dataset.esHref=el.getAttribute("href");el.setAttribute("href",en?EN[el.dataset.iHref]:el.dataset.esHref);});
if(TITLE_ES===null)TITLE_ES=document.title;
document.title=en?(document.documentElement.dataset.titleEn||EN.title):TITLE_ES;
document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===l)));
pintaPalabra();
try{localStorage.setItem("lang",l);}catch(e){}
}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
var wOtra=document.getElementById("w-otra");
if(wOtra)wOtra.addEventListener("click",()=>{i=(i+1)%palabras.length;pintaPalabra();});
let inicial="es";
try{
const g=localStorage.getItem("lang");
if(g==="en"||g==="es")inicial=g;
/* español también para navegadores en catalán/valenciano, gallego y euskera; el resto, en inglés */
else if(navigator.language&&!/^(es|ca|gl|eu)\b/i.test(navigator.language))inicial="en";
}catch(e){}
if(inicial==="en")setLang("en");

(function(){
var fab=document.getElementById("chat-fab"),panel=document.getElementById("chat-panel"),form=document.getElementById("chat-form"),st=document.getElementById("chat-status"),btn=document.getElementById("chat-send");
if(!form)return;
var MAIL="hola@espanolconclara.com",FS="bonedclara@gmail.com";
var T={es:{sending:"Enviando…",ok:"¡Mensaje enviado! Te respondo pronto.",need:"Rellena tu nombre, un correo válido y el mensaje.",fail:"No se ha podido enviar desde aquí. Pulsa para escribirme por correo: ",send:"Enviar mensaje",subj:"Mensaje desde la web"},
en:{sending:"Sending…",ok:"Message sent! I’ll reply soon.",need:"Please fill in your name, a valid email and your message.",fail:"It couldn’t be sent from here. Tap to email me instead: ",send:"Send message",subj:"Message from the website"}};
function L(){return document.documentElement.lang==="en"?T.en:T.es}
/* en Contacto el formulario está en la página, sin botón flotante */
if(fab&&panel){
function open(){panel.hidden=false;fab.setAttribute("aria-expanded","true");var f=document.getElementById("ch-name");if(f)f.focus()}
function close(){panel.hidden=true;fab.setAttribute("aria-expanded","false");fab.focus()}
fab.addEventListener("click",function(){panel.hidden?open():close()});
document.getElementById("chat-x").addEventListener("click",close);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)close()});
}
form.addEventListener("submit",function(e){
e.preventDefault();var t=L();st.textContent="";
var d=new FormData(form);
if(!(d.get("name")||"").trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((d.get("email")||"").trim())||!(d.get("message")||"").trim()){st.textContent=t.need;return}
if(d.get("_honey")){return}
d.set("_subject",t.subj+" · espanolconclara.com");d.set("_captcha","false");d.set("_template","table");
btn.disabled=true;btn.textContent=t.sending;
var ac=("AbortController" in window)?new AbortController():null;var to=setTimeout(function(){if(ac)ac.abort()},12000);var hang=new Promise(function(_,rej){setTimeout(function(){rej(0)},13000)});
Promise.race([fetch("https://formsubmit.co/ajax/"+FS,{method:"POST",headers:{"Accept":"application/json"},body:d,signal:ac?ac.signal:undefined}),hang]).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
if(j&&(j.success===true||j.success==="true")){st.textContent=t.ok;form.reset()}else{throw 0}
}).catch(function(){clearTimeout(to);st.innerHTML="";st.appendChild(document.createTextNode(t.fail));var a=document.createElement("a");a.href="mailto:"+MAIL+"?subject="+encodeURIComponent(t.subj)+"&body="+encodeURIComponent((d.get("message")||"")+"\n\n"+(d.get("name")||"")+" · "+(d.get("email")||""));a.textContent=MAIL;st.appendChild(a)}).then(function(){btn.disabled=false;btn.textContent=L().send});
});
})();

/* botones que abren el formulario «¿Tienes dudas?» */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-open-chat]");if(!b)return;var f=document.getElementById("chat-fab"),p=document.getElementById("chat-panel");if(!f||!p)return;e.preventDefault();
/* títulos de los programas: el mensaje va ya escrito con el nombre del programa; no se pisa lo que la persona haya escrito */
if(b.hasAttribute("data-programa")){var m=document.getElementById("ch-msg"),n=b.textContent.trim();
if(m&&(!m.value.trim()||m.value===m.dataset.auto))m.value=m.dataset.auto=document.documentElement.lang==="en"?"Hi Clara! I’m interested in this programme: "+n+". I’d like more information about it. Thank you!":"¡Hola, Clara! Estoy interesado/a en el programa "+n+". Me gustaría tener más información. ¡Gracias!";}
if(p.hidden)f.click()});

(function(){
var D={"es": {"a": "<h2>Aviso legal</h2>\n<p>En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>\n<ul><li><b>Titular:</b> Clara Boned</li><li><b>NIF:</b> 48414847P</li><li><b>Domicilio:</b> Valencia, España</li><li><b>Correo electrónico:</b> hola@espanolconclara.com</li><li><b>Sitio web:</b> espanolconclara.com</li></ul>\n<h3>Objeto</h3><p>Este sitio presenta los servicios de clases particulares y de formación de español como lengua extranjera de Clara Boned, y permite contactar con ella.</p>\n<h3>Propiedad intelectual</h3><p>Los textos, el diseño, las imágenes y el método de enseñanza que aparecen en esta web son de Clara Boned, salvo que se indique lo contrario. Queda prohibida su reproducción, distribución o uso comercial sin autorización previa y por escrito. Las opiniones de alumnos se publican con su consentimiento.</p>\n<h3>Responsabilidad</h3><p>La titular se esfuerza por mantener la información actualizada, pero no garantiza que esté libre de errores. No se responsabiliza del contenido de webs de terceros enlazadas desde este sitio (por ejemplo, Instagram).</p>\n<h3>Legislación aplicable</h3><p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa vigente.</p>", "p": "<h2>Política de privacidad</h2>\n<p>Tu privacidad importa. Aquí te explico qué datos trato y para qué, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).</p>\n<h3>Responsable</h3><p>Clara Boned · NIF 48414847P · Valencia, España · hola@espanolconclara.com</p>\n<h3>Qué datos trato y para qué</h3>\n<ul><li><b>Formulario «¿Tienes dudas?» y correo electrónico:</b> nombre, correo y mensaje, para responder a tu consulta.</li><li><b>Reserva de clases:</b> los datos que facilites al reservar o escribirme, para gestionar las clases.</li></ul>\n<h3>Base jurídica</h3><p>Tu consentimiento (art. 6.1.a RGPD) al enviarme el mensaje, y la aplicación de medidas precontractuales a petición tuya (art. 6.1.b) cuando solicitas información o clases.</p>\n<h3>Conservación</h3><p>Conservo los datos el tiempo necesario para atender tu consulta y, si hay relación de clases, mientras dure y durante los plazos legales aplicables.</p>\n<h3>Destinatarios</h3><p>No cedo tus datos a terceros salvo obligación legal. Las reservas se hacen con el calendario de Cal.com, que se carga dentro de la página de Clases. Para enviar los mensajes del formulario uso el servicio FormSubmit.co, y recibo los correos en Gmail (Google). El sitio se aloja en GitHub Pages y utiliza Google Fonts, por lo que estos proveedores pueden ver tu dirección IP al cargar la página. Algunos de estos proveedores están fuera de la UE y operan con garantías adecuadas (cláusulas contractuales tipo).</p>\n<h3>Cookies y almacenamiento</h3><p>Esta web no usa cookies de seguimiento ni de publicidad. Solo guarda en tu navegador tus preferencias de idioma y de tema (claro/oscuro), que no se envían a ningún servidor.</p>\n<h3>Tus derechos</h3><p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a hola@espanolconclara.com. Si consideras que no se han respetado, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>"}, "en": {"a": "<h2>Legal notice</h2>\n<p>In accordance with Spanish Law 34/2002 on Information Society Services (LSSI-CE), the owner of this website is:</p>\n<ul><li><b>Owner:</b> Clara Boned</li><li><b>Tax ID (NIF):</b> 48414847P</li><li><b>Address:</b> Valencia, Spain</li><li><b>Email:</b> hola@espanolconclara.com</li><li><b>Website:</b> espanolconclara.com</li></ul>\n<h3>Purpose</h3><p>This site presents Clara Boned’s private Spanish classes and Spanish training for companies, and lets you get in touch with her.</p>\n<h3>Intellectual property</h3><p>The texts, design, images and teaching method on this website belong to Clara Boned unless stated otherwise. Reproduction, distribution or commercial use without prior written permission is not allowed. Student reviews are published with their consent.</p>\n<h3>Liability</h3><p>The owner works to keep the information up to date but does not guarantee it is error-free, and is not responsible for the content of third-party sites linked from here (for example, Instagram).</p>\n<h3>Applicable law</h3><p>This notice is governed by Spanish law. Any dispute will be submitted to the competent courts under current regulations.</p>", "p": "<h2>Privacy policy</h2>\n<p>Your privacy matters. Here is what data I process and why, under the EU General Data Protection Regulation (GDPR) and Spanish Organic Law 3/2018.</p>\n<h3>Controller</h3><p>Clara Boned · NIF 48414847P · Valencia, Spain · hola@espanolconclara.com</p>\n<h3>What data and why</h3>\n<ul><li><b>“Any questions?” form and email:</b> name, email and message, to reply to your enquiry.</li><li><b>Class bookings:</b> the details you provide when booking or writing to me, to manage the classes.</li></ul>\n<h3>Legal basis</h3><p>Your consent (Art. 6.1.a GDPR) when you send me a message, and pre-contractual steps at your request (Art. 6.1.b) when you ask for information or classes.</p>\n<h3>Retention</h3><p>I keep your data for as long as needed to handle your enquiry and, if we have classes together, for the duration of that relationship and the applicable legal periods.</p>\n<h3>Recipients</h3><p>I do not share your data with third parties except where legally required. Bookings are made with the Cal.com calendar, which loads inside the Classes page. Form messages are sent through FormSubmit.co and received in Gmail (Google). The site is hosted on GitHub Pages and uses Google Fonts, so these providers may see your IP address when the page loads. Some providers are outside the EU and operate with appropriate safeguards (standard contractual clauses).</p>\n<h3>Cookies and storage</h3><p>This website uses no tracking or advertising cookies. It only stores your language and theme (light/dark) preferences in your browser, and these are not sent to any server.</p>\n<h3>Your rights</h3><p>You may exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to hola@espanolconclara.com. If you believe they have not been respected, you can complain to the Spanish Data Protection Agency (aepd.es).</p>"}};
var box=document.getElementById("legal"),body=document.getElementById("legal-body"),cur="a",last=null;
function lang(){return document.documentElement.lang==="en"?"en":"es"}
function render(){body.innerHTML=D[lang()][cur]}
function open(w,el){cur=w;last=el||null;render();box.hidden=false;box.querySelector(".legal-box").scrollTop=0;document.getElementById("legal-x").focus()}
function close(){box.hidden=true;if(last)last.focus()}
document.querySelectorAll("[data-legal]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();open(a.dataset.legal,a)})});
document.getElementById("legal-x").addEventListener("click",close);
box.addEventListener("click",function(e){if(e.target===box)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close()});
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){if(!box.hidden)setTimeout(render,0)})});
})();

/* Reservas de clases particulares: aviso al pulsar cualquier botón de reservar (una vez por visita) y calendario de Cal.com dentro de Clases */
(function(){
var hoy=new Date(),finOnline=new Date(2027,0,10),finBono=new Date(2027,0,16);
var caja=document.getElementById("aviso"),online=document.getElementById("av-online"),bono=document.getElementById("av-bono");
var nota=document.getElementById("nota-online");
if(online)online.hidden=hoy>=finOnline;
if(bono)bono.hidden=hoy>=finBono;
if(nota)nota.hidden=hoy>=finOnline;
var hayAviso=!!caja&&(hoy<finOnline||hoy<finBono),sigue=null,origen=null;
function visto(){try{return sessionStorage.getItem("avisoReserva")==="1"}catch(e){return false}}
function marca(){hayAviso=false;try{sessionStorage.setItem("avisoReserva","1")}catch(e){}}
function cierra(){if(caja.hidden)return;caja.hidden=true;marca();var f=sigue;sigue=null;if(origen)origen.focus({preventScroll:true});if(f)f()}
if(caja){
document.getElementById("aviso-x").addEventListener("click",cierra);
document.getElementById("aviso-ok").addEventListener("click",cierra);
caja.addEventListener("click",function(e){if(e.target===caja)cierra()});
/* «Reservar bono»: abre el formulario con el mensaje ya escrito (no pisa lo que la persona haya escrito) */
document.getElementById("av-bono-btn").addEventListener("click",function(e){
var m=document.getElementById("ch-msg"),fab=document.getElementById("chat-fab"),panel=document.getElementById("chat-panel");if(!m)return;
e.preventDefault();e.stopPropagation();caja.hidden=true;sigue=null;marca();
if(!m.value.trim()||m.value===m.dataset.auto)m.value=m.dataset.auto=document.documentElement.lang==="en"?"Hi Clara! I’d like to get the Christmas gift voucher (5 classes for €100). Thank you!":"¡Hola, Clara! Quiero reservar el bono regalo de Navidad (5 clases por 100 €). ¡Gracias!";
if(fab&&panel){if(panel.hidden)fab.click()}else{m.scrollIntoView({block:"center"});document.getElementById("ch-name").focus({preventScroll:true})}});
document.addEventListener("keydown",function(e){if(caja.hidden)return;
if(e.key==="Escape"){cierra();return}
if(e.key!=="Tab")return;
var t=[].filter.call(caja.querySelectorAll("a,button"),function(x){return x.offsetParent}),p=t[0],u=t[t.length-1];
if(e.shiftKey&&document.activeElement===p){e.preventDefault();u.focus()}else if(!e.shiftKey&&document.activeElement===u){e.preventDefault();p.focus()}});
}

/* calendario */
var hueco=document.getElementById("agenda-cal"),sec=document.getElementById("reservar"),USU="clara-boned-7xeten/";
var RUTA={presencial:USU+"clase-individual",online:USU+"clase-individual-online"},actual=null,cargado=false;
function carga(){
(function(C,A,L){var p=function(a,ar){a.q.push(ar)},d=C.document;C.Cal=C.Cal||function(){var cal=C.Cal,ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];var s=d.createElement("script");s.src=A;s.async=true;d.head.appendChild(s);cal.loaded=true}
if(ar[0]===L){var api=function(){p(api,arguments)},n=ar[1];api.q=api.q||[];if(typeof n==="string"){cal.ns[n]=cal.ns[n]||api;p(cal.ns[n],ar);p(cal,["initNamespace",n])}else p(cal,ar);return}p(cal,ar)}})(window,"https://app.cal.com/embed/embed.js","init");
}
function pinta(tipo){
if(!hueco)return;
if(tipo===actual&&cargado)return;
actual=tipo;
document.querySelectorAll(".agenda-tipos a").forEach(function(a){var on=a.dataset.tipo===tipo;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
document.getElementById("agenda-link").href="https://cal.com/"+RUTA[tipo];
if(!cargado){carga();cargado=true}
hueco.querySelectorAll(".agenda-marco").forEach(function(m){m.hidden=m.dataset.tipo!==tipo});
if(!hueco.querySelector('.agenda-marco[data-tipo="'+tipo+'"]')){
var m=document.createElement("div");m.className="agenda-marco";m.dataset.tipo=tipo;m.id="agenda-"+tipo;hueco.appendChild(m);
Cal("init",tipo,{origin:"https://app.cal.com"});
Cal.ns[tipo]("inline",{elementOrSelector:"#agenda-"+tipo,config:{layout:"month_view",theme:"light"},calLink:RUTA[tipo]});
Cal.ns[tipo]("ui",{theme:"light",cssVarsPerTheme:{light:{"cal-brand":"#25563F"},dark:{"cal-brand":"#25563F"}},hideEventTypeDetails:matchMedia("(max-width:40rem)").matches,layout:"month_view"});
Cal.ns[tipo]("on",{action:"linkReady",callback:function(){hueco.classList.add("listo")}});
}}
var inicial=hoy<finOnline?"online":"presencial";
if(hueco){
document.querySelectorAll(".agenda-tipos a").forEach(function(a){if(a.dataset.tipo===inicial)a.classList.add("on")});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();if(!cargado)pinta(actual||inicial)}},{rootMargin:"500px 0px"});io.observe(hueco)}else pinta(inicial);
}
function baja(){sec.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}

/* botones de reservar clase particular, en cualquier página */
document.addEventListener("click",function(e){
if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.id==="agenda-link")return;
var h=a.getAttribute("href"),cal=h.match(/cal\.com\/clara-boned-7xeten\/clase-individual(-online)?$/);
if(!cal&&!/(^|\/)clases-particulares\.html#reservar$|^#reservar$/.test(h))return;
var hacer;
if(hueco)hacer=function(){if(cal)pinta(cal[1]?"online":"presencial");if(!a.dataset.tipo)baja()};
else if(cal)hacer=function(){window.open(a.href,"_blank","noopener")};
else hacer=function(){location.href=a.href};
if(hayAviso&&!visto()){e.preventDefault();sigue=hacer;origen=a;caja.hidden=false;document.getElementById("aviso-ok").focus({preventScroll:true})}
else if(hueco){e.preventDefault();hacer()}
});
})();
/* Recursos: abrir la pestaña al llegar por enlace (#tramites, etc.) */
(function(){function abre(){var h=location.hash.slice(1);if(!h)return;var d=document.getElementById(h);if(d&&d.tagName==="DETAILS"){d.open=true;}}
window.addEventListener("hashchange",abre);abre();
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(){var d=document.getElementById(a.getAttribute("href").slice(1));if(d&&d.tagName==="DETAILS")d.open=true;});});})();
/* Portada: abrir/cerrar tarjetas de servicios en móvil */
document.querySelectorAll(".serv-cab").forEach(function(c){c.addEventListener("click",function(){var s=c.parentNode,b=c.querySelector(".serv-tog"),a=s.classList.toggle("abierta");if(b)b.setAttribute("aria-expanded",a?"true":"false");});});
/* Animaciones al hacer scroll: algunos apartados aparecen con movimiento */
(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var grupos=[[".servicios .serv",""],[".metodo-c .citas .cita","pop"],["#modalidades .md-c",""],["#modalidades .pol-nota",""],["#modalidades .fuera",""],["#clase .dialogo .turno.clara","izq"],["#clase .dialogo .turno.alumno","der"],["#clase .explica",""],["#clase .m-pasos>div",""],["#clase .op-dest","pop"],["#por-que .cols>div:nth-child(odd)","izq"],["#por-que .cols>div:nth-child(even)","der"],["#paquetes .paq>div",""],["#formacion .cols>div",""],["#como-trabajamos .pasos-n li",""],["#quien .op-dest","pop"],["#propuesta .wrap",""],
["#aprender .rec",""],["#guia details.rec-cat:not(#aprender)",""],["#guia .colabora","pop"],
["#experiencia .formacion li",""],["#motivacion .wrap>*",""],["#motivacion~.cierre-c .wrap","pop"],
["#contacto .ct-ig",""],["#contacto .ct-red",""],
["#fuera-del-aula .cols>div",""],["#como-funciona .pasos-n li",""],["#expresiones .expr>div","pop"]];
/* En móvil las opiniones de Sobre mí son un carrusel: se anima entero, no tarjeta a tarjeta */
grupos.push([matchMedia("(max-width:48rem)").matches?"#motivacion~#opiniones .ops":"#motivacion~#opiniones .op","pop"]);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("visto");io.unobserve(t);setTimeout(function(){t.classList.remove("anim","visto","izq","der","pop");t.style.removeProperty("--d");},1500);}});},{threshold:.15,rootMargin:"0px 0px -40px 0px"});
grupos.forEach(function(g){document.querySelectorAll(g[0]).forEach(function(el,i){if(el.getBoundingClientRect().top<innerHeight*.85)return;el.classList.add("anim");if(g[1])el.classList.add(g[1]);el.style.setProperty("--d",(Math.min(i,4)*.12)+"s");io.observe(el);});});})();
