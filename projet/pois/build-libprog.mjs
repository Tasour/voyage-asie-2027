import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CITIES, hav, normName, optimizeItinerary, routeOSRM } from './lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SOURCE = path.resolve(HERE, '..', 'source');
const LIB = JSON.parse(fs.readFileSync(path.join(SOURCE, 'lib.json'), 'utf8'));
const POIS = JSON.parse(fs.readFileSync(path.join(HERE, 'pois.json'), 'utf8'));

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['d_common.js','d_my.js','d_th.js','d_kh.js','d_extra.js','d_final.js','d_post.js','d_audit.js','d_j1.js','d_j2.js','d_j3_j27.js','d_wpcontent_parts.js']) {
  vm.runInContext(fs.readFileSync(path.join(SOURCE, f), 'utf8'), ctx, { filename: f });
}
const DAYS = ctx.DAYS;
const PARTS = ctx.WPCONTENT_PARTS || {};
const wnorm = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const wkey = (n, lat, lon) => wnorm(n).slice(0, 70) + '|' + (+lat).toFixed(3) + ',' + (+lon).toFixed(3);
const KEPT = LIB.filter((r) => !!PARTS[wkey(r[2], r[0], r[1])]);
const KEPT_B = KEPT.filter((r) => r[3] === 'B');
const B_ASSIGN = {};
KEPT_B.forEach((r) => {
  let best = null;
  for (let di = 0; di < DAYS.length; di++) {
    DAYS[di].pts.forEach((p, k) => {
      const d = hav(r[0], r[1], p.ll[0], p.ll[1]);
      if (!best || d < best.d) best = { day: di, step: k, d };
    });
  }
  if (best) B_ASSIGN[wkey(r[2], r[0], r[1])] = { ...best, r };
});

/* Ville principale de chaque journée (celle du soir / des visites), index 0 = J1 */
const DAY_CITY = [
  'kl','kl','cameron','cameron','ipoh','penang','penang','phuket','krabi','krabi',
  'khaosok','khaosok','bangkok','bangkok','bangkok','bangkok','siemreap','siemreap','siemreap','siemreap',
  'phnompenh','phnompenh','phnompenh','kampot','kampot','phnompenh','phnompenh'
];
if (DAY_CITY.length !== DAYS.length) throw new Error(`DAY_CITY ${DAY_CITY.length} != DAYS ${DAYS.length}`);

const CAT = {
  patrimoine: 'Patrimoine', temple: 'Temple', musee: 'Musée', nature: 'Nature', memoire: 'Mémoire',
  site_archeo: 'Site archéologique', plage: 'Plage', eau: 'Plan d’eau', ville: 'Ville / quartier', marche: 'Marché'
};

function tokens(s) {
  return normName(s).split(' ').filter((w) => w.length > 2 && !['the','des','les','del','san','wat','musee'].includes(w));
}
function nameSim(a, b) {
  const A = tokens(a), B = tokens(b);
  if (!A.length || !B.length) return 0;
  const setB = new Set(B);
  let common = 0;
  for (const w of A) if (setB.has(w)) common++;
  return common / Math.max(1, Math.min(A.length, B.length));
}

function truncTxt(s, n) {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  let c = s.slice(0, n);
  const cut = Math.max(c.lastIndexOf(' '), c.lastIndexOf(','), c.lastIndexOf(';'), c.lastIndexOf('.'));
  if (cut > n * 0.5) c = c.slice(0, cut);
  return c.replace(/[\s,;:.]+$/g, '') + '…';
}

/* 1) Enrichissement des points LIB par les fiches OSM/Wikivoyage */
const allPois = [];
for (const [city, data] of Object.entries(POIS)) {
  for (const x of (data.items || [])) allPois.push({ ...x, city });
}
const LIBINFO = {};
let matched = 0;
LIB.forEach((r, idx) => {
  const name = r[2], lat = r[0], lon = r[1];
  let best = null, bestScore = -1;
  for (const p of allPois) {
    const d = hav(lat, lon, p.lat, p.lon); // km
    if (d > 0.45) continue;
    const sim = nameSim(name, p.n);
    const ok = d <= 0.12 || (sim >= 0.5 && d <= 0.45);
    if (!ok) continue;
    const score = (1 - d / 0.5) + sim;
    if (score > bestScore) { bestScore = score; best = p; }
  }
  if (!best) return;
  matched++;
  const key = lat.toFixed(4) + ',' + lon.toFixed(4);
  LIBINFO[key] = {
    k: CAT[r[4]] || r[4] || '',
    ...(best.d ? { d: truncTxt(best.d, 170) } : {}),
    ...(best.h ? { h: truncTxt(best.h, 90) } : {}),
    ...(best.u ? { u: best.u } : {}),
    ...(best.p ? { p: best.p } : {}),
    ...(best.l ? { l: best.l } : {}),
    s: best.s || 'OSM'
  };
});

