import { test, expect } from '@playwright/test';
import { watchErrors, PAGES_ES, PAGES_EN, GAMES } from './helpers.ts';

test.describe('navegación y rutas', () => {
  test('el menú principal lleva a cada sección bajo /Onset-Online/', async ({ page }) => {
    await page.goto('');
    for (const [label, path] of [['Juegos', '/Onset-Online/juegos/'], ['Novedades', '/Onset-Online/novedades/'], ['Descargas', '/Onset-Online/descargas/'], ['Comunidad', '/Onset-Online/comunidad/'], ['Acerca de', '/Onset-Online/sobre/']] as const) {
      await page.getByRole('navigation', { name: 'Navegación principal' }).first().getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator(`header a[aria-current="page"]`).first()).toHaveText(label);
    }
  });

  test('todos los enlaces internos y recursos responden 200', async ({ page, request }) => {
    test.setTimeout(120_000);
    const seen = new Set<string>();
    for (const p of [...PAGES_ES, ...PAGES_EN, `juegos/${GAMES[0]}/`, `en/games/${GAMES[1]}/`]) {
      await page.goto(p);
      const urls = await page.evaluate(() => [
        ...[...document.querySelectorAll('a[href]')].map((a) => (a as HTMLAnchorElement).href),
        ...[...document.querySelectorAll('img[src], link[href], script[src]')].map((e) => (e as HTMLImageElement).src || (e as HTMLLinkElement).href),
      ]);
      for (const u of urls) {
        const url = new URL(u);
        if (url.hostname !== 'localhost') continue;
        url.hash = '';
        url.search = '';
        seen.add(url.pathname);
      }
    }
    expect(seen.size).toBeGreaterThan(40);
    for (const path of seen) {
      expect(path.startsWith('/Onset-Online/'), `${path} must live under the base path`).toBe(true);
      const r = await request.get(path);
      expect(r.status(), path).toBe(200);
    }
  });

  test('los enlaces externos abren en otra pestaña con rel seguro', async ({ page }) => {
    await page.goto('comunidad/');
    const ext = page.locator('a[target="_blank"]');
    expect(await ext.count()).toBeGreaterThan(4);
    for (const a of await ext.all()) {
      await expect(a).toHaveAttribute('rel', /noopener/);
      expect(await a.getAttribute('href')).toMatch(/^https:\/\/github\.com\//);
    }
  });

  test('página 404 personalizada', async ({ page }) => {
    const res = await page.goto('no-existe-esta-ruta/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Nivel no encontrado' })).toBeVisible();
    // Sin enlaces a /404/ (no existe como ruta en GitHub Pages) ni canonical.
    await expect(page.locator('a[href*="/404/"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    // La preferencia de idioma no debe sacar al visitante de la 404.
    await page.evaluate(() => localStorage.setItem('onset-lang', 'en'));
    await page.reload();
    await expect(page).toHaveURL(/no-existe-esta-ruta\/$/);
    await page.evaluate(() => localStorage.removeItem('onset-lang'));
    await page.getByRole('link', { name: 'Volver al inicio' }).click();
    await expect(page).toHaveURL(/\/Onset-Online\/$/);
  });

  test('SEO: canonical, hreflang, Open Graph, sitemap y robots', async ({ page, request }) => {
    await page.goto(`juegos/${GAMES[1]}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://sc-sergio.github.io/Onset-Online/juegos/${GAMES[1]}/`);
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', `https://sc-sergio.github.io/Onset-Online/en/games/${GAMES[1]}/`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://sc-sergio.github.io/Onset-Online/og/${GAMES[1]}.png`);
    expect((await request.get('og/bomberman-64-online.png')).status()).toBe(200);
    const sm = await request.get('sitemap-0.xml');
    expect(sm.status()).toBe(200);
    expect(await sm.text()).toContain('https://sc-sergio.github.io/Onset-Online/en/games/');
    expect((await request.get('robots.txt')).status()).toBe(200);
  });
});

