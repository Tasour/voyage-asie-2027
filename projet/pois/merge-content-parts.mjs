import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const DIR=path.join(ROOT,'content-parts');
const SRC=path.join(ROOT,'source');
const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const key=(n,lat,lon)=>norm(n).slice(0,70)+'|'+(+lat).toFixed(3)+','+(+lon).toFixed(3);
const assignments=JSON.parse(fs.readFileSync(path.join(DIR,'assignments.json'),'utf8'));
const byId={};assignments.forEach(g=>g.items.forEach(it=>byId[it.id]=it));
const files=fs.readdirSync(DIR).filter(f=>/^content-.*\.json$/.test(f)).sort();
const out={};let total=0,bad=0,missing=0;
for(const f of files){let arr;try{arr=JSON.parse(fs.readFileSync(path.join(DIR,f),'utf8'))}catch(e){console.log('JSON ERROR',f,e.message);continue}if(!Array.isArray(arr)){console.log('not array',f);continue}for(const e of arr){const asg=byId[e.id];if(!asg){bad++;continue}const k=key(asg.n,asg.lat,asg.lon);const clean={n:asg.n,x:String(e.x||'').trim(),a:String(e.a||'').trim(),p:String(e.p||'').trim(),an:String(e.an||'').trim(),t:Array.isArray(e.t)?e.t.map(x=>String(x).trim()).filter(Boolean):[],sources:Array.isArray(e.sources)?e.sources.filter(Boolean):[]};if(clean.x.length<20||clean.a.length<10||clean.p.length<10||clean.an.length<10||clean.t.length<1||!clean.sources.length){bad++;continue}out[k]=clean;total++}}
for(const g of assignments)for(const it of g.items){const k=key(it.n,it.lat,it.lon);if(!out[k])missing++}
fs.writeFileSync(path.join(SRC,'d_wpcontent_parts.js'),'/* Fusion des lots de rédaction — voir projet/content-parts/ */\nwindow.WPCONTENT_PARTS='+JSON.stringify(out)+';\n');
console.log('files',files.length,'entries',total,'bad',bad,'missing',missing,'of',Object.keys(byId).length,'size',(JSON.stringify(out).length/1024).toFixed(1)+'KB');
