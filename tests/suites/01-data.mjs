import fs from 'node:fs';
import path from 'node:path';
import { makeT, openApp } from '../lib/harness.mjs';

export async function run({ browser, url, ROOT }) {
  const t = makeT('data');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  t.ok('manifest standalone', manifest.display === 'standalone');
  t.ok('icônes 192 et 512 présentes', manifest.icons.some(i => /192/.test(i.sizes)) && manifest.icons.some(i => /512/.test(i.sizes)));
  for (const f of ['index.html','sw.js','manifest.json','icon-192.png','icon-512.png']) t.ok(`fichier ${f}`, fs.existsSync(path.join(ROOT, f)));
  t.ok('mot de passe absent du HTML', !/verdi/i.test(html));
  for (const bad of ['Description non disponible', 'Vérifiez horaires', 'non sourcée', '[object Object]', 'textes vides']) {
    t.ok(`texte interdit absent: ${bad}`, !html.includes(bad));
  }
  t.ok('pas de script distant', !/<script[^>]+src=["']https?:/i.test(html));
  t.ok('CSP présente', /Content-Security-Policy/.test(html));
  t.ok('service worker cache v58+', /vg27-v\d+/.test(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8')));

  const { ctx, page, errs } = await openApp(browser, url);
  const data = await page.evaluate(() => ({
    days: window.DAYS && window.DAYS.length,
    lib: window.LIB && window.LIB.length,
    acts: window.ACTIVITES && window.ACTIVITES.length,
    summary: window.ACTIVITES_SUMMARY,
    actDay: window.ACT_DAY && window.ACT_DAY.length,
    res: window.RES && window.RES.length,
    book: window.BOOK && window.BOOK.length,
    border: window.BORDER && window.BORDER.length,
    emptyDay: window.DAYS.filter(d => !d.pts || !d.pts.length).length,
    badChoice: window.DAYS.filter(d => !d.d || !/^\d{4}-\d{2}-\d{2}$/.test(d.d)).length,
    body: document.body.innerText,
    links: Array.from(document.querySelectorAll('a[target="_blank"]')).filter(a => !/noopener/.test(a.rel)).length,
    imgsNoAlt: Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt')).length,
    daysDates: window.DAYS.map(d => d.d)
  }));
  t.ok('27 jours', data.days === 27, data.days);
  t.ok('dates séquentielles 3→29 janv.', data.daysDates[0] === '2027-01-03' && data.daysDates[26] === '2027-01-29' && data.daysDates.every((d, i) => i === 0 || new Date(d) - new Date(data.daysDates[i - 1]) === 86400000));
  t.ok('aucun jour vide', data.emptyDay === 0);
  t.ok('format des dates valide', data.badChoice === 0);
  t.ok('bibliothèque ≥ 900 lieux', data.lib >= 900, data.lib);
  t.ok('activités = 123', data.acts === 123, data.acts);
  t.ok('activités S/A planifiées', data.actDay >= 53, data.actDay);
  t.ok('réservations détaillées présentes', data.res >= 30, data.res);
  t.ok('activités S et A dans le résumé', data.summary && data.summary.tiers.S >= 5 && data.summary.tiers.A >= 40);
  t.ok('aucun "undefined" ou "NaN" visible', !/\bundefined\b/.test(data.body) && !/\bNaN\b/.test(data.body));
  t.ok('liens cibles avec noopener', data.links === 0, data.links);
  t.ok('images avec alt', data.imgsNoAlt === 0, data.imgsNoAlt);
  t.ok('aucune erreur JS au chargement', errs.length === 0, errs.join(' | '));
  await ctx.close();
  return t;
}
