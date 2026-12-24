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
if(!h||!(p==="/"||p===""||/^\/index\.html$/.test(p)))return;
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
/* idioma: cada versión es una página (/ en español, /en/ en inglés); el botón ES/EN lleva de una a otra y recuerda la elección */
const enIngles=document.documentElement.lang==="en";
let i=0;
function pintaPalabra(){
const p=palabras[i];
if(!document.getElementById("w-palabra"))return;
document.getElementById("w-palabra").textContent=p[0];
document.getElementById("w-def").textContent=enIngles?p[3]:p[1];
document.getElementById("w-ej").textContent=enIngles?p[4]:p[2];
}
pintaPalabra();
document.querySelectorAll(".lang a").forEach(a=>a.addEventListener("click",()=>{
try{localStorage.setItem("lang",a.dataset.lang)}catch(e){}
a.href=a.href.split("#")[0]+location.hash;
}));
var wOtra=document.getElementById("w-otra");
if(wOtra)wOtra.addEventListener("click",()=>{i=(i+1)%palabras.length;pintaPalabra();});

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
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-open-chat]"),t=!b&&e.target.closest&&e.target.closest(".paq>div,.paq-globo");
/* programas de Empresas: vale pulsar en cualquier parte de la tarjeta (salvo si se está seleccionando texto) */
if(t&&!String(getSelection()))b=t.querySelector("[data-programa]");
if(!b)return;var f=document.getElementById("chat-fab"),p=document.getElementById("chat-panel");if(!f||!p)return;e.preventDefault();
/* programas: el mensaje va ya escrito con el nombre del programa; no se pisa lo que la persona haya escrito */
if(b.hasAttribute("data-programa")){var m=document.getElementById("ch-msg"),n=b.textContent.trim(),en=document.documentElement.lang==="en";
if(m&&(!m.value.trim()||m.value===m.dataset.auto))m.value=m.dataset.auto=b.dataset.programa==="sueltas"?(en?"Hi Clara! I’m interested in the one-off sessions (€50 per hour). I’d like more information about them. Thank you!":"¡Hola, Clara! Estoy interesado/a en las sesiones individuales (50 € la hora). Me gustaría tener más información. ¡Gracias!"):en?"Hi Clara! I’m interested in this programme: "+n+". I’d like more information about it. Thank you!":"¡Hola, Clara! Estoy interesado/a en el programa "+n+". Me gustaría tener más información. ¡Gracias!";}
if(p.hidden)f.click()});

