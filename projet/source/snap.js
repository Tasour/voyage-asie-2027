global.window=global;
const fs=require('fs');
global.window=global;global.localStorage={getItem(){return null}};
for(const f of ['d_common.js','d_my.js','d_th.js','d_kh.js','d_extra.js','d_final.js','d_post.js']){let s=fs.readFileSync(f,'utf8').replace(/^const M=.*$/m,"var M='MYR',T='THB',U='USD';");(0,eval)(s.replace(/\bconst\b/g,'var').replace(/^\(function\(\)\{/m,'(function(){'))}
const NE=JSON.parse(fs.readFileSync('ne.json'));
const key=(c)=>c[0]+','+c[1];const nodes=new Map(),adj=[];const ll=[];
function node(c){const k=key(c);let i=nodes.get(k);if(i===undefined){i=ll.length;nodes.set(k,i);ll.push(c);adj.push([])}return i}
const hav=(a,b)=>{const R=6371,t=Math.PI/180,dl=(b[1]-a[1])*t,dg=(b[0]-a[0])*t;const x=Math.sin(dl/2)**2+Math.cos(a[1]*t)*Math.cos(b[1]*t)*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
// ll stored as [lon,lat]
function addLine(l,mode){for(let i=1;i<l.length;i++){const a=node(l[i-1]),b=node(l[i]);if(a===b)continue;const d=hav(l[i-1],l[i]);adj[a].push([b,d,mode]);adj[b].push([a,d,mode])}}
NE.roads.forEach(r=>addLine(r[1],'r'));(function(){const T=JSON.parse(fs.readFileSync('../v01trace.json'));const l=[];let last=null;for(const c of T){const p=[+c[0].toFixed(3),+c[1].toFixed(3)];if(!last||hav(p,last)>0.4){l.push(p);last=p}}addLine(l,'r')})();NE.rail.forEach(l=>addLine(l,'t'));
// join nearby nodes (<2.5km) 
const cell=new Map();ll.forEach((c,i)=>{const k=Math.floor(c[0]/.03)+','+Math.floor(c[1]/.03);(cell.get(k)||cell.set(k,[]).get(k)).push(i)});
ll.forEach((c,i)=>{const cx=Math.floor(c[0]/.03),cy=Math.floor(c[1]/.03);for(let x=cx-1;x<=cx+1;x++)for(let y=cy-1;y<=cy+1;y++)for(const j of cell.get(x+','+y)||[]){if(j<=i)continue;const d=hav(c,ll[j]);if(d<2.5){adj[i].push([j,d+1,'j']);adj[j].push([i,d+1,'j'])}}});
function nearest(p,modes){let b=-1,bd=1e9;const cx=Math.floor(p[1]/.03),cy=Math.floor(p[0]/.03);for(let r=0;r<8&&b<0;r++){for(let x=cx-r;x<=cx+r;x++)for(let y=cy-r;y<=cy+r;y++){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r)continue;for(const j of cell.get(x+','+y)||[]){if(modes&&!adj[j].some(e=>modes.includes(e[2])))continue;const d=hav([p[1],p[0]],ll[j]);if(d<bd){bd=d;b=j}}}}return [b,bd]}
function dijk(s,t,modes){const dist=new Map([[s,0]]),prev=new Map(),pq=[[0,s]],done=new Set();while(pq.length){pq.sort((a,b)=>a[0]-b[0]);const [d,u]=pq.shift();if(done.has(u))continue;done.add(u);if(u===t)break;for(const [v,w,m] of adj[u]){if(m!=='j'&&modes&&!modes.includes(m))continue;const nd=d+w;if(nd<(dist.get(v)??1e18)){dist.set(v,nd);prev.set(v,u);pq.push([nd,v])}}}
 if(!done.has(t))return null;const path=[];let c=t;while(c!==undefined){path.push(ll[c]);c=prev.get(c)}return {d:dist.get(t),path:path.reverse().map(c=>[c[1],c[0]])}}
const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=hav([p[i-1][1],p[i-1][0]],[p[i][1],p[i][0]]);return s};
function dev(orig,path){let mx=0,sum=0;for(const w of orig){let m=1e9;for(const q of path){const d=hav([w[1],w[0]],[q[1],q[0]]);if(d<m)m=d}sum+=m;if(m>mx)mx=m}return [mx,sum/orig.length]}
const MODES={tr:['t'],bus:['r'],van:['r'],grab:['r'],tuk:['r']};
const out={};let ok=0,tot=0,fails=[];
function doDay(v){(v.legs||[]).forEach(l=>{const modes=MODES[l.m];if(!modes)return;const a=v.pts[l.a].ll,b=v.pts[l.b].ll;const orig=l.p&&l.p.length>1?l.p:[a,b];const olen=plen(orig);if(olen<8)return;tot++;
 const [s,ds]=nearest(a,modes),[t,dt]=nearest(b,modes);if(s<0||t<0||ds>7||dt>7||s===t){fails.push(v.n+' '+l.nm+' near '+ds.toFixed(0)+'/'+dt.toFixed(0));return}
 const r=dijk(s,t,modes);if(!r){fails.push(v.n+' '+l.nm+' nopath');return}
 const ratio=r.d/olen;const [mx,av]=dev(orig,r.path);
 if(ratio>1.3||ratio<.8||mx>14||av>7){fails.push(v.n+' '+l.nm+' ratio '+ratio.toFixed(2)+' dev '+mx.toFixed(0)+'/'+av.toFixed(0));return}
 const p=[a].concat(r.path.map(c=>[+c[0].toFixed(3),+c[1].toFixed(3)]),[b]);out[v.n+'|'+l.nm]=p;ok++})}
DAYS.forEach(d=>{doDay(d);(d.alts||[]).forEach(a=>doDay(Object.assign({},d,a)))});

fs.writeFileSync('snap.json',JSON.stringify(out));console.log('snapped',ok,'of',tot,JSON.stringify(out).length+' bytes');console.log(fails.join('\n'));
