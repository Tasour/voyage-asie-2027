const fs=require('fs');const turf=require('@turf/turf');
const D='/tmp/claude-0/-home-claude/42e28a76-bfd4-569b-bae3-3a0357fb9879/scratchpad/ne/';
const bb=[95,0.5,108.5,16.5];
const inb=(c)=>c[0]>=bb[0]&&c[0]<=bb[2]&&c[1]>=bb[1]&&c[1]<=bb[3];
const q=x=>Math.round(x*1000)/1000;
function lines(file,keep){const j=JSON.parse(fs.readFileSync(D+file));const o=[];for(const f of j.features){if(!f.geometry)continue;const gs=f.geometry.type==='LineString'?[f.geometry.coordinates]:f.geometry.type==='MultiLineString'?f.geometry.coordinates:[];for(const g of gs){if(!g.some(inb))continue;const r=keep?keep(f.properties):{};if(r===false)continue;o.push({p:f.properties,g:g.map(c=>[q(c[0]),q(c[1])])})}}return o}
const roads=lines('ne_10m_roads.geojson');console.log('roads',roads.length,roads[0]&&Object.keys(roads[0].p).join(','));
console.log([...new Set(roads.map(r=>r.p.type+'|'+r.p.level))].join(' ; '));
const rail=lines('ne_10m_railroads.geojson');console.log('rail',rail.length);
const riv=lines('ne_10m_rivers_lake_centerlines.geojson');console.log('riv',riv.length);
fs.writeFileSync(D+'roads.json',JSON.stringify(roads));fs.writeFileSync(D+'rail.json',JSON.stringify(rail));fs.writeFileSync(D+'riv.json',JSON.stringify(riv));
const pp=JSON.parse(fs.readFileSync(D+'ne_10m_populated_places_simple.geojson')).features.filter(f=>inb(f.geometry.coordinates)&&['Malaysia','Thailand','Cambodia'].includes(f.properties.adm0name)).map(f=>[q(f.geometry.coordinates[1]),q(f.geometry.coordinates[0]),f.properties.name,f.properties.scalerank,f.properties.pop_max]);console.log('places',pp.length);fs.writeFileSync(D+'places.json',JSON.stringify(pp));
const lk=JSON.parse(fs.readFileSync(D+'ne_10m_lakes.geojson')).features.filter(f=>f.geometry&&turf.bbox(f).some((v,i)=>true)&&(()=>{const b=turf.bbox(f);return b[0]<bb[2]&&b[2]>bb[0]&&b[1]<bb[3]&&b[3]>bb[1]})());console.log('lakes',lk.length);
const lks=lk.map(f=>{const s=turf.simplify(f,{tolerance:0.004,highQuality:false});return s.geometry});fs.writeFileSync(D+'lakes.json',JSON.stringify(lks));
const a1=JSON.parse(fs.readFileSync(D+'ne_10m_admin_1_states_provinces.geojson')).features.filter(f=>['Malaysia','Thailand','Cambodia'].includes(f.properties.admin));console.log('adm1',a1.length);
const out=a1.map(f=>({n:f.properties.name,c:f.properties.admin,g:turf.simplify(f,{tolerance:0.004}).geometry}));fs.writeFileSync(D+'adm1.json',JSON.stringify(out));
console.log(out.filter(x=>['Songkhla','Yala','Pattani','Narathiwat','Satun','Trat','Koh Kong','Phuket'].includes(x.n)).map(x=>x.n+':'+x.c));
