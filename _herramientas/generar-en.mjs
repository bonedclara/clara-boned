/* Crea las páginas en inglés (en/*.html) y sitemap.xml a partir de las páginas en español.
   Uso: node _herramientas/generar-en.mjs   ·   No editar en/*.html a mano: se sobrescriben. */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import EN,{PAGINAS,DATOS_EN} from "./textos-en.mjs";

const RAIZ=path.join(path.dirname(fileURLToPath(import.meta.url)),"..");
const WEB="https://espanolconclara.com/";
const url=(f,en)=>WEB+(en?"en/":"")+(f==="index.html"?"":f);
const faltan=new Set();
const texto=k=>{if(EN[k]===undefined){faltan.add(k);return ""}return EN[k]};
const atributo=v=>v.replace(/&(?!\w+;|#)/g,"&amp;").replace(/"/g,"&quot;");

/* posición del cierre de la etiqueta que se abre en «desde» (fin de la etiqueta de apertura) */
function cierre(h,etiqueta,desde){
  const re=new RegExp(`<(/?)${etiqueta}(?=[\\s>/])[^>]*>`,"gi");re.lastIndex=desde;
  let nivel=1,m;
  while((m=re.exec(h))){nivel+=m[1]?-1:1;if(!nivel)return m.index}
  throw new Error(`Falta </${etiqueta}>`);
}

function traduce(h){
  const re=/<([a-z][a-z0-9]*)\b[^>]*?\sdata-i(?:-alt|-aria|-href)?="[^"]*"[^>]*>/gi;
  let sale="",pos=0,m;
  while((m=re.exec(h))){
    let ab=m[0];const lee=n=>(ab.match(new RegExp(`\\s${n}="([^"]*)"`))||[])[1];
    const pon=(n,v)=>{ab=ab.replace(new RegExp(`(\\s${n}=")[^"]*"`),(_,a)=>a+atributo(v)+'"')};
    const k=lee("data-i"),alt=lee("data-i-alt"),aria=lee("data-i-aria"),href=lee("data-i-href");
    if(alt)pon("alt",texto(alt));
    if(aria)pon("aria-label",texto(aria));
    if(href)pon("href",texto(href));
    ab=ab.replace(/\sdata-i(?:-alt|-aria|-href)?="[^"]*"/g,"");
    sale+=h.slice(pos,m.index)+ab;pos=re.lastIndex;
    if(k){sale+=texto(k);pos=cierre(h,m[1],pos);re.lastIndex=pos}
  }
  return sale+h.slice(pos);
}

function pagina(es){
  const {en,titulo,desc}=PAGINAS[es];
  let h=traduce(fs.readFileSync(path.join(RAIZ,es),"utf8"));
  h=h.replace('<html lang="es"','<html lang="en"')
    .replace(/<title>.*?<\/title>/,()=>`<title>${titulo}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/,(_,a)=>a+atributo(desc)+'"')
    .replace(/(<link rel="canonical" href=")[^"]*"/,(_,a)=>a+url(en,true)+'"')
    .replace(/(<meta property="og:locale" content=")[^"]*"/,(_,a)=>a+'en_GB"')
    .replace(/(<meta property="og:title" content=")[^"]*"/,(_,a)=>a+atributo(titulo)+'"')
    .replace(/(<meta property="og:description" content=")[^"]*"/,(_,a)=>a+atributo(desc)+'"')
    .replace(/(<meta property="og:url" content=")[^"]*"/,(_,a)=>a+url(en,true)+'"')
    .replace("img/compartir-es.jpg","img/compartir-en.jpg")
    .replace(/(<meta property="og:image:alt" content=")[^"]*"/,(_,a)=>a+'Clara Boned, Spanish classes online and in Valencia"')
    .replace(/<script>\/\* primera visita[\s\S]*?<\/script>\n?/,"");
  /* datos para buscadores: textos en inglés y direcciones de /en/ (los identificadores «#…» no cambian) */
  h=h.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(_,a,j,c)=>{
    for(const [t,v] of Object.entries(DATOS_EN))j=j.replaceAll(`"${t}"`,()=>`"${v}"`);
    for(const f of Object.keys(PAGINAS))if(f!=="index.html")j=j.replaceAll(`"${WEB+f}"`,()=>`"${url(PAGINAS[f].en,true)}"`);
    return a+j+c;
  }).replace(/<!-- datos para buscadores[^>]*-->\n/,"");
  /* Cal.com: las clases tienen versión en inglés */
  h=h.replaceAll("clara-boned-7xeten/clase-individual","clara-boned-7xeten/private-class");
  /* botón ES/EN */
  h=h.replace(/<a href="[^"]*" data-lang="es"([^>]*?) aria-current="true">/,(_,r)=>`<a href="@@../${es==="index.html"?"":es}" data-lang="es"${r}>`)
    .replace(/<a href="[^"]*" data-lang="en"([^>]*)>/,(_,r)=>`<a href="@@${en==="index.html"?"./":en}" data-lang="en"${r} aria-current="true">`);
  /* enlaces entre páginas y rutas de imágenes, estilos y código */
  h=h.replace(/(\s(?:href|src|poster)=")([^"]*)"/g,(t,a,v)=>{
    if(v.startsWith("@@"))return a+v.slice(2)+'"';
    if(/^(?:[a-z]+:|\/|#)/i.test(v))return t;
    const [,f,resto]=v.match(/^([^?#]*)(.*)$/);
    if(PAGINAS[f])return a+(PAGINAS[f].en==="index.html"?"./":PAGINAS[f].en)+resto+'"';
    return a+"../"+v+'"';
  });
  return h.replace("<!DOCTYPE html>",`<!DOCTYPE html>\n<!-- Página generada desde ${es} con _herramientas/generar-en.mjs: no editar a mano -->`);
}

fs.mkdirSync(path.join(RAIZ,"en"),{recursive:true});
const hechas=Object.keys(PAGINAS).map(es=>[PAGINAS[es].en,pagina(es)]);
if(faltan.size){console.error("Faltan textos en inglés: "+[...faltan].join(", "));process.exit(1)}
for(const [f,h] of hechas)fs.writeFileSync(path.join(RAIZ,"en",f),h);
fs.writeFileSync(path.join(RAIZ,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(PAGINAS).flatMap(es=>{const e=url(es,false),i=url(PAGINAS[es].en,true);return [e,i].map(u=>`<url><loc>${u}</loc><xhtml:link rel="alternate" hreflang="es" href="${e}"/><xhtml:link rel="alternate" hreflang="en" href="${i}"/><xhtml:link rel="alternate" hreflang="x-default" href="${i}"/></url>`)}).join("\n")}
</urlset>
`);
console.log(`${hechas.length} páginas en inglés y sitemap.xml`);
