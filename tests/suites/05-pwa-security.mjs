import fs from 'node:fs';
import path from 'node:path';
import { makeT, openApp } from '../lib/harness.mjs';

export async function run({ browser, url, ROOT }) {
  const t = makeT('pwa-securite');
  const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const ver = (swSrc.match(/'(vg27-v\d+)'/) || [])[1];
  t.ok('version service worker lue', !!ver, ver);
  // Mauvais mot de passe
  const ctx0 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const p0 = await ctx0.newPage();
  await p0.goto(url, { waitUntil: 'load' });
  t.ok('portillon présent', await p0.locator('#gateI').count() === 1);
  await p0.fill('#gateI', 'faux'); await p0.click('#gateB'); await p0.waitForTimeout(700);
  t.ok('mauvais mot de passe refusé', await p0.locator('#gate.on, #gateI').count() >= 1 && await p0.locator('.app,.live').count() === 0);
  await p0.fill('#gateI', 'verdi'); await p0.click('#gateB'); await p0.waitForTimeout(800);
  t.ok('bon mot de passe accepté', await p0.locator('#gateI').count() === 0 || await p0.locator('#gate').getAttribute('hidden') !== null);
  await ctx0.close();

  const { ctx, page, errs } = await openApp(browser, url);
  await page.waitForTimeout(1500);
  const sw = await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    return { state: reg.active && reg.active.state, keys: await caches.keys() };
  });
  t.ok('service worker activé', sw.state === 'activated', JSON.stringify(sw));
  t.ok('cache versionné présent', sw.keys.includes(ver), sw.keys.join(','));
  const cached = await page.evaluate(async (v) => {
    const c = await caches.open(v); const ks = await c.keys(); return ks.map(r => r.url);
  }, ver);
  t.ok('5 fichiers applicatifs en cache', cached.length >= 5 && cached.some(u => /index\.html|voyage-asie-2027\/$/.test(u)) && cached.some(u => /manifest\.json/.test(u)), cached.map(u => u.split('/').slice(-1)[0]).join(','));

  // offline reload
  await ctx.setOffline(true);
  await page.reload({ waitUntil: 'load' }).catch(() => {});
  await page.waitForTimeout(500);
  t.ok('rechargement hors-ligne fonctionnel', (await page.locator('body').innerText()).length > 500);
  const tabsOff = await page.locator('#tabs .tab').allInnerTexts();
  t.ok('navigation hors-ligne disponible', tabsOff.length === 4, tabsOff.join('|'));
  await page.locator('.chip').nth(2).click(); await page.waitForTimeout(350);
  t.ok('agenda consultable hors-ligne', (await page.locator('#pc').innerText()).length > 300);
  await ctx.setOffline(false);
  t.ok('aucune erreur JS PWA', errs.length === 0, errs.join(' | '));
  await ctx.close();
  return t;
}
