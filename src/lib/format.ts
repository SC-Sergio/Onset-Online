import type { Locale } from '../i18n/utils.ts';

const intlLocale: Record<Locale, string> = { es: 'es-CL', en: 'en-US' };

/** Tamaño en MB como lo muestra el Explorador de Windows. */
export function formatMegabytes(bytes: number, lang: Locale): string {
  const n = new Intl.NumberFormat(intlLocale[lang], { maximumFractionDigits: 0 }).format(bytes / 1024 / 1024);
  return `${n} MB`;
}