(function(){
var D={"es": {"a": "<h2>Aviso legal</h2>\n<p>En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>\n<ul><li><b>Titular:</b> Clara Boned</li><li><b>NIF:</b> 48414847P</li><li><b>Domicilio:</b> Valencia, España</li><li><b>Correo electrónico:</b> hola@espanolconclara.com</li><li><b>Sitio web:</b> espanolconclara.com</li></ul>\n<h3>Objeto</h3><p>Este sitio presenta los servicios de clases particulares y de formación de español como lengua extranjera de Clara Boned, y permite contactar con ella.</p>\n<h3>Propiedad intelectual</h3><p>Los textos, el diseño, las imágenes y el método de enseñanza que aparecen en esta web son de Clara Boned, salvo que se indique lo contrario. Queda prohibida su reproducción, distribución o uso comercial sin autorización previa y por escrito. Las opiniones de alumnos se publican con su consentimiento.</p>\n<h3>Responsabilidad</h3><p>La titular se esfuerza por mantener la información actualizada, pero no garantiza que esté libre de errores. No se responsabiliza del contenido de webs de terceros enlazadas desde este sitio (por ejemplo, Instagram).</p>\n<h3>Legislación aplicable</h3><p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa vigente.</p>", "p": "<h2>Política de privacidad</h2>\n<p>Tu privacidad importa. Aquí te explico qué datos trato y para qué, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).</p>\n<h3>Responsable</h3><p>Clara Boned · NIF 48414847P · Valencia, España · hola@espanolconclara.com</p>\n<h3>Qué datos trato y para qué</h3>\n<ul><li><b>Formulario «¿Tienes dudas?» y correo electrónico:</b> nombre, correo y mensaje, para responder a tu consulta.</li><li><b>Reserva de clases:</b> los datos que facilites al reservar o escribirme, para gestionar las clases.</li></ul>\n<h3>Base jurídica</h3><p>Tu consentimiento (art. 6.1.a RGPD) al enviarme el mensaje, y la aplicación de medidas precontractuales a petición tuya (art. 6.1.b) cuando solicitas información o clases.</p>\n<h3>Conservación</h3><p>Conservo los datos el tiempo necesario para atender tu consulta y, si hay relación de clases, mientras dure y durante los plazos legales aplicables.</p>\n<h3>Destinatarios</h3><p>No cedo tus datos a terceros salvo obligación legal. Las reservas se hacen con el calendario de Cal.com, que se carga dentro de la página de Clases. Para enviar los mensajes del formulario uso el servicio FormSubmit.co, y recibo los correos en Gmail (Google). Para saber cuántas visitas recibe la web uso Metricool, que registra la página que ves, la web desde la que llegas y el tamaño de tu pantalla, sin guardar cookies. El sitio se aloja en GitHub Pages y utiliza Google Fonts, por lo que estos proveedores pueden ver tu dirección IP al cargar la página. Algunos de estos proveedores están fuera de la UE y operan con garantías adecuadas (cláusulas contractuales tipo).</p>\n<h3>Cookies y almacenamiento</h3><p>Esta web no usa cookies de seguimiento ni de publicidad. Solo guarda en tu navegador tus preferencias de idioma y de tema (claro/oscuro), que no se envían a ningún servidor.</p>\n<h3>Tus derechos</h3><p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a hola@espanolconclara.com. Si consideras que no se han respetado, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>"}, "en": {"a": "<h2>Legal notice</h2>\n<p>In accordance with Spanish Law 34/2002 on Information Society Services (LSSI-CE), the owner of this website is:</p>\n<ul><li><b>Owner:</b> Clara Boned</li><li><b>Tax ID (NIF):</b> 48414847P</li><li><b>Address:</b> Valencia, Spain</li><li><b>Email:</b> hola@espanolconclara.com</li><li><b>Website:</b> espanolconclara.com</li></ul>\n<h3>Purpose</h3><p>This site presents Clara Boned’s private Spanish classes and Spanish training for companies, and lets you get in touch with her.</p>\n<h3>Intellectual property</h3><p>The texts, design, images and teaching method on this website belong to Clara Boned unless stated otherwise. Reproduction, distribution or commercial use without prior written permission is not allowed. Student reviews are published with their consent.</p>\n<h3>Liability</h3><p>The owner works to keep the information up to date but does not guarantee it is error-free, and is not responsible for the content of third-party sites linked from here (for example, Instagram).</p>\n<h3>Applicable law</h3><p>This notice is governed by Spanish law. Any dispute will be submitted to the competent courts under current regulations.</p>", "p": "<h2>Privacy policy</h2>\n<p>Your privacy matters. Here is what data I process and why, under the EU General Data Protection Regulation (GDPR) and Spanish Organic Law 3/2018.</p>\n<h3>Controller</h3><p>Clara Boned · NIF 48414847P · Valencia, Spain · hola@espanolconclara.com</p>\n<h3>What data and why</h3>\n<ul><li><b>“Any questions?” form and email:</b> name, email and message, to reply to your enquiry.</li><li><b>Class bookings:</b> the details you provide when booking or writing to me, to manage the classes.</li></ul>\n<h3>Legal basis</h3><p>Your consent (Art. 6.1.a GDPR) when you send me a message, and pre-contractual steps at your request (Art. 6.1.b) when you ask for information or classes.</p>\n<h3>Retention</h3><p>I keep your data for as long as needed to handle your enquiry and, if we have classes together, for the duration of that relationship and the applicable legal periods.</p>\n<h3>Recipients</h3><p>I do not share your data with third parties except where legally required. Bookings are made with the Cal.com calendar, which loads inside the Classes page. Form messages are sent through FormSubmit.co and received in Gmail (Google). To see how many visits the website gets I use Metricool, which records the page you view, the website you come from and your screen size, without storing cookies. The site is hosted on GitHub Pages and uses Google Fonts, so these providers may see your IP address when the page loads. Some providers are outside the EU and operate with appropriate safeguards (standard contractual clauses).</p>\n<h3>Cookies and storage</h3><p>This website uses no tracking or advertising cookies. It only stores your language and theme (light/dark) preferences in your browser, and these are not sent to any server.</p>\n<h3>Your rights</h3><p>You may exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to hola@espanolconclara.com. If you believe they have not been respected, you can complain to the Spanish Data Protection Agency (aepd.es).</p>"}};
var box=document.getElementById("legal"),body=document.getElementById("legal-body"),cur="a",last=null;
function lang(){return document.documentElement.lang==="en"?"en":"es"}
function render(){body.innerHTML=D[lang()][cur]}
function open(w,el){cur=w;last=el||null;render();box.hidden=false;box.querySelector(".legal-box").scrollTop=0;document.getElementById("legal-x").focus()}
function close(){box.hidden=true;if(last)last.focus()}
document.querySelectorAll("[data-legal]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();open(a.dataset.legal,a)})});
document.getElementById("legal-x").addEventListener("click",close);
box.addEventListener("click",function(e){if(e.target===box)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close()});
})();

/* Reservas de clases particulares: franja de avisos al pulsar cualquier botón de reservar y calendario de Cal.com dentro de Clases */
(function(){
var hoy=new Date(),finOnline=new Date(2027,0,11),finBono=new Date(2027,0,16);
var caja=document.getElementById("aviso"),online=document.getElementById("av-online"),bono=document.getElementById("av-bono");
var nota=document.getElementById("nota-online");
/* franja del bono (Inicio, Clases, Contacto y Recursos): en Clases se quita mientras se ve la franja de avisos, que ya lo anuncia */
var linea=document.getElementById("bono-linea");
function verLinea(){if(linea)linea.hidden=hoy>=finBono||!!(caja&&!caja.hidden)}
verLinea();
if(online)online.hidden=hoy>=finOnline;
if(bono)bono.hidden=hoy>=finBono;
if(nota)nota.hidden=hoy>=finOnline;
/* franja fija con los avisos: sale al pulsar un botón de reservar y se queda en Clases hasta cerrarla */
function lee(){try{return sessionStorage.getItem("franja")}catch(e){return null}}
function guarda(v){try{sessionStorage.setItem("franja",v)}catch(e){}}
function mide(){verLinea();document.documentElement.style.setProperty("--franja",(caja.hidden?0:caja.offsetHeight)+"px")}
function franja(){if(lee()==="0")return;guarda("1");if(caja&&(hoy<finOnline||hoy<finBono)){caja.hidden=false;mide()}}
if(caja){
if(lee()==="1")franja();
addEventListener("resize",mide);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mide);
document.getElementById("aviso-x").addEventListener("click",function(){caja.hidden=true;guarda("0");mide()});
}

/* «Reservar bono» (las dos franjas): abre el formulario con el mensaje ya escrito (no pisa lo que la persona haya escrito) */
document.querySelectorAll("#av-bono-btn,.bono-ir").forEach(function(b){b.addEventListener("click",function(e){
var m=document.getElementById("ch-msg"),fab=document.getElementById("chat-fab"),panel=document.getElementById("chat-panel");if(!m)return;
e.preventDefault();e.stopPropagation();
if(!m.value.trim()||m.value===m.dataset.auto)m.value=m.dataset.auto=document.documentElement.lang==="en"?"Hi Clara! I’d like to get the Christmas gift voucher (5 classes for €100, no expiry date). Thank you!":"¡Hola, Clara! Quiero reservar el bono regalo de Navidad (5 clases por 100 €, no caduca). ¡Gracias!";
if(fab&&panel){if(panel.hidden)fab.click()}else{m.scrollIntoView({block:"center"});document.getElementById("ch-name").focus({preventScroll:true})}})});

/* calendario */
var hueco=document.getElementById("agenda-cal"),sec=document.getElementById("reservar"),USU="clara-boned-7xeten/";
/* cada idioma tiene sus propias clases en Cal.com, con los mismos horarios */
var ING=document.documentElement.lang==="en",RUTA={presencial:USU+(ING?"private-class":"clase-individual"),online:USU+(ING?"private-class-online":"clase-individual-online")},actual=null,cargado=false;
/* código de los cartelitos y tarjetas: el QR trae ?c=CODIGO; se recuerda durante la visita, se enseña sobre el calendario y sale ya escrito en la casilla «codigo» de Cal.com */
var COD=["MAYAN","CASA","MAR","MYCO","WORKCAFE","DIALOGOS"],codigo=(new URLSearchParams(location.search).get("c")||"").toUpperCase();
try{if(COD.indexOf(codigo)>=0)sessionStorage.setItem("codigo",codigo);else codigo=sessionStorage.getItem("codigo")||""}catch(e){}
if(COD.indexOf(codigo)<0)codigo="";
var notaCod=document.getElementById("nota-codigo");
if(codigo&&notaCod){document.getElementById("cod-n").textContent=codigo;notaCod.hidden=false}
function carga(){
(function(C,A,L){var p=function(a,ar){a.q.push(ar)},d=C.document;C.Cal=C.Cal||function(){var cal=C.Cal,ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];var s=d.createElement("script");s.src=A;s.async=true;d.head.appendChild(s);cal.loaded=true}
if(ar[0]===L){var api=function(){p(api,arguments)},n=ar[1];api.q=api.q||[];if(typeof n==="string"){cal.ns[n]=cal.ns[n]||api;p(cal.ns[n],ar);p(cal,["initNamespace",n])}else p(cal,ar);return}p(cal,ar)}})(window,"https://app.cal.com/embed/embed.js","init");
}
function pinta(tipo){
if(!hueco)return;
if(tipo===actual&&cargado)return;
actual=tipo;
document.querySelectorAll(".agenda-tipos a").forEach(function(a){var on=a.dataset.tipo===tipo;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
document.getElementById("agenda-link").href="https://cal.com/"+RUTA[tipo]+(codigo?"?codigo="+codigo:"");
if(!cargado){carga();cargado=true}
hueco.querySelectorAll(".agenda-marco").forEach(function(m){m.hidden=m.dataset.tipo!==tipo});
if(!hueco.querySelector('.agenda-marco[data-tipo="'+tipo+'"]')){
var m=document.createElement("div");m.className="agenda-marco";m.dataset.tipo=tipo;m.id="agenda-"+tipo;hueco.appendChild(m);
Cal("init",tipo,{origin:"https://app.cal.com"});
Cal.ns[tipo]("inline",{elementOrSelector:"#agenda-"+tipo,config:codigo?{layout:"month_view",theme:"light",codigo:codigo}:{layout:"month_view",theme:"light"},calLink:RUTA[tipo]});
Cal.ns[tipo]("ui",{theme:"light",cssVarsPerTheme:{light:{"cal-brand":"#25563F"},dark:{"cal-brand":"#25563F"}},hideEventTypeDetails:matchMedia("(max-width:40rem)").matches,layout:"month_view"});
Cal.ns[tipo]("on",{action:"linkReady",callback:function(){hueco.classList.add("listo")}});
}}
var inicial=hoy<finOnline?"online":"presencial";
/* quien llega desde «Clases por Valencia» ve el calendario presencial */
try{if(hueco&&sessionStorage.getItem("clase")){inicial=sessionStorage.getItem("clase")==="presencial"?"presencial":"online";sessionStorage.removeItem("clase")}}catch(e){}
if(hueco){
document.querySelectorAll(".agenda-tipos a").forEach(function(a){if(a.dataset.tipo===inicial)a.classList.add("on")});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();if(!cargado)pinta(actual||inicial)}},{rootMargin:"500px 0px"});io.observe(hueco)}else pinta(inicial);
}
function baja(){sec.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}

