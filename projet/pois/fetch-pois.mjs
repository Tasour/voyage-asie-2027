import fs from 'node:fs/promises';
import path from 'node:path';
import { CITIES, mergedCity, writeExports, ROOT, DAY_CITY } from './lib.mjs';

const args = process.argv.slice(2);
const refresh = args.includes('--refresh');
const cityArg = args.find((a) => a.startsWith('--city='));
const only = cityArg ? cityArg.split('=')[1].split(',') : null;
const outFile = path.join(ROOT, 'pois.json');

let all = {};
try { all = JSON.parse(await fs.readFile(outFile, 'utf8')); } catch {}
if (!only && !Object.keys(all).length) all = {};
const ids = only || Object.keys(CITIES);
for (const id of ids) {
  const data = await mergedCity(id, { refresh });
  all[id] = data;
  console.log(`${id.padEnd(11)} ${String(data.count).padStart(3)} POI  (${data.page.lang} ${data.page.title})`);
  await fs.writeFile(outFile, JSON.stringify(all, null, 1));
}
await fs.writeFile(outFile, JSON.stringify(all, null, 1));
const exp = await writeExports(all);
console.log('Export:', exp.kmz, exp.count, 'POI');

// Génère le fichier de données embarqué dans l'app
const slim = {};
for (const [id, c] of Object.entries(all)) {
  slim[id] = { label: c.label, page: c.page && c.page.url, license: c.page && c.page.license, items: (c.items || []).map((x) => ({
    n: x.n, k: x.k, lat: x.lat, lon: x.lon,
    ...(x.d ? { d: x.d.slice(0, 150) } : {}),
    ...(x.h ? { h: x.h.slice(0, 80) } : {}),
    ...(x.u ? { u: x.u } : {}),
    s: x.s, ...(x.p ? { p: x.p } : {})
  })) };
}
const js = `/* Généré par projet/pois/fetch-pois.mjs — sources : OpenStreetMap (ODbL) + Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors) */\nwindow.POIS=${JSON.stringify(slim)};\nwindow.POIS_DAY=${JSON.stringify(DAY_CITY)};\n`;
await fs.writeFile(path.join(ROOT, '..', 'source', 'd_pois.js'), js);
console.log('d_pois.js:', (js.length / 1024).toFixed(1), 'KB');
