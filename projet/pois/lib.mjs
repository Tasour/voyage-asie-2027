import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const ROOT = process.env.VOYAGE_POIS_DIR || '/home/tasour/Projects/voyage-asie-2027/projet/pois';
export const CACHE = path.join(ROOT, 'cache');
export const EXPORTS = path.join(ROOT, 'exports');
const UA = 'VoyageAsie2027-POI/1.0 (personal offline travel guide; local use)';

export const CITIES = {
  kl:        { label: 'Kuala Lumpur',          fr: 'Kuala Lumpur',      en: 'Kuala Lumpur',          lat: 3.1478,  lon: 101.6953, radius: 3500 },
  cameron:   { label: 'Cameron Highlands',     fr: 'Cameron Highlands', en: 'Cameron Highlands',     lat: 4.47026, lon: 101.37539, radius: 9000 },
  ipoh:      { label: 'Ipoh',                  fr: 'Ipoh',              en: 'Ipoh',                  lat: 4.5975,  lon: 101.0901, radius: 7000 },
  penang:    { label: 'Penang · George Town',  fr: 'George Town',       en: 'George Town (Penang)',  lat: 5.414,   lon: 100.336,  radius: 9000 },
  phuket:    { label: 'Phuket',                fr: 'Phuket',            en: 'Phuket',                lat: 7.884,   lon: 98.387,   radius: 9000 },
  krabi:     { label: 'Krabi',                 fr: 'Province de Krabi', en: 'Krabi',                 lat: 8.064,   lon: 98.916,   radius: 16000 },
  khaosok:   { label: 'Khao Sok',              fr: 'Khao Sok',          en: 'Khao Sok National Park', lat: 8.89037, lon: 98.52305, radius: 12000 },
  bangkok:   { label: 'Bangkok',               fr: 'Bangkok',           en: 'Bangkok',               lat: 13.752,  lon: 100.5,    radius: 6500 },
  siemreap:  { label: 'Siem Reap',             fr: 'Siem Reap',         en: 'Siem Reap',             lat: 13.361,  lon: 103.86,   radius: 8000 },
  phnompenh: { label: 'Phnom Penh',            fr: 'Phnom Penh',        en: 'Phnom Penh',            lat: 11.565,  lon: 104.928,  radius: 7000 },
  kampot:    { label: 'Kampot · Kep',          fr: 'Kampot',            en: 'Kampot',                lat: 10.61,   lon: 104.18,   radius: 23000 }
};

export const DAY_CITY = ['kl','kl','cameron','cameron','ipoh','penang','penang','phuket','krabi','krabi','khaosok','khaosok','bangkok','bangkok','bangkok','bangkok','siemreap','siemreap','siemreap','siemreap','phnompenh','phnompenh','phnompenh','kampot','kampot','phnompenh','phnompenh'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let _lastRequest = 0, _chain = Promise.resolve();
export async function fetchText(url, opts = {}) {
  const run = async () => {
    let lastErr;
    for (let attempt = 0; attempt < 6; attempt++) {
      const now = Date.now();
      const wait = Math.max(0, _lastRequest + 1600 - now);
      if (wait) await sleep(wait);
      _lastRequest = Date.now();
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), opts.timeout || 70000);
      try {
        const res = await fetch(url, { ...opts, signal: ctrl.signal, headers: { 'User-Agent': UA, 'Accept-Language': 'fr,en;q=0.8', ...(opts.headers || {}) } });
        const text = await res.text();
        clearTimeout(timer);
        if (res.ok) return text;
        lastErr = new Error(`HTTP ${res.status} ${url.slice(0, 120)}`);
        if (![429, 500, 502, 503, 504].includes(res.status)) throw lastErr;
        const ra = parseInt(res.headers.get('retry-after') || '0', 10);
        const delay = ra > 0 ? Math.min(ra * 1000 + 500, 20000) : 3500 * (attempt + 1);
        await sleep(delay);
      } catch (e) {
        clearTimeout(timer);
        lastErr = e;
        if (attempt === 5) throw e;
        await sleep(3500 * (attempt + 1));
      }
    }
    throw lastErr;
  };
  const p = _chain.then(run, run);
  _chain = p.catch(() => {});
  return p;
}

