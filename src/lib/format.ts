import type { Locale } from '../data/games.ts';

const intlLocale: Record<Locale, string> = { es: 'es-CL', en: 'en-US' };

export function formatBytes(bytes: number, lang: Locale): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = bytes;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  const n = new Intl.NumberFormat(intlLocale[lang], { maximumFractionDigits: v < 10 && i > 0 ? 1 : 0 }).format(v);
  return `${n} ${units[i]}`;
}

export function formatDate(iso: string | null | undefined, lang: Locale, opts: Intl.DateTimeFormatOptions = {}): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat(intlLocale[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
    ...opts,
  }).format(d);
}

export function formatDateTime(iso: string | null | undefined, lang: Locale): string {
  return formatDate(iso, lang, { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
}

export function formatNumber(n: number, lang: Locale): string {
  return new Intl.NumberFormat(intlLocale[lang]).format(n);
}

/** Días completos entre dos fechas ISO (b - a). */
export function daysBetween(aIso: string, bIso: string): number {
  return Math.floor((Date.parse(bIso) - Date.parse(aIso)) / 86_400_000);
}

export function playersLabel(range: { min: number; max: number } | null): string {
  if (!range) return '—';
  return range.min === range.max ? `${range.max}` : `${range.min}–${range.max}`;
}