/* botones de reservar clase particular, en cualquier página */
document.addEventListener("click",function(e){
if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.id==="agenda-link")return;
var h=a.getAttribute("href"),cal=h.match(/cal\.com\/clara-boned-7xeten\/(?:clase-individual|private-class)(-online)?$/);
if(!cal&&!/(^|\/)(clases-particulares|private-spanish-classes)\.html#reservar$|^#reservar$/.test(h))return;
var hacer;
if(hueco)hacer=function(){if(cal)pinta(cal[1]?"online":"presencial");if(!a.dataset.tipo)baja()};
else if(cal)hacer=function(){window.open(a.href,"_blank","noopener")};
else hacer=function(){location.href=a.href};
if(a.dataset.clase)try{sessionStorage.setItem("clase",a.dataset.clase)}catch(x){}
franja();
if(hueco){e.preventDefault();hacer()}
});
})();
/* opiniones sueltas (Inicio, Clases, Empresas): al pulsarlas se va a donde están todas */
(function(){
var todas=document.querySelector('a[href$="#opiniones"]'),en=document.documentElement.lang==="en";if(!todas)return;
document.querySelectorAll(".citas .cita,.op-dest").forEach(function(o){
o.classList.add("op-ir");
if(!o.querySelector("a")){o.tabIndex=0;o.setAttribute("role","link");o.setAttribute("aria-label",(en?"See all reviews. ":"Ver todas las opiniones. ")+o.textContent.trim());o.addEventListener("keydown",function(e){if(e.key==="Enter")location.href=todas.href})}
o.addEventListener("click",function(e){if(e.target.closest("a")||String(getSelection()))return;location.href=todas.href})})
})();
/* Recursos: abrir la pestaña al llegar por enlace (#tramites, etc.) */
(function(){function abre(){var h=location.hash.slice(1);if(!h)return;var d=document.getElementById(h);if(d&&d.tagName==="DETAILS"){d.open=true;}}
window.addEventListener("hashchange",abre);abre();
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(){var d=document.getElementById(a.getAttribute("href").slice(1));if(d&&d.tagName==="DETAILS")d.open=true;});});})();
/* Portada: abrir/cerrar tarjetas de servicios en móvil */
document.querySelectorAll(".serv-cab").forEach(function(c){c.addEventListener("click",function(){var s=c.parentNode,b=c.querySelector(".serv-tog"),a=s.classList.toggle("abierta");if(b)b.setAttribute("aria-expanded",a?"true":"false");});});
/* Animaciones al hacer scroll: algunos apartados aparecen con movimiento */
(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var grupos=[[".servicios .serv",""],[".metodo-c .citas .cita","pop"],["#modalidades .md-c",""],["#modalidades .md-globo","pop"],["#modalidades .pol-nota",""],["#modalidades .fuera",""],["#clase .dialogo .turno.clara","izq"],["#clase .dialogo .turno.alumno","der"],["#clase .explica",""],["#clase .m-pasos>div",""],["#clase .op-dest","pop"],["#por-que .cols>div:nth-child(odd)","izq"],["#por-que .cols>div:nth-child(even)","der"],["#paquetes .paq>div",""],["#formacion .cols>div",""],["#como-trabajamos .pasos-n li",""],["#quien .op-dest","pop"],["#propuesta .wrap",""],
["#aprender .rec",""],["#guia details.rec-cat:not(#aprender)",""],["#guia .colabora","pop"],
["#experiencia .formacion li",""],["#motivacion .wrap>*",""],["#motivacion~.cierre-c .wrap","pop"],
["#contacto .ct-ig",""],["#contacto .ct-red",""],
["#fuera-del-aula .cols>div",""],["#como-funciona .pasos-n li",""],["#expresiones .expr>div","pop"]];
/* En móvil las opiniones de Sobre mí son un carrusel: se anima entero, no tarjeta a tarjeta */
grupos.push([matchMedia("(max-width:48rem)").matches?"#motivacion~#opiniones .ops":"#motivacion~#opiniones .op","pop"]);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("visto");io.unobserve(t);setTimeout(function(){t.classList.remove("anim","visto","izq","der","pop");t.style.removeProperty("--d");},1500);}});},{threshold:.15,rootMargin:"0px 0px -40px 0px"});
grupos.forEach(function(g){document.querySelectorAll(g[0]).forEach(function(el,i){if(el.getBoundingClientRect().top<innerHeight*.85)return;el.classList.add("anim");if(g[1])el.classList.add(g[1]);el.style.setProperty("--d",(Math.min(i,4)*.12)+"s");io.observe(el);});});})();