export async function getJSON(url, opts) {
  const text = await fetchText(url, opts);
  try { return JSON.parse(text); } catch { throw new Error('JSON invalide: ' + text.slice(0, 100)); }
}

async function cachedJSON(key, fn) {
  await fs.mkdir(CACHE, { recursive: true });
  const file = path.join(CACHE, key + '.json');
  try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch {}
  const data = await fn();
  await fs.writeFile(file, JSON.stringify(data));
  return data;
}

/* ---------- Overpass / OpenStreetMap ---------- */
const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter'
];

export async function fetchOverpass(cityId, { refresh = false } = {}) {
  const c = CITIES[cityId];
  if (!c) throw new Error('Ville inconnue: ' + cityId);
  const key = 'overpass_' + cityId;
  if (!refresh) {
    try { return JSON.parse(await fs.readFile(path.join(CACHE, key + '.json'), 'utf8')); } catch {}
  }
  const around = `(around:${c.radius},${c.lat},${c.lon})`;
  const q = `[out:json][timeout:60];
(
  nwr["tourism"~"attraction|museum|viewpoint|artwork|gallery|zoo|theme_park|aquarium|information"]["name"]${around};
  nwr["historic"~"monument|memorial|castle|ruins|temple|archaeological_site|city_gate|fort|battlefield|church|monastery"]["name"]${around};
  nwr["leisure"~"park|garden|nature_reserve|water_park"]["name"]${around};
  nwr["natural"~"peak|waterfall|cave_entrance|beach|spring|viewpoint"]["name"]${around};
  nwr["amenity"~"place_of_worship|marketplace|theatre"]["name"]${around};
);
out center tags 600;`;
  let lastErr;
  for (const endpoint of OVERPASS) {
    try {
      const text = await fetchText(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(q),
        timeout: 75000
      });
      const data = JSON.parse(text);
      await fs.mkdir(CACHE, { recursive: true });
      await fs.writeFile(path.join(CACHE, key + '.json'), JSON.stringify(data));
      return data;
    } catch (e) { lastErr = e; await sleep(1500); }
  }
  throw lastErr;
}

/* ---------- Wikivoyage ---------- */
const WV_LANGS = ['fr', 'en'];
const WV_API = (lang) => `https://${lang}.wikivoyage.org/w/api.php`;

async function wvParse(lang, title) {
  const u = `${WV_API(lang)}?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&format=json&formatversion=2&redirects=1`;
  const j = await getJSON(u);
  if (j.error || !j.parse || typeof j.parse.wikitext !== 'string') throw new Error('page introuvable: ' + title);
  return { title: j.parse.title, wikitext: j.parse.wikitext };
}

export async function resolveWikivoyage(cityId, { refresh = false } = {}) {
  const c = CITIES[cityId];
  if (!c) throw new Error('Ville inconnue: ' + cityId);
  for (const lang of WV_LANGS) {
    const title = lang === 'fr' ? c.fr : c.en;
    const key = `wv_${lang}_${cityId}`;
    if (!refresh) {
      try {
        const cached = JSON.parse(await fs.readFile(path.join(CACHE, key + '.json'), 'utf8'));
        if (cached && cached.wikitext && cached.title) return cached;
      } catch {}
    }
    try {
      const p = await wvParse(lang, title);
      // Résumé court via API query (tolérant à l'échec)
      let extract = '';
      try {
        const q = await getJSON(`${WV_API(lang)}?action=query&prop=extracts|coordinates&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(p.title)}&format=json&formatversion=2`);
        const page = (q.query && q.query.pages && q.query.pages[0]) || {};
        extract = (page.extract || '').replace(/\s+/g, ' ').trim().slice(0, 320);
      } catch {}
      const out = { lang, city: cityId, title: p.title, wikitext: p.wikitext, extract, url: `https://${lang}.wikivoyage.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`, license: 'CC BY-SA 4.0', attribution: 'Wikivoyage contributors' };
      await fs.mkdir(CACHE, { recursive: true });
      await fs.writeFile(path.join(CACHE, key + '.json'), JSON.stringify(out));
      return out;
    } catch (e) { /* essaie la langue suivante */ }
  }
  throw new Error('Page Wikivoyage introuvable pour ' + cityId);
}

