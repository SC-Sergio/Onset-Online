export type Locale = 'es' | 'en';
export type RouteKey = 'home' | 'legal';

export const locales: Locale[] = ['es', 'en'];
export const htmlLang: Record<Locale, string> = { es: 'es-CL', en: 'en' };
export const ogLocale: Record<Locale, string> = { es: 'es_CL', en: 'en_US' };

export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { es: '/', en: '/en/' },
  legal: { es: '/legal/', en: '/en/legal/' },
};

export const otherLocale = (lang: Locale): Locale => (lang === 'es' ? 'en' : 'es');

/** Antepone el `base` de Astro a una ruta interna. */
export function withBase(path: string): string {
  const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export const url = (key: RouteKey, lang: Locale): string => withBase(routes[key][lang]);