/* 2) Suggestions par jour, rattachées à l'étape du programme la plus proche */
const DAYLIB = [];
let totalSuggestions = 0;
for (let i = 0; i < DAYS.length; i++) {
  const day = DAYS[i], cityKey = DAY_CITY[i], city = CITIES[cityKey];
  const pts = day.pts.map((p) => p.ll);
  const steps = {}; // stepIndex -> [{tier,n,k,...}]
  const candidates = [];
  const inCity = (r) => hav(city.lat, city.lon, r[0], r[1]) <= (city.radius / 1000) * 1.15;
  KEPT.forEach((r) => {
    if (r[3] === 'B') {
      const a = B_ASSIGN[wkey(r[2], r[0], r[1])];
      if (!a || a.day !== i) return;
      candidates.push({ r, step: a.step, d: a.d, far: a.d > 1.5, linked: a.d < 0.12 });
      return;
    }
    if (!inCity(r)) return;
    let minD = 1e9, step = -1;
    pts.forEach((ll, k) => { const d = hav(ll[0], ll[1], r[0], r[1]); if (d < minD) { minD = d; step = k; } });
    if (minD > 3.5) return;
    if (minD < 0.12) return; // déjà une étape du programme
    candidates.push({ r, step, d: minD });
  });
  // Dédoublonne les libellés proches d'un même lieu (ex. « musée national du Cambodge » A et « Musée National » B)
  const rank = { A: 0, B: 1, C: 2 };
  const accepted = [];
  candidates.slice().sort((a, b) => rank[a.r[3]] - rank[b.r[3]] || a.d - b.d).forEach((c) => {
    if (c.r[3] !== 'B' && accepted.some((a) => hav(a.r[0], a.r[1], c.r[0], c.r[1]) <= 0.35 && nameSim(a.r[2], c.r[2]) >= 0.6)) return;
    accepted.push(c);
  });
  const byTier = { A: [], B: [], C: [] };
  accepted.forEach((c) => byTier[c.r[3]].push(c));
  for (const t of ['A','B','C']) {
    // dédoublonnage simple nom + coordonnées arrondies
    const seen = new Set();
    byTier[t] = byTier[t].filter((c) => {
      const k = normName(c.r[2]) + '|' + c.r[0].toFixed(2) + '|' + c.r[1].toFixed(2);
      if (seen.has(k)) return false; seen.add(k); return true;
    }).sort((a, b) => a.d - b.d);
  }
  // max 6 suggestions A/B par jour, réparties par étape, puis 12 C max
  const ab = [...byTier.A.slice(0, 6), ...byTier.B];
  const cs = byTier.C.slice(0, 12);
  const add = (c) => {
    const r = c.r;
    const key = r[0].toFixed(4) + ',' + r[1].toFixed(4);
    const info = LIBINFO[key];
    const item = {
      n: r[2], t: r[3], c: CAT[r[4]] || r[4] || '', lat: r[0], lon: r[1], dist: +c.d.toFixed(2),
      ...(c.far ? { far: true } : {}), ...(c.linked ? { linked: true } : {}),
      ...(info || {})
    };
    (steps[c.step] = steps[c.step] || []).push(item);
    totalSuggestions++;
  };
  ab.forEach(add); cs.forEach(add);

  /* 2bis) Ordre optimal + tracé exact OSRM pour les suggestions A/B de chaque étape */
  const libroutes = {};
  for (const sk of Object.keys(steps)) {
    const arr = steps[sk];
    const abArr = arr.filter((x) => x.t === 'A' && !x.far && !x.linked);
    const restArr = arr.filter((x) => !abArr.includes(x));
    if (!abArr.length) continue;
    const anchor = pts[+sk];
    if (!anchor) continue;
    let end = anchor, endKind = 'anchor';
    if (pts[+sk + 1] && hav(anchor[0], anchor[1], pts[+sk + 1][0], pts[+sk + 1][1]) <= 15) { end = pts[+sk + 1]; endKind = 'next'; }
    const maxD = Math.max(
      ...abArr.map((x) => hav(anchor[0], anchor[1], x.lat, x.lon)),
      hav(anchor[0], anchor[1], end[0], end[1])
    );
    let profile = maxD <= 2.5 ? 'foot' : 'car';
    try {
      let opt = await optimizeItinerary(profile, anchor, end, abArr);
      if (profile === 'foot' && opt.route.duration > 2700) {
        profile = 'car';
        opt = await optimizeItinerary(profile, anchor, end, abArr);
      }
      let base = { duration: 0, distance: 0 };
      if (endKind === 'next') {
        try { base = await routeOSRM(profile, [anchor, end]); } catch {}
      }
      const orderedAB = opt.order.map((i) => abArr[i]);
      let prev = 0;
      orderedAB.forEach((x, pos) => {
        const cur = opt.order[pos] + 1;
        x.ord = pos + 1;
        x.leg_dur = Math.round(opt.matrix.durations[prev][cur] || 0);
        x.leg_dist = Math.round(opt.matrix.distances[prev][cur] || 0);
        prev = cur;
      });
      steps[sk] = [...orderedAB, ...restArr];
      libroutes[sk] = {
        profile,
        dur: Math.round(opt.route.duration),
        dist: Math.round(opt.route.distance),
        end: endKind,
        extra_dur: Math.max(0, Math.round(opt.route.duration - base.duration)),
        extra_dist: Math.max(0, Math.round(opt.route.distance - base.distance)),
        geom: opt.route.geometry,
        order: orderedAB.map((x) => x.n)
      };
      console.log(`  J${i + 1} étape ${+sk + 1} : ${orderedAB.length} POI, ${profile}, ${Math.round(opt.route.duration / 60)} min / ${(opt.route.distance / 1000).toFixed(1)} km`);
    } catch (e) {
      console.log(`  WARN J${i + 1} étape ${+sk + 1} : routage impossible (${e.message})`);
    }
  }
  DAYLIB.push({ city: cityKey, steps, libroutes, total: ab.length + cs.length });
}

