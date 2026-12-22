import { test, expect } from '@playwright/test';
import { PAGES } from './helpers.ts';

for (const width of [320, 360, 412]) {
  test(`cabe a ${width} px y la descarga se ve sin desplazarse`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of PAGES) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
    }
    await page.goto('');
    const box = (await page.locator('[data-download]').boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(800);
  });
}

test('en el teléfono avisa de que el launcher es para Windows', async ({ page }) => {
  await page.goto('');
  await expect(page.getByText('Abre esta página en tu PC para instalarlo.')).toBeVisible();
});

test('zonas táctiles de al menos 44 px', async ({ page }) => {
  await page.goto('');
  for (const el of await page.locator('.top a, .get, summary, .foot a').all()) {
    expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(43.9);
  }
});