test.describe('biblioteca', () => {
  test('buscador, filtros, orden, estado vacío y persistencia en URL', async ({ page }) => {
    const w = watchErrors(page);
    await page.goto('juegos/');
    const cards = page.locator('[data-item]:visible');
    await expect(cards).toHaveCount(5);

    await page.getByLabel('Buscar').fill('bomber');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('Bomberman 64');
    await expect(page.locator('[data-results]')).toHaveText('1 de 5 proyectos');
    await expect(page).toHaveURL(/\?q=bomber/);

    await page.getByRole('button', { name: 'Limpiar filtros' }).click();
    await expect(cards).toHaveCount(5);

    await page.getByLabel('Plataforma').selectOption('snes');
    await expect(cards).toHaveCount(2);
    await page.getByLabel('Plataforma').selectOption('');

    await page.getByText('Cooperativo', { exact: true }).first().click();
    await expect(cards).toHaveCount(2);
    await page.getByText('Cooperativo', { exact: true }).first().click();

    await page.getByLabel('Estado').selectOption('in-development');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('GoldenEye');
    await page.getByLabel('Estado').selectOption('');

    await page.getByLabel('Jugadores', { exact: true }).selectOption('4');
    await expect(cards).toHaveCount(4);
    await page.getByLabel('Jugadores', { exact: true }).selectOption('');

    await page.getByLabel('Ordenar').selectOption('name');
    await expect(page.locator('[data-item]:visible h2').first()).toHaveText('Biker Mice from Mars Online');

    await page.getByLabel('Buscar').fill('zzzz-no-existe');
    await expect(page.getByRole('heading', { name: 'Ningún proyecto coincide' })).toBeVisible();
    await page.locator('[data-reset-empty]').click();
    await expect(cards).toHaveCount(5);

    await page.goto('juegos/?platform=n64&competitive=1');
    await expect(cards).toHaveCount(2);
    await expect(page.getByLabel('Plataforma')).toHaveValue('n64');
    expect(w.errors).toEqual([]);
  });

  test('búsqueda sin acentos y en inglés', async ({ page }) => {
    await page.goto('en/games/');
    await page.getByLabel('Search').fill('tower defense');
    await expect(page.locator('[data-item]:visible')).toHaveCount(1);
    await page.getByLabel('Search').fill('accion');
    await expect(page.locator('[data-item]:visible')).toHaveCount(3);
  });
});

test.describe('idioma', () => {
  test('el selector cambia de idioma y la preferencia persiste', async ({ page }) => {
    await page.goto('juegos/zombie-panic-online/');
    await page.locator('[data-lang-link="en"]').click();
    await expect(page).toHaveURL(/\/Onset-Online\/en\/games\/zombie-panic-online\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('link', { name: 'Download latest version' })).toBeVisible();
    // preferencia guardada: visitar una URL en español redirige a inglés
    await page.goto('descargas/');
    await expect(page).toHaveURL(/\/en\/downloads\/$/);
    await page.locator('[data-lang-link="es"]').click();
    await expect(page).toHaveURL(/\/Onset-Online\/descargas\/$/);
    await page.goto('');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-CL');
  });
});

