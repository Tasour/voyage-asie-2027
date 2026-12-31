(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var LS={get:function(k,d){try{var v=localStorage.getItem('vg27:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('vg27:'+k,JSON.stringify(v))}catch(e){}}};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var DOW=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],MON=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
var N=DAYS.length,TRIP0=new Date(2027,0,3);
try{if(window.LIB&&window.WPCONTENT_PARTS){var _okKeys=window.WPCONTENT_PARTS;window.LIB=window.LIB.filter(function(r){return !!_okKeys[wpContentKey(r[2],r[0],r[1])]})}}catch(e){}
var MODE={tr:['🚆','Train','#1d4ed8','8 6'],bus:['🚌','Bus','#15803d',null],van:['🚐','Minivan','#16a34a','2 0'],ferry:['⛴️','Ferry','#0e7490','2 7'],boat:['🛶','Bateau','#0891b2','2 7'],fl:['✈️','Vol','#7c3aed','10 7'],tuk:['🛺','Tuk-tuk / taxi','#ea580c',null],grab:['🚕','Grab / taxi','#ea580c',null],walk:['🚶','À pied','#6b7280','2 6'],bike:['🚲','Vélo','#0d9488','6 5'],jeep:['🚙','4x4','#b45309',null]};
var KIND={s:['🛏️','#334155'],v:['📸','#c2410c'],f:['🍜','#b45309'],n:['🌿','#15803d'],a:['✈️','#6d28d9'],x:['🚉','#1d4ed8'],b:['🛂','#b91c1c'],p:['⛴️','#0e7490']};
var CC={MY:'Malaisie',TH:'Thaïlande',KH:'Cambodge'};
function ccOf(d){var c=d.cc.split('>');return c[c.length-1]}
function ccFirst(d){return d.cc.split('>')[0]}
/* ---------- état ---------- */
var S={day:LS.get('day',-2),tab:LS.get('tab','day'),cur:LS.get('cur','AUD'),w:LS.get('w',1),detail:false};
var NAV={ready:false,pop:false};
function panelState(){var p=$('#panel');return p.classList.contains('peek')?'peek':p.classList.contains('full')?'full':'half'}
function navHash(){return S.day>=0?'#j'+(S.day+1)+'/'+S.tab:'#/'+S.tab}
function navPush(extra){if(!NAV.ready)return;try{var st=Object.assign({day:S.day,tab:S.tab,panel:panelState(),wp:null},extra||{});history.pushState(st,'',navHash())}catch(e){}}
function navReplace(){if(!NAV.ready)return;try{history.replaceState({day:S.day,tab:S.tab,panel:panelState(),wp:null},'',navHash())}catch(e){}}
function haptic(){try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}
function gotoDay(d,tab){tab=tab||'day';haptic();setTab(tab,true);selDay(d,false,true);if(NAV.ready)navPush()}
var RT=LS.get('rates',null);if(RT){for(var k in RT)RATES[k]=RT[k]}
/* ---------- argent ---------- */
var SYM={USD:'US$',AUD:'A$',MYR:'RM',THB:'฿'};
function usd(c){return c[0]*(RATES[c[1]]||1)}
function inCur(u){return u/RATES[S.cur]}
function nf(x){return Math.round(x).toLocaleString('fr-FR')}
function nf2(x){return (+x).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})}
function fmtU(u){return nf(inCur(u))+' '+SYM[S.cur]}
function mon(c){if(!c)return '';if(c[0]===0)return 'gratuit';var o=nf(c[0])+' '+SYM[c[1]];return c[1]===S.cur?o:o+' <span class="m">(≈ '+fmtU(usd(c))+')</span>'}
function copyBtn(t){return '<button type="button" class="cp" data-copy="'+esc(t).replace(/"/g,'&quot;')+'" aria-label="Copier">📋</button>'}
function doCopy(t){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(function(){toast('Copié : '+t)},function(){toast('Copie impossible.')});return}var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Copié : '+t)}catch(e){toast('Copie impossible.')}a.remove()}
/* ---------- dates / jours ---------- */
function dateOf(i){var p=DAYS[i].d.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function dl(i){var d=dateOf(i);return DOW[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]}
function todayIdx(){var n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((n-TRIP0)/864e5)}
function V(i){var d=DAYS[i];if(!d.alts)return d;var sel=LS.get('var'+i,d.var);if(sel===d.var)return d;var a=d.alts.filter(function(x){return x.id===sel})[0];return a?Object.assign({},d,a):d}
function vlist(i){var d=DAYS[i];return d.alts?[{id:d.var,vlab:d.vlab,risk:d.risk}].concat(d.alts):[]}
function dayCost(i){var v=V(i),t=0,a=0,s=0,f=0;v.legs.forEach(function(l){if(l.c)t+=usd(l.c)});v.pts.forEach(function(p){if(p.c&&p.k!=='f')a+=usd(p.c)});if(v.sleep&&v.sleep.c)s=usd(v.sleep.c);if(v.food)f=usd(v.food);return{t:t,a:a,s:s,f:f,tot:t+a+s+f}}
/* ---------- géo ---------- */
function hav(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2);var h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 12742*Math.asin(Math.sqrt(h))}
var BL=BORDER[0];
function kmBorder(lat,lon){var k=Math.cos(lat*Math.PI/180)*111.32,px=lon*k,py=lat*110.57,best=1e9;for(var i=0;i<BL.length-1;i++){var ax=BL[i][0]*k,ay=BL[i][1]*110.57,bx=BL[i+1][0]*k,by=BL[i+1][1]*110.57,dx=bx-ax,dy=by-ay,t=((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1);t=Math.max(0,Math.min(1,t));var d=Math.hypot(px-ax-t*dx,py-ay-t*dy);if(d<best)best=d}return best}
function pathKm(p){var s=0;for(var i=1;i<p.length;i++)s+=hav(p[i-1][0],p[i-1][1],p[i][0],p[i][1]);return s}
function arc(a,b,n){n=n||32;var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],cx=mx-dy*.18,cy=my+dx*.18,o=[];for(var j=0;j<=n;j++){var t=j/n,u=1-t;o.push([u*u*a[0]+2*u*t*cx+t*t*b[0],u*u*a[1]+2*u*t*cy+t*t*b[1]])}return o}
function ptLL(v,x){return typeof x==='number'?v.pts[x].ll:x}
function legRoute(v,l){var i=(v.n||0)-1,j=v.legs.indexOf(l);return (window.LEGROUTES&&window.LEGROUTES[i+'|'+j])||null}
function legPath(v,l){var ex=legRoute(v,l);if(ex&&ex.geom&&ex.geom.length>1)return ex.geom;var a=ptLL(v,l.a),b=ptLL(v,l.b);if(l.m==='fl'){var p=l.p||[a,b];return arc(p[0],p[p.length-1])}var sp=SNAP[v.n+'|'+l.nm];if(sp&&OP&&OP.snap!==false)return sp;return l.p&&l.p.length>1?l.p:[a,b]}
/* ---------- carte ---------- */
var map=L.map('map',{zoomControl:false,preferCanvas:true,minZoom:4,maxZoom:18,zoomSnap:.5,worldCopyJump:false});
map.setView([8,102],5);
map.attributionControl.setPrefix('');
map.createPane('base').style.zIndex=150;map.createPane('tiles').style.zIndex=200;map.createPane('ne').style.zIndex=180;map.createPane('ov').style.zIndex=250;map.createPane('lib').style.zIndex=350;
var dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
var PAL={MYS:['#e6efd6','#2b3b2a'],THA:['#f3ead2','#3a3626'],KHM:['#e7e0f1','#33304a'],_:['#ecebe6','#262a30']};
var baseR=L.canvas({pane:'base'}),baseLayer=L.layerGroup().addTo(map);
function drawBase(){baseLayer.clearLayers();BASE.forEach(function(o){var col=(PAL[o.c]||PAL._)[dark?1:0];o.p.forEach(function(poly){L.polygon(poly.map(function(r){return r.map(function(c){return[c[1],c[0]]})}),{renderer:baseR,fillColor:col,fillOpacity:1,color:dark?'#59657a':'#8c9aa6',weight:.9,interactive:false}).addTo(baseLayer)})})}
drawBase();
var lbl=L.layerGroup().addTo(map);
[['Malaisie',[4.2,102.2]],['Thaïlande',[15.6,101.2]],['Cambodge',[12.8,104.7]],['Laos',[18.5,103.8]],['Vietnam',[14,108]]].forEach(function(a){L.marker(a[1],{interactive:false,icon:L.divIcon({className:'',html:'<div class="ctl">'+a[0]+'</div>',iconSize:[0,0]})}).addTo(lbl)});
[['Golfe de Thaïlande',[10.0,101.5]],['Mer d’Andaman',[9.0,96.8]],['Détroit de Malacca',[3.9,99.9]]].forEach(function(a){L.marker(a[1],{interactive:false,icon:L.divIcon({className:'',html:'<div class="sea">'+a[0]+'</div>',iconSize:[0,0]})}).addTo(lbl)});
function zl(){if(map.getZoom()>8)map.removeLayer(lbl);else if(!map.hasLayer(lbl))lbl.addTo(map)}map.on('zoomend',zl);
/* tuiles OSM avec cache IndexedDB */
var dbp=new Promise(function(res){try{var r=indexedDB.open('vg27tiles',1);r.onupgradeneeded=function(){r.result.createObjectStore('t')};r.onsuccess=function(){res(r.result)};r.onerror=function(){res(null)}}catch(e){res(null)}});
function tget(k){return dbp.then(function(db){return db?new Promise(function(res){try{var q=db.transaction('t').objectStore('t').get(k);q.onsuccess=function(){res(q.result||null)};q.onerror=function(){res(null)}}catch(e){res(null)}}):null})}
function tput(k,b){dbp.then(function(db){if(db)try{db.transaction('t','readwrite').objectStore('t').put(b,k)}catch(e){}})}
function tcount(){return dbp.then(function(db){return db?new Promise(function(res){try{var q=db.transaction('t').objectStore('t').count();q.onsuccess=function(){res(q.result)};q.onerror=function(){res(0)}}catch(e){res(0)}}):0})}

/* ===== photos Wikipédia, écriture locale, guide GPS, marges, repli ===== */
var WKC={},GD={on:false,idx:0,w:null,pos:null,hd:null,m:null,ln:null},SCL=[];
function wkOf(p){if(p._wk!==undefined)return p._wk;var t=null;if(window.WK)for(var i=0;i<WK.length;i++)if(WK[i][0].test(p.nm)){t=WK[i][1];break}p._wk=t;return t}
function locOf(p){if(p._lc!==undefined)return p._lc;var r=null;if(window.LOCN)for(var i=0;i<LOCN.length;i++)if(LOCN[i][0].test(p.nm)){r={s:LOCN[i][1],l:LOCN[i][2]};break}p._lc=r;return r}
function allWk(){var o=[];DAYS.forEach(function(d,i){V(i).pts.forEach(function(p){var t=wkOf(p);if(t&&o.indexOf(t)<0)o.push(t)})});return o}
function wkFetch(ch){var u='https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=480&redirects=1&format=json&origin=*&titles='+encodeURIComponent(ch.join('|'));
 return fetch(u,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var q=j&&j.query;if(!q)throw 0;var nm={},rd={},by={};(q.normalized||[]).forEach(function(n){nm[n.from]=n.to});(q.redirects||[]).forEach(function(n){rd[n.from]=n.to});Object.keys(q.pages||{}).forEach(function(k){by[q.pages[k].title]=q.pages[k]});
  return Promise.all(ch.map(function(t){var n=nm[t]||t;n=rd[n]||n;var pg=by[n];if(!pg||!pg.thumbnail||!pg.thumbnail.source){WKC[t]=null;tput('wk:'+t,{miss:1,ts:Date.now()});return}
   return fetch(pg.thumbnail.source,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){var pu='https://en.wikipedia.org/wiki/'+encodeURIComponent(pg.title.replace(/ /g,'_'));WKC[t]={u:URL.createObjectURL(b),p:pu};tput('wk:'+t,{b:b,p:pu,ts:Date.now()})}).catch(function(){})}))}).catch(function(){})}
function wkLoad(ts){ts=ts.filter(function(t,i){return t&&ts.indexOf(t)===i&&!(t in WKC)});if(!ts.length)return Promise.resolve();
 return Promise.all(ts.map(function(t){return tget('wk:'+t).then(function(r){if(r&&r.b)WKC[t]={u:URL.createObjectURL(r.b),p:r.p};else if(r&&r.miss&&Date.now()-r.ts<6048e5)WKC[t]=null})})).then(function(){
  var need=ts.filter(function(t){return !(t in WKC)});if(!need.length||!navigator.onLine)return;var ch=[];for(var i=0;i<need.length;i+=20)ch.push(need.slice(i,i+20));
  return ch.reduce(function(pr,c){return pr.then(function(){return wkFetch(c)})},Promise.resolve())})}
function hydrate(root){var im=$$('img[data-wk]',root||document);if(!im.length)return;wkLoad(im.map(function(e){return e.dataset.wk})).then(function(){im.forEach(function(e){var c=WKC[e.dataset.wk];if(c&&c.u){e.src=c.u;var a=e.parentNode;a.href=c.p;a.hidden=false}})})}
function photoHtml(p){var t=wkOf(p);return t?'<a class="phl" hidden target="_blank" rel="noopener" href="#"><img data-wk="'+esc(t)+'" alt="Photo : '+esc(p.nm)+'" width="84" height="64"></a>':''}
function scBtn(nm,lc){SCL.push({nm:nm,s:lc.s,l:lc.l});return '<button class="lk" data-sc="'+(SCL.length-1)+'" aria-label="Montrer le nom en écriture locale">🈯 Montrer</button>'}
function hrLine(p){if(!p.hr&&!p.cw)return '';return '<div class="nt">'+(p.hr?'🕘 '+esc(p.hr):'')+(p.cw?'<br>👥 '+esc(p.cw):'')+(p.src?' <a href="'+esc(p.src)+'" target="_blank" rel="noopener">source ↗</a>':'')+'</div>'}
function locLine(p){var l=locOf(p);return l?'<div class="nt">🈯 <span class="ls" lang="'+l.l+'">'+esc(l.s)+'</span> '+scBtn(p.nm,l)+'</div>':''}
function showScript(nm,s,l){var o=$('#ov');if(!o){o=document.createElement('div');o.id='ov';o.setAttribute('role','dialog');o.setAttribute('aria-label','Texte à montrer');o.onclick=function(){o.style.display='none'};addEventListener('keydown',function(e){if(e.key==='Escape')o.style.display='none'});document.body.appendChild(o)}
 o.innerHTML='<div class="ovt" lang="'+esc(l)+'">'+esc(s)+'</div><div class="ovn">'+esc(nm)+'</div><div class="ovh">Touchez pour fermer</div>';o.style.display='flex'}
function geoLink(p){return 'geo:'+p.ll[0]+','+p.ll[1]+'?q='+p.ll[0]+','+p.ll[1]+'('+encodeURIComponent(p.nm)+')'}
function det(k,t,b,o){var s=LS.get('dt_'+k,null);if(s===null)s=!!o;return '<details class="dt" data-dt="'+k+'"'+(s?' open':'')+'><summary>'+t+'</summary>'+b+'</details>'}
function hospOf(s){if(!window.HOSP)return null;for(var i=0;i<HOSP.length;i++)if(HOSP[i].re.test(s))return HOSP[i];return null}
function sleepHtml(v){var s=v.sleep;if(!s||s.nm==='—')return '';var h='<div class="card" style="border-left:6px solid #334155"><b>🛏️ Détails de l’hébergement</b>'+(s.paid?' <span class="tag g">Payé</span>':' <span class="tag o">À régler</span>');
 if(s.addr)h+='<div class="m">'+esc(s.addr)+'</div>';
 if(s.paid)h+='<div class="m">Payé <b>'+nf2(s.tot)+' AUD</b> pour '+s.n+' nuit'+(s.n>1?'s':'')+'</div>';
 if(s.payst&&!s.paid)h+='<div class="m"><b>'+esc(s.payst)+'</b></div>';
 if(s.phone)h+='<div class="m">☎ '+esc(s.phone)+(s.email?' · '+esc(s.email):'')+'</div>';
 if(s.book)h+='<div class="m">🎫 Booking '+esc(s.book)+(s.pin?' · PIN '+esc(s.pin):'')+(s.reg?' · n° enreg. '+esc(s.reg):'')+copyBtn(s.book+(s.pin?' PIN '+s.pin:''))+'</div>';
 if(s.cancel)h+='<div class="m">Annulation : '+esc(s.cancel)+'</div>';
 if(s.deposit)h+='<div class="m">Dépôt : '+esc(s.deposit)+'</div>';
 if(s.wifi)h+='<div class="m">Wi-Fi : '+esc(s.wifi)+'</div>';
 if(s.ci)h+='<div class="m">Enregistrement : '+esc(s.ci)+' · départ : '+esc(s.co)+'</div>';
 if(s.note)h+='<div class="m">'+esc(s.note)+'</div>';
 if(s.ap)h+='<div class="m">📍 position approximative : confirmez l’adresse sur Booking.</div>';
 return h+'</div>'}
function margHtml(v){if(!v.marg)return '';return v.marg.map(function(m,j){var id='mg'+S.day+'_'+j;return '<div class="card" style="border-left:6px solid #d97706" role="group" aria-label="Marges de correspondance"><b>⏱ Marges · '+esc(m.lab)+'</b><table class="mt">'+m.rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td><b>'+esc(r[1])+'</b></td></tr>'}).join('')+'</table><label class="m">Si j’ai du retard : <input type="range" min="0" max="'+Math.max(120,m.buf*2)+'" step="5" value="0" data-mg="'+m.buf+'" data-mgo="'+id+'" aria-label="Retard en minutes"> <b id="'+id+'v">0</b> min</label><div class="mr" id="'+id+'" aria-live="polite">Marge restante : <b>'+m.buf+' min</b> ✅</div><div class="m">'+esc(m.note||'')+'</div></div>'}).join('')}
function mgUpd(e){var b=+e.dataset.mg,d=+e.value,r=b-d,o=$('#'+e.dataset.mgo);$('#'+e.dataset.mgo+'v').textContent=d;o.innerHTML=r>=b*.5?'Marge restante : <b>'+r+' min</b> ✅':r>0?'Marge restante : <b class="o">'+r+' min</b> ⚠ serré : partez maintenant':'<b class="r">Marge épuisée ('+r+' min) : activer le plan B</b>'}
function brg(a,b,c,d){var r=Math.PI/180,y=Math.sin((d-b)*r)*Math.cos(c*r),x=Math.cos(a*r)*Math.sin(c*r)-Math.sin(a*r)*Math.cos(c*r)*Math.cos((d-b)*r);return (Math.atan2(y,x)/r+360)%360}
function fmtD(km){return km<1?(Math.round(km*100)*10)+' m':km.toFixed(km<10?1:0)+' km'}
var CARD8=['N','NE','E','SE','S','SO','O','NO'];
function nextK(v){if(todayIdx()===S.day){var n=new Date(),cur=n.getHours()*60+n.getMinutes();for(var k=0;k<v.pts.length;k++){var t=tmin(v.pts[k].t);if(t!==null&&t>cur)return k}}return 0}
function guideCard(v){var k=GD.on?GD.idx:nextK(v),o=v.pts.map(function(p,j){return '<option value="'+j+'"'+(j===k?' selected':'')+'>'+(j+1)+'. '+esc(p.nm)+'</option>'}).join('');
 return det('gd','🧭 Guide GPS vers une étape','<div class="card" id="gd"><label class="m">Destination <select id="gdt" aria-label="Destination">'+o+'</select></label> <button class="bt s" id="gdb">'+(GD.on?'Arrêter':'Démarrer')+'</button><div id="gdv" class="m">Distance et direction à vol d’oiseau, sans réseau. Pas de guidage rue par rue hors-ligne : utilisez « Itinéraire ↗ » quand il y a du réseau.</div></div>',GD.on)}
function updGuide(){if(!GD.on)return;var el=$('#gdv');if(!el||!GD.pos)return;var v=V(S.day),p=v.pts[GD.idx];if(!p)return;var d=hav(GD.pos[0],GD.pos[1],p.ll[0],p.ll[1]),b=brg(GD.pos[0],GD.pos[1],p.ll[0],p.ll[1]),rot=GD.hd==null?b:b-GD.hd;
 el.innerHTML='<div style="display:flex;align-items:center;gap:12px"><div id="gar" style="font-size:2.2rem;transform:rotate('+Math.round(rot)+'deg);width:48px;text-align:center" aria-hidden="true">⬆</div><div><b>'+fmtD(d)+'</b> vers <b>'+esc(p.nm)+'</b><br>cap '+Math.round(b)+'° ('+CARD8[Math.round(b/45)%8]+')'+(GD.hd==null?' · flèche : nord en haut (boussole indisponible)':' · flèche selon la boussole')+'</div></div>';
 if(GD.ln)GD.ln.setLatLngs([GD.pos,p.ll])}
function onOri(e){var h=null;if(typeof e.webkitCompassHeading==='number')h=e.webkitCompassHeading;else if(e.absolute&&typeof e.alpha==='number')h=(360-e.alpha)%360;if(h!==null){GD.hd=h;updGuide()}}
function guideStop(){if(GD.w!=null&&navigator.geolocation)navigator.geolocation.clearWatch(GD.w);GD.w=null;GD.on=false;GD.pos=null;if(GD.m){map.removeLayer(GD.m);GD.m=null}if(GD.ln){map.removeLayer(GD.ln);GD.ln=null}removeEventListener('deviceorientationabsolute',onOri,true);removeEventListener('deviceorientation',onOri,true)}
function guideStart(idx){if(!navigator.geolocation){toast('Géolocalisation indisponible');return}GD.on=true;GD.idx=idx;var el=$('#gdv');if(el)el.textContent='Recherche de la position…';
 if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(function(s){if(s==='granted')addEventListener('deviceorientation',onOri,true)}).catch(function(){})}else{addEventListener('deviceorientationabsolute',onOri,true);addEventListener('deviceorientation',onOri,true)}
 GD.w=navigator.geolocation.watchPosition(function(q){GD.pos=[q.coords.latitude,q.coords.longitude];var p=V(S.day).pts[GD.idx];if(!GD.m){GD.m=L.circleMarker(GD.pos,{radius:7,color:'#fff',weight:3,fillColor:'#2563eb',fillOpacity:1}).addTo(map);GD.ln=L.polyline([GD.pos,p.ll],{color:'#2563eb',weight:3,dashArray:'4 6'}).addTo(map)}else GD.m.setLatLng(GD.pos);updGuide()},function(){toast('Position refusée ou indisponible');guideStop();var b=$('#gdb');if(b)b.textContent='Démarrer'},{enableHighAccuracy:true,maximumAge:5000})}
function updNx(){var el=$('#nx');if(!el)return;var t=todayIdx();if(t<0||t>=N){el.hidden=true;return}var v=V(t),n=new Date(),cur=n.getHours()*60+n.getMinutes(),nx=null;v.pts.forEach(function(p,k){var m=tmin(p.t);if(m!==null&&m>cur&&!nx)nx=[p,k,m]});if(!nx){el.hidden=true;return}
 var dm=nx[2]-cur;el.hidden=false;el.innerHTML='⏭ <b>'+esc(nx[0].t)+'</b> '+esc(nx[0].nm)+' · dans '+Math.floor(dm/60)+' h '+('0'+(dm%60)).slice(-2);el.onclick=function(){gotoDay(t,'day');if(innerWidth<900)setPanel('peek',true);map.setView(nx[0].ll,15)}}
setInterval(updNx,30000);
function tabLoc(){var h='<h3>🏥 Santé : hôpital et pharmacie par ville</h3><div class="m">Pages lues le 17 déc. 2026 par un agent de recherche ; confiance indiquée. Reconfirmez les numéros avant le départ. Aucun nom d’hôpital en écriture locale n’a été trouvé.</div>';
 HOSP.forEach(function(c){h+='<div class="card"><b>'+esc(c.city)+'</b> <span class="m">(confiance '+esc(c.cf)+')</span><div>🏥 '+esc(c.h)+(c.h24?' · 24 h/24':'')+'</div><div class="m">'+esc(c.a)+'</div>'+(c.t?'<div>📞 '+esc(c.t)+'</div>':'<div class="m">Téléphone non trouvé</div>')+'<div class="m">💊 '+esc(c.ph)+'</div><div class="m"><a href="'+esc(c.s)+'" target="_blank" rel="noopener">source ↗</a></div></div>'});
 h+='<h3>🧰 Pratique par pays</h3><div class="m">Chaque ligne porte sa source ; « confiance moyenne » = blog ou site commercial.</div>';
 PRA2.forEach(function(c){h+='<h4>'+esc(c.cc)+'</h4>'+c.rows.map(function(r){return '<div class="card"><b>'+esc(r[0])+'</b><br>'+esc(r[1])+(r[2]?' <a href="'+esc(r[2])+'" target="_blank" rel="noopener">source ↗</a>':'')+'</div>'}).join('')});
 h+='<h3>🈯 Noms à montrer à un chauffeur</h3><div class="m">Écritures lues sur Wikipédia/Wikiwand ; touchez « Montrer » pour afficher en grand. Vérifiez à l’écran avec le chauffeur.</div>';var seen={};
 DAYS.forEach(function(d,i){V(i).pts.forEach(function(p){var l=locOf(p);if(l&&!seen[l.s]){seen[l.s]=1;h+='<div class="card"><b>'+esc(p.nm)+'</b> · J'+(i+1)+'<br><span class="ls" lang="'+l.l+'">'+esc(l.s)+'</span> '+scBtn(p.nm,l)+'</div>'}})});
 h+='<h3>🗣 Phrases avec écriture</h3><div class="m">D’après omniglot.com (confiance moyenne) ; à faire relire par un locuteur. Le malais n’a pas d’écriture différente (latin).</div><table><tr><th>Français</th><th>Prononciation</th><th>Écrit</th></tr>'+PHR.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+(r[2]?'<span class="ls" lang="'+r[3]+'">'+esc(r[2])+'</span> '+scBtn(r[0],{s:r[2],l:r[3]}):'—')+'</td></tr>'}).join('')+'</table>';
 return h}
map.on('popupopen',function(e){var el=e.popup.getElement();if(el)hydrate(el)});
addEventListener('beforeprint',function(){$$('details').forEach(function(d){d._o=d.open;d.open=true})});addEventListener('afterprint',function(){$$('details').forEach(function(d){if(d._o!==undefined)d.open=d._o})});
function turl(){return 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'}var URLT=turl().replace('{s}','a');
var BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
var TL=L.TileLayer.extend({createTile:function(c,done){var img=document.createElement('img'),key=(this.options.tag||'')+c.z+'/'+c.x+'/'+c.y,url=this.getTileUrl(c);img.alt='';img.src=BLANK;
 function fin(){done(null,img)}
 function bad(){img.style.visibility='hidden';img.onload=img.onerror=null;img.src=BLANK;fin()}
 function show(b){var u=URL.createObjectURL(b);img.onload=function(){URL.revokeObjectURL(u);fin()};img.onerror=function(){URL.revokeObjectURL(u);bad()};img.src=u}
 function direct(){img.onload=fin;img.onerror=bad;img.src=url}
 function tryFetch(n){var u=url;if(n){var sub='abc'[(n-1)%3];u=url.replace(/:\/\/[abc]\.tile\.openstreetmap\.fr/,'://'+sub+'.tile.openstreetmap.fr')}fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){tput(key,b);show(b)}).catch(function(){if(n<2)setTimeout(function(){tryFetch(n+1)},350);else bad()})}
 tget(key).then(function(b){if(b)return show(b);if(!navigator.onLine)return bad();tryFetch(0)}).catch(bad);
 return img}});
var osm=new TL(turl(),{subdomains:'abc',tag:'f',maxZoom:18,attribution:'© OpenStreetMap contributors · tuiles OSM France',pane:'tiles',className:'osmt'});
osm.options.zIndex=5;
function prefetch(){var z=Math.min(16,Math.round(map.getZoom())+1),b=map.getBounds(),min=map.project(b.getNorthWest(),z).divideBy(256).floor(),max=map.project(b.getSouthEast(),z).divideBy(256).floor(),ts=[];for(var x=min.x;x<=max.x;x++)for(var y=min.y;y<=max.y;y++)ts.push([z,x,y]);
 if(ts.length>140){toast('Zone trop grande ('+ts.length+' tuiles) : zoomez davantage (max 140).');return}
 if(!navigator.onLine){toast('Hors-ligne : impossible de télécharger.');return}
 var done=0;toast('Mise en cache de '+ts.length+' tuiles…');
 (function next(){var t=ts.shift();if(!t){toast('Zone mise en cache ('+done+' tuiles).');refreshCache();return}var key=osm.options.tag+t.join('/');tget(key).then(function(h){if(h){done++;return next()}fetch(URLT.replace('{z}',t[0]).replace('{x}',t[1]).replace('{y}',t[2])).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){tput(key,b);done++;setTimeout(next,120)}).catch(function(){setTimeout(next,120)})})})()}
