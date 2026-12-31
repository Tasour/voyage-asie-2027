import fs from 'node:fs';
import path from 'node:path';
import { makeT, openApp, ROOT } from '../lib/harness.mjs';

export async function run({ browser, url }) {
  const t = makeT('a11y-visuel');
  const shots = path.join(ROOT, 'tests/screens/current');
  fs.mkdirSync(shots, { recursive: true });
  const { ctx, page, errs } = await openApp(browser, url);
  await page.locator('.chip').nth(1).click(); await page.waitForTimeout(400);
  // boutons sans nom accessible
  const noName = await page.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.checkVisibility ? b.checkVisibility({opacityProperty:true,visibilityProperty:true}) : b.offsetParent !== null).filter(b => !(b.getAttribute('aria-label') || b.getAttribute('title') || b.innerText.trim())).length);
  t.ok('tous les boutons visibles ont un nom accessible', noName === 0, noName);
  // contraste texte principal
  const contrast = await page.evaluate(() => {
    const parse = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    const lum = rgb => { const a = rgb.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
    const cs = getComputedStyle(document.body); const fg = parse(cs.color), bg = parse(cs.backgroundColor);
    const L1 = lum(fg), L2 = lum(bg); return (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
  });
  t.ok('contraste corps ≥ 4.5', contrast >= 4.5, contrast.toFixed(2));
  // clavier flèche droite change de jour
  const before = (await page.locator('.live-head .m').first().innerText()).match(/J\d+/)?.[0];
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(350);
  const after = (await page.locator('.live-head .m').first().innerText()).match(/J\d+/)?.[0];
  t.ok('flèche clavier droite change de jour', before !== after, `${before}→${after}`);
  // modal a11y + ESC
  await page.locator('[data-wptoday]').first().click(); await page.waitForTimeout(500);
  t.ok('dialog role + aria-modal', await page.locator('#wpsh [role=dialog][aria-modal="true"]').count() === 1);
  const inside = await page.evaluate(() => document.querySelector('#wpsh').contains(document.activeElement));
  t.ok('focus dans la fiche à l’ouverture', inside);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  t.ok('Échap ferme la fiche', await page.locator('#wpsh.on').count() === 0);
  // captures
  for (const [name, w, h, scheme] of [['desktop-day',1280,900,'light'],['mobile-day',390,844,'light'],['mobile-dark',390,844,'dark']]) {
    const c2 = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: w < 500, hasTouch: w < 500 });
    const p2 = await c2.newPage(); await p2.goto(url); await p2.fill('#gateI', 'verdi'); await p2.click('#gateB'); await p2.waitForTimeout(700);
    await p2.locator('.chip').nth(1).click(); await p2.waitForTimeout(400);
    const file = path.join(shots, name + '.png'); await p2.screenshot({ path: file });
    t.ok(`capture ${name} non vide`, fs.statSync(file).size > 15000, fs.statSync(file).size);
    await c2.close();
  }
  t.ok('aucune erreur JS accessibilité', errs.length === 0, errs.join(' | '));
  await ctx.close();
  return t;
}
