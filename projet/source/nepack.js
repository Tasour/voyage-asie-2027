const fs=require('fs'),turf=require('@turf/turf');
const q=(c,n)=>+c.toFixed(n);
function line(g,n){const o=[];let last=null;for(const c of g){const p=[q(c[0],n),q(c[1],n)];if(!last||p[0]!==last[0]||p[1]!==last[1])o.push(p);last=p}return o}
const R=JSON.parse(fs.readFileSync('../ne/roads.json'));
const roads=[];for(const f of R){const t=f.p.type;if(!(t==='Major Highway'||t==='Road'))continue;const l=line(f.g,2);if(l.length>1)roads.push([t==='Major Highway'?1:0,l])}
const rail=JSON.parse(fs.readFileSync('../ne/rail.json')).map(f=>line(f.g||f,2)).filter(l=>l.length>1);
const riv=JSON.parse(fs.readFileSync('../ne/riv.json')).map(f=>line(f.g||f,2)).filter(l=>l.length>1);
const lakes=JSON.parse(fs.readFileSync('../ne/lakes.json'));
const places=JSON.parse(fs.readFileSync('../ne/places.json'));
const A=JSON.parse(fs.readFileSync('../ne/adm1.json'));
const want=['Yala','Pattani','Narathiwat','Songkhla','Satun','Phatthalung','Trat','Chanthaburi','Sa Kaeo','Buriram','Surin','Si Sa Ket','Ubon Ratchathani','Koh Kong','Pursat','Battambang','Banteay Meanchey','Oddar Meanchey','Preah Vihear','Pailin','Kampot','Kep','Preah Sihanouk'];
const prov=[];
for(const a of A){const f=turf.feature(a.g);let s;try{s=turf.simplify(f,{tolerance:0.015,highQuality:false})}catch(e){s=f}
 const g=s.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
 const out=polys.map(p=>p.map(r=>line(r,3))).filter(p=>p[0].length>3);
 if(out.length)prov.push({n:a.n,c:a.c,p:out})}
const out={roads,rail,riv,lakes,places,prov};
const s=JSON.stringify(out);fs.writeFileSync('ne.json',s);console.log(s.length,roads.length,rail.length,riv.length,prov.length,JSON.stringify(lakes).length,Object.keys(A[0]),A.map(a=>a.c).filter((v,i,a)=>a.indexOf(v)===i));