function prepTrip(){if(!navigator.onLine){toast('Hors-ligne : impossible de télécharger.');return}var seen={},ts=[];DAYS.forEach(function(d,i){var v=V(i);if(!v.sleep||!v.sleep.ll)return;var k=v.sleep.ll.join(',');if(seen[k])return;seen[k]=1;[11,13].forEach(function(z){var c=map.project(L.latLng(v.sleep.ll[0],v.sleep.ll[1]),z).divideBy(256).floor();for(var x=-1;x<=1;x++)for(var y=-1;y<=1;y++)ts.push([z,c.x+x,c.y+y])})});
 var n=ts.length,done=0,fail=0;toast('Préparation : '+n+' tuiles (centre de chaque étape, zooms 11 et 13)…');
 (function next(){var t=ts.shift();if(!t){var wt=allWk();toast('Tuiles : '+done+' ok, '+fail+' échecs. Photos en cours…');wkLoad(wt).then(function(){var ok=wt.filter(function(x){return WKC[x]}).length;toast('Préparation terminée : '+done+' tuiles, '+fail+' échecs ; photos '+ok+'/'+wt.length+'.');refreshCache()});return}var key=osm.options.tag+t.join('/');tget(key).then(function(h){if(h){done++;return next()}fetch(URLT.replace('{z}',t[0]).replace('{x}',t[1]).replace('{y}',t[2]).replace('{s}','abc'[t[1]%3])).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){tput(key,b);done++;setTimeout(next,150)}).catch(function(){fail++;setTimeout(next,150)})})})()}
/* bibliothèque */
var libR=L.canvas({pane:'lib',padding:.3}),libG=L.layerGroup().addTo(map),LIBM={A:[],B:[],C:[]};
var TC={A:['#e5342b',7],B:['#f08c00',5],C:['#7a8aa0',3.2]};
LIB.forEach(function(r){var m=L.circleMarker([r[0],r[1]],{renderer:libR,radius:TC[r[3]][1],color:'#fff',weight:1,fillColor:TC[r[3]][0],fillOpacity:.92});m._r=r;m.on('click',(function(rr){return function(){openWaypoint(wpFromLib(rr))}})(r));LIBM[r[3]].push(m)});
var OP=Object.assign({roads:true,rail:true,riv:true,prov:true,plc:true,snap:true},LS.get('layers',{osm:true,A:true,B:true,C:false,near:true,ov:true,ds:true,lab:true,trace:true}));
function saveOP(){LS.set('layers',OP)}
var curPts=[];
function refreshLib(){libG.clearLayers();['A','B','C'].forEach(function(t){if(!OP[t])return;LIBM[t].forEach(function(m){if(OP.near&&S.day>=0){var ok=curPts.some(function(p){return hav(p[0],p[1],m._r[0],m._r[1])<14});if(!ok)return}libG.addLayer(m)})})}

/* Natural Earth : routes, rails, rivières, lacs, provinces, villes (domaine public) */
var neR=L.canvas({pane:'ne',padding:.3}),neG={roads:L.layerGroup(),rail:L.layerGroup(),riv:L.layerGroup(),prov:L.layerGroup()},plcG=L.layerGroup();
function swap(c){return[c[1],c[0]]}
(function(){var col=function(l,d){return dark?d:l};
 NE.lakes.forEach(function(g){var rs=g.type==='Polygon'?[g.coordinates]:g.coordinates;rs.forEach(function(p){L.polygon(p.map(function(r){return r.map(swap)}),{renderer:neR,stroke:false,fillColor:col('#b9d7ea','#24455a'),fillOpacity:.9,interactive:false}).addTo(neG.riv)})});
 NE.riv.forEach(function(l){L.polyline(l.map(swap),{renderer:neR,color:col('#8fbbd6','#2f5f7c'),weight:1.2,interactive:false}).addTo(neG.riv)});
 NE.roads.forEach(function(r){L.polyline(r[1].map(swap),{renderer:neR,color:r[0]?col('#d9a441','#9a7b32'):col('#c4bfb3','#5a5d63'),weight:r[0]?1.8:1,interactive:false}).addTo(neG.roads)});
 NE.rail.forEach(function(l){L.polyline(l.map(swap),{renderer:neR,color:col('#6b7280','#9aa3b2'),weight:1.3,dashArray:'5 3',interactive:false}).addTo(neG.rail)});
 var ADV={Yala:['#dc2626',.2,'Yala : Australie « Reconsidérer », France et Royaume-Uni : déconseillé'],Pattani:['#dc2626',.2,'Pattani : Australie « Reconsidérer », France et Royaume-Uni : déconseillé'],Narathiwat:['#dc2626',.2,'Narathiwat : Australie « Reconsidérer », France et Royaume-Uni : déconseillé'],Songkhla:['#f08c00',.14,'Songkhla (Hat Yai, Sadao, Padang Besar) : France déconseille toute la province ; Royaume-Uni : districts Chana, Thepha, Na Thawi, Saba Yoi et ligne Hat Yai–Padang Besar ; Australie : non listée'],Satun:['#eab308',.12,'Satun : France « déconseillé sauf raison impérative » ; attaque le 10-11 nov. 2026'],Phatthalung:['#eab308',.12,'Phatthalung : France « déconseillé sauf raison impérative »']};
 NE.prov.forEach(function(o){var ad=ADV[o.n],st=ad?{renderer:neR,color:ad[0],weight:1.6,fillColor:ad[0],fillOpacity:ad[1],interactive:true}:{renderer:neR,color:col('#b7b3a6','#4a4f58'),weight:.6,dashArray:'2 3',fill:false,interactive:false};
  o.p.forEach(function(p){var pg=L.polygon(p.map(function(r){return r.map(swap)}),st);if(ad)pg.bindTooltip(ad[2],{sticky:true});pg.addTo(neG.prov)})});
})();
var PLCM=NE.places.map(function(p){var m=L.marker([p[0],p[1]],{pane:'ov',interactive:false,keyboard:false,icon:L.divIcon({className:'',iconSize:[0,0],html:'<span class="plc">'+esc(p[2])+'</span>'})});m._pop=p[4];m._ll=[p[0],p[1]];return m});
function declutter(){var els=Array.prototype.slice.call(document.querySelectorAll('.cty'));els.forEach(function(e){e.style.marginTop='0px'});var placed=[];els.forEach(function(e){var dy=0,tries=0;function box(){var r=e.getBoundingClientRect();return[r.left,r.top+dy,r.right,r.bottom+dy]}var b=box();while(tries<6&&placed.some(function(p){return !(b[2]<p[0]||b[0]>p[2]||b[3]<p[1]||b[1]>p[3])})){dy+=(tries%2?-1:1)*(Math.floor(tries/2)+1)*20;b=box();tries++}e.style.marginTop=dy+'px';placed.push(b)})}
map.on('zoomend moveend layeradd',function(){clearTimeout(declutter._t);declutter._t=setTimeout(function(){declutter();declutterLbl()},60)});
function updPlaces(){plcG.clearLayers();if(!OP.plc)return;var z=map.getZoom(),min=z<6?800000:z<7?300000:z<8?120000:z<9?40000:0,boxes=[],list=PLCM.filter(function(m){return m._pop>=min}).sort(function(a,b){return b._pop-a._pop});
 list.forEach(function(m){var pt=map.latLngToContainerPoint(m._ll),bx=[pt.x-30,pt.y-8,pt.x+30,pt.y+8];if(boxes.some(function(b){return !(bx[2]<b[0]||bx[0]>b[2]||bx[3]<b[1]||bx[1]>b[3])}))return;boxes.push(bx);plcG.addLayer(m)})}
map.on('zoomend moveend',function(){updPlaces();setTimeout(declutterLbl,60)});
/* overlays frontière / risque */
var ovG=L.layerGroup();
(function(){var s=function(c,f,d){return{pane:'ov',color:c,weight:1.5,fillColor:c,fillOpacity:f,dashArray:d,interactive:false}};
 function poly(g,st){return L.polygon(g.coordinates.map(function(r){return r.map(function(c){return[c[1],c[0]]})}),st)}
 poly(BUF50,s('#f59e0b',.1,'6 5')).addTo(ovG);poly(BUF20,s('#dc2626',.16,'4 4')).addTo(ovG);
 L.polyline(BL.map(function(c){return[c[1],c[0]]}),{pane:'ov',color:'#b91c1c',weight:2.5}).addTo(ovG);
  L.marker([13.35,102.35],{interactive:false,icon:L.divIcon({className:'',html:'<div class="sea" style="color:#b91c1c">Frontière TH–KH fermée · bandes 20 / 50 km</div>',iconSize:[0,0]})}).addTo(ovG);
 L.marker([6.1,101.55],{interactive:false,icon:L.divIcon({className:'',html:'<div class="sea" style="color:#b91c1c">Sud profond</div>',iconSize:[0,0]})}).addTo(ovG);
 var cor=DAYS[8].legs[2].p;L.polyline(cor,{pane:'ov',color:'#f59e0b',weight:14,opacity:.28,lineCap:'round',interactive:false}).addTo(ovG)})();
function applyLayers(){
 if(OP.osm){if(!map.hasLayer(osm))osm.addTo(map)}else map.removeLayer(osm);
 var showOv=OP.ov&&S.day!==0&&!(S.day>=0&&V(S.day).focus&&!S.dayRoute);if(showOv){if(!map.hasLayer(ovG))ovG.addTo(map)}else map.removeLayer(ovG);
 ['roads','rail','riv','prov'].forEach(function(k){if(OP[k]){if(!map.hasLayer(neG[k]))neG[k].addTo(map)}else map.removeLayer(neG[k])});
 if(!map.hasLayer(plcG))plcG.addTo(map);updPlaces();
 refreshLib();dayLayer.eachLayer(function(l){});}

