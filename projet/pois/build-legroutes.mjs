import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { routeOSRM, hav } from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SOURCE = path.resolve(HERE, '..', 'source');
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['d_common.js','d_my.js','d_th.js','d_kh.js','d_extra.js','d_final.js','d_post.js','d_audit.js','d_j1.js','d_j2.js','d_j3_j27.js']) {
  vm.runInContext(fs.readFileSync(path.join(SOURCE, f), 'utf8'), ctx, { filename: f });
}
const DAYS = ctx.DAYS;

const SKIP_MODE = new Set(['fl', 'ferry', 'boat', 'tr']);
const SKIP_NAME = /longtail|bateau|\bferry\b|\bbac\b|pirogue|canot/i;

function profileFor(l) {
  if (l.m === 'walk') return 'foot';
  if (l.m === 'bike') return 'bike';
  return 'car';
}

const out = {}, stats = { total: 0, routed: 0, skipped: 0, failed: 0, points: 0, byProfile: {} };
for (let i = 0; i < DAYS.length; i++) {
  const d = DAYS[i];
  for (let j = 0; j < d.legs.length; j++) {
    const l = d.legs[j];
    stats.total++;
    if (SKIP_MODE.has(l.m) || SKIP_NAME.test(l.nm || '')) { stats.skipped++; continue; }
    const pa = d.pts[l.a] && d.pts[l.a].ll, pb = d.pts[l.b] && d.pts[l.b].ll;
    if (!pa || !pb || hav(pa[0], pa[1], pb[0], pb[1]) < 0.03) { stats.skipped++; continue; }
    const profile = profileFor(l);
    try {
      const r = await routeOSRM(profile, [pa, pb]);
      if (!r.geometry || r.geometry.length < 2) throw new Error('géométrie vide');
      out[i + '|' + j] = { m: l.m, p: profile, dist: Math.round(r.distance), dur: Math.round(r.duration), geom: r.geometry };
      stats.routed++;
      stats.points += r.geometry.length;
      stats.byProfile[profile] = (stats.byProfile[profile] || 0) + 1;
      console.log(`J${String(i + 1).padStart(2)} L${String(j).padStart(2)} ${profile.padEnd(4)} ${String(Math.round(r.distance / 1000)).padStart(4)} km / ${String(Math.round(r.duration / 60)).padStart(3)} min · ${r.geometry.length} pts · ${l.nm}`);
    } catch (e) {
      stats.failed++;
      console.log(`WARN J${i + 1} L${j} ${l.nm}: ${e.message}`);
    }
  }
}

const js = `/* Généré par projet/pois/build-legroutes.mjs — tracés exacts OSRM FOSSGIS (OpenStreetMap) */\nwindow.LEGROUTES=${JSON.stringify(out)};\n`;
fs.writeFileSync(path.join(SOURCE, 'd_legroutes.js'), js);
fs.writeFileSync(path.join(HERE, 'legroutes-stats.json'), JSON.stringify(stats, null, 1));
console.log('STATS', JSON.stringify(stats), 'size', (js.length / 1024).toFixed(1) + ' KB');
