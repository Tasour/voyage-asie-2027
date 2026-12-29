const fs=require('fs');global.window={};global.DAYS=undefined;
const vm=require('vm');
let code='';for(const f of ['d_common.js','d_my.js','d_th.js','d_kh.js'])code+=fs.readFileSync(f,'utf8')+'\n';
const ctx={console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(code+";window.__D=DAYS;",ctx);
const DAYS=ctx.window.__D;console.log('days',DAYS.length);
const P=JSON.parse(fs.readFileSync('../places.json'));
const pts=[];DAYS.forEach(d=>{const add=v=>(v.pts||[]).forEach(p=>{if(!p.nofit&&p.ll[0]>0)pts.push(p.ll)});add(d);(d.alts||[]).forEach(add);});
console.log('curated pts',pts.length);
function hav(a,b,c,d){const R=6371,r=Math.PI/180;const dl=(c-a)*r,dn=(d-b)*r;const x=Math.sin(dl/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x));}
const seen=new Set(),out=[];
for(const o of P){
  if(!/^(D01|D03|D04|V01)/.test(o.src))continue;
  const tier=o.tier||'C';let name=o.name.replace(/^[ABC] · /,'').trim();
  if(!name||/^station$/i.test(name))continue;
  let m=1e9;for(const p of pts){const d=hav(o.lat,o.lon,p[0],p[1]);if(d<m)m=d;}
  const lim=tier==='A'?60:tier==='B'?35:18;
  if(m>lim)continue;
  const k=name.toLowerCase()+'|'+o.lat.toFixed(3)+'|'+o.lon.toFixed(3);if(seen.has(k))continue;seen.add(k);
  out.push([+o.lat.toFixed(4),+o.lon.toFixed(4),name.slice(0,60),tier,(o.categorie||'').slice(0,12),+m.toFixed(0)]);
}
console.log('lib',out.length,{A:out.filter(x=>x[3]=='A').length,B:out.filter(x=>x[3]=='B').length,C:out.filter(x=>x[3]=='C').length});
fs.writeFileSync('lib.json',JSON.stringify(out));console.log(fs.statSync('lib.json').size);
