import type { Page } from '@playwright/test';

/** Registra errores de consola, errores de página y respuestas >= 400 del mismo origen. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  const external: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('response', (r) => {
    const u = new URL(r.url());
    if (u.hostname === 'localhost' && r.status() >= 400 && !u.pathname.includes('/no-existe')) errors.push(`${r.status()} ${u.pathname}`);
  });
  page.on('request', (r) => { if (r.url().includes('api.github.com')) external.push(r.url()); });
  return { errors, external };
}

export const PAGES_ES = ['', 'juegos/', 'novedades/', 'descargas/', 'comunidad/', 'sobre/', 'apoyar/', 'legal/'];
export const PAGES_EN = ['en/', 'en/games/', 'en/updates/', 'en/downloads/', 'en/community/', 'en/about/', 'en/support/', 'en/legal/'];
export const GAMES = ['zombie-panic-online', 'bomberman-64-online', 'biker-mice-from-mars-online', 'plants-vs-zombies-online', 'goldeneye-007-online'];