test.describe('páginas de juego y descargas', () => {
  test('el launcher Retro Online Hub se descarga solo desde su repositorio público de releases', async ({ page }) => {
    for (const path of ['', 'descargas/', 'en/', 'en/downloads/']) {
      await page.goto(path);
      const links = page.locator('[data-launcher-download] a[data-launcher-link]');
      expect(await links.count(), path).toBeGreaterThan(0);
      for (const a of await links.all()) {
        expect(await a.getAttribute('href')).toMatch(/^https:\/\/github\.com\/SC-Sergio\/Retro-Online-Hub-Releases\/releases\/(latest|download\/v[^/]+\/Retro-Online-Hub_[^/]+_x64-setup\.exe)$/);
      }
    }
  });

  test('descargas habilitadas apuntan solo a releases oficiales y no se inician solas', async ({ page }) => {
    const downloads: string[] = [];
    page.on('download', (d) => downloads.push(d.url()));
    await page.goto('descargas/');
    const links = page.locator('[data-download-panel] a[data-download-link]');
    await expect(links).toHaveCount(3);
    for (const a of await links.all()) {
      expect(await a.getAttribute('href')).toMatch(/^https:\/\/github\.com\/SC-Sergio\/(Zombie-Panic-Online-Updates|BombermanN64-Online-Releases|BMFMO-Online-Releases)\/releases\/download\/[^/]+\/[^/]+\.exe$/);
    }
    await expect(page.locator('[data-download-panel] [data-sha]')).toHaveCount(3);
    for (const s of await page.locator('[data-sha]').all()) expect(await s.textContent()).toMatch(/^[a-f0-9]{64}$/);
    await page.waitForTimeout(500);
    expect(downloads).toEqual([]);
  });

  test('PvZ y GoldenEye no ofrecen descarga', async ({ page }) => {
    for (const slug of ['plants-vs-zombies-online', 'goldeneye-007-online']) {
      await page.goto(`juegos/${slug}/`);
      await expect(page.locator('a[data-download-link]')).toHaveCount(0);
      await expect(page.getByText('Descarga no habilitada')).toBeVisible();
      expect(await page.content()).not.toContain('Complete-Private');
    }
  });

  test('GoldenEye no presenta funciones como terminadas', async ({ page }) => {
    await page.goto('juegos/goldeneye-007-online/');
    await expect(page.locator('[data-feature-group="verified"]')).toContainText('Todavía no hay funciones publicadas.');
    await expect(page.getByText('Sin versión pública')).toBeVisible();
  });

  test('BMFMO no anuncia seis jugadores como disponibles', async ({ page }) => {
    await page.goto('juegos/biker-mice-from-mars-online/');
    await expect(page.locator('[data-feature-group="verified"]')).not.toContainText(/6 jugadores|[–-]\s?6|hasta 6/);
    await expect(page.locator('[data-feature-group="planned"]')).toContainText('4–6');
  });

  test('galería con ampliación y teclado', async ({ page }) => {
    await page.goto('juegos/bomberman-64-online/');
    const dialog = page.locator('dialog.lightbox').first();
    await page.locator('.gallery-item').first().click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-lb-cap]')).toContainText('1 / 3');
    // Centrado horizontalmente en la ventana
    const box = (await dialog.boundingBox())!;
    const vw = page.viewportSize()!.width;
    expect(Math.abs(box.x + box.width / 2 - vw / 2)).toBeLessThan(4);
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('[data-lb-cap]')).toContainText('2 / 3');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('navegación interna y changelog con notas desplegables', async ({ page }) => {
    await page.goto('juegos/zombie-panic-online/');
    await page.locator('.subnav').getByRole('link', { name: 'Changelog' }).click();
    await expect(page).toHaveURL(/#changelog$/);
    const first = page.locator('#changelog details').first();
    await first.locator('summary').click();
    await expect(first.locator('.prose-notes')).toBeVisible();
  });
});

test.describe('novedades', () => {
  test('filtra por juego y canal', async ({ page }) => {
    await page.goto('novedades/');
    const items = page.locator('[data-release]:visible');
    const total = await items.count();
    expect(total).toBeGreaterThan(10);
    await page.locator('[data-filter-game="bomberman-64"]').click();
    await expect(page).toHaveURL(/game=bomberman-64/);
    for (const el of await items.all()) await expect(el).toHaveAttribute('data-game', 'bomberman-64');
    await page.locator('[data-filter-channel="preview"]').click();
    for (const el of await items.all()) await expect(el).toHaveAttribute('data-channel', 'preview');
    await page.locator('[data-filter-channel="rc"]').click();
    await expect(page.locator('[data-update-empty]')).toBeVisible();
    await page.locator('[data-filter-game=""]').click();
    await page.locator('[data-filter-channel=""]').click();
    await expect(items).toHaveCount(total);
  });

  test('el parámetro ?game= preselecciona el filtro', async ({ page }) => {
    await page.goto('novedades/?game=zombie-panic');
    await expect(page.locator('[data-filter-game="zombie-panic"]')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('carrusel', () => {
  test('controles, miniaturas y pausa', async ({ page }) => {
    await page.goto('');
    const active = page.locator('[data-slide][data-active="true"]');
    const first = await active.getAttribute('aria-label');
    await page.locator('[data-carousel] [data-next]').click();
    await expect(active).not.toHaveAttribute('aria-label', first!);
    await page.locator('[data-carousel] [data-dot="3"]').click();
    await expect(page.locator('[data-dot="3"]')).toHaveAttribute('aria-selected', 'true');
    await page.locator('[data-carousel] [data-toggle]').click();
    await expect(page.locator('[data-carousel] [data-toggle]')).toHaveAttribute('aria-label', /Reanudar/);
    await expect(page.locator('[data-slide]:not([data-active="true"])').first()).toHaveAttribute('inert', '');
  });
});
