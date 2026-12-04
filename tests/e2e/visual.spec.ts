/**
 * Capturas de QA visual → docs/qa/screenshots/<viewport>/<página>.jpg
 * Se ejecuta con: npm run test:visual
 */
import { test } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const viewports = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
  { name: '360x800', width: 360, height: 800 },
];
const pages = [
  ['home', ''],
  ['library', 'juegos/'],
  ['game-zombie-panic', 'juegos/zombie-panic-online/'],
  ['game-bomberman-64', 'juegos/bomberman-64-online/'],
  ['game-bmfmo', 'juegos/biker-mice-from-mars-online/'],
  ['game-pvz', 'juegos/plants-vs-zombies-online/'],
  ['game-goldeneye', 'juegos/goldeneye-007-online/'],
  ['updates', 'novedades/'],
  ['downloads', 'descargas/'],
  ['community', 'comunidad/'],
  ['about', 'sobre/'],
  ['support', 'apoyar/'],
  ['home-en', 'en/'],
  ['404', 'no-existe/'],
];
const OUT = 'docs/qa/screenshots';

async function settle(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible'));
    document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  await page.waitForTimeout(250);
}

for (const vp of viewports) {
  test.describe(vp.name, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });
    test(`capturas ${vp.name}`, async ({ page }) => {
      test.setTimeout(180_000);
      mkdirSync(`${OUT}/${vp.name}`, { recursive: true });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const [name, path] of pages) {
        await page.goto(path!, { waitUntil: 'networkidle' });
        await settle(page);
        await page.screenshot({ path: `${OUT}/${vp.name}/${name}.jpg`, fullPage: true, type: 'jpeg', quality: 60 });
      }
      // Estados interactivos
      await page.goto('juegos/?q=zzz');
      await settle(page);
      await page.locator('[data-empty]').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${OUT}/${vp.name}/state-library-empty.jpg`, type: 'jpeg', quality: 80 });
      await page.goto('juegos/bomberman-64-online/');
      await settle(page);
      await page.locator('.gallery-item').first().click();
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/${vp.name}/state-lightbox.jpg`, type: 'jpeg', quality: 80 });
      if (vp.width < 1024) {
        await page.goto('');
        await page.locator('[data-menu-toggle]').click();
        await page.waitForTimeout(500);
        await page.screenshot({ path: `${OUT}/${vp.name}/state-mobile-menu.jpg`, type: 'jpeg', quality: 80 });
      }
    });
  });
}
