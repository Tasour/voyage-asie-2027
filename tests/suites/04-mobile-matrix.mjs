import { makeT, openApp } from '../lib/harness.mjs';

export async function run({ browser, url }) {
  const t = makeT('mobile');
  const sizes = [[375,667],[390,844],[430,932],[360,800],[412,915],[320,568],[844,390]];
  for (const [w, h] of sizes) {
    const { ctx, page, errs } = await openApp(browser, url, { context: { viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } });
    await page.locator('.chip').nth(1).click(); await page.waitForTimeout(300);
    const m = await page.evaluate(() => {
      const q = s => document.querySelector(s), r = e => e.getBoundingClientRect();
      const tabs = q('#tabs'), panel = q('#panel'), pc = q('#pc');
      return { docOverflow: document.documentElement.scrollWidth > innerWidth + 1, pcOverflow: pc.scrollWidth > pc.clientWidth + 1, gap: Math.abs(r(panel).bottom - r(tabs).top), tabsH: r(tabs).height };
    });
    t.ok(`${w}x${h} aucun débordement`, !m.docOverflow && !m.pcOverflow, JSON.stringify(m));
    t.ok(`${w}x${h} panneau au-dessus des onglets`, m.gap <= 2, 'gap=' + m.gap.toFixed(1));
    if (w < 500 && h > 500) {
      const targets = await page.evaluate(() => {
        const out = {};
        ['.tab','.ib','#grab','.livedaynav button'].forEach(s => { const e = document.querySelector(s); if (e) { const r = e.getBoundingClientRect(); out[s] = [Math.round(r.width), Math.round(r.height)]; } });
        return out;
      });
      const bad = Object.entries(targets).filter(([, v]) => v[1] < 40);
      t.ok(`${w}x${h} cibles tactiles ≥ 40px`, bad.length === 0, JSON.stringify(targets));
    }
    await page.locator('[data-wptoday]').first().click(); await page.waitForTimeout(350);
    const sh = await page.evaluate(() => {
      const c = document.querySelector('.wpsh-c'), rc = c.getBoundingClientRect();
      return { top: rc.top, bottom: rc.bottom, win: innerHeight, overflow: c.scrollWidth > c.clientWidth + 1 };
    });
    t.ok(`${w}x${h} fiche waypoint contenue`, sh.top >= -1 && sh.bottom <= sh.win + 2 && !sh.overflow, JSON.stringify(sh));
    await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    await page.locator('#bLay').click(); await page.waitForTimeout(150);
    const lay = await page.evaluate(() => { const r = document.querySelector('#lay').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1; });
    t.ok(`${w}x${h} calques dans l’écran`, lay);
    await page.locator('#bLay').click();
    await page.locator('#bSr').click(); await page.waitForTimeout(150);
    const sr = await page.evaluate(() => { const r = document.querySelector('#sr').getBoundingClientRect(), inp = document.querySelector('#q'); return { ok: r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1, fs: parseFloat(getComputedStyle(inp).fontSize) }; });
    t.ok(`${w}x${h} recherche contenue et input 16px`, sr.ok && sr.fs >= 16, JSON.stringify(sr));
    await page.locator('#bSr').click();
    t.ok(`${w}x${h} aucune erreur JS`, errs.length === 0, errs.join(' | '));
    await ctx.close();
  }
  // dark + texte +3
  const d = await openApp(browser, url, { context: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark' } });
  await d.page.evaluate(() => localStorage.setItem('vg27:txt', '3'));
  await d.page.reload(); await d.page.waitForTimeout(750);
  await d.page.locator('.chip').nth(1).click(); await d.page.waitForTimeout(300);
  const over = await d.page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1 || document.querySelector('#pc').scrollWidth > document.querySelector('#pc').clientWidth + 1);
  t.ok('sombre + texte +3 sans débordement', !over);
  t.ok('sombre + texte +3 aucune erreur', d.errs.length === 0, d.errs.join(' | '));
  await d.ctx.close();
  return t;
}
