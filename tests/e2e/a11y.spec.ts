import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { GAMES } from './helpers.ts';

const pages = ['', 'juegos/', `juegos/${GAMES[0]}/`, `juegos/${GAMES[4]}/`, 'novedades/', 'descargas/', 'comunidad/', 'sobre/', 'apoyar/', 'legal/', 'en/', 'no-existe/'];

for (const path of pages) {
  test(`axe: sin violaciones graves en /${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-visible')));
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
}

test('navegación con teclado: skip link y foco visible', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('respeta prefers-reduced-motion (carrusel sin autoplay)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  const first = await page.locator('[data-slide][data-active="true"]').getAttribute('aria-label');
  await page.waitForTimeout(8000);
  await expect(page.locator('[data-slide][data-active="true"]')).toHaveAttribute('aria-label', first!);
});
