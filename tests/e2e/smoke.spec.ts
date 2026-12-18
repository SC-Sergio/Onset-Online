import { test, expect } from '@playwright/test';
import { watchErrors, PAGES_ES, PAGES_EN, GAMES } from './helpers.ts';

const all = [...PAGES_ES, ...PAGES_EN, ...GAMES.map((g) => `juegos/${g}/`), ...GAMES.map((g) => `en/games/${g}/`)];

for (const path of all) {
  test(`loads /${path} without errors`, async ({ page }) => {
    const w = watchErrors(page);
    const res = await page.goto(path, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.title()).toContain('Retro Online Hub');
    expect(w.errors, w.errors.join('\n')).toEqual([]);
    expect(w.external, 'the site must not call the GitHub API at runtime').toEqual([]);
  });
}
