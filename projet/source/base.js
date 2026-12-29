const fs=require('fs');const topo=require('topojson-client');const simp=require('topojson-simplify');const turf=require('@turf/turf');
let t=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
t=simp.presimplify(t);
const minw=simp.quantile(t,0.6); // keep 40% detail by weight
t=simp.simplify(t,minw*0.35);
const want={104:'MMR',116:'KHM',418:'LAO',458:'MYS',702:'SGP',704:'VNM',764:'THA',360:'IDN'};
const fc=topo.feature(t,t.objects.countries);
const bbox=[94.5,-1,110,21.5];
const out=[];const q=x=>Math.round(x*1000)/1000;
for(const f of fc.features){const c=want[+f.id];if(!c)continue;
  let polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
  const keep=[];
  for(const p of polys){const r=p[0];const inb=r.some(([x,y])=>x>bbox[0]&&x<bbox[2]&&y>bbox[1]&&y<bbox[3]);if(!inb)continue;
    // drop tiny islands
    const a=turf.area(turf.polygon([r]));if(a<4e6)continue;
    keep.push(p.map(ring=>ring.map(([x,y])=>[q(x),q(y)])));}
  if(keep.length)out.push({c,p:keep});}
let n=0;out.forEach(o=>o.p.forEach(p=>p.forEach(r=>n+=r.length)));console.log('pts',n);
fs.writeFileSync('base.json',JSON.stringify(out));console.log(fs.statSync('base.json').size);
// border Thailand-Cambodia
const th=out.find(o=>o.c==='THA'),kh=out.find(o=>o.c==='KHM');
const thMulti=turf.multiPolygon(th.p),khMulti=turf.multiPolygon(kh.p);
const thFC=turf.polygonToLine(thMulti);const thLines=[];turf.flattenEach(thFC.type==='FeatureCollection'?thFC:turf.featureCollection([thFC]),f=>thLines.push(f));
// vertices of KH outer rings close to TH boundary
const lines=[];let cur=[];
const khRings=kh.p.map(p=>p[0]);
for(const ring of khRings){cur=[];for(const pt of ring){
  let d=1e9;const P=turf.point(pt);for(const L of thLines){const dd=turf.pointToLineDistance(P,L,{units:'kilometers'});if(dd<d)d=dd;}
  if(d<2.5){cur.push(pt);}else{if(cur.length>3)lines.push(cur);cur=[];}}
  if(cur.length>3)lines.push(cur);}
console.log('border lines',lines.length,lines.map(l=>l.length));
fs.writeFileSync('border_th_kh.json',JSON.stringify(lines));
// buffer 50km and 20km of longest line(s)
const big=lines.filter(l=>l.length>5);
const mls=turf.multiLineString(big);
const b50=turf.simplify(turf.buffer(mls,50,{units:'kilometers',steps:6}),{tolerance:0.02});
const b20=turf.simplify(turf.buffer(mls,20,{units:'kilometers',steps:6}),{tolerance:0.02});
const rr=g=>JSON.parse(JSON.stringify(g,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v));
fs.writeFileSync('buf50.json',JSON.stringify(rr(b50.geometry)));fs.writeFileSync('buf20.json',JSON.stringify(rr(b20.geometry)));
console.log(fs.statSync('buf50.json').size,fs.statSync('buf20.json').size);
