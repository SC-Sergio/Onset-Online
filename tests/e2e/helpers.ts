import type { Page } from '@playwright/test';

export const PAGES = ['', 'en/', 'legal/', 'en/legal/'];

/** Registra errores de consola y de página, y respuestas >= 400 del propio sitio. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  page.on('request', (r) => { if (new URL(r.url()).hostname !== 'localhost') errors.push(`externa: ${r.url()}`); });
  return errors;
}