/* ===== Fiche waypoint unifiée ===== */
var WPCAT={patrimoine:'Patrimoine',musee:'Musée',temple:'Temple',nature:'Nature',memoire:'Mémoire',site_archeo:'Site archéologique',plage:'Plage',eau:'Eau',ville:'Ville',marche:'Marché'};
var WPM={},WPURLS=[],WPCUR=null,WPTK=0;
function wpNorm(v){return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function wpContentKey(name,lat,lon){return wpNorm(name).slice(0,70)+'|'+(lat!=null?(+lat).toFixed(3)+','+(+lon).toFixed(3):'nogeo')}
function wpContentFor(name,lat,lon){var parts=window.WPCONTENT_PARTS||{},k=wpContentKey(name,lat,lon);if(parts[k])return parts[k];var all=window.WPCONTENT||{};return all[name]||null}
function wpLibInfo(lat,lon){var k=(+lat).toFixed(4)+','+(+lon).toFixed(4);return (window.LIBINFO&&window.LIBINFO[k])||{}}
function wpFindLib(name){var n=wpNorm(name);if(!n||typeof LIB==='undefined')return null;var best=null,bs=0;for(var i=0;i<LIB.length;i++){var r=LIB[i],rn=wpNorm(r[2]);if(!rn)continue;if(rn===n)return r;var sc=0;if(rn.indexOf(n)>=0||n.indexOf(rn)>=0)sc=1;if(sc&&(sc>bs||(sc===bs&&rn.length<wpNorm(best[2]).length))){best=r;bs=sc}}return best}
function wpFindEnvie(name){var n=wpNorm(name);if(!n)return null;var out=null,bl=1e9;ENV.forEach(function(e){var en=wpNorm(e.n);if(en===n){out=e;bl=0}else if(en.indexOf(n)>=0||n.indexOf(en)>=0){var l=Math.abs(en.length-n.length);if(l<bl){out=e;bl=l}}});return out}
function wpUniq(a){var o=[];a.forEach(function(x){if(x&&o.indexOf(x)<0)o.push(x)});return o}
function wpFromStep(v,p,k,i){var e=wpFindEnvie(p.n),tips=[],mc=wpContentFor(p.nm,p.ll[0],p.ll[1]);if(p.n)tips.push(p.n);if(p.cw)tips.push(p.cw);if(e&&e.x)tips.push(e.x);var toks=wpNorm(p.nm).split(' ').filter(function(t){return t.length>3});(v.tips||[]).forEach(function(t){var nt=wpNorm(t);if(toks.some(function(x){return nt.indexOf(x)>=0})&&tips.indexOf(t)<0)tips.push(t)});if(mc){if(mc.d)tips.unshift(mc.d);if(mc.t)tips=mc.t.concat(tips)}return {kind:'step',kindLabel:'Étape '+(k+1),name:p.nm,cat:'',lat:p.ll[0],lon:p.ll[1],day:i+1,time:p.t||'',desc:(mc&&mc.x)||p.d||'',hours:p.hr||(mc&&mc.h)||'',dress:p.cw||'',price:p.c&&p.c[0]?nf(p.c[0])+' '+SYM[p.c[1]]+' pour 2':'',source:p.src||'Programme','tips':wpUniq(tips).slice(0,5),site:p.src||'',wiki:'',reserved:p.rv?true:false,extra:p.n||'',access:(mc&&(mc.a||mc.acces))||'',anecdote:(mc&&(mc.an||mc.anecdote))||'',practical:(mc&&(mc.p||mc.pratique))||'',sources:(mc&&mc.sources)||[],quality:true}}
function wpFromLib(r,extra){var info=wpLibInfo(r[0],r[1]),e=wpFindEnvie(r[2]),mc=wpContentFor(r[2],r[0],r[1]),tips=[];if(e&&e.x)tips.push(e.x);if(mc&&mc.t)tips=tips.concat(mc.t);if(info.h)tips.push('Horaires indicatifs : '+info.h);var o={kind:'lib',tier:r[3],name:r[2],cat:info.k||WPCAT[r[4]]||r[4]||'Lieu',lat:r[0],lon:r[1],desc:info.d||(mc&&mc.x)||'',hours:info.h||'',site:info.u||'',wiki:info.p||'',license:info.l||'',source:info.s||(mc?'Wikipédia (CC BY-SA)':'Bibliothèque'),'tips':tips,access:(mc&&(mc.a||mc.acces))||'',anecdote:(mc&&(mc.an||mc.anecdote))||'',practical:(mc&&(mc.p||mc.pratique))||'',sources:(mc&&mc.sources)||[]};if(extra)for(var k in extra)if(extra[k]!==undefined)o[k]=extra[k];return o}
function wpFromDetour(x,i,sk){var b=wpFromLib([x.lat,x.lon,x.n,x.t,x.c||'']);b.kind='detour';b.kindLabel='Détour '+(x.ord?('n° '+x.ord):'bibliothèque');b.tier=x.t;b.day=i+1;b.desc=x.d||b.desc;b.hours=x.h||b.hours;b.site=x.u||b.site;b.wiki=x.p||b.wiki;b.ord=x.ord||0;b.leg_dur=x.leg_dur||0;b.leg_dist=x.leg_dist||0;b.step=sk;b.tips=wpUniq(b.tips);if(x.ord)b.tips.unshift('Détour n° '+x.ord+' depuis l’étape '+(sk+1)+' : meilleur ordre calculé par OSRM.');return b}
function wpFromEnvie(e){var r=wpFindLib(e.n),b=r?wpFromLib(r):{};var lab={ok:'déjà au programme',add:'à ajouter',choice:'choix / alternative',out:'hors créneau'}[e.s]||e.s;return {kind:'envie',kindLabel:'Envie · '+lab,name:e.n,cat:b.cat||((window.ENVIES_CITIES&&window.ENVIES_CITIES[e.c])||'Envie'),city:(window.ENVIES_CITIES&&window.ENVIES_CITIES[e.c])||'',lat:b.lat,lon:b.lon,day:e.d,desc:b.desc||'',hours:b.hours||'',site:b.site||'',wiki:b.wiki||'',source:b.source||'Carnet d’envies','tips':wpUniq([e.x,b.tips?b.tips.join(' '):'']),statut:e.s,note:e.x||'',extra:e.x||''}}
function wpPrice(wp){return wp.price||''}
function wpQuality(wp){var Q=window.WPQUALITY;if(!Q||!wp)return null;return Q.entries[wpCacheKey(wp)]||(Q.byName&&Q.byName[wpNorm(wp.name)])||null}
function wpSheetHtml(wp){var c=wp.lat&&wp.lon;var h='<div class="wp-head"><div id="wp-ph" class="wp-ph">'+(c?'<div class="wp-ph-wait">Chargement des photos…</div>':'<div class="wp-ph-wait">Photos recherchées…</div>')+'</div></div>';
 var q=wpQuality(wp);h+='<div class="wp-hd"><div class="wp-badges"><span class="tag">'+esc(wp.kindLabel||'')+'</span>'+(q?'<span class="tag q'+q.note+'">Fiche '+q.score+'/100 · '+q.note+'</span>':'')+(wp.tier?'<span class="tag" style="color:'+libColor(wp.tier)+'">'+esc(wp.tier+' · '+(wp.tier==='A'?'incontournable':wp.tier==='B'?'à voir':'option'))+'</span>':'')+(wp.cat?'<span class="tag">'+esc(wp.cat)+'</span>':'')+(wp.reserved?'<span class="tag g">Réservé</span>':'')+'</div><h2 id="wpsh-t">'+esc(wp.name)+'</h2></div>';
 h+='<div class="wp-sec" id="wp-about"'+(wp.desc?'':' hidden')+'><h3>Histoire &amp; contexte</h3><div id="wp-desc" class="wp-desc">'+(wp.desc?esc(wp.desc):'')+'</div></div>';
 if(wp.access)h+='<div class="wp-sec"><h3>Accès</h3><div class="wp-desc">'+esc(wp.access)+'</div></div>';
 if(wp.anecdote)h+='<div class="wp-sec"><h3>Anecdotes</h3><div class="wp-desc">'+esc(wp.anecdote)+'</div></div>';
 var inf=[];
 if(wp.day)inf.push(['Jour','J'+wp.day+(wp.time?' · '+wp.time:'')+(wp.step!==undefined?' · étape '+(wp.step+1):'')]);
 if(wp.practical)inf.push(['Pratique',wp.practical]);
 if(wp.hours)inf.push(['Horaires',wp.hours]);
 if(wp.price)inf.push(['Prix',wp.price]);
 if(wp.dress)inf.push(['Tenue / conseil',wp.dress]);
 if(wp.ord)inf.push(['Ordre du détour','n° '+wp.ord+(wp.leg_dur?' · '+fmtDur(wp.leg_dur)+' / '+fmtDistM(wp.leg_dist)+' depuis le point précédent':'')]);
 if(wp.statut&&wp.kind==='envie')inf.push(['Statut du carnet',({ok:'déjà au programme',add:'à ajouter',choice:'choix / alternative',out:'hors créneau'}[wp.statut]||wp.statut)]);
 if(c)inf.push(['Coordonnées',wp.lat.toFixed(5)+', '+wp.lon.toFixed(5)]);
 if(wp.source)inf.push(['Source',wp.source+(wp.license?' · '+wp.license:'')]);
 if(inf.length)h+='<div class="wp-sec"><h3>Infos pratiques</h3><table class="wpt">'+inf.map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table></div>';
 var tips=(wp.tips||[]).filter(Boolean);
 if(tips.length)h+='<div class="wp-sec"><h3>Conseils pour visiter</h3><ul class="wpul">'+tips.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div>';
 if(q){h+='<details class="wpq"><summary>Qualité de la fiche · '+q.score+'/100 · '+q.note+'</summary><table class="wpt">'+[['Histoire',q.detail.histoire,25],['Accès',q.detail.acces,15],['Infos pratiques',q.detail.pratique,15],['Anecdotes',q.detail.anecdote,15],['Conseils',q.detail.conseils,15],['Sources',q.detail.sources,10],['Rédaction',q.detail.style,5]].map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+' / '+r[2]+'</td></tr>'}).join('')+'</table>'+(q.missing.length?'<div class="m">À compléter : '+esc(q.missing.join(', '))+'</div>':'')+'</details>'}
 if(c){h+='<div class="wp-actions"><button class="bt" data-wpfly="1">🗺 Voir sur la carte</button><a class="lk" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat='+wp.lat+'&mlon='+wp.lon+'#map=16/'+wp.lat+'/'+wp.lon+'">OSM ↗</a><a class="lk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+wp.lat+','+wp.lon+'">Google Maps ↗</a><a class="lk" href="om://map?ll='+wp.lat+','+wp.lon+'&z=16">Organic Maps ↗</a><button class="lk" data-wpcopy="1">📋 Copier les coordonnées</button></div>'}
 if(wp.sources&&wp.sources.length){h+='<div class="wp-src"><b>Sources :</b> '+wp.sources.map(function(s){var u=s&&(s.url||s.u||s);return '<a class="lk" target="_blank" rel="noopener" href="'+esc(u)+'">'+esc((s&&s.titre)||u)+' ↗</a>'}).join(' · ')+'</div>'}
 if(wp.site||wp.wiki)h+='<div class="wp-src">'+ (wp.site?'<a class="lk" target="_blank" rel="noopener" href="'+esc(wp.site)+'">Site officiel ↗</a> ':'')+(wp.wiki?'<a class="lk" target="_blank" rel="noopener" href="'+esc(wp.wiki)+'">Wikivoyage ↗</a>':'')+'</div>';
 return h}