/* ---------- Parsing Wikivoyage ---------- */
function cleanWiki(s) {
  if (!s) return '';
  let t = String(s);
  t = t.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  // modèles imbriqués simples : retirer {{...}}
  let prev;
  do { prev = t; t = t.replace(/\{\{[^{}]*\}\}/g, ''); } while (t !== prev);
  do { prev = t; t = t.replace(/\[\[([^\[\]|]+)\|([^\[\]]+)\]\]/g, '$2').replace(/\[\[([^\[\]]+)\]\]/g, '$1'); } while (t !== prev);
  t = t.replace(/'''?/g, '').replace(/<[^>]+>/g, ' ');
  t = t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#039;|&apos;/g, "'").replace(/&quot;/g, '"');
  return t.replace(/\s+/g, ' ').trim();
}

function splitTop(s) {
  const out = [];
  let cur = '', b = 0, sq = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '{' && s[i + 1] === '{') { b++; cur += '{{'; i++; continue; }
    if (ch === '}' && s[i + 1] === '}') { b = Math.max(0, b - 1); cur += '}}'; i++; continue; }
    if (ch === '[' && s[i + 1] === '[') { sq++; cur += '[['; i++; continue; }
    if (ch === ']' && s[i + 1] === ']') { sq = Math.max(0, sq - 1); cur += ']]'; i++; continue; }
    if (ch === '|' && b === 0 && sq === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}

export function parseWikivoyageListings(wikitext) {
  const listings = [];
  const tplName = { 'voir': 'À voir', 'see': 'À voir', 'faire': 'À faire', 'do': 'À faire', 'manger': 'Manger', 'eat': 'Manger', 'acheter': 'Acheter', 'buy': 'Acheter', 'boire': 'Boire', 'drink': 'Boire', 'sortir': 'Sortir', 'listing': 'À voir' };
  const typeMap = { see: 'À voir', do: 'À faire', eat: 'Manger', buy: 'Acheter', drink: 'Boire', go: 'Sortir' };
  function scan(str) {
    for (let i = 0; i < str.length - 1; i++) {
      if (str[i] === '{' && str[i + 1] === '{') {
        // trouve la fin équilibrée
        let depth = 1, j = i + 2, sq = 0;
        for (; j < str.length - 1; j++) {
          if (str[j] === '{' && str[j + 1] === '{') { depth++; j++; }
          else if (str[j] === '}' && str[j + 1] === '}') { depth--; if (depth === 0) break; j++; }
        }
        if (depth !== 0) continue;
        const body = str.slice(i + 2, j);
        const parts = splitTop(body);
        const name = parts[0].trim().toLowerCase();
        if (['voir', 'see', 'faire', 'do', 'manger', 'eat', 'acheter', 'buy', 'boire', 'drink', 'sortir', 'listing'].includes(name)) {
          const p = {};
          for (const part of parts.slice(1)) {
            const k = part.indexOf('=');
            if (k < 0) { p[part.trim().toLowerCase()] = ''; continue; }
            p[part.slice(0, k).trim().toLowerCase()] = part.slice(k + 1).trim();
          }
          let cat = tplName[name];
          if (name === 'listing' && p.type) cat = typeMap[p.type.toLowerCase()] || cat;
          const title = cleanWiki(p.nom || p.name || p['nom local'] || p.title || '');
          const lat = parseFloat((p.latitude || p.lat || '').replace(',', '.'));
          const lon = parseFloat((p.longitude || p.long || p.lon || '').replace(',', '.'));
          if (title && !['Dormir', 'Manger', 'Boire', 'Sortir'].includes(cat) && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
            listings.push({
              n: title,
              k: cat,
              lat, lon,
              addr: cleanWiki(p.adresse || p.address || ''),
              hours: cleanWiki(p.horaire || p.hours || ''),
              price: cleanWiki(p.prix || p.price || ''),
              url: cleanWiki(p.url || p.website || ''),
              desc: cleanWiki(p.description || p.content || '').slice(0, 260),
              wikipedia: cleanWiki(p.wikipédia || p.wikipedia || ''),
              wikidata: cleanWiki(p.wikidata || '')
            });
          }
          i = j + 1;
        }
      }
    }
  }
  scan(wikitext);
  // dédoublonnage simple par nom normalisé + coordonnées proches
  const seen = new Set();
  return listings.filter((l) => {
    const k = normName(l.n) + '|' + l.lat.toFixed(3) + '|' + l.lon.toFixed(3);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/* ---------- OSM → POI ---------- */
export function normName(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}
export function hav(a, b, c, d) {
  const R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2);
  const h = x * x + Math.cos(a * r) * Math.cos(c * r) * y * y;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function osmKind(tags) {
  const t = tags.tourism || '', h = tags.historic || '', l = tags.leisure || '', n = tags.natural || '', a = tags.amenity || '';
  if (['attraction', 'artwork', 'gallery', 'zoo', 'theme_park', 'aquarium'].includes(t)) return 'À voir';
  if (t === 'museum') return 'Musée';
  if (t === 'viewpoint' || n === 'viewpoint' || n === 'peak') return 'Point de vue';
  if (h === 'temple' || h === 'monastery' || h === 'church') return 'Lieu de culte';
  if (h) return 'Site historique';
  if (l === 'park' || l === 'garden') return 'Parc / jardin';
  if (l === 'nature_reserve' || l === 'water_park') return 'Nature';
  if (n === 'waterfall' || n === 'cave_entrance' || n === 'beach' || n === 'spring') return 'Nature';
  if (a === 'place_of_worship') return 'Lieu de culte';
  if (a === 'marketplace') return 'Marché';
  if (a === 'theatre') return 'Théâtre';
  return 'À voir';
}

export function overpassToPOIs(data) {
  const out = [];
  for (const el of (data.elements || [])) {
    const tags = el.tags || {};
    const name = tags['name:fr'] || tags['name:en'] || tags.name || tags['name:ms'] || tags['name:th'] || tags['name:km'] || tags.official_name;
    const lat = el.lat ?? (el.center && el.center.lat), lon = el.lon ?? (el.center && el.center.lon);
    if (!name || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    if (/\(closed\)|\bclosed\b|\(fermé\)/i.test(name)) continue;
    if (Object.keys(tags).some((k) => /^(disused|abandoned|was|demolished):/.test(k))) continue;
    // Évite la surcharge de petits lieux de culte locaux sans notoriété
    if (tags.amenity === 'place_of_worship' && !(tags.wikidata || tags.wikipedia)) continue;
    const cat = osmKind(tags);
    let score = 1;
    if (tags.wikidata || tags.wikipedia) score += 3;
    if (tags.tourism === 'attraction' || tags.tourism === 'museum' || tags.tourism === 'theme_park' || tags.tourism === 'zoo') score += 1.5;
    if (tags.natural === 'waterfall' || tags.historic === 'ruins' || tags.historic === 'temple') score += 0.8;
    if (tags.tourism === 'viewpoint' || tags.natural === 'viewpoint' || tags.natural === 'peak') score -= 0.5;
    out.push({
      n: name,
      k: cat,
      lat: +Number(lat).toFixed(6),
      lon: +Number(lon).toFixed(6),
      addr: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ').trim(),
      hours: tags.opening_hours || '',
      url: tags.website || tags['contact:website'] || '',
      desc: (tags.description || tags['description:fr'] || tags['description:en'] || '').slice(0, 220),
      osm: `${el.type}/${el.id}`,
      wikidata: tags.wikidata || '',
      wikipedia: tags.wikipedia || '',
      source: 'OSM',
      score
    });
  }
  return out;
}

/* ---------- Fusion ---------- */
export async function fetchOSMPOIs(cityId, opts = {}) {
  const raw = await fetchOverpass(cityId, opts);
  return overpassToPOIs(raw);
}

export async function fetchWikivoyageData(cityId, opts = {}) {
  const page = await resolveWikivoyage(cityId, opts);
  return { page, listings: parseWikivoyageListings(page.wikitext) };
}

export async function mergedCity(cityId, opts = {}) {
  const c = CITIES[cityId];
  const [osm, wv] = await Promise.all([fetchOSMPOIs(cityId, opts), fetchWikivoyageData(cityId, opts)]);
  const wvItems = wv.listings
    .filter((l) => hav(c.lat, c.lon, l.lat, l.lon) <= c.radius * 1.15)
    .map((l) => ({
      ...l, source: 'Wikivoyage', sources: ['Wikivoyage'], page: wv.page.url, license: wv.page.license, attribution: wv.page.attribution,
      score: l.k === 'À voir' ? 10 : l.k === 'À faire' ? 9 : 6
    }));
  const merged = wvItems.map((x) => ({ ...x }));
  const used = new Set();
  const sortedOsm = osm.slice().sort((a, b) => b.score - a.score);
  for (const o of sortedOsm) {
    const no = normName(o.n);
    let match = null, best = 1e9;
    for (const m of merged) {
      if (m.osm) continue;
      const nm = normName(m.n);
      const same = no === nm || (no.length > 4 && nm.length > 4 && (no.includes(nm) || nm.includes(no)));
      const d = hav(o.lat, o.lon, m.lat, m.lon);
      const wikidataMatch = o.wikidata && m.wikidata && o.wikidata === m.wikidata;
      if ((same && d <= 0.7) || d <= 0.06 || wikidataMatch) {
        if (d < best) { best = d; match = m; }
      }
    }
    if (match) {
      match.sources = ['Wikivoyage', 'OSM'];
      match.source = 'Wikivoyage + OSM';
      match.osm = o.osm;
      match.hours = match.hours || o.hours;
      match.url = match.url || o.url;
      match.addr = match.addr || o.addr;
      match.desc = match.desc || o.desc;
      match.wikidata = match.wikidata || o.wikidata;
      if (o.wikipedia && !match.wikipedia) match.wikipedia = o.wikipedia;
      match.score = 8;
    } else {
      const key = no + '|' + o.lat.toFixed(2) + '|' + o.lon.toFixed(2);
      if (used.has(key)) continue;
      used.add(key);
      merged.push({ ...o, sources: ['OSM'], source: 'OSM' });
    }
  }
  const clean = merged
    .filter((x) => Number.isFinite(x.lat) && Number.isFinite(x.lon))
    .sort((a, b) => (b.score - a.score) || hav(c.lat, c.lon, a.lat, a.lon) - hav(c.lat, c.lon, b.lat, b.lon))
    .slice(0, 120)
    .map((x) => ({
      n: x.n, k: x.k || 'À voir', lat: +x.lat.toFixed(6), lon: +x.lon.toFixed(6),
      ...(x.addr ? { a: x.addr } : {}), ...(x.hours ? { h: x.hours } : {}), ...(x.url ? { u: x.url } : {}),
      ...(x.desc ? { d: x.desc } : {}), s: x.source || (x.sources && x.sources.join(' + ')) || 'OSM',
      ...(x.osm ? { o: x.osm } : {}), ...(x.page ? { p: x.page } : {}),
      ...(x.license ? { l: x.license } : {})
    }));
  return { id: cityId, label: c.label, lat: c.lat, lon: c.lon, radius: c.radius, page: wv.page, count: clean.length, items: clean };
}

export async function buildAll({ refresh = false, onCity } = {}) {
  const out = {};
  for (const id of Object.keys(CITIES)) {
    const data = await mergedCity(id, { refresh });
    out[id] = data;
    if (onCity) onCity(id, data);
  }
  return out;
}

/* ---------- Exports ---------- */
function xmlEsc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function descOf(x) {
  const parts = [x.k, x.d, x.a && 'Adresse : ' + x.a, x.h && 'Horaires : ' + x.h, x.u && 'Site : ' + x.u, x.s && 'Source : ' + x.s, x.p && 'Fiche : ' + x.p, x.l && 'Licence : ' + x.l + ' (Wikivoyage contributors)'].filter(Boolean);
  return parts.join('\n').slice(0, 700);
}

const KML_STYLES = [
  ['voir', '2563eb'], ['faire', '0ea5e9'], ['musee', '7c3aed'], ['historique', 'b45309'],
  ['culte', 'a21caf'], ['parc', '16a34a'], ['nature', '15803d'], ['pointvue', '0891b2'],
  ['marche', 'db2777'], ['acheter', 'db2777'], ['theatre', 'be123c']
];
function kmlStyleId(k) {
  const s = String(k || '');
  if (/mus[ée]e/i.test(s)) return 'musee';
  if (/faire/i.test(s)) return 'faire';
  if (/histor/i.test(s)) return 'historique';
  if (/culte|temple|église|mosqu/i.test(s)) return 'culte';
  if (/parc|jardin/i.test(s)) return 'parc';
  if (/nature/i.test(s)) return 'nature';
  if (/point de vue/i.test(s)) return 'pointvue';
  if (/march/i.test(s)) return 'marche';
  if (/acheter/i.test(s)) return 'acheter';
  if (/th[ée][âa]tre/i.test(s)) return 'theatre';
  return 'voir';
}
export function makeKML(all) {
  const folders = [];
  for (const [id, c] of Object.entries(all)) {
    if (!c || !c.items || !c.items.length) continue;
    const pms = c.items.map((x) => `    <Placemark>\n      <name>${xmlEsc(x.n)}</name>\n      <description>${xmlEsc(descOf(x))}</description>\n      <styleUrl>#poi-${kmlStyleId(x.k)}</styleUrl>\n      <ExtendedData><Data name="categorie"><value>${xmlEsc(x.k)}</value></Data><Data name="source"><value>${xmlEsc(x.s)}</value></Data></ExtendedData>\n      <Point><coordinates>${x.lon},${x.lat},0</coordinates></Point>\n    </Placemark>`).join('\n');
    folders.push(`  <Folder>\n    <name>${xmlEsc(c.label)}</name>\n    <description>${xmlEsc('Voyage Asie 2027 · ' + (c.page ? 'Wikivoyage ' + c.page.license + ' (Wikivoyage contributors) + ' : '') + 'OpenStreetMap contributors (ODbL)')}</description>\n${pms}\n  </Folder>`);
  }
  const styles = KML_STYLES.map(([id, col]) => `  <Style id="poi-${id}"><IconStyle><color>ff${col.slice(4, 6)}${col.slice(2, 4)}${col.slice(0, 2)}</color><scale>1.0</scale><Icon><href>http://maps.google.com/mapfiles/kml/paddle/wht-blank.png</href></Icon></IconStyle></Style>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n<Document>\n  <name>Voyage Asie 2027 — POI touristiques</name>\n  <description>Lieux touristiques extraits d’OpenStreetMap (ODbL) et de Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors).</description>\n${styles}\n${folders.join('\n')}\n</Document>\n</kml>\n`;
}

/* ZIP minimal (stored) pour KMZ */
function crc32(buf) {
  let c, crc = 0xFFFFFFFF;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xFF;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8'), data = Buffer.from(f.data, 'utf8'), crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0, 6); lh.writeUInt16LE(0, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(name.length, 26); lh.writeUInt16LE(0, 28);
    locals.push(lh, name, data);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0, 8); ch.writeUInt16LE(0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(name.length, 28); ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34); ch.writeUInt16LE(0, 36); ch.writeUInt32LE(0, 38); ch.writeUInt32LE(offset, 42);
    centrals.push(ch, name);
    offset += 30 + name.length + data.length;
  }
  const central = Buffer.concat(centrals), lhAll = Buffer.concat(locals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6); eocd.writeUInt16LE(files.length, 8); eocd.writeUInt16LE(files.length, 10); eocd.writeUInt32LE(central.length, 12); eocd.writeUInt32LE(lhAll.length, 16); eocd.writeUInt16LE(0, 20);
  return Buffer.concat([lhAll, central, eocd]);
}

export function makeGeoJSON(all) {
  const features = [];
  for (const [id, c] of Object.entries(all)) {
    for (const x of (c.items || [])) features.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [x.lon, x.lat] }, properties: { city: id, city_label: c.label, name: x.n, category: x.k, source: x.s, description: x.d || '', address: x.a || '', hours: x.h || '', url: x.u || '', wikivoyage: x.p || '', license: x.l || '' } });
  }
  return JSON.stringify({ type: 'FeatureCollection', name: 'Voyage Asie 2027 — POI touristiques', features }, null, 1);
}

export function makeGPX(all) {
  const wpts = [];
  for (const c of Object.values(all)) for (const x of (c.items || [])) wpts.push(`<wpt lat="${x.lat}" lon="${x.lon}"><name>${xmlEsc(x.n)}</name><desc>${xmlEsc(descOf(x))}</desc><type>${xmlEsc(x.k)}</type></wpt>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="VoyageAsie2027-POI" xmlns="http://www.topografix.com/GPX/1/1">\n${wpts.join('\n')}\n</gpx>\n`;
}

export async function writeExports(all) {
  await fs.mkdir(EXPORTS, { recursive: true });
  const kml = makeKML(all);
  const kmz = zipStore([{ name: 'doc.kml', data: kml }]);
  await fs.writeFile(path.join(EXPORTS, 'voyage-asie-2027-pois.kmz'), kmz);
  await fs.writeFile(path.join(EXPORTS, 'voyage-asie-2027-pois.kml'), kml);
  await fs.writeFile(path.join(EXPORTS, 'voyage-asie-2027-pois.geojson'), makeGeoJSON(all));
  await fs.writeFile(path.join(EXPORTS, 'voyage-asie-2027-pois.gpx'), makeGPX(all));
  return { dir: EXPORTS, kmz: path.join(EXPORTS, 'voyage-asie-2027-pois.kmz'), count: Object.values(all).reduce((n, c) => n + (c.items ? c.items.length : 0), 0) };
}

export async function loadSnapshot() {
  try { return JSON.parse(await fs.readFile(path.join(ROOT, 'pois.json'), 'utf8')); } catch { return null; }
}

/* ---------- Routage OSRM (FOSSGIS, profils piéton/voiture/vélo) ---------- */
export const ROUTE_PROFILES = {
  foot: { base: 'https://routing.openstreetmap.de/routed-foot', path: 'foot' },
  car:  { base: 'https://routing.openstreetmap.de/routed-car',  path: 'driving' },
  bike: { base: 'https://routing.openstreetmap.de/routed-bike', path: 'bike' }
};
const ROUTE_CACHE = path.join(CACHE, 'routes');
function profileOf(p) {
  const k = /^(foot|walk|pedestrian|pi[eé]ton)$/i.test(p || '') ? 'foot' : /^(bike|bicycle|v[eé]lo)$/i.test(p || '') ? 'bike' : 'car';
  return k;
}
function coordStr(points) { return points.map((p) => `${Number(p[1]).toFixed(6)},${Number(p[0]).toFixed(6)}`).join(';'); }
async function routeCached(key, fn) {
  await fs.mkdir(ROUTE_CACHE, { recursive: true });
  const file = path.join(ROUTE_CACHE, key + '.json');
  try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch {}
  const data = await fn();
  await fs.writeFile(file, JSON.stringify(data));
  return data;
}
export async function matrixOSRM(profile, points) {
  const p = profileOf(profile);
  if (!Array.isArray(points) || points.length < 2) throw new Error('matrixOSRM: au moins 2 points');
  const coords = coordStr(points);
  const key = 'table_' + p + '_' + crypto.createHash('sha1').update(coords).digest('hex');
  return routeCached(key, async () => {
    const cfg = ROUTE_PROFILES[p];
    const url = `${cfg.base}/table/v1/${cfg.path}/${coords}?annotations=duration,distance`;
    const j = await getJSON(url);
    if (j.code !== 'Ok' || !j.durations) throw new Error('OSRM table: ' + (j.code || 'réponse invalide') + ' ' + (j.message || ''));
    return { profile: p, durations: j.durations, distances: j.distances };
  });
}
export async function routeOSRM(profile, points, opts = {}) {
  const p = profileOf(profile);
  if (!Array.isArray(points) || points.length < 2) throw new Error('routeOSRM: au moins 2 points');
  const coords = coordStr(points);
  const steps = !!opts.steps;
  const key = 'route_' + p + (steps ? '_steps' : '') + '_' + crypto.createHash('sha1').update(coords).digest('hex');
  return routeCached(key, async () => {
    const cfg = ROUTE_PROFILES[p];
    const url = `${cfg.base}/route/v1/${cfg.path}/${coords}?overview=full&geometries=geojson&steps=${steps ? 'true' : 'false'}&alternatives=false`;
    const j = await getJSON(url);
    if (j.code !== 'Ok' || !j.routes || !j.routes[0]) throw new Error('OSRM route: ' + (j.code || 'réponse invalide') + ' ' + (j.message || ''));
    const r = j.routes[0];
    return {
      profile: p,
      distance: r.distance,
      duration: r.duration,
      geometry: (r.geometry && r.geometry.coordinates ? r.geometry.coordinates : []).map(([lon, lat]) => [+lat.toFixed(6), +lon.toFixed(6)]),
      legs: (r.legs || []).map((l) => ({ distance: l.distance, duration: l.duration, steps: (l.steps || []).map((s) => ({ distance: s.distance, duration: s.duration, name: s.name, ref: s.ref, maneuver: s.maneuver && s.maneuver.type })) }))
    };
  });
}
export async function optimizeItinerary(profile, start, end, items) {
  const p = profileOf(profile);
  const pts = [start, ...items.map((x) => [x.lat, x.lon]), end];
  const mat = await matrixOSRM(p, pts);
  const n = items.length;
  if (n <= 1) {
    const order = n === 1 ? [0] : [];
    const res = n === 1 ? await routeOSRM(p, [start, [items[0].lat, items[0].lon], end]) : null;
    return { order, duration: res ? res.duration : 0, distance: res ? res.distance : 0, matrix: mat, route: res };
  }
  const idx = Array.from({ length: n }, (_, i) => i);
  let best = null;
  function permute(arr, cur) {
    if (!arr.length) {
      let dur = 0, dist = 0, prev = 0;
      for (const i of cur) { const pi = i + 1; dur += mat.durations[prev][pi] || 0; dist += mat.distances[prev][pi] || 0; prev = pi; }
      dur += mat.durations[prev][n + 1] || 0; dist += mat.distances[prev][n + 1] || 0;
      if (!best || dur < best.duration || (Math.abs(dur - best.duration) < 1e-6 && dist < best.distance)) best = { order: cur.slice(), duration: dur, distance: dist };
      return;
    }
    for (let i = 0; i < arr.length; i++) permute(arr.slice(0, i).concat(arr.slice(i + 1)), cur.concat(arr[i]));
  }
  permute(idx, []);
  const ordered = best.order.map((i) => [items[i].lat, items[i].lon]);
  const res = await routeOSRM(p, [start, ...ordered, end]);
  return { order: best.order, duration: best.duration, distance: best.distance, matrix: mat, route: res };
}
