import { test, expect } from '@playwright/test';
import { PAGES_ES, GAMES } from './helpers.ts';
import type { Page } from '@playwright/test';

/** Elementos que sobresalen del ancho de la ventana (para diagnosticar fallos). */
async function overflowReport(page: Page) {
  const target = page.viewportSize()!.width;
  return page.evaluate((target) => {
    const bad: string[] = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.right <= target + 0.5) continue;
      // Ignora lo que queda recortado por un ancestro con overflow distinto de visible.
      let clipped = false;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        if (getComputedStyle(a).overflowX !== 'visible') { clipped = true; break; }
      }
      if (!clipped) bad.push(`${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 4).join('.')} right=${r.right.toFixed(1)} font=${getComputedStyle(el).fontFamily.slice(0, 30)} text="${(el.textContent ?? '').trim().slice(0, 40)}"`);
    }
    return { scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, vw: target, bad: bad.slice(0, 15) };
  }, target);
}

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
    const rep = await overflowReport(page);
    expect(rep.scrollWidth, JSON.stringify(rep, null, 1)).toBeLessThanOrEqual(rep.vw);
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
    const rep = await overflowReport(page);
    expect(rep.scrollWidth, `/${path} ${JSON.stringify(rep, null, 1)}`).toBeLessThanOrEqual(360);
  }
});
