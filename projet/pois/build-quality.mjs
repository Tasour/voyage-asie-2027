import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url));
const SRC=path.resolve(HERE,'..','source');
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['d_common.js','d_my.js','d_th.js','d_kh.js','d_extra.js','d_final.js','d_post.js','d_audit.js','d_j1.js','d_j2.js','d_j3_j27.js','d_libprog.js','d_wpcontent_auto.js','d_wpcontent.js','d_wpcontent_parts.js'])vm.runInContext(fs.readFileSync(path.join(SRC,f),'utf8'),ctx,{filename:f});
const lib=JSON.parse(fs.readFileSync(path.join(SRC,'lib.json'),'utf8'));
const AUT=ctx.WPCONTENT_AUTO||{}, MAN=ctx.WPCONTENT||{}, PARTS=ctx.WPCONTENT_PARTS||{};
const LI=ctx.LIBINFO||{};
const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
function keyOf(name,lat,lon){return norm(name).slice(0,70)+'|'+(lat!=null?(+lat).toFixed(3)+','+(+lon).toFixed(3):'nogeo')}
function txt(v){return String(v||'').replace(/\s+/g,' ').trim()}
function list(v){if(Array.isArray(v))return v.map(txt).filter(Boolean);return v?[txt(v)]:[]}
const FORBID=/description non disponible|vérifiez horaires|conditions d’accès|lorem ipsum|à voir sans|incontournable\s*$/i;
function scoreEntry(name,kind,tier,lat,lon,opt={}){
  const part=PARTS[keyOf(name,lat,lon)];const man=MAN[name],auto=AUT[name],mc=part||man||auto||{};
  let hist=txt(opt.hist||mc.x||mc.h||mc.histoire||'');
  let access=txt(mc.a||mc.acces||mc.access||'');
  let practical=txt(mc.p||mc.pratique||mc.practical||opt.practical||'');
  let anecdote=txt(mc.an||mc.anecdote||'');
  let tips=list(mc.t||mc.tips||opt.tips);
  let srcs=list(mc.sources||mc.src).concat(mc.s?[mc.s]:[]).filter(Boolean);
  if(opt.sourceUrl&&!srcs.includes(opt.sourceUrl))srcs.push(opt.sourceUrl);
  let file=part?'d_wpcontent_parts.js':man?'d_wpcontent.js':auto?'d_wpcontent_auto.js':(kind==='step'?'programme':'lib.json (sans fiche)');
  const wc=s=>txt(s).split(/\s+/).filter(Boolean).length;
  const det={};
  // Histoire 25 : longueur + fait daté
  let h=0;if(hist){const n=hist.length;h=n>=240?22:n>=180?18:n>=120?13:n>=60?7:3;if(n>=100&&/(\d{3,4}|siècle|Ier|IIe|IIIe|IVe|Ve|VIe|VIIe|VIIIe|IXe|Xe|XIe|XIIe|XIIIe)/i.test(hist))h+=3;h=Math.min(25,h)}det.histoire=h;
  // Accès 15
  let a=0;if(access){const n=access.length;a=n>=100&&/(rue|street|route|station|métro|bus|tuk|à pied|min\b|km\b|coordonn|entrée)/i.test(access)?15:n>=60?10:5}det.acces=a;
  // Pratique 15
  let p=0;if(practical){const hits=(practical.match(/(\d{1,2}[h:]\d{0,2}|horaires?|ouvert|fermé|prix|tarif|\$|THB|MYR|USD|AUD|min\b|durée|réserv|entrée|gratuit)/gi)||[]).length;p=hits>=2?15:hits===1?9:5}det.pratique=p;
  // Anecdote 15
  let an=0;if(anecdote){const n=anecdote.length;an=n>=80?15:n>=40?8:3}det.anecdote=an;
  // Conseils 15
  let ti=0;const good=tips.filter(t=>t.length>=20);if(good.length>=2)ti=15;else if(good.length===1)ti=9;else if(tips.length)ti=4;det.conseils=ti;
  // Sources 10
  let so=srcs.length?10:0;det.sources=so;
  // Style 5
  const all=[hist,access,practical,anecdote,tips.join(' ')].join(' ').trim();const words=wc(all);let st=0;if(words>=80&&words<=500)st=5;else if(words>=40)st=3;if(FORBID.test(all))st=0;det.style=st;
  let total=Math.max(0,Math.min(100,h+a+p+an+ti+so+st));
  const note=total>=85?'A':total>=70?'B':total>=50?'C':'D';
  const missing=[];if(det.histoire<15)missing.push('histoire');if(det.acces<8)missing.push('accès');if(det.pratique<9)missing.push('infos pratiques');if(det.anecdote<8)missing.push('anecdote');if(det.conseils<9)missing.push('conseils');if(det.sources<10)missing.push('sources');
  return {n:name,kind,tier,score:total,note,detail:det,missing,words,file,key:keyOf(name,lat,lon)};
}
const out={};const byName={};
function add(name,lat,lon,kind,tier,opt={}){const k=keyOf(name,lat,lon);if(out[k])return;const e=scoreEntry(name,kind,tier,lat,lon,opt);out[k]=e;const nk=norm(name);if(!byName[nk]||e.score>byName[nk].score)byName[nk]=e}
// library
for(const r of lib){const info=LI[(+r[0]).toFixed(4)+','+(+r[1]).toFixed(4)]||{};add(r[2],r[0],r[1],'lib',r[3],{practical:info.h||'',sourceUrl:info.p||''})}
// steps
const seenStep=new Set();
for(const d of ctx.DAYS)for(const p of d.pts){const k=keyOf(p.nm,p.ll[0],p.ll[1]);if(seenStep.has(k))continue;seenStep.add(k);const tips=[];if(p.n)tips.push(p.n);if(p.cw)tips.push(p.cw);add(p.nm,p.ll[0],p.ll[1],'step','',{hist:p.d||'',practical:p.hr||'',tips,sourceUrl:p.src||''})}
const allEntries=Object.values(out);
const removed=allEntries.filter(e=>e.file!=='d_wpcontent_parts.js').length;
const entries=allEntries.filter(e=>e.file==='d_wpcontent_parts.js');
const agg={};entries.forEach(e=>{const f=e.file;agg[f]=agg[f]||{count:0,sum:0,scores:[],grades:{A:0,B:0,C:0,D:0},missing:{}};agg[f].count++;agg[f].sum+=e.score;agg[f].scores.push(e.score);agg[f].grades[e.note]++;e.missing.forEach(m=>agg[f].missing[m]=(agg[f].missing[m]||0)+1)});
for(const f of Object.keys(agg)){const a=agg[f];const s=a.scores.slice().sort((x,y)=>x-y);a.avg=Math.round(a.sum/a.count*10)/10;a.median=s[Math.floor(s.length/2)];a.publishable=a.scores.filter(x=>x>=70).length;delete a.scores;delete a.sum}
const summary={total:entries.length,removed:removed,avg:Math.round(entries.reduce((s,e)=>s+e.score,0)/entries.length*10)/10,grades:{A:0,B:0,C:0,D:0},publishable:0};entries.forEach(e=>{summary.grades[e.note]++;if(e.score>=70)summary.publishable++});
const byName2={};entries.forEach(e=>{const k=norm(e.n);if(!byName2[k]||e.score>byName2[k].score)byName2[k]=e});
const js='/* Généré par projet/pois/build-quality.mjs — métrique qualité pondérée des fiches */\nwindow.WPQUALITY='+JSON.stringify({entries,byName:byName2,summary,files:agg})+';\n';
fs.writeFileSync(path.join(SRC,'d_wpquality.js'),js);
fs.writeFileSync(path.join(HERE,'qualite-fiches.json'),JSON.stringify({summary,files:agg,byFile:agg,low:entries.filter(e=>e.score<70).slice(0,40)},null,1));
console.log('TOTAL',summary.total,'AVG',summary.avg,'GRADES',summary.grades,'PUBLISHABLE',summary.publishable);
console.log('FILES',Object.fromEntries(Object.entries(agg).map(([k,v])=>[k,{count:v.count,avg:v.avg,median:v.median,publishable:v.publishable,grades:v.grades}])));
