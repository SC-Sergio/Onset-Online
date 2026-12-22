import { test, expect } from '@playwright/test';

test('hay una sola descarga y es el instalador del launcher', async ({ page }) => {
  await page.goto('');
  const cta = page.getByRole('link', { name: 'Descargar para Windows' });
  await expect(cta).toHaveCount(1);
  const version = await page.locator('[data-version]').textContent();
  await expect(cta).toHaveAttribute('href', `https://github.com/SC-Sergio/Retro-Online-Hub-Releases/releases/download/v${version}/Retro-Online-Hub_${version}_x64-setup.exe`);
  expect(await page.locator('a[href*="/releases/download/"]').count()).toBe(1);
  expect(await page.locator('main a[href^="http"]').count()).toBe(1);
});

test('al descargar explica qué hacer después', async ({ page }) => {
  await page.goto('');
  await page.locator('[data-download]').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
  await page.locator('[data-download]').click();
  await expect(page.getByRole('status')).toContainText('La descarga ha empezado.');
  await page.getByRole('link', { name: 'Qué hacer al abrirla' }).click();
  await expect(page.getByRole('heading', { name: 'Instálalo en tres pasos' })).toBeInViewport();
});

test('cambia de idioma y lo recuerda', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/RetroOnlineHub\/en\/$/);
  await expect(page.getByRole('link', { name: 'Download for Windows' })).toBeVisible();
  await page.goto('');
  await expect(page).toHaveURL(/\/en\/$/);
  await page.getByRole('link', { name: 'Español' }).click();
  await expect(page.getByRole('link', { name: 'Descargar para Windows' })).toBeVisible();
});

test('copia el SHA-256', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('');
  await page.getByText('Comprobar el archivo (SHA-256)').click();
  await page.getByRole('button', { name: 'Copiar código' }).click();
  await expect(page.getByRole('button', { name: 'Copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await page.locator('[data-sha]').textContent());
});

test('el icono de la pestaña es naranja y existe en todos los formatos', async ({ page, request }) => {
  await page.goto('');
  const icons = await page.locator('link[rel~="icon"], link[rel="apple-touch-icon"]').evaluateAll((l) => l.map((e) => (e as HTMLLinkElement).href));
  expect(icons).toHaveLength(3);
  for (const href of icons) expect((await request.get(href)).status(), href).toBe(200);
  const [r, g, b, solid] = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: 32, height: 32 });
    const x = c.getContext('2d')!;
    x.drawImage(img, 0, 0, 32, 32);
    const sum = [0, 0, 0, 0];
    const d = x.getImageData(0, 0, 32, 32).data;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3]! > 200) { sum[0]! += d[i]!; sum[1]! += d[i + 1]!; sum[2]! += d[i + 2]!; sum[3]!++; }
    return [sum[0]! / sum[3]!, sum[1]! / sum[3]!, sum[2]! / sum[3]!, sum[3]!];
  }, icons.find((h) => h.endsWith('.svg'))!);
  expect(solid).toBeGreaterThan(200);
  expect(r).toBeGreaterThan(g! * 1.7);
  expect(g).toBeGreaterThan(b! * 1.5);
});

test('imagen para compartir, manifiesto y dirección canónica', async ({ page, request, baseURL }) => {
  await page.goto('');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(og!.replace('https://sc-sergio.github.io/RetroOnlineHub/', baseURL!))).status()).toBe(200);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://sc-sergio.github.io/RetroOnlineHub/');
  const manifest = await (await request.get('site.webmanifest')).json();
  for (const i of manifest.icons) expect((await request.get(i.src)).status(), i.src).toBe(200);
});

test('una dirección antigua lleva a la descarga', async ({ page }) => {
  expect((await page.goto('descargas/'))?.status()).toBe(404);
  await page.getByRole('link', { name: 'Volver a la descarga' }).click();
  await expect(page.getByRole('link', { name: 'Descargar para Windows' })).toBeVisible();
});

test('teclado: el primer foco salta al contenido', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});
