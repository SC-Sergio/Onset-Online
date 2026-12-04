import { test, expect } from '@playwright/test';
import { PAGES_ES, GAMES } from './helpers.ts';

test('menú móvil: abre, navega y cierra con Escape', async ({ page }) => {
  await page.goto('');
  const toggle = page.locator('[data-menu-toggle]');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const menu = page.locator('[data-mobile-menu]');
  await expect(menu.getByRole('link', { name: 'Comunidad' })).toBeVisible();
  // El panel debe cubrir la pantalla bajo la cabecera (no colapsar a una fila).
  const vh = page.viewportSize()!.height;
  await expect.poll(async () => (await menu.boundingBox())?.height ?? 0).toBeGreaterThan(vh * 0.7);
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await menu.getByRole('link', { name: 'Novedades' }).click();
  await expect(page).toHaveURL(/\/novedades\/$/);
});

for (const path of [...PAGES_ES, `juegos/${GAMES[0]}/`, `juegos/${GAMES[2]}/`]) {
  test(`sin scroll horizontal en /${path}`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('zonas táctiles de botones principales ≥ 44px', async ({ page }) => {
  await page.goto('');
  for (const sel of ['[data-menu-toggle]', '.hero .btn-primary', '[data-carousel] [data-next]']) {
    const box = await page.locator(sel).first().boundingBox();
    expect(box!.height, sel).toBeGreaterThanOrEqual(44);
  }
});

test('cabecera cabe a 360 px sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ['', 'juegos/zombie-panic-online/', 'en/']) {
    await page.goto(path);
    const right = await page.locator('[data-menu-toggle]').evaluate((el) => el.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(360);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  }
});
