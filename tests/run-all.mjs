#!/usr/bin/env node
/* Suite de tests complète — Voyage Asie 2027
 * Usage: node tests/run-all.mjs            (build local)
 *        node tests/run-all.mjs --online   (URL GitHub Pages)
 *        BASE_URL=... node tests/run-all.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, startServer, loadPlaywright } from './lib/harness.mjs';

const args = process.argv.slice(2);
const online = args.includes('--online') || !!process.env.BASE_URL;
let srv = null, url = process.env.BASE_URL || 'https://tasour.github.io/voyage-asie-2027/';
if (!online) { srv = await startServer(8791); url = srv.url; }

const suites = ['01-data.mjs','02-navigation.mjs','03-agenda-forms.mjs','04-mobile-matrix.mjs','05-pwa-security.mjs','06-a11y-visual.mjs'];
let all = [], started = Date.now();
let pw;
try { pw = await loadPlaywright(); } catch (e) { console.error('Playwright introuvable :', e.message); process.exit(2); }
const browser = await pw.chromium.launch({ headless: true });

for (const s of suites) {
  const mod = await import(path.join(ROOT, 'tests/suites', s));
  try {
    const res = await mod.run({ browser, url, ROOT });
    all.push(...res.results);
  } catch (e) {
    console.error('CRASH suite', s, e.stack || e);
    all.push({ suite: s, name: 'suite exécutée', ok: false, detail: String(e.message || e) });
  }
}
await browser.close();
if (srv) srv.stop();

const passed = all.filter(r => r.ok && !r.skipped).length;
const skipped = all.filter(r => r.skipped).length;
const failed = all.filter(r => !r.ok);
const report = { date: new Date().toISOString(), url, duration_ms: Date.now() - started, passed, skipped, failed: failed.length, results: all };
fs.writeFileSync(path.join(ROOT, 'tests/rapport.json'), JSON.stringify(report, null, 2));
console.log(`\n=== RÉSULTAT ${passed} réussis · ${failed.length} échoués · ${skipped} ignorés · ${(report.duration_ms / 1000).toFixed(1)} s ===`);
if (failed.length) { for (const f of failed) console.log('ÉCHEC:', f.suite, '—', f.name, f.detail ? ':: ' + f.detail : ''); process.exit(1); }
process.exit(0);