const usedB = new Set(), linkedB = new Set(), farB = new Set();
DAYLIB.forEach((d) => Object.values(d.steps || {}).forEach((arr) => arr.forEach((x) => {
  if (x.t !== 'B') return;
  const k = wnorm(x.n) + '|' + x.lat.toFixed(3) + ',' + x.lon.toFixed(3);
  usedB.add(k); if (x.linked) linkedB.add(k); if (x.far) farB.add(k);
})));
const orphanB = KEPT_B.filter((r) => !usedB.has(wnorm(r[2]) + '|' + r[0].toFixed(3) + ',' + r[1].toFixed(3))).map((r) => r[2]);
const BCOVER = { total: KEPT_B.length, used: usedB.size, linked: linkedB.size, far: farB.size, orphans: orphanB.length, orphanNames: orphanB };
/* 3) Écriture des données embarquées */
const out = `/* Généré par projet/pois/build-libprog.mjs — enrichissements OSM (ODbL) + Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors) */\nwindow.LIBINFO=${JSON.stringify(LIBINFO)};\nwindow.DAYLIB=${JSON.stringify(DAYLIB)};\nwindow.DAY_CITY=${JSON.stringify(DAY_CITY)};\nwindow.BCOVER=${JSON.stringify(BCOVER)};\n`;
fs.writeFileSync(path.join(SOURCE, 'd_libprog.js'), out);
fs.writeFileSync(path.join(SOURCE, 'd_libinfo.js'), 'window.LIBINFO='+JSON.stringify(LIBINFO)+';');
fs.writeFileSync(path.join(HERE, 'libprog-stats.json'), JSON.stringify({ lib: KEPT.length, libRaw: LIB.length, matched, totalSuggestions, bcover: BCOVER, byDay: DAYLIB.map((d, i) => ({ day: i + 1, city: d.city, total: d.total, steps: Object.keys(d.steps).length })) }, null, 1));
console.log('LIB', KEPT.length, 'B', BCOVER.total, 'used', BCOVER.used, 'linked', BCOVER.linked, 'far', BCOVER.far, 'orphans', BCOVER.orphans, 'matched', matched, 'DAYLIB suggestions', totalSuggestions, 'size', (out.length / 1024).toFixed(1) + ' KB');
for (let i = 0; i < DAYLIB.length; i++) {
  const d = DAYLIB[i];
  const tiers = { A: 0, B: 0, C: 0 };
  Object.values(d.steps).flat().forEach((x) => tiers[x.t]++);
  console.log(`J${String(i + 1).padStart(2)} ${d.city.padEnd(9)} A/B/C=${tiers.A}/${tiers.B}/${tiers.C}${d.total ? ' | ex: ' + Object.values(d.steps).flat().slice(0, 3).map((x) => `${x.n}(${x.t},${x.dist}km)`).join(', ') : ''}`);
}
