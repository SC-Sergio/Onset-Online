import { ui, type UiKey } from './ui.ts';
import type { Locale } from '../data/games.ts';

export const locales: Locale[] = ['es', 'en'];
export const defaultLocale: Locale = 'es';
export const localeNames: Record<Locale, string> = { es: 'Español', en: 'English' };
export const htmlLang: Record<Locale, string> = { es: 'es-CL', en: 'en' };
export const ogLocale: Record<Locale, string> = { es: 'es_CL', en: 'en_US' };

export function t(lang: Locale, key: UiKey, vars?: Record<string, string | number>): string {
  let s: string = ui[lang][key] ?? ui[defaultLocale][key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function useT(lang: Locale) {
  return (key: UiKey, vars?: Record<string, string | number>) => t(lang, key, vars);
}

/** Rutas localizadas (sin base). */
export type RouteKey = 'home' | 'games' | 'updates' | 'downloads' | 'community' | 'about' | 'support' | 'legal';

const ROUTES: Record<RouteKey, Record<Locale, string>> = {
  home: { es: '/', en: '/en/' },
  games: { es: '/juegos/', en: '/en/games/' },
  updates: { es: '/novedades/', en: '/en/updates/' },
  downloads: { es: '/descargas/', en: '/en/downloads/' },
  community: { es: '/comunidad/', en: '/en/community/' },
  about: { es: '/sobre/', en: '/en/about/' },
  support: { es: '/apoyar/', en: '/en/support/' },
  legal: { es: '/legal/', en: '/en/legal/' },
};

export function routePath(key: RouteKey, lang: Locale): string {
  return ROUTES[key][lang];
}

export function gamePath(slug: string, lang: Locale): string {
  return lang === 'es' ? `/juegos/${slug}/` : `/en/games/${slug}/`;
}

/** Antepone el `base` de Astro (/Onset-Online/) a una ruta interna. */
export function withBase(path: string): string {
  const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/+$/, '');
  if (/^(https?:)?\/\//.test(path) || path.startsWith('#') || path.startsWith('mailto:')) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

export function url(key: RouteKey, lang: Locale, hash = ''): string {
  return withBase(routePath(key, lang)) + hash;
}

export function gameUrl(slug: string, lang: Locale, hash = ''): string {
  return withBase(gamePath(slug, lang)) + hash;
}

export function asset(file: string): string {
  return withBase(`/${file.replace(/^\/+/, '')}`);
}