function wpEnsure(){var sh=$('#wpsh');if(sh)return sh;sh=document.createElement('div');sh.id='wpsh';sh.className='wpsh';sh.innerHTML='<div class="wpsh-bg" data-wpclose="1"></div><div class="wpsh-c" role="dialog" aria-modal="true" aria-labelledby="wpsh-t"><button class="wpsh-back" data-wpclose="1">← Retour</button><button class="wpsh-x" data-wpclose="1" aria-label="Fermer la fiche">✕</button><div id="wpsh-b"></div></div>';document.body.appendChild(sh);sh.addEventListener('click',function(e){if(e.target.closest('[data-wpclose]'))closeWaypoint()});document.addEventListener('keydown',function(e){if(!WPCUR)return;if(e.key==='Escape'){closeWaypoint();return}if(e.key==='Tab'){var f=$$('button,a,input',sh);if(!f.length)return;var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});return sh}
function closeWaypoint(noHist){var sh=$('#wpsh');if(sh)sh.classList.remove('on');document.documentElement.classList.remove('wp-open');WPURLS.forEach(function(u){try{URL.revokeObjectURL(u)}catch(e){}});WPURLS=[];WPCUR=null;if(!noHist&&NAV.ready&&history.state&&history.state.wp){try{history.back()}catch(e){}}}
function wpRenderMedia(rec){var el=$('#wp-ph');if(!el)return;var imgs=(rec&&rec.imgs)||[];if(!imgs.length){el.innerHTML='<div class="wp-ph-wait">📷 Aucune photo trouvée pour ce lieu</div>';return}el.innerHTML='<div class="wp-gallery">'+imgs.map(function(x){var src=x.b?URL.createObjectURL(x.b):x.u;if(x.b)WPURLS.push(src);return '<figure><img src="'+esc(src)+'" alt="'+esc((WPCUR&&WPCUR.name)||'')+'" loading="lazy"><figcaption>'+esc(x.credit||'')+(x.license?' · '+esc(x.license):'')+'</figcaption></figure>'}).join('')+'</div>'}
function wpCompress(b){return new Promise(function(res){if(!b||typeof createImageBitmap!=='function'||!/^image\//.test(b.type||'')||/svg/.test(b.type||''))return res(b);createImageBitmap(b).then(function(img){var max=480,sc=Math.min(1,max/Math.max(img.width,img.height));var w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));var cv=document.createElement('canvas');cv.width=w;cv.height=h;var cx=cv.getContext('2d');if(!cx)return res(b);cx.drawImage(img,0,0,w,h);cv.toBlob(function(out){res(out&&out.size<b.size?out:b)},'image/webp',0.55)}).catch(function(){res(b)})})}
function wpBlob(url){var tm;var p=fetch(url,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.blob()});var to=new Promise(function(_,rej){tm=setTimeout(function(){rej(new Error('timeout'))},6000)});return Promise.race([p,to]).then(function(b){clearTimeout(tm);return wpCompress(b)}).catch(function(){clearTimeout(tm);return null})}
function wpJson(url,tries){if(tries===undefined)tries=1;var tm;var p=fetch(url,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){var j;try{j=JSON.parse(t)}catch(e){throw new Error('bad json')}if(j&&j.error)throw new Error(j.error.code||'api');return j});var to=new Promise(function(_,rej){tm=setTimeout(function(){rej(new Error('timeout'))},6000)});return Promise.race([p,to]).then(function(j){clearTimeout(tm);return j}).catch(function(){clearTimeout(tm);if(tries>0)return new Promise(function(res){setTimeout(res,700)}).then(function(){return wpJson(url,tries-1)});return null})}
function wpStrip(s){return String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}
var WPSTOP=['the','and','des','les','de','du','la','le','et','of','a','an','in','on','at','to','hotel','hostel','homestay','resort','apartment','apartments','guesthouse','house','home','temple','tours','tower','towers','museum','musee','national','nationale','park','parc','beach','plage','market','marche','night','old','vieux','vieille','town','ville','central','center','centre','station','gare','airport','aeroport','terminal','road','street','rue','jalan','lorong','soi','best','great','grand','little','new','view','viewpoint','point','cafe','restaurant','bar','garden','jardin','waterfall','cascade','cave','grotte','hill','colline','island','ile','river','riviere','lake','lac','bay','baie','trail','trip','visit','visite','food','court','parking','check','in','out','retour','pause','dejeuner','diner','petit','matin','soir','nuit','balade','depart','arrivee','transfert','trajet'];
function wpCore(name){var a=String(name||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);var b=a.filter(function(t){return t.length>=3&&WPSTOP.indexOf(t)<0});return b.length?b:a.filter(function(t){return t.length>=3})}
function wpBadImg(c){var t=String((c&&c.title)||'')+' '+String((c&&c.u)||'');return /\.(svg|pdf)(\?|$)/i.test(t)||/logo|icon|flag|coat[ _-]?of[ _-]?arms|locator|\bmap\b|diagram|chart|symbol|plan\b/i.test(t)}
function wpScore(wp,c){if(!c||!c.u||wpBadImg(c))return -99;var toks=wpCore(wp.name);if(!toks.length)return 0;var text=wpNorm((c.title||'')+' '+(c.cats||'')+' '+(c.credit||''));var hits=0;toks.forEach(function(t){if(text.indexOf(t)>=0)hits++});if(!hits)return -99;var sc=hits*10+(hits/toks.length)*8;if(text.indexOf(wpNorm(wp.name))>=0)sc+=6;if(c.w&&c.h){if(c.w>=900)sc+=2;else if(c.w<500)sc-=2;var ar=c.w/c.h;if(ar>=1.05&&ar<=2.2)sc+=1.5;else if(ar<0.55||ar>2.8)sc-=2}if(/logo|icon|flag|map|diagram/i.test(String(c.title||'')))sc-=20;if(/platform|signboard|entrance|gate|toilet|restroom|room\b|interior|food|dish|\bcar\b|honda|vehicle|\bbus\b|train|aircraft/i.test(String(c.title||'')))sc-=5;if(/petronas/i.test(wp.name)&&/interior|skybridge|observation|filharmonik|dewan/i.test(String(c.title||'')+' '+String(c.cats||'')))sc-=4;if(/engraving|painting|drawing|illustration|manuscript|poster|stamp|coin|portrait|18[0-9]{2}|19[0-9]{2}.*map/i.test(String(c.title||'')+' '+String(c.cats||'')))sc-=8;if(/public domain/i.test(String(c.license||'')))sc-=2;return sc}
function wpCand(x,ii,credit){var em=(ii&&ii.extmetadata)||{};return {u:(ii&&(ii.thumburl||ii.url))||'',title:x.title||'',cats:wpStrip(em.Categories&&em.Categories.value)||'',credit:credit||wpStrip(em.Artist&&em.Artist.value)||'Wikimedia Commons',license:wpStrip(em.LicenseShortName&&em.LicenseShortName.value)||'voir Commons',page:(ii&&ii.descriptionurl)||'',w:(ii&&ii.width)||0,h:(ii&&ii.height)||0}}
function wpCommonsGeo(lat,lon,r){return wpJson('https://commons.wikimedia.org/w/api.php?action=query&generator=geosearch&ggscoord='+lat+'|'+lon+'&ggsradius='+r+'&ggsnamespace=6&ggslimit=50&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1000&format=json&origin=*').then(function(j){var p=j&&j.query&&j.query.pages;if(!p)return [];return Object.keys(p).map(function(k){var x=p[k],ii=x.imageinfo&&x.imageinfo[0]||{};return wpCand(x,ii)}).filter(function(c){return c.u})}).catch(function(){return []})}
function wpCommonsSearch(q){return wpJson('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(q)+'&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1000&format=json&origin=*').then(function(j){var p=j&&j.query&&j.query.pages;if(!p)return [];return Object.keys(p).map(function(k){var x=p[k],ii=x.imageinfo&&x.imageinfo[0]||{};return wpCand(x,ii)}).filter(function(c){return c.u})}).catch(function(){return []})}
function wpWikiPage(lang,q,mode){var url='https://'+lang+'.wikipedia.org/w/api.php?action=query&'+(mode==='search'?('generator=search&gsrsearch='+encodeURIComponent(q)+'&gsrlimit=3'):('titles='+encodeURIComponent(q)+'&redirects=1'))+'&prop=pageimages|extracts|coordinates|info&inprop=url&exintro=1&explaintext=1&exchars=1200&piprop=thumbnail&pithumbsize=1000&format=json&origin=*';return wpJson(url).then(function(j){var p=j&&j.query&&j.query.pages;if(!p)return [];return Object.keys(p).map(function(k){return p[k]}).filter(function(x){return x&&x.title}).map(function(x){return {title:x.title,extract:x.extract||'',thumb:x.thumbnail&&x.thumbnail.source||'',page:x.fullurl||'',coord:x.coordinates&&x.coordinates[0]||null}})}).catch(function(){return []})}
function wpWikiInfo(wp){var lat=wp.lat,lon=wp.lon;return Promise.all([wpWikiPage('fr',wp.name,'exact'),wpWikiPage('en',wp.name,'exact')]).then(function(a){var pages=a[0].concat(a[1]).filter(function(p){return p&&p.title});var toks=wpCore(wp.name),tt;var good=pages.filter(function(p){tt=wpNorm(p.title);return toks.some(function(t){return tt.indexOf(t)>=0})});if(good.length){good.sort(function(x,y){if(x.coord&&y.coord&&lat&&lon)return hav(lat,lon,x.coord.lat,x.coord.lon)-hav(lat,lon,y.coord.lat,y.coord.lon);return 0});return good[0]}return null}).catch(function(){return null})}
function wpBlob(url){return fetch(url,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).catch(function(){return null})}
function wpJson(url){return fetch(url,{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function wpStrip(s){return String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}
function wpCacheKey(wp){return wpNorm(wp.name).slice(0,70)+'|'+(wp.lat?(+wp.lat).toFixed(3)+','+(+wp.lon).toFixed(3):'nogeo')}
function wpCandidates(wp){if(!wp.lat||!wp.lon)return Promise.resolve([]);return wpCommonsGeo(wp.lat,wp.lon,1000).then(function(a){return a||[]})}
function wpLoadMediaCore(wp){var key=wpCacheKey(wp);if(WPM[key])return Promise.resolve(WPM[key]);var pre=window.WPMEDIA&&window.WPMEDIA[key];if(pre&&pre.u)return wpBlob(pre.u).then(function(b){var rec={ready:true,desc:pre.d||'',imgs:[{b:b,u:pre.u,credit:pre.c||'Wikimedia Commons',license:pre.l||'voir Commons',page:pre.p||''}]};WPM[key]=rec;tput('wpm2:'+key,rec);return rec});return tget('wpm2:'+key).then(function(rec){if(rec&&rec.ready&&rec.imgs&&rec.imgs.length){WPM[key]=rec;return rec}if(!navigator.onLine&&!(rec&&rec.ready))return null;var geo=wpCandidates(wp),wi=(!wp.desc&&wp.lat&&wp.lon)?wpWikiInfo(wp):Promise.resolve(null);return Promise.all([geo,wi]).then(function(all){var cands=all[0]||[],wi=all[1],desc=(wi&&wi.extract)||'';function scoreList(list){return (list||[]).map(function(c){return {c:c,s:wpScore(wp,c)}}).filter(function(o){return o.s>0}).sort(function(a,b){return b.s-a.s})}function build(list){var scored=scoreList(list);if(!scored.length&&cands&&cands.length){var near=cands[0];if(near&&near.u&&!wpBadImg(near)){near.credit=(near.credit||'Wikimedia Commons')+' · photo à proximité';scored.push({c:near,s:1})}}if(!scored.length)return Promise.resolve({ready:true,desc:desc,imgs:[]});var best=[],seen={};scored.forEach(function(o){if(seen[o.c.u])return;seen[o.c.u]=1;best.push(o.c)});if(wi&&wi.thumb){var wc={u:wi.thumb,title:wi.title+' '+wi.thumb,credit:'Wikipédia — '+wi.title,license:'voir Wikipédia',page:wi.page};if(wpScore(wp,wc)>0)best.push(wc)}best=best.slice(0,5);return Promise.all(best.map(function(x){return wpBlob(x.u).then(function(b){x.b=b;return x})})).then(function(imgs){var rec={ready:true,desc:desc,imgs:imgs};WPM[key]=rec;tput('wpm2:'+key,rec);return rec})}var first=scoreList(cands);if(first.length)return build(cands);return wpCommonsSearch(wp.name).then(function(sr){return build(sr)}).catch(function(){return build([])})}).catch(function(){return null})}).catch(function(){return null})}
var WPGEO={};
function wpGeocode(wp){if(wp.lat&&wp.lon)return Promise.resolve({lat:wp.lat,lon:wp.lon});var q=wp.name+(wp.city?' '+wp.city:'');if(WPGEO[q])return Promise.resolve(WPGEO[q]);return wpJson('https://photon.komoot.io/api/?q='+encodeURIComponent(q)+'&limit=1',1).then(function(j){var f=j&&j.features&&j.features[0];if(!f||!f.geometry||!f.geometry.coordinates)return null;var c=f.geometry.coordinates;var g={lat:c[1],lon:c[0]};WPGEO[q]=g;return g}).catch(function(){return null})}
function wpLoadMedia(wp){if(wp.lat&&wp.lon)return wpLoadMediaCore(wp);return wpGeocode(wp).then(function(g){if(g){wp.lat=g.lat;wp.lon=g.lon}return wpLoadMediaCore(wp)}).catch(function(){return wpLoadMediaCore(wp)})}
function openWaypoint(wp,noHist){if(!wp||!wp.name)return;wpEnsure();WPCUR=wp;if(!noHist&&NAV.ready&&!(history.state&&history.state.wp))navPush({wp:wp});var tok=++WPTK;var sh=$('#wpsh'),box=$('#wpsh-b');box.innerHTML=wpSheetHtml(wp)+(wp.note?'<div class="wp-sec"><h3>Dans le carnet</h3><div class="m">'+esc(wp.note)+'</div></div>':'');sh.classList.add('on');document.documentElement.classList.add('wp-open');var x=$('.wpsh-x',sh);if(x)x.focus();box.querySelectorAll('[data-wpfly]').forEach(function(b){b.onclick=function(){closeWaypoint();if(innerWidth<900)setPanel('peek',true);map.setView([wp.lat,wp.lon],16)}});box.querySelectorAll('[data-wpcopy]').forEach(function(b){b.onclick=function(){doCopy(wp.lat+', '+wp.lon)}});wpLoadMedia(wp).then(function(rec){if(WPCUR!==wp||tok!==WPTK)return;var d=$('#wp-desc'),ab=$('#wp-about');if(rec){wpRenderMedia(rec);if(rec.desc&&d&&!wp.desc){d.textContent=rec.desc;if(ab)ab.hidden=false}else if(d&&!wp.desc&&ab){ab.hidden=true}}else{wpRenderMedia(null);if(ab&&!wp.desc)ab.hidden=true}})}
/* ===== fin fiche waypoint ===== */
/* couches jour */
var dayLayer=L.layerGroup().addTo(map),gps=null,gpsC=null,gpsW=null;
function padOpts(){var mob=innerWidth<900,p=$('#panel');return mob?{paddingTopLeft:[24,118],paddingBottomRight:[24,p.offsetHeight+12],maxZoom:15}:{paddingTopLeft:[24,118],paddingBottomRight:[p.offsetWidth+24,24],maxZoom:15}}
function fit(ll){if(!ll.length)return;if(ll.length===1){map.setView(ll[0],13);return}map.fitBounds(L.latLngBounds(ll),padOpts())}
function mkIcon(p,n,dx,dy){var K=KIND[p.k]||KIND.v;return L.divIcon({className:'',iconSize:[30,30],iconAnchor:[15+(dx||0),15+(dy||0)],html:'<div class="mk" style="background:'+K[1]+'">'+K[0]+'<em>'+n+'</em></div>'})}
function popPt(v,p,i){var kb=kmBorder(p.ll[0],p.ll[1]);var wt=wkOf(p),lc=locOf(p);var h=(wt?'<a class="phl" hidden target="_blank" rel="noopener" href="#"><img data-wk="'+esc(wt)+'" alt="Photo : '+esc(p.nm)+'"></a>':'')+'<b>'+(i+1)+'. '+esc(p.nm)+'</b>'+(p.rv?' <span class="tag g">Réservé</span>':'')+(p.t?'<br>⏱ '+esc(p.t):'');if(p.d)h+='<br>'+esc(p.d);if(p.c&&p.c[0])h+='<br>💰 '+mon(p.c)+' pour 2';if(p.n)h+='<br>ℹ️ '+esc(p.n);if(p.hr)h+='<br>🕘 '+esc(p.hr);if(p.cw)h+='<br>👥 '+esc(p.cw);if(lc)h+='<br><span class="ls" lang="'+lc.l+'">'+esc(lc.s)+'</span>';if(p.ap)h+='<br><span class="m">📍 position approximative</span>';if(kb<50&&p.ll[0]>0)h+='<br><b class="'+(kb<20?'r':'o')+'">⚠ '+Math.round(kb)+' km de la frontière TH–KH</b>';return h+'<br><a class="lk" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat='+p.ll[0]+'&mlon='+p.ll[1]+'#map=16/'+p.ll[0]+'/'+p.ll[1]+'">OSM ↗</a> <a class="lk" href="'+geoLink(p)+'">📱 appli carte</a> <a class="lk" target="_blank" rel="noopener" href="https://www.openstreetmap.org/directions?route=%3B'+p.ll[0]+'%2C'+p.ll[1]+'">Itinéraire ↗</a>'}
function popLeg(l){var M=MODE[l.m]||MODE.bus;var ex=S.day>=0?legRoute(V(S.day),l):null;return '<b>'+M[0]+' '+esc(l.nm)+'</b>'+(l.rv?' <span class="tag g">Réservé</span>':'')+'<br>⏱ '+esc(l.dur||'')+(l.c?'<br>💰 '+mon(l.c)+' pour 2':'')+(l.w?'<br>🎫 '+esc(l.w):'')+(l.n?'<br>ℹ️ '+esc(l.n):'')+'<br><span class="m">'+(ex?'tracé exact OSRM · '+(ex.dist<1000?ex.dist+' m':(ex.dist/1000).toFixed(1).replace('.',',')+' km')+' · '+fmtDur(ex.dur):'tracé indicatif')+'</span>'}
function lineOf(path,l,w,op){var M=MODE[l.m]||MODE.bus;return L.polyline(path,{color:M[2],weight:w,opacity:op,dashArray:M[3],lineCap:'round'})}
function shortLbl(s){return String(s||'').replace(/\s*\((?:retour|pause[^)]*|d[eé]p[oô]t[^)]*|check-in[^)]*)\)\s*$/i,'').trim()}
function declutterLbl(){var els=Array.prototype.slice.call(document.querySelectorAll('.leaflet-tooltip-pane .leaflet-tooltip.lbl'));if(!els.length)return;els.forEach(function(e){e.style.display=''});els.sort(function(a,b){return (a.classList.contains('steplbl')?0:1)-(b.classList.contains('steplbl')?0:1)});var placed=[];els.forEach(function(e){var r=e.getBoundingClientRect();if(!r.width||!r.height)return;var hit=placed.some(function(q){return !(r.right+2<q.left||r.left-2>q.right||r.bottom+2<q.top||r.top-2>q.bottom)});if(hit)e.style.display='none';else placed.push(r)})}
function renderMap(){dayLayer.clearLayers();curPts=[];var i=S.day;
 if(i<0){var seen={},ll=[];for(var d=0;d<N;d++){var v=V(d);v.legs.forEach(function(l){var p=legPath(v,l);if(pathKm(p)<22||p[p.length-1][0]<0)return;lineOf(p,l,3.5,.85).on('click',function(){selDay(d)}).addTo(dayLayer)});
  var s=v.sleep;if(s&&s.nm!=='—'){var k=s.nm;if(!seen[k])seen[k]={ll:s.ll,d:[]};seen[k].d.push(d+1)}}
  Object.keys(seen).forEach(function(k){var o=seen[k],a=o.d[0],b=o.d[o.d.length-1];L.marker(o.ll,{icon:L.divIcon({className:'',iconSize:[0,0],html:'<span class="cty">'+esc(k.split(' · ')[0])+' · J'+(a===b?a:a+'-'+b)+'</span>'})}).on('click',function(){selDay(a-1)}).addTo(dayLayer);curPts.push(o.ll);ll.push(o.ll)});
  fit(ll);refreshLib();return}
 var v=V(i),ll=[],focus=(!S.dayRoute&&v.focus)?v.focus:null;function show(k){return !focus||focus.indexOf(k)>=0}
 v.pts.forEach(function(p,k){if(!show(k))return;if(!p.nofit){ll.push(p.ll);curPts.push(p.ll)}});
 var has={};v.legs.forEach(function(l){if(!show(l.a)||!show(l.b))return;if(typeof l.a==='number'&&typeof l.b==='number')has[l.a+'>'+l.b]=1;var p=legPath(v,l);if(OP.trace||true)lineOf(p,l,4.5,.9).addTo(dayLayer);var midI=Math.floor(p.length/2),mp=p[midI],M=MODE[l.m]||MODE.bus;if(pathKm(p)>.5&&l.m!=='walk'){L.marker(mp,{icon:L.divIcon({className:'',iconSize:[24,24],iconAnchor:[12,12],html:'<div class="mm" style="--lc:'+M[2]+'">'+M[0]+'</div>'})}).bindPopup(popLeg(l)).addTo(dayLayer)}});
 for(var k=0;k<v.pts.length-1;k++)if(show(k)&&show(k+1)&&!has[k+'>'+(k+1)])L.polyline([v.pts[k].ll,v.pts[k+1].ll],{color:'#6b7280',weight:2,dashArray:'2 6',opacity:.8}).addTo(dayLayer);
 var seenLL={};
 var seenLbl={};
 v.pts.forEach(function(p,k){if(!show(k))return;var key=p.ll[0].toFixed(4)+','+p.ll[1].toFixed(4),idx=seenLL[key]=(seenLL[key]||0);seenLL[key]++;var dx=0,dy=0;if(idx){var n=Math.ceil(idx/2);dx=(idx%2?1:-1)*n*20;dy=(n%2?1:-1)*n*15}
  var m=L.marker(p.ll,{icon:mkIcon(p,k+1,dx,dy),zIndexOffset:500}).addTo(dayLayer);m.on('click',(function(pp,kk){return function(){openWaypoint(wpFromStep(v,pp,kk,i))}})(p,k));m._k=k;var lk=String(p.nm||'').replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim().toLowerCase();if(OP.lab&&!seenLbl[lk]){seenLbl[lk]=1;m.bindTooltip(shortLbl(p.nm),{permanent:map.getZoom()>=10,direction:'auto',offset:[14+dx,dy],className:'lbl steplbl'});m.on('mouseover',function(){var t=m.getTooltip&&m.getTooltip();if(t&&t._container){t._container.style.display='';t._container.style.zIndex=900}});m.on('mouseout',function(){setTimeout(declutterLbl,20)})}p._m=m});
 var dlb=window.DAYLIB&&window.DAYLIB[i];
 if(dlb&&dlb.steps&&!S.dayRoute)Object.keys(dlb.steps).forEach(function(sk){
  var anchor=v.pts[+sk];if(!anchor||!anchor.ll)return;
  var rt=dlb.libroutes&&dlb.libroutes[sk],ab=dlb.steps[sk].filter(function(x){return x.t!=='C'});
  if(rt&&rt.geom&&rt.geom.length>1){
   var hasA=ab.some(function(x){return x.t==='A'}),rcol=hasA?'#e5342b':'#f08c00';
   L.polyline(rt.geom,{color:rcol,weight:3,dashArray:'6 6',opacity:.85,interactive:false}).addTo(dayLayer);
  }
  dlb.steps[sk].forEach(function(x){
   if(x.t==='C'&&!OP.C)return;
   var col=libColor(x.t);
   if(x.t==='C'||!rt)L.polyline([anchor.ll,[x.lat,x.lon]],{color:col,weight:2.5,dashArray:'6 6',opacity:.8,interactive:false}).addTo(dayLayer);
   var lm=L.circleMarker([x.lat,x.lon],{radius:x.t==='A'?7:x.t==='B'?5:3.2,color:'#fff',weight:1,fillColor:col,fillOpacity:.92}).on('click',(function(xx,skk){return function(){openWaypoint(wpFromDetour(xx,i,+skk))}})(x,sk)).addTo(dayLayer);
   if(OP.lab&&x.t!=='C')lm.bindTooltip((x.ord?x.ord+'. ':'')+x.t+' · '+x.n,{direction:'top',offset:[0,-6],className:'lbl dlbl'});
   if(x.t!=='C'){var kk=x.lat.toFixed(5)+','+x.lon.toFixed(5);if(!ll.some(function(q){return q[0].toFixed(5)+','+q[1].toFixed(5)===kk}))ll.push([x.lat,x.lon])}
  });
 });
 fit(ll);refreshLib();setTimeout(declutterLbl,80);setTimeout(declutterLbl,450)}
function selDay(i,noFit,noHist){var _prev=S.day;S.day=i;S.dayRoute=false;LS.set('day',i);if(_prev!==i&&typeof pc!=='undefined'&&pc)pc.scrollTop=0;applyLayers();$$('.chip').forEach(function(c){c.classList.toggle('on',+c.dataset.i===i)});var c=$('.chip.on');if(c&&c.scrollIntoView)c.parentNode.scrollLeft=c.offsetLeft-60;renderMap();renderPanel();if(!noHist&&NAV.ready&&_prev!==i){if(NAV.pop)navReplace();else navPush()}else if(!NAV.ready){try{history.replaceState({day:S.day,tab:S.tab,panel:panelState(),wp:null},'',S.day>=0?'#j'+(S.day+1):'#')}catch(e){}}}
/* ---------- panneau ---------- */
var pc=$('#pc');
function setTab(t,noHist){if(['day','res','pra','bud','plus'].indexOf(t)<0)t='day';var changed=S.tab!==t;S.tab=t;LS.set('tab',t);var sec=['pra','bud'];$$('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.t===t||(b.dataset.t==='plus'&&sec.indexOf(t)>=0))});renderPanel();pc.scrollTop=0;if(innerWidth<900&&$('#panel').classList.contains('peek'))setPanel('half',true);if(!noHist&&NAV.ready&&changed){if(NAV.pop)navReplace();else navPush()}}
function renderPanel(){SCL=[];var f={day:tabDay,bud:tabBud,res:tabRes,pra:tabPra,plus:tabPlus}[S.tab]||tabDay;var html=f();if(S.tab==='pra'||S.tab==='bud')html='<button class="navback" data-tab="plus">← Plus</button>'+html;pc.innerHTML=html;bindPanel();hydrate(pc);updGuide()}
function lgHtml(l){var M=MODE[l.m]||MODE.bus;var ex=S.day>=0?legRoute(V(S.day),l):null;var rt=ex?'<div class="m">🗺️ Tracé exact OSRM : '+(ex.dist<1000?ex.dist+' m':(ex.dist/1000).toFixed(1).replace('.',',')+' km')+' · '+fmtDur(ex.dur)+' ('+(ex.p==='foot'?'à pied':ex.p==='bike'?'vélo':'voiture')+')</div>':'';return '<div class="lg" style="--lc:'+M[2]+'"><b>'+M[0]+' '+esc(l.nm)+'</b>'+(l.rv?' <span class="tag g">Réservé</span>':'')+' · '+esc(l.dur||'')+(l.c&&l.c[0]?' · <span class="cs">'+mon(l.c)+'</span> <span class="m">pour 2</span>':'')+rt+(l.w?'<div class="m">🎫 '+esc(l.w)+(l.cp?copyBtn(l.cp):'')+'</div>':'')+(l.n?'<div class="m">ℹ️ '+esc(l.n)+'</div>':'')+(l.opt?'<div><button class="lk" data-opt="'+l.opt+'">⚖ comparer les options</button></div>':'')+'</div>'}
function poisHtml(i,v){
 if(!window.POIS||!window.POIS_DAY)return '';
 var key=window.POIS_DAY[i],c=window.POIS[key];if(!c||!c.items||!c.items.length)return '';
 var anchors=v.pts.map(function(p){return p.ll}).filter(function(x){return Array.isArray(x)&&x.length===2});
 if(!anchors.length)return '';
 function dDay(x){var m=1e9;anchors.forEach(function(ll){var d=hav(ll[0],ll[1],x.lat,x.lon);if(d<m)m=d});return m}
 function same(x){return anchors.some(function(ll){return hav(ll[0],ll[1],x.lat,x.lon)<0.08})}
 function fmtD(d){return d<1?Math.round(d*1000)+' m':d.toFixed(1).replace('.',',')+' km'}
 var list=c.items.filter(function(x){return !same(x)}).map(function(x){var d=dDay(x);return {x:x,d:d,r:d-(x.s&&x.s.indexOf('Wikivoyage')>=0?0.8:0)-(x.k==='À voir'?0.2:0)}})
  .filter(function(o){return o.d<=3.0}).sort(function(a,b){return a.r-b.r}).slice(0,12);
 if(!list.length)return '';
 var b='<ul class="poil">'+list.map(function(o){var x=o.x;
  return '<li><a href="#" data-fly="'+x.lat+','+x.lon+',16"><b>'+esc(x.n)+'</b></a> <span class="tag">'+esc(x.k)+'</span> <span class="m">à ≈ '+fmtD(o.d)+'</span>'+
   (x.d?'<br><span class="m">'+esc(x.d)+'</span>':'')+
   (x.h?'<br><span class="m">🕘 '+esc(x.h)+'</span>':'')+
   '<br><span class="m">Source : '+esc(x.s)+'</span>'+
   (x.u?' <a class="lk" target="_blank" rel="noopener" href="'+esc(x.u)+'">site ↗</a>':'')+
   (x.p?' <a class="lk" target="_blank" rel="noopener" href="'+esc(x.p)+'">Wikivoyage ↗</a>':'')+'</li>'
 }).join('')+'</ul><div class="m">OpenStreetMap contributors (ODbL) · Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors). Distance à vol d’oiseau depuis les étapes du jour ; top 12 le plus proche.</div>';
 return det('pois'+i,'🧭 À voir autour · '+list.length+' lieux (OSM + Wikivoyage)',b,0);
}
function fmtDur(sec){if(!sec)return '';if(sec<60)return '<1 min';var m=Math.round(sec/60);return m<60?m+' min':Math.floor(m/60)+' h '+(m%60?String(m%60).padStart(2,'0'):'00')}
function fmtDistM(m){if(!m)return '';return m<1000?Math.round(m)+' m':(m/1000).toFixed(1).replace('.',',')+' km'}
function libPopup(x){var h='<b>'+esc(x.n)+'</b><br><span class="m">Détour bibliothèque · '+esc(x.t)+' · '+esc(x.c||'')+'</span>';if(x.ord)h+='<br><b>'+x.ord+'.</b> '+fmtDur(x.leg_dur)+' · '+fmtDistM(x.leg_dist)+' depuis le point précédent';if(x.d)h+='<br>'+esc(x.d);if(x.h)h+='<br>🕘 '+esc(x.h);if(x.u||x.p)h+='<br>'+(x.u?'<a class="lk" target="_blank" rel="noopener" href="'+esc(x.u)+'">site ↗</a> ':'')+(x.p?'<a class="lk" target="_blank" rel="noopener" href="'+esc(x.p)+'">Wikivoyage ↗</a>':'');return h}
function libColor(t){return t==='A'?'#e5342b':t==='B'?'#f08c00':'#7a8aa0'}
function libItemHtml(x){
 var d=x.dist<1?Math.round(x.dist*1000)+' m':x.dist.toFixed(1).replace('.',',')+' km';
 var enc=encodeURIComponent(JSON.stringify(x));var h='<div class="libi"><span class="dot" style="background:'+libColor(x.t)+'"></span> '+(x.ord?'<b>'+x.ord+'.</b> ':'')+'<a href="#" data-wpx="'+enc+'"><b>'+esc(x.n)+'</b></a> <button class="lk" data-fly="'+x.lat+','+x.lon+',16" aria-label="Voir sur la carte">🗺</button> <span class="tag" style="color:'+libColor(x.t)+'">'+esc(x.t)+' · '+esc(x.c||'')+'</span> <span class="m">à ≈ '+d+'</span>'+(x.linked?' <span class="tag g">déjà étape</span>':'')+(x.far?' <span class="tag">éloigné</span>':'');
 if(x.leg_dur)h+='<div class="m">⏱ '+fmtDur(x.leg_dur)+' · '+fmtDistM(x.leg_dist)+' depuis le point précédent</div>';
 if(x.d)h+='<div class="m">'+esc(x.d)+'</div>';
 if(x.h)h+='<div class="m">🕘 '+esc(x.h)+'</div>';
 if(x.u||x.p)h+='<div class="m">'+(x.u?'<a class="lk" target="_blank" rel="noopener" href="'+esc(x.u)+'">site ↗</a> ':'')+(x.p?'<a class="lk" target="_blank" rel="noopener" href="'+esc(x.p)+'">Wikivoyage ↗</a>':'')+'</div>';
 return h+'</div>'}
function libStepHtml(i,k){
 var dl=window.DAYLIB&&window.DAYLIB[i];if(!dl||!dl.steps)return '';
 var arr=dl.steps[k];if(!arr||!arr.length)return '';
 var ab=arr.filter(function(x){return x.t!=='C'}),cs=arr.filter(function(x){return x.t==='C'}),h='';
 var rt=dl.libroutes&&dl.libroutes[k];
 var rh='';
 if(rt){var dd=(rt.extra_dur!==undefined?rt.extra_dur:rt.dur),dm=(rt.extra_dist!==undefined?rt.extra_dist:rt.dist);rh=' · détour +'+(dd?fmtDur(dd):'<1 min')+' / +'+(dm?fmtDistM(dm):'0 m')+' ('+(rt.profile==='foot'?'à pied':'voiture')+(rt.end==='next'?', jusqu’à l’étape suivante':'')+')'}
 if(ab.length)h+='<div class="libbox"><div class="libh">↳ Détours bibliothèque optimisés'+rh+'</div>'+ab.map(libItemHtml).join('')+'</div>';
 if(cs.length)h+='<details class="libc"><summary>⚪ Options C · '+cs.length+' lieu'+(cs.length>1?'x':'')+'</summary>'+cs.map(libItemHtml).join('')+'</details>';
 return h}
var ENV=(window.ENVIES||[]);ENV.forEach(function(e,i){e.i=i});
if(window.WPCONTENT_AUTO||window.WPCONTENT){window.WPCONTENT=Object.assign({},window.WPCONTENT_AUTO||{},window.WPCONTENT||{})}
var ENV_ST={ok:['✅','g','déjà au programme'],add:['➕','o','à ajouter'],choice:['🔀','o','choix'],out:['⛔','','hors créneau']};
function envUl(list){return '<ul class="p">'+list.map(function(e){var st=ENV_ST[e.s]||['','',''];var ck='ev'+e.i;return '<li><label><input type="checkbox" data-ck="'+ck+'" '+(LS.get(ck,false)?'checked':'')+'> <b>'+esc(e.n)+'</b> <span class="tag '+st[1]+'">'+st[0]+' '+esc(st[2])+'</span>'+(e.x?'<br><span class="m">'+esc(e.x)+'</span>':'')+'</label> <button class="lk" data-wpe="'+e.i+'">ℹ️ Fiche</button></li>'}).join('')+'</ul>'}
function enviesHtml(i){var list=ENV.filter(function(e){return e.d===i+1});if(!list.length)return '';var by={ok:[],add:[],choice:[],out:[]};list.forEach(function(e){if(by[e.s])by[e.s].push(e)});
 var h='';if(by.add.length)h+='<h4>➕ À ajouter au créneau</h4>'+envUl(by.add);
 if(by.choice.length)h+='<h4>🔀 Choix et alternatives</h4>'+envUl(by.choice);
 if(by.ok.length)h+='<details class="more"><summary>✅ Déjà au programme ('+by.ok.length+')</summary>'+envUl(by.ok)+'</details>';
 if(by.out.length)h+='<details class="more"><summary>⛔ Hors créneau ('+by.out.length+')</summary>'+envUl(by.out)+'</details>';
 var open=(by.add.length||by.choice.length)?1:0;
 return det('env'+i,'🎯 Envies & choix du jour ('+list.length+')',h,open)}
function tabAct(){
 var A=window.ACTIVITES||[],S=window.ACTIVITES_SUMMARY||{tiers:{},villes:{}};
 var h='<h3>🎟 Activités GetYourGuide · benchmark</h3><div class="m">Base extraite de la liste fournie le 31 déc. 2026 : '+A.length+' activités compatibles avec le voyage (2 adultes, 3–28 janv. 2027). Les activités hors Malaisie / Thaïlande / Cambodge, hors itinéraire ou incompatibles avec les dates sont exclues.</div>';
 h+='<div class="sum"><div>⭐ <b>S</b><span class="sub">'+(S.tiers.S||0)+' signatures</span></div><div>✅ <b>A</b><span class="sub">'+(S.tiers.A||0)+' excellentes</span></div><div>👍 <b>B</b><span class="sub">'+(S.tiers.B||0)+' bonnes options</span></div><div>⚠️ <b>C</b><span class="sub">'+(S.tiers.C||0)+' faibles</span></div><div>⛔ <b>D</b><span class="sub">'+(S.tiers.D||0)+' à éviter</span></div></div>';
 var order=['S','A','B','C','D'];
 order.forEach(function(t){var arr=A.filter(function(x){return x.tier===t}).sort(function(a,b){return b.score-a.score});if(!arr.length)return;
  var sub={S:'Signatures — à réserver en priorité',A:'Excellentes — si le créneau est libre',B:'Bonnes options — selon envie',C:'Faibles — peu d’intérêt',D:'Argent par les fenêtres — à éviter'}[t];
  var body=arr.map(function(x){var d=x.detail||{};return '<div class="card"><b>'+esc(x.titre)+'</b> <span class="tag t'+x.tier+'">'+x.tier+' · '+x.score+'/100</span> <span class="tag">'+esc(x.ville)+'</span>'+(x.statut==='doublon'?' <span class="tag o">doublon / déjà prévu</span>':'')+(x.statut==='D'?' <span class="tag r">déconseillé</span>':'')+'<div class="m">'+esc(x.pourquoi)+'</div><div class="m">⏱ '+x.duree_h+' h · 💰 '+x.prix_aud+' A$/pers · '+x.prix_pour_2_aud+' A$ pour 2'+(x.par_groupe?' <i>par groupe</i>':'')+(x.note?' · ★ '+x.note+' ('+x.avis+' avis)':' · nouvelle activité')+(x.prise_en_charge?' · 🚐 prise en charge':'')+'</div><details class="more"><summary>Détail du score</summary><div class="m">Itinéraire '+d.itineraire+'/25 · Valeur '+d.valeur+'/20 · Qualité '+d.qualite+'/15 · Wow '+d.wow+'/15 · Logistique '+d.logistique+'/10 · Éthique '+d.ethique+'/10 · Rythme '+d.rythme+'/5</div></details></div>'}).join('');
  if(t==='S')h+='<h4>⭐ S · '+sub+' ('+arr.length+')</h4>'+body;
  else h+='<details class="more"><summary>'+(t==='D'?'⛔':t==='A'?'✅':t==='B'?'👍':'⚠️')+' '+t+' · '+sub+' ('+arr.length+')</summary>'+body+'</details>';
 });
 return h;
}
function tabEnv(){var E=ENV,checked=0;E.forEach(function(e){if(LS.get('ev'+e.i,false))checked++});var h='<h3>🎯 Envies & choix du voyage</h3><div class="m">'+E.length+' envies de la liste, confrontées aux 27 jours. '+checked+' cochée'+ (checked>1?'s':'')+'. Les ➕ sont à ajouter dans un créneau ; les 🔀 sont des alternatives (à choisir à la place du programme, sans modifier les réservations) ; les ⛔ sont hors créneau.</div>';
 var Q=window.WPQUALITY;if(Q&&Q.summary){var S=Q.summary;var qh='';if(window.BCOVER){var BC=window.BCOVER;qh+='<div class="card"><b>🟠 Couverture des B dans les analyses</b><div class="m">'+BC.used+' / '+BC.total+' B utilisés · '+BC.linked+' reliés à une étape · '+BC.far+' éloignés · '+BC.orphans+' orphelins</div></div>'}
 qh+='<div class="card"><b>📊 Qualité des fiches</b><div class="m">'+S.total+' waypoints · moyenne '+S.avg+'/100 · A '+S.grades.A+' · B '+S.grades.B+' · C '+S.grades.C+' · D '+S.grades.D+' · publiables (≥70) '+S.publishable+'</div>'+Object.keys(Q.files||{}).map(function(f){var x=Q.files[f];return '<div class="m">'+esc(f)+' : '+x.count+' fiches · moyenne '+x.avg+' · A/B/C/D '+x.grades.A+'/'+x.grades.B+'/'+x.grades.C+'/'+x.grades.D+'</div>'}).join('')+'</div>';h+='<details class="more"><summary>📊 Qualité & couverture des fiches</summary>'+qh+'</details>'}
 var C=window.ENVIES_CITIES||{};Object.keys(C).forEach(function(c){var list=E.filter(function(e){return e.c===c});if(!list.length)return;var by={add:[],choice:[],ok:[],out:[]};list.forEach(function(e){if(by[e.s])by[e.s].push(e)});
  h+='<details class="more citybox"><summary>'+esc(C[c])+' <span class="m">('+list.length+' items)</span></summary>';
  if(by.add.length)h+='<h4>➕ À ajouter ('+by.add.length+')</h4>'+envUl(by.add);
  if(by.choice.length)h+='<h4>🔀 Choix et alternatives ('+by.choice.length+')</h4>'+envUl(by.choice);
  if(by.ok.length)h+='<h4>✅ Déjà au programme ('+by.ok.length+')</h4>'+envUl(by.ok);
  if(by.out.length)h+='<h4>⛔ Hors créneau ('+by.out.length+')</h4>'+envUl(by.out);h+='</details>'});
 return h}
function fmtCountdown(mins){if(mins<=0)return 'maintenant';if(mins<60)return 'dans '+Math.round(mins)+' min';var h=Math.floor(mins/60),m=Math.round(mins%60);return 'dans '+h+' h'+(m?' '+String(m).padStart(2,'0'):'')}
function livePercent(i,done){var v=V(i);return Math.round(done/v.pts.length*100)}
function actOfDay(i){var M=window.ACT_DAY||[],A=window.ACTIVITES||[];return M.filter(function(x){return x.day===i+1}).map(function(x){var a=null;for(var k=0;k<A.length;k++)if(A[k].id===x.id){a=A[k];break}if(!a)return null;return {a:a,t:x.t,tier:a.tier,role:x.role,slotNote:x.slotNote,tt:tmin(x.t)}}).filter(Boolean)}
function actRowHtml(x){var a=x.a;var tier=a.tier||x.tier||'S';var badge=tier==='A'?'A · GYG · optionnel':'S · GYG';return '<div class="lst act'+(tier==='A'?' opt':'')+'"><div class="lst-t"><span class="lst-tm">'+esc(x.t)+'</span><span class="tag t'+tier+'">'+badge+'</span><span class="lst-nm">🎟 '+esc(a.titre)+'</span></div><div class="m">'+esc(x.role)+' · '+a.prix_aud+' A$/pers · '+a.prix_pour_2_aud+' A$ pour 2 · '+a.duree_h+' h'+(a.note?' · ★ '+a.note+' ('+a.avis+' avis)':'')+(a.prise_en_charge?' · 🚐 prise en charge':'')+'</div><details class="tdrow"><summary>Voir détails</summary><div class="tdbody">'+esc(x.slotNote)+'<div class="m">'+esc(a.pourquoi)+'</div></div></details></div>'}
function actCardHtml(x){var a=x.a;var tier=a.tier||x.tier||'S';return '<div class="card"><b>🎟 '+esc(a.titre)+'</b> <span class="tag t'+tier+'">'+tier+' · '+a.score+'/100'+(tier==='A'?' · optionnel':'')+'</span> <span class="tag">GYG</span><div class="m">'+esc(x.role)+' · ⏱ '+x.t+' · '+a.duree_h+' h · 💰 '+a.prix_aud+' A$/pers · '+a.prix_pour_2_aud+' A$ pour 2'+(a.note?' · ★ '+a.note+' ('+a.avis+' avis)':'')+'</div><div class="m">'+esc(x.slotNote)+'</div></div>'}
function tabToday(){var i=S.day;if(i<0)return tabDayFull();var v=V(i),c=dayCost(i),done=LS.get('done'+i,[]);done=Array.isArray(done)?done:[];var curMin=new Date().getHours()*60+new Date().getMinutes(),isToday=i===todayIdx();var curK=-1,nextK=-1,doneN=0;v.pts.forEach(function(p,k){if(done.indexOf(k)>=0){doneN++;return}var t=tmin(p.t);if(isToday&&t!==null){if(t<=curMin)curK=k;else if(nextK<0)nextK=k}else if(nextK<0)nextK=k});var focusK=curK>=0?curK:(nextK>=0?nextK:0),fp=v.pts[focusK];var ft=tmin(fp.t),diff=ft!=null?ft-curMin:null;
 var opts='';for(var od=0;od<N;od++)opts+='<option value="'+od+'"'+(od===i?' selected':'')+'>J'+(od+1)+' · '+esc(dl(od))+' · '+esc(V(od).t.slice(0,28))+'</option>';var ti=todayIdx();var h='<div class="live"><div class="live-head"><div><div class="m">J'+(i+1)+' / '+N+' · '+dl(i)+(isToday?' · <b class="g">AUJOURD’HUI</b>':'')+' · '+esc(ccOf(v))+'</div><label class="daypick-l" for="dayPick">Choisir un jour</label><select class="daypick" id="dayPick" aria-label="Choisir un jour">'+opts+'</select><h2>'+esc(v.t)+'</h2></div><div class="livedaynav"><button data-nav="-1" aria-label="Jour précédent" title="Jour précédent">◀</button><button data-nav="1" aria-label="Jour suivant" title="Jour suivant">▶</button>'+(ti>=0&&ti<N&&ti!==i?'<button class="todaybtn" data-today="1" aria-label="Aller à aujourd’hui" title="Aujourd’hui">📆</button>':'')+'</div></div>';
 h+='<div class="prog"><div class="prog-b"><i style="width:'+livePercent(i,doneN)+'%"></i></div><div class="m">'+doneN+' / '+v.pts.length+' étapes faites · '+livePercent(i,doneN)+' %</div></div>';
 h+='<div class="live-focus"><div class="lf-top"><span class="tag g">'+(curK>=0&&isToday?'EN CE MOMENT':(i<todayIdx()?'ÉTAPE DU JOUR':'PROCHAINE ÉTAPE'))+'</span>'+(diff!=null?'<span class="tag">'+esc(isToday?fmtCountdown(diff):'à '+esc(fp.t||''))+'</span>':'')+'</div><div class="lf-title"><span class="nb">'+(focusK+1)+'</span><h3>'+esc(fp.nm)+'</h3></div>'+(fp.t?'<div class="m">⏱ '+esc(fp.t)+'</div>':'')+(fp.d?'<div class="lf-desc">'+esc(fp.d)+'</div>':'')+'<div class="lf-actions"><button class="bt" data-wptoday="'+focusK+'">📖 Fiche</button><button class="bt s" data-fly="'+fp.ll[0]+','+fp.ll[1]+',16">🗺 Carte</button><a class="lk" href="'+geoLink(fp)+'">📱 Appli carte</a><button class="lk" data-done="'+focusK+'">'+(done.indexOf(focusK)>=0?'↺ Rouvrir':'✓ Marquer fait')+'</button></div></div>';
 if(v.alerts&&v.alerts.length)h+='<div class="bn mod">⚠ '+esc(v.alerts[0])+'</div>';
h+='<div class="live-stats"><div>🛏 <b>'+(v.sleep&&v.sleep.nm!=='—'?esc(v.sleep.nm):'—')+'</b></div><div>💸 ≈ '+fmtU(c.tot)+' pour 2</div><div>🎟 <span class="m">'+doneN+'/'+v.pts.length+'</span></div></div>';
 h+='<h3 class="lt-title">Programme du jour</h3><div class="live-tl">';
 var rows=[];v.pts.forEach(function(p,k){rows.push({type:'pt',k:k,t:tmin(p.t),p:p})});actOfDay(i).filter(function(x){return x.tier==='S'}).forEach(function(x){rows.push({type:'act',t:x.tt,a:x})});rows.sort(function(a,b){return (a.t==null?9999:a.t)-(b.t==null?9999:b.t)});
 rows.forEach(function(row){if(row.type==='act'){h+=actRowHtml(row.a);return}var k=row.k,p=row.p;var st=done.indexOf(k)>=0?'done':(isToday&&k===curK?'now':(isToday&&k<curK?'late':'next'));var K=KIND[p.k]||KIND.v;
  var legsHtml='';v.legs.forEach(function(l){if(l.a===k&&l.b===k+1)legsHtml='<div class="lgle">↳ '+(MODE[l.m]||MODE.bus)[0]+' '+esc(l.dur||'')+'</div>'});
  h+='<div class="lst '+st+'"><div class="lst-t"><span class="lst-tm">'+esc(p.t||'')+'</span><span class="nb sm" style="background:'+K[1]+'">'+(k+1)+'</span><span class="lst-nm">'+K[0]+' '+esc(p.nm)+'</span>'+(st==='now'?'<span class="tag g">maintenant</span>':st==='done'?'<span class="tag">✓</span>':'')+'</div>'+legsHtml+'<details class="tdrow"><summary>Voir détails</summary><div class="tdbody">'+(p.d?'<div>'+esc(p.d)+'</div>':'')+(p.hr?'<div class="m">🕘 '+esc(p.hr)+'</div>':'')+(p.c&&p.c[0]?'<div class="m">💰 '+mon(p.c)+' pour 2</div>':'')+(p.n?'<div class="m">ℹ️ '+esc(p.n)+'</div>':'')+'<div class="lf-actions"><button class="lk" data-wptoday="'+k+'">📖 Fiche complète</button><button class="lk" data-fly="'+p.ll[0]+','+p.ll[1]+',16">🗺 Carte</button></div></div></details><label class="tdchk"><input type="checkbox" data-doneck="'+k+'" '+(done.indexOf(k)>=0?'checked':'')+'> fait</label></div>';
 });
 h+='</div>';
 var aopts=actOfDay(i).filter(function(x){return x.tier==='A'}).sort(function(a,b){return (a.tt==null?9999:a.tt)-(b.tt==null?9999:b.tt)});if(aopts.length)h+='<details class="more actopt"><summary>🎟 GetYourGuide · A optionnels ('+aopts.length+')</summary>'+aopts.map(actRowHtml).join('')+'</details>';
 if(v.sleep&&v.sleep.nm!=='—'){var sl=v.sleep;h+='<div class="evening"><div class="ev-h">🛏 Ce soir · '+esc(sl.nm)+'</div>'+(sl.addr?'<div class="m">'+esc(sl.addr)+'</div>':'')+(sl.ci?'<div class="m">Enregistrement : '+esc(sl.ci)+' · départ : '+esc(sl.co||'')+'</div>':'')+(sl.book?'<div class="m">🎫 Booking '+esc(sl.book)+(sl.pin?' · PIN '+esc(sl.pin):'')+copyBtn(sl.book+(sl.pin?' PIN '+sl.pin:''))+'</div>':'')+(sl.phone?'<div class="m">☎ <a href="tel:'+esc(sl.phone.replace(/\s/g,''))+'">'+esc(sl.phone)+'</a></div>':'')+'<div class="lf-actions"><button class="lk" data-fly="'+sl.ll[0]+','+sl.ll[1]+',16">🗺 Carte</button>'+(sl.addr?copyBtn(sl.addr):'')+'</div></div>'}
 h+='<div class="live-foot"><button class="lk" data-tab="res">🎫 Réservations</button><button class="lk" data-tab="plus">⋯ Plus</button></div></div>';
 return h}
function tabPlus(){function row(ic,tt,sub,attr){return '<button class="menubtn" '+attr+'><span class="menui">'+ic+'</span><span class="menut"><b>'+tt+'</b><small>'+sub+'</small></span><span class="menuarr">›</span></button>'}
 var h='<h3>☰ Menu</h3><div class="m">Tout ce qui n’est pas dans l’agenda, la carte ou les réservations.</div>';
 h+='<h4>Voyage</h4><div class="menugrp">'+row('🛫','Départ & formalités','Formalités datées, check-in, avant départ','data-go="pra|#sec-form"')+row('🪪','Dossier & documents','Passeport, assurance, scans hors-ligne','data-go="pra|#sec-dossier"')+row('💳','Budget & paiements','Reste à payer et dépenses','data-tab="bud"')+row('📞','Contacts & urgences','Hôtels, transport, ambassades, urgences','data-go="pra|#sec-contacts"')+row('🎒','Checklist départ','10 points à cocher avant le sac','data-go="pra|#sec-checklist"')+'</div>';
 h+='<h4>Hors-ligne</h4><div class="menugrp">'+row('📴','Préparer hors-ligne','Télécharger tuiles, photos, fiches','data-go="pra|#sec-offline"')+row('🗂','Calques & carte','Afficher A/B/C, frontières, provinces','data-go-action="layers"')+'</div>';
 h+='<h4>Outils</h4><div class="menugrp">'+row('📅','Exporter le calendrier','Fichier .ics pour votre agenda','data-go-action="ics"')+row('💾','Sauvegarde / restauration','Exporter ou importer vos données','data-go="pra|#sec-data"')+row('⚙️','Réglages','Taille du texte, contraste, mode compact','data-go="pra|#sec-settings"')+row('ℹ️','À propos et licences','Sources, crédits, mode hors-ligne','data-go="pra|#sec-about"')+'</div>';
 return h}
function tabDay(){return S.day<0?tabDayFull():tabToday()}
function tabDayFull(){var i=S.day;
 if(i<0){var tot=0,h='<h3>🌏 Tout le voyage · '+N+' jours</h3><div class="m">Touchez un jour pour l’ouvrir sur la carte.</div>';var t=todayIdx();if(t<0)h+=departureCard();
  for(var d=0;d<N;d++){var v=V(d),c=dayCost(d);tot+=c.tot;h+='<div class="card" data-day="'+d+'" style="cursor:pointer"><b>J'+(d+1)+' · '+dl(d)+'</b> <span class="tag" style="color:'+(ccOf(v)==='MY'?'#2f9e6b':ccOf(v)==='TH'?'#e08a1e':'#6b5bd6')+'">'+ccOf(v)+'</span><br>'+esc(v.t)+(v.risk==='mod'?' <span class="tag o">frontière</span>':'')+'<div class="m">🛏️ '+(v.sleep&&v.sleep.nm!=='—'?esc(v.sleep.nm):'—')+' · ≈ '+fmtU(c.tot)+' pour 2</div></div>'}
  return h+'<div class="card"><b>Total estimé pour 2 : '+fmtU(tot)+'</b><div class="m">Hors vols Perth ↔ Asie. Détail : onglet Budget.</div></div>'}
 var v=V(i),c=dayCost(i),td=todayIdx();
 var h='<div class="hd"><div><div class="m">J'+(i+1)+' / '+N+' · '+dl(i)+(td===i?' · <b class="g">AUJOURD’HUI</b>':'')+'</div><h2>'+esc(v.t)+'</h2></div><div class="nv"><button data-nav="-1" aria-label="Jour précédent">◀</button><button data-nav="1" aria-label="Jour suivant">▶</button></div></div>';
 var paidSleep=(v.sleep&&v.sleep.paid)?c.s:0,due=Math.max(0,c.tot-paidSleep);
 h+='<div class="sum"><div>🛏️ Nuit<b>'+(v.sleep&&v.sleep.nm!=='—'?esc(v.sleep.nm):'—')+'</b><span class="sub">'+(paidSleep?'payé':'à régler')+'</span></div><div>💰 À régler aujourd’hui<b>≈ '+fmtU(due)+'</b>'+(paidSleep?'<span class="sub">jour pour 2 : ≈ '+fmtU(c.tot)+' (hôtel déjà payé)</span>':'')+'</div><div>🚆 Transports<b>'+fmtU(c.t)+'</b></div><div>🌅 Soleil '+esc(v.sun||'')+'<b>🎟️ Activités</b><span class="sub">'+(c.a>0?'≈ '+fmtU(c.a)+' pour 2':'gratuites')+'</span></div></div>';
 h+='<div class="daytools"><button class="lk" data-detailed="0">← Vue en direct</button><button class="lk" data-share="'+i+'">📤 Partager</button><button class="lk" data-printday="1">🖨 Imprimer</button>'+(v.focus?'<button class="lk" data-routeview>🗺 '+(S.dayRoute?'Vue locale':'Vue trajet')+'</button>':'')+'</div>';
 h+=sleepHtml(v);
 if(DAYS[i].alts){h+='<h4>Variante de la journée</h4>';vlist(i).forEach(function(o){var sel=(LS.get('var'+i,DAYS[i].var)===o.id);h+='<label class="card" style="display:block;border-color:'+(sel?'var(--ac)':'var(--bd)')+'"><input type="radio" name="var" value="'+o.id+'" '+(sel?'checked':'')+'> <b>'+esc(o.vlab)+'</b> '+(o.risk==='low'?'<span class="tag g">risque faible</span>':'<span class="tag o">risque modéré</span>')+(o.summary?'<div class="m">'+esc(o.summary)+'</div>':'')+'</label>'});}
 if(v.risk==='mod')h+='<div class="bn mod">⚠ <b>Passage de frontière — risque modéré.</b> Couloir Sadao–Hat Yai. <button class="lk" data-tab="bor">Voir l’analyse</button></div>';
 if(v.risk==='low')h+='<div class="bn low">✅ Variante qui évite le couloir à risque. <button class="lk" data-tab="bor">Détails</button></div>';
 (v.alerts||[]).forEach(function(a){h+='<div class="bn mod">⚠ '+esc(a)+'</div>'});
 h+=margHtml(v);
 if(td===i)h+=nowCard(i);
 h+=guideCard(v);
 var acts=actOfDay(i),as=acts.filter(function(x){return x.tier==='S'}),aa=acts.filter(function(x){return x.tier==='A'});if(as.length)h+='<h3>🎟 Activités GetYourGuide · S pas cher</h3><div class="m">Options pertinentes pour les timings du jour ; elles ne modifient pas les réservations.</div>'+as.map(actCardHtml).join('');if(aa.length)h+='<details class="more"><summary>🎟 GetYourGuide · A optionnels ('+aa.length+')</summary>'+aa.map(actCardHtml).join('')+'</details>';
 h+='<h3>Programme</h3><div class="liblegend m"><span class="dot" style="background:#e5342b"></span> A incontournable · <span class="dot" style="background:#f08c00"></span> B à voir · <span class="dot" style="background:#7a8aa0"></span> C option · suggestions de la bibliothèque autour de chaque étape</div><div class="tl">';
 v.pts.forEach(function(p,k){var K=KIND[p.k]||KIND.v,kb=kmBorder(p.ll[0],p.ll[1]);
  h+='<div class="st"><div class="nb" style="background:'+K[1]+'">'+(k+1)+'</div><div class="bd">'+photoHtml(p)+'<div class="tt"><span class="tm">'+esc(p.t||'')+'</span><span class="nm">'+K[0]+' '+esc(p.nm)+'</span>'+(p.rv?' <span class="tag g">Réservé</span>':'')+'</div>'+(p.d?'<div class="ds">'+esc(p.d)+'</div>':'')+(p.c&&p.c[0]&&p.k!=='f'?'<div class="nt">💰 <span class="cs">'+mon(p.c)+'</span> pour 2</div>':p.c&&p.c[0]?'<div class="nt">🍽️ ≈ '+mon(p.c)+' pour 2</div>':'')+(p.n?'<div class="nt">ℹ️ '+esc(p.n)+(p.cp?copyBtn(p.cp):'')+'</div>':'')+(p.ap?'<div class="nt">📍 position approximative</div>':'')+(kb<50&&p.ll[0]>0?'<div class="nt"><b class="'+(kb<20?'r':'o')+'">⚠ '+Math.round(kb)+' km de la frontière TH–KH</b></div>':'')+''+hrLine(p)+locLine(p)+'<div class="ac"><button class="lk" data-pt="'+k+'">🗺 Voir sur la carte</button><details class="more"><summary>Plus d’actions</summary><div class="more-in"><button class="lk" data-guide="'+k+'">🧭 Guider</button><a class="lk" href="'+geoLink(p)+'">📱 appli carte</a><a class="lk" target="_blank" rel="noopener" href="https://www.openstreetmap.org/directions?route=%3B'+p.ll[0]+'%2C'+p.ll[1]+'">Itinéraire ↗</a></div></details></div></div></div>';
  v.legs.forEach(function(l){if(l.a===k)h+=lgHtml(l)});h+=libStepHtml(i,k)});
 h+='</div>';if(v.pts.some(wkOf))h+='<div class="m">📷 Photos : Wikipédia / Wikimedia Commons (licences libres ; touchez une photo pour sa source). Téléchargées en ligne, puis gardées sur l’appareil.</div>';
 h+=enviesHtml(i);
 if(v.tips&&v.tips.length)h+=det('tips','💡 Astuces','<ul class="p">'+v.tips.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>',1);
 if(v.book&&v.book.length)h+=det('book','✅ À vérifier / réserver','<ul class="k">'+v.book.map(function(x,k){var id='bk'+i+'_'+k;return '<li><label><input type="checkbox" data-ck="'+id+'" '+(LS.get(id,false)?'checked':'')+'>'+esc(x)+'</label></li>'}).join('')+'</ul>',1);
 h+=det('note','📝 Notes','<textarea data-note="'+i+'" placeholder="Notes du jour (enregistrées sur cet appareil)">'+esc(LS.get('note'+i,''))+'</textarea>',1);
 h+=det('exp','💸 Dépenses réelles',expHtml(i),0);
 return h}
function nearby(v){var seen={},o=[];LIB.forEach(function(r){if(r[3]==='C')return;var m=1e9;v.pts.forEach(function(p){if(p.nofit)return;var d=hav(p.ll[0],p.ll[1],r[0],r[1]);if(d<m)m=d});if(m<3.5){var k=r[2].toLowerCase();if(seen[k])return;seen[k]=1;o.push(r.concat([m]))}});o.sort(function(a,b){return a[3]<b[3]?-1:a[3]>b[3]?1:a[6]-b[6]});return o.slice(0,12)}
function expHtml(i){var L0=LS.get('exp'+i,[]),s=0,h='';L0.forEach(function(e,k){s+=usd([e.a,e.c]);h+='<div class="m">'+esc(e.l||'—')+' · '+nf(e.a)+' '+SYM[e.c]+' <button class="lk" data-delexp="'+i+'_'+k+'">✕</button></div>'});
 return h+'<div style="display:flex;gap:5px;margin-top:5px"><input type="text" id="el" placeholder="Libellé" style="flex:2"><input type="number" id="ea" placeholder="Montant" style="flex:1"><select id="ec" style="flex:1">'+['USD','AUD','MYR','THB'].map(function(c){return '<option '+(c===(ccOf(DAYS[i])==='MY'?'MYR':ccOf(DAYS[i])==='TH'?'THB':'USD')?'selected':'')+'>'+c+'</option>'}).join('')+'</select><button class="bt" data-addexp="'+i+'">+</button></div>'+(s?'<div class="m">Total du jour : <b>'+fmtU(s)+'</b></div>':'')}
function tabTrip(){var w=S.w,h='<h3>⚖ Optimiseur facilité ↔ coût</h3><div class="m">Réglez le curseur : 0 = prix seul, 1 = équilibré (défaut), 3 = confort et sécurité d’abord. Score plus bas = meilleur ; ★ = option retenue dans l’itinéraire.</div><details class="more"><summary>Comment lire le score</summary><div class="m">Pour chaque trajet : coût pour 2 + curseur × (8 $ par heure + 10 $ par point d’inconfort sur 5 + 70 $ si risque modéré, 140 $ si élevé). Exemple : un vol à 130 $ qui fait gagner 4 h coûte « 130 + 32 » ; un minivan à 40 $ de 8 h coûte « 40 + 64 ». PLAN = option retenue.</div></details><div class="card"><div style="display:flex;justify-content:space-between" class="m"><span>0 · coût seul</span><b id="wv">curseur '+w.toFixed(1)+'</b><span>3 · confort / sécurité</span></div><input class="rg" type="range" min="0" max="3" step="0.1" value="'+w+'" id="wr"></div>';
 var ks=Object.keys(OPT).filter(function(k){return !OPT[k].s||OPT[k].s===SCEN}).sort(function(a,b){return OPT[a].d-OPT[b].d}),PLAN={L08:1};
 ks.forEach(function(k){var o=OPT[k],sc=o.o.map(function(x){var cu=x.c2?x.c2.reduce(function(s,c){return s+usd(c)},0):usd(x.c);return cu+w*(x.h*8+(5-x.e)*10+x.r*70)}),best=sc.indexOf(Math.min.apply(null,sc)),pl=o.pl!==undefined?o.pl:(PLAN[k]||0);
  h+='<div id="opt-'+k+'"><h4>J'+o.d+' · '+esc(o.t)+'</h4>';
  o.o.forEach(function(x,j){var cu=x.c2?x.c2.reduce(function(s,c){return s+usd(c)},0):usd(x.c);h+='<div class="opt'+(j===best?' best':'')+(j===pl?' plan':'')+'"><div><b>'+(j===best?'★ ':'')+esc(x.nm)+'</b><span class="pl">PLAN</span><div class="m">≈ '+x.h+' h · confort '+'★'.repeat(x.e)+'☆'.repeat(5-x.e)+(x.r===1?' · <span class="o">risque modéré</span>':x.r===2?' · <span class="r">risque élevé</span>':'')+(x.n?' · '+esc(x.n):'')+'</div></div><div style="text-align:right"><b>'+fmtU(cu)+'</b><div class="m">score '+Math.round(sc[j])+'</div></div></div>'});h+='</div>'});
 h+='<h3>🧭 Tous les trajets</h3><div class="leg-k">'+Object.keys(MODE).map(function(m){return '<span><i style="border-color:'+MODE[m][2]+'"></i>'+MODE[m][0]+' '+MODE[m][1]+'</span>'}).join('')+'</div>';
 var by={};for(var d=0;d<N;d++){var v=V(d);v.legs.forEach(function(l){if(l.m==='walk'||!l.c||!l.c[0]&&pathKm(legPath(v,l))<5)return;h+='<div class="m" style="padding:3px 0;border-bottom:1px solid var(--bd)"><a href="#" data-day="'+d+'">J'+(d+1)+'</a> '+(MODE[l.m]||MODE.bus)[0]+' <b>'+esc(l.nm)+'</b> · '+esc(l.dur||'')+' · '+(l.c&&l.c[0]?'<b>'+fmtU(usd(l.c))+'</b>':'inclus')+'</div>';by[l.m]=(by[l.m]||0)+usd(l.c||[0,'USD'])})}
 h+='<h4>Total par mode</h4>'+Object.keys(by).sort(function(a,b){return by[b]-by[a]}).map(function(m){return '<div class="m">'+MODE[m][0]+' '+MODE[m][1]+' : <b>'+fmtU(by[m])+'</b></div>'}).join('');return h}
function dayCostFor(i,vid){var o=LS.get('var'+i,null);LS.set('var'+i,vid);var c=dayCost(i).tot;if(o===null)try{localStorage.removeItem('vg27:var'+i)}catch(e){}else LS.set('var'+i,o);return c}
function tmin(s){var m=/(\d{1,2})\s*[:h]\s*(\d{2})/.exec(s||'');return m?+m[1]*60+ +m[2]:null}
function nowCard(i){var n=new Date(),cur=n.getHours()*60+n.getMinutes(),v=V(i),nx=null,pv=null;v.pts.forEach(function(p,k){var t=tmin(p.t);if(t===null)return;if(t<=cur)pv=[p,k];else if(!nx)nx=[p,k,t]});
 var h='<div class="card" style="border-left:6px solid var(--ac)" role="region" aria-label="Maintenant"><b>⏱ Maintenant</b> <span class="m">('+('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)+', heure de l’appareil)</span>';
 if(pv)h+='<div class="m">Dernière étape : <b>'+esc(pv[0].nm)+'</b> ('+esc(pv[0].t)+')</div>';
 if(nx){var lg=v.legs.filter(function(l){return l.b===nx[1]})[0];h+='<div><b>Prochaine : '+esc(nx[0].nm)+'</b> à '+esc(nx[0].t)+' (dans '+Math.floor((nx[2]-cur)/60)+' h '+('0'+((nx[2]-cur)%60)).slice(-2)+')</div>'+(lg?'<div class="m">'+(MODE[lg.m]||MODE.bus)[0]+' '+esc(lg.nm)+(lg.dur?' · '+esc(lg.dur):'')+(lg.w?' · '+esc(lg.w):'')+'</div>':'')+(nx[0].d?'<div class="m">'+esc(nx[0].d)+'</div>':'')}
 else h+='<div class="m">Plus d’étape horodatée aujourd’hui. Nuit : '+(v.sleep&&v.sleep.nm!=='—'?esc(v.sleep.nm):'—')+'.</div>';
 return h+'</div>'}
function dayText(i){var v=V(i),c=dayCost(i),t='J'+(i+1)+' · '+dl(i)+' · '+v.t+'\n';v.pts.forEach(function(p){t+=(p.t?p.t+'  ':'')+p.nm+(p.rv?' [Réservé]':'')+(p.d?' — '+p.d:'')+'\n'});v.legs.forEach(function(l){t+='→ '+l.nm+(l.rv?' [Réservé]':'')+(l.dur?' ('+l.dur+')':'')+(l.c&&l.c[0]?' ≈ '+fmtU(usd(l.c)):'')+(l.w?' · '+l.w:'')+'\n'});(v.alerts||[]).forEach(function(x){t+='⚠ '+x+'\n'});var dlb=window.DAYLIB&&window.DAYLIB[i];if(dlb&&dlb.steps){Object.keys(dlb.steps).forEach(function(sk){dlb.steps[sk].forEach(function(x){if(x.t!=='C')t+='↳ détour bibliothèque · '+(x.ord?x.ord+'. ':'')+x.t+' · '+x.n+(x.leg_dur?' ('+fmtDur(x.leg_dur)+' / '+fmtDistM(x.leg_dist)+')':'')+'\n'})})}if(v.sleep&&v.sleep.nm!=='—')t+='Nuit : '+v.sleep.nm+'\n';return t+'Budget du jour pour 2 ≈ '+fmtU(c.tot)}
function tabBud(){var cat={t:0,a:0,s:0,f:0},cn={MY:0,TH:0,KH:0},rows='';for(var d=0;d<N;d++){var c=dayCost(d),v=V(d);cat.t+=c.t;cat.a+=c.a;cat.s+=c.s;cat.f+=c.f;cn[ccOf(v)]+=c.tot;rows+='<tr data-day="'+d+'" style="cursor:pointer"><td>J'+(d+1)+'</td><td>'+esc(v.t)+'</td><td style="text-align:right"><b>'+nf(inCur(c.tot))+'</b></td></tr>'}
 var tot=cat.t+cat.a+cat.s+cat.f,sp=0;for(var d2=0;d2<N;d2++)LS.get('exp'+d2,[]).forEach(function(e){sp+=usd([e.a,e.c])});
 var seg=[['Transports',cat.t,'#2563eb'],['Activités',cat.a,'#ea580c'],['Hébergement',cat.s,'#475569'],['Repas & divers',cat.f,'#16a34a']];
 var h='<h3>💰 Budget estimé pour 2</h3><div class="card paycard" id="sec-pay"><b>💳 Reste à payer / carte à provisionner</b>'+unpaidRows()+'</div><div class="card"><div style="font-size:1.5rem;font-weight:800">'+fmtU(tot)+'</div><div class="m">+10-15 % d’imprévus ≈ '+fmtU(tot*1.125)+' · hors vols Perth ↔ Asie</div><div class="bar2" style="margin-top:7px">'+seg.map(function(s){return '<i style="width:'+(s[1]/tot*100)+'%;background:'+s[2]+'"></i>'}).join('')+'</div>'+seg.map(function(s){return '<div class="m"><span class="dot" style="background:'+s[2]+'"></span>'+s[0]+' : <b>'+fmtU(s[1])+'</b></div>'}).join('')+'</div>';
 h+='<div class="card">'+Object.keys(cn).map(function(k){return '<div class="m">'+CC[k]+' : <b>'+fmtU(cn[k])+'</b></div>'}).join('')+'<div class="m">Dépensé (carnet de dépenses) : <b>'+fmtU(sp)+'</b></div></div>';
 var sp9=0;for(var q=0;q<N;q++)sp9+=0;var vd='';(function(){var d=DAYS[8];if(!d||!d.alts)return;var base=dayCostFor(8,d.var),r=vlist(8).map(function(o){return '<div class="m">Variante '+o.id+' : <b>'+fmtU(dayCostFor(8,o.id))+'</b> ('+(dayCostFor(8,o.id)>=base?'+':'−')+fmtU(Math.abs(dayCostFor(8,o.id)-base))+' vs plan)</div>'});vd='<h4>Coût du jour 9 par variante</h4>'+r.join('')})();
 h+='<div class="card"><b>Exclus du budget</b><div class="m">Vols (tous déjà réservés), assurance, visas (e-visa Cambodge ≈ 30 USD/pers.), vaccins, achats, imprévus. Les prix « ≈ » sont des estimations ; voir l’onglet Pratique pour ce qui n’est pas vérifié.</div>'+(sp>tot?'<div class="m" style="color:var(--red)"><b>⚠ Les dépenses réelles ('+fmtU(sp)+') dépassent le budget estimé.</b></div>':'')+'</div>'+vd;
 h+='<h4>Devise d’affichage et taux</h4><select id="cur">'+['AUD','USD','MYR','THB'].map(function(c){return '<option '+(c===S.cur?'selected':'')+'>'+c+'</option>'}).join('')+'</select><div class="m">Valeur en USD d’une unité (modifiable) :</div><div style="display:flex;gap:5px">'+['AUD','MYR','THB'].map(function(c){return '<div style="flex:1"><span class="m">1 '+c+' =</span><input type="number" step="0.001" data-rate="'+c+'" value="'+RATES[c]+'"></div>'}).join('')+'</div>';
 h+='<h4>Par jour ('+SYM[S.cur]+')</h4><table>'+rows+'</table><div class="m">Estimations « ≈ » à confirmer ; tarifs étrangers, saison haute et change peuvent varier.</div>';return h}
function tabBor(){var C=['#1f7a3d','#e08a1e','#b3261e'],h='<h3>🛂 Passages de frontière · risque et sécurité</h3><div class="m">Analyse fondée sur des avis officiels et la presse (novembre 2026). Cliquez un passage pour le détail ; revérifiez avant chaque voyage.</div>';
 BORDERS.forEach(function(b){h+='<details class="card bordercard" style="border-left:6px solid '+C[b.lvl]+'"><summary><b>'+esc(b.t)+'</b> <span class="tag" style="color:'+C[b.lvl]+'">'+b.lab+'</span><div class="m" style="margin-top:3px">'+esc(b.resume)+'</div></summary><ul class="p">'+b.faits.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="bn '+(b.lvl===0?'low':b.lvl===1?'mod':'hi')+'"><b>Décision :</b> '+esc(b.regle)+'</div><ul class="p">'+b.conseils.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><button class="lk" data-fly="'+b.lat+','+b.lng+',9">🗺 voir sur la carte</button></details>'});
 h+='<h3>📏 Étapes proches de la frontière TH–KH</h3>';var rows=[];DAYS.forEach(function(d,i){var v=V(i);v.pts.forEach(function(p){if(p.nofit||p.ll[0]<0)return;var k=kmBorder(p.ll[0],p.ll[1]);if(k<60)rows.push([k,i,p.nm])})});rows.sort(function(a,b){return a[0]-b[0]});
 h+=rows.map(function(r){return '<div class="m">J'+(r[1]+1)+' · '+esc(r[2])+' : <b class="'+(r[0]<20?'r':r[0]<50?'o':'')+'">'+Math.round(r[0])+' km</b></div>'}).join('')||'<div class="m">Aucune.</div>';
 h+='<h3>Sources</h3><ul class="p">'+SOURCES.map(function(s){return '<li><a target="_blank" rel="noopener" href="'+s[1]+'">'+esc(s[0])+'</a></li>'}).join('')+'</ul>';return h}
function ficheHtml(r){var b='<div class="m">'+esc(r.dates)+' · <b>'+esc(r.amount)+'</b> · <b>'+esc(r.pay)+'</b></div>';
 if(r.refs)b+='<div class="m">🎫 '+esc(r.refs)+copyBtn(r.refs)+'</div>';
 if(r.contact)b+='<div class="m">☎ '+esc(r.contact)+(r.contact.length<70?copyBtn(r.contact):'')+'</div>';
 if(r.hours)b+='<div class="m">⏱ '+esc(r.hours)+'</div>';
 if(r.gps)b+='<div class="m">📍 '+esc(r.gps)+'</div>';
 if(r.notes)b+='<div class="m">'+esc(r.notes)+'</div>';
 return det('res_'+r.id,r.cat+' · '+esc(r.title),b,0)}
function tabRes(){var grp={},ord=[];BOOK.forEach(function(b){if(!grp[b[2]]){grp[b[2]]=[];ord.push(b[2])}grp[b[2]].push(b)});var tot=0,h='<h3>🎫 Réservations et échéances</h3>';
 ord.forEach(function(g){h+='<h4>'+esc(g)+'</h4><ul class="k reslist">'+grp[g].map(function(b){if(b[4])tot+=usd(b[4]);return '<li><label><input type="checkbox" data-ck="'+b[0]+'" '+(LS.get(b[0],false)?'checked':'')+'><span><b>'+esc(b[1])+'</b><br><span class="m">'+esc(b[3])+(b[4]&&b[4][0]?' · '+mon(b[4])+' pour 2':'')+(b[5]?' · <a href="#" data-day="'+(b[5]-1)+'">J'+b[5]+'</a>':'')+'</span></span></label></li>'}).join('')+'</ul>'});
 h+='<div class="card">Coût cumulé des billets listés : <b>'+fmtU(tot)+'</b> pour 2</div>';
 if(window.RES&&window.RES.length)h+='<h3>📇 Fiches détaillées</h3><div class="m">Numéros de réservation, codes confidentiels, PNR, téléphones, horaires, GPS et statuts de paiement — tout est ici, hors-ligne.</div>'+window.RES.map(ficheHtml).join('');
 return h}
var CHECKIN_FLIGHTS=[
 {id:'f1',date:'2027-01-03',time:'04:40',lab:'Perth T1 → Kuala Lumpur T2 · AirAsia AK605 · PNR NJPWKH'},
 {id:'f2',date:'2027-01-10',time:'14:45',lab:'Penang T1 → Phuket · AirAsia AK1820 · PNR HING8X'},
 {id:'f3',date:'2027-01-15',time:'15:55',lab:'Surat Thani T1 → Bangkok DMK T2 · Thai AirAsia FD3232 · PNR VYR24F'},
 {id:'f4',date:'2027-01-19',time:'15:50',lab:'Bangkok DMK T1 → Siem Reap · Thai AirAsia FD614 · PNR TY3P5V'},
 {id:'f5',date:'2027-01-29',time:'07:20',lab:'Phnom Penh → KL T2 → Perth · KT163 + AK606 · PNR QJET2X'}
];
var FORM_META=[
 {when:'Avant le départ',to:'2027-01-02'},
 {when:'Avant le départ (retour prévu le 29 janv.)',to:'2027-01-02'},
 {from:'2026-12-31',to:'2027-01-02',when:'Fenêtre 31 déc. → 2 janv. 2027'},
 {from:'2027-01-08',to:'2027-01-10',when:'Fenêtre 8 → 10 janv. 2027'},
 {to:'2027-01-19',when:'Avant le 19 janv. 2027 (e-Visa + formulaire d’arrivée)'},
 {to:'2027-01-02',when:'Avant le départ'},
 {when:'À télécharger / imprimer avant le départ'}
];
function dparse(s){var p=String(s||'').split('-');return p.length===3?new Date(+p[0],+p[1]-1,+p[2]):null}
function dnow(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function dlabel(d){return d.getDate()+' '+MON[d.getMonth()]+(d.getFullYear()!==2027?' '+d.getFullYear():'')}
function formBadge(k){var m=FORM_META[k]||{},done=LS.get('fm'+k,false);if(done)return '<span class="tag g">fait</span>';var now=dnow(),to=dparse(m.to),from=dparse(m.from);if(to&&now>to)return '<span class="tag r">échéance dépassée</span>';if(from&&now>=from&&to&&now<=to)return '<span class="tag o">à faire maintenant</span>';if(to)return '<span class="tag">à faire avant le '+dlabel(to)+'</span>';return '<span class="tag">à faire</span>'}
function formRow(x,k){var m=FORM_META[k]||{};return '<div class="card formcard"><label class="fc-top"><input type="checkbox" data-ck="fm'+k+'" '+(LS.get('fm'+k,false)?'checked':'')+'><span><b>'+esc(x)+'</b> '+formBadge(k)+'</span></label>'+(m.when?'<div class="m">⏰ '+esc(m.when)+'</div>':'')+'<input type="text" data-note="ref_fm'+k+'" value="'+esc(LS.get('noteref_fm'+k,'')||'')+'" placeholder="N° de confirmation / référence (optionnel)" aria-label="Référence pour : '+esc(x)+'"></div>'}
function dossierHtml(){function fld(id,lab,ph){return '<label class="dossf"><span>'+lab+'</span><input type="text" data-note="pf_'+id+'" value="'+esc(LS.get('notepf_'+id,'')||'')+'" placeholder="'+ph+'" autocomplete="off"></label>'}
 return '<h3 id="sec-dossier">🪪 Dossier personnel & documents</h3><div class="card"><div class="m">Remis à zéro si les données du site sont effacées. Vide = à compléter.</div>'+
  fld('passport','N° de passeport','ex. AB1234567')+fld('pexp','Expiration du passeport','JJ/MM/AAAA')+
  fld('visa','Visa / e-Visa & réf.','n° ou référence')+fld('ins','Assurance voyage · n° de police','n° de contrat')+
  fld('insphone','Assistance 24/7 · téléphone','+33 …')+fld('urgname','Contact d’urgence (nom)','prénom et nom')+
  fld('urgphone','Contact d’urgence · téléphone','+61 …')+fld('allergy','Allergies / traitement / groupe sanguin','à savoir en cas d’urgence')+
 '</div>'+
 '<div class="card"><b>📎 Pièces jointes hors-ligne</b><div class="m">Scans et PDF conservés sur cet appareil (IndexedDB) : passeport, assurance, e-Visa, confirmations.</div><label class="bt s" style="display:inline-block;cursor:pointer">Ajouter des fichiers<input type="file" id="docIn" multiple style="display:none"></label><div id="docList" class="doclist"><div class="m">Chargement…</div></div></div>'}
function flightRows(){return CHECKIN_FLIGHTS.map(function(f){var done=LS.get('ci_'+f.id,false);return '<div class="card formcard"><label class="fc-top"><input type="checkbox" data-ck="ci_'+f.id+'" '+(done?'checked':'')+'><span><b>'+esc(f.lab)+'</b> <span class="tag">'+esc(f.date.split('-').reverse().join('/'))+' · '+esc(f.time)+'</span> '+(done?'<span class="tag g">check-in fait</span>':'<span class="tag o">check-in à faire</span>')+'</span></label><div class="m"><a class="lk" target="_blank" rel="noopener" href="https://www.airasia.com/check-in">Ouvrir le check-in AirAsia ↗</a> · billet PDF à télécharger hors-ligne.</div></div>'}).join('')}
function unpaidRows(){var R=(window.RES||[]).filter(function(r){return r.cat&&r.cat.indexOf('Hébergement')>=0&&r.pay!=='Payé'});if(!R.length)return '<div class="m">Tout est payé.</div>';return R.map(function(r){return '<label class="payrow"><input type="checkbox" data-ck="pay_'+r.id+'" '+(LS.get('pay_'+r.id,false)?'checked':'')+'><span><b>'+esc(r.title)+'</b> — '+esc(r.amount)+'<br><span class="m">'+esc(r.pay)+' · '+esc(r.dates)+'</span></span></label>'}).join('')}
var PAY_AMOUNT={h3:23.94,h7:75.52,h9:76.91,h10:87.97,h12:86,h13:40.23};
var DOSSIER_FIELDS=['passport','pexp','visa','ins','insphone','urgname','urgphone','allergy'];
var PREP_ITEMS=['eSIM / carte SIM locale activée','Adaptateur de prise (Malaisie / Thaïlande / Cambodge)','Batterie externe et chargeurs','Espèces + carte bancaire internationale','Médicaments et ordonnances','Copies papier : passeport, assurance, e-Visa','Sacs : 40 L cabine + sac 15 kg soute','Transfert Siem Reap SAI → Angkor Piseth réservé','Sauvegarde JSON exportée','Test hors-ligne en mode avion effectué'];
function dossierCount(){var n=0;DOSSIER_FIELDS.forEach(function(f){if((LS.get('note'+'pf_'+f,'')||'').trim())n++});return n}
function unpaidList(){return (window.RES||[]).filter(function(r){return r.cat&&r.cat.indexOf('Hébergement')>=0&&r.pay!=='Payé'})}
function unpaidTotal(){var t=0;unpaidList().forEach(function(r){if(!LS.get('pay_'+r.id,false))t+=PAY_AMOUNT[r.id]||0});return t}
function departureCard(){var t=todayIdx();if(t>=0)return '';var j=-t;var fd=0;PRAT.form.forEach(function(_,k){if(LS.get('fm'+k,false))fd++});var cd=0;CHECKIN_FLIGHTS.forEach(function(f){if(LS.get('ci_'+f.id,false))cd++});var up=unpaidList(),pd=up.filter(function(r){return LS.get('pay_'+r.id,false)}).length;var rest=unpaidTotal();var dcn=dossierCount(),docs=LS.get('docsCount',0);var lb=LS.get('lastBackup',0);var lbt=lb?new Date(lb).toLocaleDateString('fr-FR'):'jamais';
 var tips=[];if(j<=2){tips.push('Faire les formalités encore ouvertes (MDAC/TDAC/e-Visa selon échéance).');tips.push('Check-in vols et billets PDF hors-ligne.');tips.push('Exporter la sauvegarde JSON et tester en mode avion.')}
 return '<div class="depcard"><div class="dep-h">🛫 Départ dans <b>'+j+' jour'+(j>1?'s':'')+'</b></div><div class="dep-g"><div>📋 Formalités <b>'+fd+'/'+PRAT.form.length+'</b></div><div>✈️ Check-in <b>'+cd+'/'+CHECKIN_FLIGHTS.length+'</b></div><div>💳 Hôtels à régler <b>'+(up.length-pd)+' · ≈ '+nf(rest)+' A$</b></div><div>🪪 Dossier <b>'+dcn+'/'+DOSSIER_FIELDS.length+'</b> · 📎 <b>'+docs+'</b></div><div>📴 Hors-ligne <b id="depOff">…</b></div><div>💾 Sauvegarde <b>'+esc(lbt)+'</b></div></div>'+(tips.length?'<ul class="p">'+tips.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'')+'<div class="lf-actions"><button class="bt" data-tab="pra">Ouvrir les formalités</button><button class="bt s" data-tab="bud">Voir les paiements</button></div></div>'}
function contactsHtml(){var R=window.RES||[];var hotels=R.filter(function(r){return r.contact&&r.cat&&r.cat.indexOf('Hébergement')>=0});var h='<h3 id="sec-contacts">📞 Contacts utiles</h3><div class="card"><b>Compagnies & plateformes</b><ul class="p"><li>AirAsia / Thai AirAsia / AirAsia Cambodia : <a class="lk" target="_blank" rel="noopener" href="https://www.airasia.com/contact-us">aide en ligne ↗</a> · <a class="lk" target="_blank" rel="noopener" href="https://www.airasia.com/check-in">check-in ↗</a></li><li>Giant Ibis : <a class="lk" href="tel:+855969993333">+855 96 999 3333</a> · <a class="lk" target="_blank" rel="noopener" href="https://www.giantibis.com/">site ↗</a></li><li>12Go : <a class="lk" target="_blank" rel="noopener" href="https://12go.asia/">site ↗</a></li><li>Booking.com : <a class="lk" target="_blank" rel="noopener" href="https://www.booking.com/">site ↗</a> · Trip.com : <a class="lk" target="_blank" rel="noopener" href="https://www.trip.com/">site ↗</a></li><li>Panha (transfert STAY SWEET → Techo) : <a class="lk" href="tel:+85512292221">+855 12 292 221</a></li><li>Khao Sok Eco House : <a class="lk" href="tel:+66979689511">+66 97 968 9511</a></li><li>Angkor Piseth (transfert SAI) : <a class="lk" href="tel:+85593300240">+855 93 300 240</a></li></ul></div>';
 h+='<div class="card"><b>Hôtels</b>'+hotels.map(function(r){var ph=String(r.contact||'').split('/')[0].trim();return '<div class="payrow"><span><b>'+esc(r.title)+'</b><br><a class="lk" href="tel:'+esc(ph.replace(/\s/g,''))+'">'+esc(ph)+'</a></span></div>'}).join('')+'</div>';
 return h}
function prepChecklistHtml(){return '<h3 id="sec-checklist">🎒 Checklist départ</h3><div class="card">'+PREP_ITEMS.map(function(x,k){return '<label class="payrow"><input type="checkbox" data-ck="prep'+k+'" '+(LS.get('prep'+k,false)?'checked':'')+'><span>'+esc(x)+'</span></label>'}).join('')+'</div>'}
function offlineSummary(){return tcount().then(function(n){var p=Object.keys(WKC||{}).length, c=Object.keys(WPM||{}).length;return 'Tuiles '+n+' · photos '+p+' · fiches '+c+' · docs '+LS.get('docsCount',0)})}
function offlineCheck(){var st=$('#offStatus');var say=function(x){if($('#offStatus'))$('#offStatus').textContent=x;toast(x)};say('Vérification du mode hors-ligne…');var swp=new Promise(function(res){if(!('serviceWorker' in navigator))return res(null);var d=false;var tm=setTimeout(function(){if(!d){d=true;res(null)}},1800);navigator.serviceWorker.ready.then(function(r){if(!d){d=true;clearTimeout(tm);res(r)}}).catch(function(){if(!d){d=true;clearTimeout(tm);res(null)}})});Promise.all([tcount(),docAll(),swp]).then(function(a){var n=a[0],docs=a[1].length,sw=a[2];say('Hors-ligne : '+n+' tuiles · '+docs+' documents · SW '+(sw?'actif':'en cours')+' · photos '+Object.keys(WKC||{}).length+' · fiches '+Object.keys(WPM||{}).length)})}
function icsEsc(s){return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n')}
function buildICS(){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Voyage Asie 2027//FR','CALSCALE:GREGORIAN'];
 CHECKIN_FLIGHTS.forEach(function(f){var d=f.date.replace(/-/g,''),hm=f.time.replace(':','')+'00';var end=f.id==='f5'?'20270129T195500':'2027010'+'0';L.push('BEGIN:VEVENT','UID:'+f.id+'@voyage-asie-2027','DTSTAMP:20270101T000000Z','DTSTART;VALUE=DATE-TIME:'+d+'T'+hm,'SUMMARY:'+icsEsc('✈️ '+f.lab),'DESCRIPTION:'+icsEsc('Vol '+f.lab+' — PNR dans l’app'),'END:VEVENT')});
 DAYS.forEach(function(day,i){var v=V(i),dt=day.d.replace(/-/g,'');L.push('BEGIN:VEVENT','UID:jour'+(i+1)+'@voyage-asie-2027','DTSTAMP:20270101T000000Z','DTSTART;VALUE=DATE:'+dt,'DTEND;VALUE=DATE:'+dt,'SUMMARY:'+icsEsc('J'+(i+1)+' · '+v.t),'DESCRIPTION:'+icsEsc((v.sleep&&v.sleep.nm&&v.sleep.nm!=='—'?'Nuit : '+v.sleep.nm:'')),'END:VEVENT')});
 var hb=[],last=null;
 DAYS.forEach(function(day,i){var v=V(i),sn=(v.sleep&&v.sleep.nm&&v.sleep.nm!=='—')?v.sleep.nm:null;if(sn&&sn===last){hb[hb.length-1].end=i}else if(sn){hb.push({nm:sn,start:i,end:i});last=sn}else last=null});
 hb.forEach(function(x){var ds=DAYS[x.start].d.replace(/-/g,'');var de=DAYS[Math.min(N-1,x.end+1)].d.replace(/-/g,'');L.push('BEGIN:VEVENT','UID:hotel'+x.start+'@voyage-asie-2027','DTSTAMP:20270101T000000Z','DTSTART;VALUE=DATE:'+ds,'DTEND;VALUE=DATE:'+de,'SUMMARY:'+icsEsc('🛏 '+x.nm),'DESCRIPTION:'+icsEsc('Hébergement — détails dans l’app'),'END:VEVENT')});
 L.push('END:VCALENDAR');return L.join('\r\n')}
function docDb(){return new Promise(function(res){try{var r=indexedDB.open('vg27docs',1);r.onupgradeneeded=function(){var db=r.result;if(!db.objectStoreNames.contains('docs'))db.createObjectStore('docs',{keyPath:'id'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){res(null)}}catch(e){res(null)}})}
function docAll(){return docDb().then(function(db){return db?new Promise(function(res){try{var q=db.transaction('docs').objectStore('docs').getAll();q.onsuccess=function(){res(q.result||[])};q.onerror=function(){res([])}}catch(e){res([])}}):[]})}
function docPut(it){return docDb().then(function(db){if(!db)return;try{var tx=db.transaction('docs','readwrite');tx.objectStore('docs').put(it)}catch(e){}})}
function docDel(id){return docDb().then(function(db){if(!db)return;try{db.transaction('docs','readwrite').objectStore('docs').delete(id)}catch(e){}})}
function docsRender(){var el=$('#docList');if(!el)return;docAll().then(function(ds){LS.set('docsCount',ds.length);if(!$('#docList'))return;if(!ds.length){el.innerHTML='<div class="m">Aucun document ajouté.</div>';return}el.innerHTML=ds.map(function(d){return '<div class="docrow"><span>'+esc(d.name)+'</span><span class="m">'+Math.round((d.size||0)/1024)+' Ko</span><button class="lk" data-docopen="'+esc(d.id)+'">Ouvrir</button><button class="lk" data-docdel="'+esc(d.id)+'" aria-label="Supprimer">✕</button></div>'}).join('');$$('[data-docopen]',el).forEach(function(b){b.onclick=function(){docAll().then(function(L){var d=L.filter(function(x){return x.id===b.dataset.docopen})[0];if(!d)return;var u=URL.createObjectURL(d.blob);var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.click();setTimeout(function(){URL.revokeObjectURL(u)},60000)})}});$$('[data-docdel]',el).forEach(function(b){b.onclick=function(){docDel(b.dataset.docdel).then(docsRender)}})})}
function cacheOneTile(t){var key=osm.options.tag+t.join('/');return tget(key).then(function(h){if(h)return true;return fetch(URLT.replace('{z}',t[0]).replace('{x}',t[1]).replace('{y}',t[2]).replace('{s}','abc'[t[1]%3])).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){tput(key,b);return true})}).catch(function(){return false})}
function prepAll(){if(!navigator.onLine){toast('Hors-ligne : impossible de télécharger.');return}var st=$('#offStatus'),say=function(x){if($('#offStatus'))$('#offStatus').textContent=x;toast(x)};
 var seen={},ts=[];DAYS.forEach(function(d,i){var v=V(i);v.pts.forEach(function(p){if(!p.ll||!p.ll[0])return;var r=p.ll[0].toFixed(4)+','+p.ll[1].toFixed(4);if(seen[r])return;seen[r]=1;var c11=map.project(p.ll,11).divideBy(256).floor();ts.push([11,c11.x,c11.y]);var c13=map.project(p.ll,13).divideBy(256).floor();for(var x=-1;x<=1;x++)for(var y=-1;y<=1;y++)ts.push([13,c13.x+x,c13.y+y])})});
 var total=ts.length,done=0,fail=0;say('Préparation hors-ligne : '+total+' tuiles…');
 (function nt(){if(!ts.length){say('Tuiles '+done+'/'+total+' (échecs '+fail+') · photos des étapes…');return wkLoad(allWk()).then(function(){return prepWaypoints()})}var t=ts.shift();cacheOneTile(t).then(function(ok){ok?done++:fail++;if((done+fail)%25===0)say('Tuiles '+(done+fail)+'/'+total+'…');setTimeout(nt,60)})})()}
function prepWaypoints(){var wps=(window.LIB||[]).filter(function(r){return r[3]==='A'||r[3]==='B'}).map(function(r){return wpFromLib(r)});var n=wps.length,done=0;return new Promise(function(res){function nx(){if(!navigator.onLine||!wps.length){if($('#offStatus'))$('#offStatus').textContent='Hors-ligne prêt : '+done+'/'+n+' fiches A/B pré-cachées.';toast('Hors-ligne prêt : '+done+'/'+n+' fiches.');res();return}var w=wps.shift();wpLoadMedia(w).catch(function(){}).then(function(){done++;if(done%8===0&&$('#offStatus'))$('#offStatus').textContent='Photos fiches A/B : '+done+'/'+n+'…';setTimeout(nx,80)})}nx()})}
function tabPra(){var P=PRAT,h=dossierHtml();
 h+='<h3 id="sec-checkin">✈️ Check-in vols</h3>'+flightRows();
 h+='<h3 id="sec-form">📋 Formalités & échéances</h3>'+P.form.map(function(x,k){return formRow(x,k)}).join('');
 h+='<h3 id="sec-urg">🆘 Urgences</h3><div class="card" style="border-left:6px solid var(--red)">'+P.urgences.map(function(u){return '<div><b>'+esc(u[0])+'</b> : '+esc(u[1])+'</div>'}).join('')+'<div class="m">À confirmer avant le départ.</div></div>';
 function ul(t,a){return '<h3>'+t+'</h3><ul class="p">'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'}

 h+='<h3>🛂 Avis officiels (lus le 15 déc. 2026)</h3>'+P.avis.map(function(x){return '<details class="card bordercard"><summary><b>'+esc(x[0])+'</b></summary>'+esc(x[1])+'</details>'}).join('')+ul('Conflit de sources',P.conflit)+'<h3>🔗 Sites officiels</h3><ul class="p">'+P.liens.map(function(x){return '<li>'+esc(x[0])+' : <a href="'+esc(x[1])+'" target="_blank" rel="noopener">'+esc(x[1])+'</a></li>'}).join('')+'</ul><h3>🏛 Consulats et urgences</h3>'+P.consul.map(function(x){return '<div class="m"><b>'+esc(x[0])+'</b> : '+esc(x[1])+'</div>'}).join('')+ul('📆 Jours fériés',P.fetes.map(function(x){return x[0]+' : '+x[1]}))+ul('❓ Questions à poser à l’assureur',P.assur)+ul('⚠ Ce qui n’est pas vérifié',P.incert);
 h+=ul('💵 Argent',P.argent)+ul('🩺 Santé',P.sante)+ul('🔒 Sécurité',P.secu)+ul('🎒 Bagages',P.bag);
 h+='<h3>🗣 Mots utiles</h3><table><tr><th></th><th>Malais</th><th>Thaï</th><th>Khmer</th></tr>'+P.mots.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
 h+='<h3>🔁 Plans B</h3>'+P.planb.map(function(x){return '<details class="card bordercard"><summary><b>'+esc(x[0])+'</b></summary>'+esc(x[1])+'</details>'}).join('');
 h+=prepChecklistHtml();h+=contactsHtml();
 h+='<h3 id="sec-settings">⚙ Réglages</h3><div class="card"><label class="m">Taille du texte <input type="range" min="0" max="3" step="1" id="sTxt" value="'+LS.get('txt',0)+'" aria-label="Taille du texte"></label><label style="display:block"><input type="checkbox" id="sHc" '+(LS.get('hc',false)?'checked':'')+'> Contraste élevé</label><label style="display:block"><input type="checkbox" id="sCp" '+(LS.get('cp',false)?'checked':'')+'> Mode compact (masque les descriptions longues)</label></div><h3>ℹ️ À propos et licences</h3><div class="card"><ul class="p"><li>Application libre et gratuite : pas de compte, pas de suivi, vos notes et dépenses restent sur l’appareil. Seules les tuiles OpenStreetMap et les photos Wikipédia sont demandées en ligne (ces serveurs voient votre adresse IP).</li><li>Carte : Leaflet 1.9 (licence BSD-2) ; fond vectoriel et routes, rails, rivières, villes, provinces : Natural Earth (domaine public) ; tuiles : © contributeurs OpenStreetMap (ODbL), serveur OSM France ; bibliothèque de lieux : votre atlas.</li><li>Prix, horaires et avis : voir « Ce qui n’est pas vérifié ». À reconfirmer avant chaque achat.</li><li>Pas de synchronisation entre téléphones (aucun serveur gratuit) : utilisez Exporter / Importer.</li></ul></div><h3 id="sec-data">💾 Mes données</h3><div class="card"><button class="bt" id="bExp">Exporter (JSON)</button> <button class="bt s" id="bImp">Importer</button> <button class="bt s" id="bCsv">Dépenses (CSV)</button> <button class="bt s" id="bPrint">Imprimer / PDF</button><input type="file" id="fImp" accept="application/json" style="display:none"><div class="m">Notes, cases, dépenses, taux, variantes : sauvegardez avant de changer de téléphone.</div></div>'+'<h3 id="sec-offline">📴 Mode hors-ligne</h3><div class="card"><ul class="p"><li>Tout le contenu est dans ce fichier : enregistrez-le sur le téléphone et ouvrez-le dans le navigateur.</li><li>Sans réseau, le fond vectoriel (pays, côtes, frontières) s’affiche toujours ; le GPS fonctionne aussi.</li><li>Avec réseau, les fonds OpenStreetMap s’affichent et sont gardés en mémoire pour le hors-ligne. Bouton « 🗂 → Mettre en cache la zone » pour préparer une ville (max 140 tuiles, usage modéré).</li><li>Notes, cases cochées, dépenses : stockées sur cet appareil.</li></ul><div class="m" id="cc">Tuiles en cache : …</div><div class="m" id="lastBk"></div><div style="margin-top:8px"><button class="bt" id="bPrepAll">Tout télécharger pour le départ</button> <button class="bt s" id="bICS">Exporter le calendrier (.ics)</button> <button class="bt s" id="bOffCheck">Vérifier le mode avion</button></div><div class="m" id="offStatus"></div></div>';return h}
function bindPanel(){
 $$('details[data-dt]',pc).forEach(function(d){d.ontoggle=function(){LS.set('dt_'+d.dataset.dt,d.open)}});
 $$('[data-mg]',pc).forEach(function(e){e.oninput=function(){mgUpd(e)}});
 $$('[data-sc]',pc).forEach(function(e){e.onclick=function(){var c=SCL[+e.dataset.sc];if(c)showScript(c.nm,c.s,c.l)}});
 $$('[data-guide]',pc).forEach(function(e){e.onclick=function(){var k=+e.dataset.guide;if(GD.on)guideStop();guideStart(k);renderPanel();var g=$('#gd');if(g)g.scrollIntoView({block:'center'})}});
 if($('#gdb'))$('#gdb').onclick=function(){if(GD.on){guideStop();renderPanel()}else{guideStart(+$('#gdt').value);renderPanel()}};
 if($('#gdt'))$('#gdt').onchange=function(){if(GD.on){GD.idx=+this.value;if(GD.ln&&GD.pos)GD.ln.setLatLngs([GD.pos,V(S.day).pts[GD.idx].ll]);updGuide()}};
 $$('[data-mapview]').forEach(function(e){e.onclick=function(){if(innerWidth<900)setPanel('peek',true);else if(map)map.invalidateSize()}});
 $$('[data-day]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();gotoDay(+e.dataset.day,'day');pc.scrollTop=0}});
 $$('[data-nav]',pc).forEach(function(e){e.onclick=function(){var d=S.day+ +e.dataset.nav;if(d>=0&&d<N){gotoDay(d,'day');pc.scrollTop=0}}});
 $$('[data-today]',pc).forEach(function(e){e.onclick=function(){var t=todayIdx();if(t>=0&&t<N)gotoDay(t,'day')}});
 if($('#dayPick'))$('#dayPick').onchange=function(){gotoDay(+this.value,'day')};
 $$('.lst',pc).forEach(function(row){row.addEventListener('click',function(ev){if(ev.target.closest('details,summary,button,a,label,input,select'))return;var dd=row.querySelector('details.tdrow');if(dd)dd.open=!dd.open})});
 $$('[data-detailed]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();S.detail=e.dataset.detailed==='1';renderPanel();pc.scrollTop=0}});
 $$('[data-wptoday]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();var v=V(S.day),k=+e.dataset.wptoday;if(v.pts[k])openWaypoint(wpFromStep(v,v.pts[k],k,S.day))}});
 $$('[data-doneck]',pc).forEach(function(e){e.onchange=function(){var v=V(S.day),d=LS.get('done'+S.day,[]);if(!Array.isArray(d))d=[];var k=+e.dataset.doneck;if(e.checked){if(d.indexOf(k)<0)d.push(k)}else d=d.filter(function(x){return x!==k});LS.set('done'+S.day,d);var row=e.closest('.lst');if(row)row.classList.toggle('done',e.checked);toast(e.checked?'Étape marquée faite':'Étape rouverte')}});
 $$('[data-done]',pc).forEach(function(e){e.onclick=function(){var v=V(S.day),d=LS.get('done'+S.day,[]);if(!Array.isArray(d))d=[];var k=+e.dataset.done;var on=d.indexOf(k)>=0;if(on)d=d.filter(function(x){return x!==k});else d.push(k);LS.set('done'+S.day,d);toast(on?'Étape rouverte':'Étape marquée faite');renderPanel()}});
 $$('[data-tab]',pc).forEach(function(e){e.onclick=function(){setTab(e.dataset.tab)}});
 $$('[data-go-action]',pc).forEach(function(e){e.onclick=function(){var a=e.dataset.goAction;if(a==='layers'){openOverlay('lay')}else if(a==='ics'){setTab('pra',true);setTimeout(function(){var b=$('#bICS');if(b)b.click()},80)}}});
 $$('[data-go]',pc).forEach(function(e){e.onclick=function(){var p=e.dataset.go.split('|'),t=p[0],a=p[1];setTab(t,true);if(NAV.ready)navPush();if(a)setTimeout(function(){var el=$(a);if(el)el.scrollIntoView({block:'start'})},70)}});
 $$('[data-copy]',pc).forEach(function(e){e.onclick=function(){doCopy(e.dataset.copy)}});
 var jb=$('[data-routeview]',pc);if(jb)jb.onclick=function(){S.dayRoute=!S.dayRoute;applyLayers();renderMap();renderPanel()};
 $$('[data-pt]',pc).forEach(function(e){e.onclick=function(){var v=V(S.day),p=v.pts[+e.dataset.pt];if(innerWidth<900)setPanel('peek',true);map.setView(p.ll,15);if(p._m)p._m.openPopup()}});
 $$('[data-fly]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();var a=e.dataset.fly.split(',').map(Number);if(innerWidth<900)setPanel('peek',true);map.setView([a[0],a[1]],a[2]||15)}});
 $$('[data-wpx]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();try{openWaypoint(wpFromDetour(JSON.parse(decodeURIComponent(e.dataset.wpx)),S.day,0))}catch(err){}}});
 $$('[data-wpe]',pc).forEach(function(e){e.onclick=function(ev){ev.preventDefault();var ee=ENV[+e.dataset.wpe];if(ee)openWaypoint(wpFromEnvie(ee))}});
 $$('[data-opt]',pc).forEach(function(e){e.onclick=function(){var k=e.dataset.opt.replace(/b$/,'');setTab('trip');var t=$('#opt-'+k);if(t)t.scrollIntoView()}});
 $$('[data-ck]',pc).forEach(function(e){e.onchange=function(){LS.set(e.dataset.ck,e.checked)}});
 $$('[data-note]',pc).forEach(function(e){e.oninput=function(){LS.set('note'+e.dataset.note,e.value)}});
 $$('input[name=var]',pc).forEach(function(e){e.onchange=function(){LS.set('var'+S.day,e.value);renderMap();renderPanel()}});
 if($('#sTxt')){$('#sTxt').oninput=function(){LS.set('txt',+this.value);applySet()};$('#sHc').onchange=function(){LS.set('hc',this.checked);applySet()};$('#sCp').onchange=function(){LS.set('cp',this.checked);applySet()}}
 if($('#bExp')){var dl=function(n,t,m){var u=URL.createObjectURL(new Blob([t],{type:m})),x=document.createElement('a');x.href=u;x.download=n;document.body.appendChild(x);x.click();setTimeout(function(){x.remove();URL.revokeObjectURL(u)},500)};
  $('#bExp').onclick=function(){var o={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('vg27:')===0)o[k]=localStorage.getItem(k)}}catch(e){}dl('voyage-asie-2027-sauvegarde.json',JSON.stringify(o),'application/json')};
  $('#bImp').onclick=function(){$('#fImp').click()};
  $('#fImp').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);Object.keys(o).forEach(function(k){if(k.indexOf('vg27:')===0)localStorage.setItem(k,o[k])});location.reload()}catch(e){alert('Fichier invalide')}};r.readAsText(f)};
  $('#bCsv').onclick=function(){var rows=['jour,libelle,montant,devise'];for(var d=0;d<N;d++)LS.get('exp'+d,[]).forEach(function(e){rows.push((d+1)+',"'+String(e.l||'').replace(/"/g,'""')+'",'+e.a+','+e.c)});dl('depenses.csv',rows.join('\n'),'text/csv')};
  $('#bPrint').onclick=function(){window.print()}}
 $$('[data-share]',pc).forEach(function(e){e.onclick=function(){var tx=dayText(+e.dataset.share);if(navigator.share){navigator.share({title:'Voyage Asie 2027',text:tx}).catch(function(){})}else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(tx).then(function(){toast('Texte du jour copié.')},function(){toast('Copie impossible.')})}else toast('Partage non disponible sur cet appareil.')}});
 $$('[data-printday]',pc).forEach(function(e){e.onclick=function(){window.print()}});
 $$('[data-scen]',pc).forEach(function(e){e.onchange=function(){LS.set('scen',e.dataset.scen);location.reload()}});
 $$('[data-addexp]',pc).forEach(function(e){e.onclick=function(){var i=+e.dataset.addexp,a=parseFloat($('#ea').value);if(!(a>0))return;var l=LS.get('exp'+i,[]);l.push({l:$('#el').value,a:a,c:$('#ec').value});LS.set('exp'+i,l);renderPanel()}});
 $$('[data-delexp]',pc).forEach(function(e){e.onclick=function(){var p=e.dataset.delexp.split('_'),l=LS.get('exp'+p[0],[]);l.splice(+p[1],1);LS.set('exp'+p[0],l);renderPanel()}});
 var wr=$('#wr');if(wr)wr.oninput=function(){S.w=+wr.value;LS.set('w',S.w);var y=pc.scrollTop;renderPanel();pc.scrollTop=y;$('#wr').focus()};
 var cu=$('#cur');if(cu)cu.onchange=function(){S.cur=cu.value;LS.set('cur',S.cur);renderPanel()};
 $$('[data-rate]',pc).forEach(function(e){e.onchange=function(){var v=parseFloat(e.value);if(v>0){RATES[e.dataset.rate]=v;var o=LS.get('rates',{});o[e.dataset.rate]=v;LS.set('rates',o);renderPanel()}}});
 if($('#cc'))refreshCache();if($('#docList'))docsRender();
 if($('#bICS'))$('#bICS').onclick=function(){var u=URL.createObjectURL(new Blob([buildICS()],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='voyage-asie-2027.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},500)};
 if($('#bPrepAll'))$('#bPrepAll').onclick=prepAll;
 if($('#docIn'))$('#docIn').onchange=function(){var fs=Array.prototype.slice.call(this.files||[]);this.value='';fs.reduce(function(pr,f){return pr.then(function(){return docPut({id:Date.now()+'-'+f.name,name:f.name,size:f.size,type:f.type,blob:f})})},Promise.resolve()).then(docsRender)};
 if($('#offStatus'))offlineSummary().then(function(t){if($('#offStatus')&&!$('#offStatus').textContent)$('#offStatus').textContent=t});
 if($('#bOffCheck'))$('#bOffCheck').onclick=offlineCheck;
 if($('#offStatus')&&$('#depOff'))offlineSummary().then(function(t){var e=$('#depOff');if(e)e.textContent=t.split(' · ').slice(0,3).join(' · ')});
 if($('#lastBk')){var lb=LS.get('lastBackup',0);$('#lastBk').textContent='Dernière sauvegarde : '+(lb?new Date(lb).toLocaleString('fr-FR'):'jamais')+' — bouton Exporter dans Mes données ci-dessous.'}
 if($('#bExp')){var be=$('#bExp').onclick;$('#bExp').onclick=function(){LS.set('lastBackup',Date.now());be();toast('Sauvegarde exportée')}}
 if($('#depOff'))offlineSummary().then(function(t){var e=$('#depOff');if(e)e.textContent=t})}
function refreshCache(){tcount().then(function(n){var e=$('#cc');if(e)e.textContent='Tuiles en cache sur cet appareil : '+n;var f=$('#cn');if(f)f.textContent=n})}
/* ---------- panneau mobile ---------- */
function setPanel(m,noHist){var p=$('#panel'),prev=panelState();p.classList.remove('peek','full');if(m==='peek')p.classList.add('peek');if(m==='full')p.classList.add('full');var gc=$('#gchev');if(gc)gc.textContent=panelState()==='full'?'▼':'▲';LS.set('pm',m);if(!noHist&&NAV.ready&&prev!==m&&innerWidth<900&&!(history.state&&history.state.wp))navPush()}
(function(){var g=$('#grab'),y0=null;g.onclick=function(){var p=$('#panel');setPanel(p.classList.contains('peek')?'half':p.classList.contains('full')?'peek':'full')};
 g.onpointerdown=function(e){y0=e.clientY;g.setPointerCapture(e.pointerId)};g.onpointerup=function(e){if(y0==null)return;var dy=e.clientY-y0;y0=null;if(Math.abs(dy)<12)return;var p=$('#panel'),m=p.classList.contains('peek')?0:p.classList.contains('full')?2:1;m=Math.max(0,Math.min(2,m+(dy<0?1:-1)));setPanel(['peek','half','full'][m]);e.stopPropagation()}})();
/* ---------- barre haute ---------- */
var chips=$('#chips'),td0=todayIdx();
var c0=document.createElement('button');c0.className='chip all';c0.dataset.i='-1';c0.innerHTML='<b>🌏</b>';c0.onclick=function(){selDay(-1)};chips.appendChild(c0);
DAYS.forEach(function(d,i){var d2=dateOf(i),b=document.createElement('button');b.className='chip '+ccOf(d)+(td0===i?' today':'');b.dataset.i=i;b.innerHTML='<b>'+(i+1)+'</b><span>'+DOW[d2.getDay()]+' '+d2.getDate()+'</span>';b.onclick=function(){gotoDay(i,'day')};chips.appendChild(b)});
function applySet(){var b=document.body;b.classList.toggle('hc',!!LS.get('hc',false));b.classList.toggle('cp',!!LS.get('cp',false));document.documentElement.style.fontSize=(15+LS.get('txt',0)*2)+'px'}applySet();
function toast(m){var t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast._t);toast._t=setTimeout(function(){t.style.display='none'},3200)}
if($('#bRec'))$('#bRec').onclick=function(){var t=S.day>=0?S.day:(todayIdx()>=0&&todayIdx()<N?todayIdx():0);if(S.day!==t)gotoDay(t,'day');else renderMap();haptic();};
$('#bToday').onclick=function(){var t=todayIdx();if(t<0){toast('Départ dans '+(-t)+' jour'+(-t>1?'s':'')+' · affichage du J1');gotoDay(0,'day')}else if(t>=N){toast('Voyage terminé');gotoDay(-1,'day')}else gotoDay(t,'day')};
function closeOverlays(){$('#lay').classList.remove('on');$('#sr').classList.remove('on')}
function openOverlay(k){closeOverlays();var el=k==='sr'?$('#sr'):$('#lay');el.classList.add('on');if(NAV.ready&&!(history.state&&history.state.overlay)){try{history.pushState({overlay:k,day:S.day,tab:S.tab,panel:panelState(),wp:null},'',location.hash)}catch(e){}}if(k==='sr')$('#q').focus()}
function closeOverlayNav(){if(history.state&&history.state.overlay){history.back()}else closeOverlays()}
$('#bLay').onclick=function(){if($('#lay').classList.contains('on'))closeOverlayNav();else openOverlay('lay')};
$('#bSr').onclick=function(){if($('#sr').classList.contains('on'))closeOverlayNav();else openOverlay('sr')};
if($('#layX'))$('#layX').onclick=closeOverlayNav;if($('#srX'))$('#srX').onclick=closeOverlayNav;
document.addEventListener('click',function(e){if(e.target.closest('#panel')||e.target.closest('.leaflet-control'))return;if($('#lay').classList.contains('on')&&!e.target.closest('#lay')&&!e.target.closest('#bLay'))closeOverlayNav();if($('#sr').classList.contains('on')&&!e.target.closest('#sr')&&!e.target.closest('#bSr'))closeOverlayNav()});
$('#bGps').onclick=function(){if(gpsW!=null){navigator.geolocation.clearWatch(gpsW);gpsW=null;if(gps){map.removeLayer(gps);map.removeLayer(gpsC)}gps=null;$('#bGps').classList.remove('on');return}
 if(!navigator.geolocation){toast('Géolocalisation indisponible');return}var first=true;toast('Recherche de la position…');
 gpsW=navigator.geolocation.watchPosition(function(p){var ll=[p.coords.latitude,p.coords.longitude];if(!gps){gps=L.circleMarker(ll,{radius:8,color:'#fff',weight:3,fillColor:'#2563eb',fillOpacity:1}).addTo(map);gpsC=L.circle(ll,{radius:p.coords.accuracy,color:'#2563eb',weight:1,fillOpacity:.1}).addTo(map)}else{gps.setLatLng(ll);gpsC.setLatLng(ll).setRadius(p.coords.accuracy)}$('#bGps').classList.add('on');if(first){first=false;map.setView(ll,14);if(S.day>=0){var v=V(S.day),b=null,bd=1e9;v.pts.forEach(function(q){var d=hav(ll[0],ll[1],q.ll[0],q.ll[1]);if(d<bd){bd=d;b=q}});if(b)toast('Étape la plus proche : '+b.nm+' ('+bd.toFixed(1)+' km)')}}},function(){toast('Position refusée ou indisponible');gpsW=null},{enableHighAccuracy:true,maximumAge:10000})};
$('#zi').onclick=function(){map.zoomIn()};$('#zo').onclick=function(){map.zoomOut()};
$$('.tab').forEach(function(b){b.onclick=function(){haptic();setTab(b.dataset.t)}});
/* couches */
(function(){var h=[['osm','Fond de carte en ligne (OpenStreetMap France, mis en cache)'],['A','Cercles bibliothèque : niveau A · rouge (incontournable)'],['B','Cercles bibliothèque : niveau B · orange (à voir)'],['C','Cercles bibliothèque : niveau C · gris (option)'],['near','Bibliothèque : seulement ±14 km du jour'],['ov','Frontière TH–KH, zones 20/50 km, couloir Padang Besar–Hat Yai'],['prov','Provinces et avis officiels (Yala, Pattani, Narathiwat, Songkhla, Satun, Phatthalung)'],['roads','Routes principales (Natural Earth)'],['rail','Voies ferrées'],['riv','Rivières et lacs'],['plc','Noms de villes'],['snap','Trajets calés sur les routes quand c’est possible'],['lab','Étiquettes des étapes']];
 $('#layl').innerHTML=h.map(function(a){return '<label><input type="checkbox" data-op="'+a[0]+'" '+(OP[a[0]]?'checked':'')+'>'+a[1]+'</label>'}).join('');
 $$('[data-op]').forEach(function(e){e.onchange=function(){OP[e.dataset.op]=e.checked;saveOP();applyLayers();if(e.dataset.op==='lab'||e.dataset.op==='snap')renderMap()}});
 var zh=document.createElement('div');zh.className='m';zh.id='zh';$('#layl').appendChild(zh);function uz(){var z=map.getZoom();zh.textContent='Zoom '+z+' · '+(z<8?'fond vectoriel hors-ligne seul : zoomez à ≥ 10 pour voir rues et sites (tuiles en ligne ou en cache).':z<10?'tuiles de fond en cache si disponibles ; détails de ville à partir de 10.':'niveau ville : tuiles en cache si téléchargées.')}map.on('zoomend',uz);uz();
 var pb=document.createElement('button');pb.className='bt';pb.textContent='Préparer tout le voyage (tuiles + photos)';pb.style.marginTop='6px';$('#bCache').parentNode.appendChild(pb);pb.onclick=prepAll;
 $('#bCache').onclick=prefetch;refreshCache()})();
/* recherche */
$('#q').oninput=function(){var q=this.value.toLowerCase().trim(),o=[];if(q.length<2){$('#res').innerHTML='';return}
 DAYS.forEach(function(d,i){var v=V(i);v.pts.forEach(function(p,k){if(p.nm.toLowerCase().indexOf(q)>=0&&o.length<14)o.push(['J'+(i+1)+' · '+p.nm,function(){gotoDay(i,'day');setTimeout(function(){map.setView(p.ll,14);openWaypoint(wpFromStep(v,p,k,i))},60)}])})});
 LIB.forEach(function(r){if(o.length<24&&r[2].toLowerCase().indexOf(q)>=0)o.push(['📚 '+r[2]+' ('+r[3]+')',function(){map.setView([r[0],r[1]],15);openWaypoint(wpFromLib(r))}])});
 var u=$('#res');u.innerHTML='';if(!o.length){u.innerHTML='<li class="m" style="cursor:default">Aucun résultat pour « '+esc(q)+' »</li>';return}o.forEach(function(x){var li=document.createElement('li');li.textContent=x[0];li.onclick=function(){closeOverlays();if(history.state&&history.state.overlay){try{history.replaceState({day:S.day,tab:S.tab,panel:panelState(),wp:null},'',location.hash)}catch(e){}}if(innerWidth<900)setPanel('peek',true);x[1]()};u.appendChild(li)})};
/* état réseau */
updNx();
function net(){var b=$('#net');b.style.display=navigator.onLine?'none':'block'}addEventListener('online',net);addEventListener('offline',net);net();
addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(e.key==='ArrowRight'&&S.day<N-1)selDay(S.day+1);if(e.key==='ArrowLeft'&&S.day>0)selDay(S.day-1)});
addEventListener('resize',function(){map.invalidateSize()});
if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){dark=e.matches;drawBase();});
/* démarrage */
var h0=/^#j(\d+)(?:\/[a-z]+)?/.exec(location.hash),t0=todayIdx();
if(h0){S.day=Math.min(N,+h0[1])-1;var hm=/^#j\d+\/([a-z]+)/.exec(location.hash);if(hm&&['day','res','pra','bud','plus'].indexOf(hm[1])>=0)S.tab=hm[1]}else if(t0>=0&&t0<N)S.day=t0;else if(S.day===-2)S.day=-1;
if(innerWidth<900)setPanel(LS.get('pm','half'),true);var _gc=$('#gchev');if(_gc)_gc.textContent=panelState()==='full'?'▼':'▲';
try{pc.scrollTop=0;if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
$$('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.t===S.tab)});
try{applyLayers();zl();selDay(S.day);NAV.ready=true;navReplace()}catch(e){console.error(e);try{selDay(-1);NAV.ready=true;navReplace()}catch(e2){}}
/* navigation : retour système, gestes, clavier */
addEventListener('popstate',function(e){
 NAV.pop=true;
 try{
  var st=e.state||{};
  if(st.overlay){if(st.overlay==='sr'&&!$('#sr').classList.contains('on'))openOverlay('sr');else if(st.overlay==='lay'&&!$('#lay').classList.contains('on'))openOverlay('lay');}
  else closeOverlays();
  closeWaypoint(true);
  if(typeof st.day==='number'&&st.day!==S.day){selDay(st.day,true,true)}
  if(st.tab&&st.tab!==S.tab){setTab(st.tab,true)}
  if(st.panel&&innerWidth<900){setPanel(st.panel,true)}
  if(st.wp){openWaypoint(st.wp,true)}
 }finally{NAV.pop=false}
});
var TSX=null,TSY=null;
pc.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;var x=e.touches[0].clientX;if(x<26||x>innerWidth-26){TSX=null;TSY=null;return}TSX=x;TSY=e.touches[0].clientY},{passive:true});
pc.addEventListener('touchend',function(e){if(TSX==null)return;var dx=e.changedTouches[0].clientX-TSX,dy=e.changedTouches[0].clientY-TSY;TSX=null;if(innerWidth<900&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*2){if(dx<0&&S.day<N-1)gotoDay(S.day+1,'day');else if(dx>0&&S.day>0)gotoDay(S.day-1,'day')}},{passive:true});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(WPCUR)closeWaypoint();else{$('#sr').classList.remove('on');$('#lay').classList.remove('on')}}})
setTimeout(function(){map.invalidateSize();renderMap()},250);
})();

;(function(){try{if(window.PWA&&'serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}})();

;(function(){function aria(){var t=document.getElementById('tabs');if(t){t.setAttribute('role','tablist');Array.prototype.forEach.call(t.children,function(b){b.setAttribute('role','tab');b.setAttribute('aria-selected',b.classList.contains('on')?'true':'false')})}
 Array.prototype.forEach.call(document.querySelectorAll('.chip'),function(c){var b=c.querySelector('b');c.setAttribute('aria-label',b?'Jour '+b.textContent+(c.classList.contains('on')?' (sélectionné)':''):'Tout le voyage');c.setAttribute('aria-pressed',c.classList.contains('on')?'true':'false')});
 var pcn=document.getElementById('pc');if(pcn){pcn.setAttribute('role','region');pcn.setAttribute('aria-live','polite');pcn.setAttribute('aria-label','Détail du jour')}
 Array.prototype.forEach.call(document.querySelectorAll('.nv button'),function(b){b.setAttribute('type','button')})}
 aria();new MutationObserver(function(){clearTimeout(aria._t);aria._t=setTimeout(aria,80)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})})();
