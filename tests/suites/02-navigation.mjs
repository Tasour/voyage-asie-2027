import { makeT, openApp } from '../lib/harness.mjs';

export async function run({ browser, url }) {
  const t = makeT('navigation');
  // --- Desktop ---
  const { ctx, page, errs } = await openApp(browser, url);
  const tabs = await page.locator('#tabs .tab').allInnerTexts();
  t.ok('4 onglets Agenda / Carte / Résa / Menu', tabs.length === 4 && tabs.join('|').includes('Agenda') && tabs.join('|').includes('Menu'), tabs.join(' | '));
  await page.locator('.chip').nth(2).click(); await page.waitForTimeout(450);
  const d1 = (await page.locator('.live-head .m').innerText()).match(/J\d+/)?.[0];
  await page.locator('[data-nav="1"]').first().click(); await page.waitForTimeout(350);
  const d2 = (await page.locator('.live-head .m').innerText()).match(/J\d+/)?.[0];
  t.ok('flèche jour suivant', d1 !== d2, `${d1}→${d2}`);
  await page.goBack(); await page.waitForTimeout(350);
  t.ok('retour système revient au jour précédent', (await page.locator('.live-head .m').innerText()).includes(d1));
  await page.locator('#dayPick').selectOption('6'); await page.waitForTimeout(400);
  t.ok('sélecteur de jour → J7', (await page.locator('.live-head .m').innerText()).includes('J7'));
  await page.locator('.chip').nth(1).click(); await page.waitForTimeout(400);

  await page.locator('.tab[data-t="res"]').click(); await page.waitForTimeout(300);
  t.ok('onglet Résa', /Réservations/.test(await page.locator('#pc').innerText()));
  await page.goBack(); await page.waitForTimeout(400);
  t.ok('retour onglet → Agenda', /Programme du jour/.test(await page.locator('#pc').innerText()));

  // waypoint open / close via history
  await page.locator('[data-wptoday]').first().click(); await page.waitForTimeout(500);
  t.ok('fiche waypoint s’ouvre', await page.locator('#wpsh.on').count() === 1);
  t.ok('fiche accessible role=dialog', await page.locator('#wpsh [role=dialog]').count() === 1);
  t.ok('bouton ← Retour dans la fiche', await page.locator('.wpsh-back').isVisible());
  await page.goBack(); await page.waitForTimeout(400);
  t.ok('retour système ferme la fiche', await page.locator('#wpsh.on').count() === 0);
  await page.locator('[data-wptoday]').first().click(); await page.waitForTimeout(350);
  await page.locator('.wpsh-back').click(); await page.waitForTimeout(400);
  t.ok('bouton ← Retour ferme la fiche', await page.locator('#wpsh.on').count() === 0);

  // row click opens details
  await page.locator('.lst .lst-nm').first().click(); await page.waitForTimeout(150);
  t.ok('clic sur une ligne ouvre ses détails', await page.locator('.lst details').first().evaluate(e => e.open));

  // menu
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(300);
  const mt = await page.locator('#pc').innerText();
  t.ok('Menu en 3 groupes', /Voyage/.test(mt) && /Hors-ligne/.test(mt) && /Outils/.test(mt));
  t.ok('Menu 11 entrées', await page.locator('.menubtn').count() === 11, await page.locator('.menubtn').count());
  await page.locator('.menubtn', { hasText: 'Départ & formalités' }).click(); await page.waitForTimeout(450);
  t.ok('Menu → Départ & formalités', /Formalités & échéances/.test(await page.locator('#pc').innerText()));
  t.ok('bouton ← Menu visible', await page.locator('.navback').isVisible());
  await page.locator('.navback').click(); await page.waitForTimeout(300);
  t.ok('retour au Menu', /☰ Menu/.test(await page.locator('#pc').innerText()));
  await page.locator('.menubtn', { hasText: 'Budget & paiements' }).click(); await page.waitForTimeout(300);
  t.ok('Menu → Budget & paiements', /Reste à payer/.test(await page.locator('#pc').innerText()));
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(250);
  await page.locator('.menubtn', { hasText: 'Calques & carte' }).click(); await page.waitForTimeout(300);
  t.ok('Menu → Calques & carte ouvre les calques', await page.locator('#lay.on').count() === 1);
  await page.locator('#layX').click(); await page.waitForTimeout(350);
  t.ok('✕ ferme les calques', await page.locator('#lay.on').count() === 0);

  // search
  await page.locator('#bSr').click(); await page.waitForTimeout(200);
  t.ok('recherche ouverte avec bouton ✕', await page.locator('#sr.on').count() === 1 && await page.locator('#srX').isVisible());
  await page.fill('#q', 'batu'); await page.waitForTimeout(350);
  t.ok('résultats de recherche', await page.locator('#res li').count() > 0);
  await page.locator('#res li').first().click(); await page.waitForTimeout(650);
  t.ok('résultat → fiche waypoint', await page.locator('#wpsh.on').count() === 1);
  await page.locator('.wpsh-back').click(); await page.waitForTimeout(400);
  await page.locator('#bSr').click(); await page.fill('#q', 'zzzzzz'); await page.waitForTimeout(300);
  t.ok('message aucun résultat', /Aucun résultat/.test(await page.locator('#res').innerText()));
  await page.locator('#srX').click(); await page.waitForTimeout(300);
  t.ok('✕ ferme la recherche', await page.locator('#sr.on').count() === 0);
  t.ok('aucune erreur JS navigation desktop', errs.length === 0, errs.join(' | '));
  await ctx.close();

  // --- Mobile touch-specific ---
  const m = await openApp(browser, url, { context: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } });
  const p = m.page;
  await p.locator('.chip').nth(1).click(); await p.waitForTimeout(350);
  t.ok('sélecteur de jour mobile 27 options', await p.locator('#dayPick option').count() === 27);
  t.ok('libellé Choisir un jour', await p.locator('.daypick-l').innerText() === 'Choisir un jour');
  t.ok('poignée avec chevron', await p.locator('#gchev').isVisible());
  // panel cycle to peek and recenter visible/clickable
  await p.locator('#grab').click(); await p.waitForTimeout(200); await p.locator('#grab').click(); await p.waitForTimeout(250);
  t.ok('panneau replié en peek', await p.locator('#panel.peek').count() === 1);
  t.ok('bouton recentrer visible en peek', await p.locator('#bRec').isVisible());
  await p.locator('#bRec').click(); await p.waitForTimeout(250);
  t.ok('bouton recentrer cliquable', true);
  // open waypoint on mobile with back system
  await p.locator('#grab').click(); await p.waitForTimeout(200);
  await p.locator('[data-wptoday]').first().click(); await p.waitForTimeout(450);
  await p.goBack(); await p.waitForTimeout(400);
  t.ok('retour Android ferme la fiche mobile', await p.locator('#wpsh.on').count() === 0);
  t.ok('aucune erreur JS navigation mobile', m.errs.length === 0, m.errs.join(' | '));
  await m.ctx.close();
  return t;
}
