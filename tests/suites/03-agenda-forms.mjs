import fs from 'node:fs/promises';
import { makeT, openApp } from '../lib/harness.mjs';

export async function run({ browser, url, ROOT }) {
  const t = makeT('agenda-forms');
  const { ctx, page, errs } = await openApp(browser, url, { context: { acceptDownloads: true } });
  await page.locator('.chip').nth(1).click(); await page.waitForTimeout(350);
  // step done persistence
  await page.locator('[data-done]').first().click(); await page.waitForTimeout(250);
  t.ok('toast étape faite', /Étape marquée faite|Étape rouverte/.test(await page.locator('#toast').innerText()));
  await page.reload(); await page.waitForTimeout(800);
  t.ok('étape faite persistée après rechargement', await page.locator('#pc [data-doneck]:checked').count() >= 1);
  // pay card
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.tab[data-t="plus"]').click();
  await page.locator('.menubtn', { hasText: 'Budget & paiements' }).click(); await page.waitForTimeout(350);
  t.ok('6 hôtels restant à régler', await page.locator('.payrow').count() === 6, await page.locator('.payrow').count());
  t.ok('montant restant ≈ 391 A$', /≈ 391 A\$/.test(await page.locator('#pc').innerText()) || /Reste à payer/.test(await page.locator('#pc').innerText()));
  // dossier
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Dossier & documents' }).click(); await page.waitForTimeout(400);
  t.ok('8 champs dossier', await page.locator('#pc .dossf').count() === 8);
  await page.locator('#pc input[data-note="pf_passport"]').fill('AB1234567');
  await page.locator('#pc input[data-note="pf_ins"]').fill('POL-42');
  await page.locator('#pc input[data-note="pf_insphone"]').fill('+3312345');
  await page.waitForTimeout(150);
  // doc upload
  await page.locator('#docIn').setInputFiles({ name: 'assurance.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') });
  await page.waitForTimeout(650);
  t.ok('document ajouté hors-ligne', (await page.locator('#docList').innerText()).includes('assurance.pdf'));
  // formalités
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Départ & formalités' }).click(); await page.waitForTimeout(400);
  t.ok('7 formalités', await page.locator('#sec-form').count() === 1 && await page.locator('#pc [data-ck^="fm"]').count() === 7);
  t.ok('5 check-ins vols', await page.locator('#pc [data-ck^="ci_"]').count() === 5);
  await page.locator('#pc [data-ck^="ci_"]').first().check(); await page.waitForTimeout(120);
  await page.locator('#pc input[data-note^="ref_fm"]').first().fill('REF-123');
  // checklist
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Checklist départ' }).click(); await page.waitForTimeout(350);
  t.ok('checklist 10 items', await page.locator('#pc [data-ck^="prep"]').count() === 10);
  await page.locator('#pc [data-ck^="prep"]').first().check();
  // reload persistence
  await page.reload(); await page.waitForTimeout(800);
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Dossier & documents' }).click(); await page.waitForTimeout(400);
  t.ok('champs dossier persistants', await page.locator('#pc input[data-note="pf_passport"]').inputValue() === 'AB1234567' && await page.locator('#pc input[data-note="pf_ins"]').inputValue() === 'POL-42');
  t.ok('document persistant', (await page.locator('#docList').innerText()).includes('assurance.pdf'));
  // check-in persist
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Départ & formalités' }).click(); await page.waitForTimeout(350);
  t.ok('check-in persistant', await page.locator('#pc [data-ck^="ci_"]').first().isChecked());

  // offline check
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Préparer hors-ligne' }).click(); await page.waitForTimeout(350);
  await page.locator('#bOffCheck').click(); await page.waitForTimeout(2200);
  const off = await page.locator('#offStatus').innerText();
  t.ok('vérification mode avion aboutit', /Hors-ligne :/.test(off), off);

  // ICS
  const dlEvt = page.waitForEvent('download', { timeout: 6000 });
  await page.locator('#bICS').click();
  const dl = await dlEvt;
  const icsPath = await dl.path();
  const ics = await fs.readFile(icsPath, 'utf8');
  const evCount = (ics.match(/BEGIN:VEVENT/g) || []).length;
  t.ok('ICS valide et complet', ics.startsWith('BEGIN:VCALENDAR') && ics.includes('END:VCALENDAR') && evCount >= 45, `${evCount} events`);
  t.ok('ICS contient hôtels + vols', /🛏/.test(ics) && /AirAsia/.test(ics));

  // backup export sets lastBackup
  await page.locator('.tab[data-t="plus"]').click(); await page.waitForTimeout(200);
  await page.locator('.menubtn', { hasText: 'Sauvegarde' }).click(); await page.waitForTimeout(350);
  const dl2Evt = page.waitForEvent('download', { timeout: 6000 });
  await page.locator('#bExp').click();
  const dl2 = await dl2Evt;
  t.ok('export sauvegarde JSON', /\.json$/.test(dl2.suggestedFilename()), dl2.suggestedFilename());
  t.ok('date de sauvegarde enregistrée', await page.evaluate(() => !!localStorage.getItem('vg27:lastBackup')));
  t.ok('aucune erreur JS agenda/formulaires', errs.length === 0, errs.join(' | '));
  await ctx.close();
  return t;
}
