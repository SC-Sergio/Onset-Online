/**
 * Normalización de releases públicas de GitHub (REST API v3).
 *
 * Este módulo es puro (sin red ni disco) para poder probarlo con Vitest y
 * reutilizarlo desde `scripts/sync-releases.ts` (Node, en tiempo de compilación).
 * Docs: https://docs.github.com/en/rest/releases/releases
 */

export type Channel = 'stable' | 'rc' | 'beta' | 'preview' | 'prerelease';

export type AssetKind =
  | 'installer'
  | 'update-package'
  | 'checksum'
  | 'signature'
  | 'manifest'
  | 'source'
  | 'license'
  | 'doc'
  | 'other';

export interface ReleaseAsset {
  name: string;
  kind: AssetKind;
  size: number;
  downloadCount: number;
  url: string;
  /** SHA-256 calculado por GitHub (campo `digest` de la API), si existe. */
  sha256: string | null;
  updatedAt: string | null;
}

export interface NormalizedRelease {
  tag: string;
  version: string;
  name: string;
  channel: Channel;
  prerelease: boolean;
  publishedAt: string;
  url: string;
  notes: string;
  summary: string;
  assets: ReleaseAsset[];
  installer: ReleaseAsset | null;
}

export interface RepoSnapshot {
  repo: string;
  ok: boolean;
  /** Última vez que se intentó sincronizar este repositorio. */
  attemptedAt: string;
  /** Última sincronización exitosa (los datos provienen de ella). */
  syncedAt: string | null;
  /** true si los datos provienen de una sincronización anterior (fallback). */
  stale: boolean;
  error: string | null;
  assetsPublished: boolean;
  releases: NormalizedRelease[];
}

export interface ReleasesFile {
  schema: 1;
  generatedAt: string;
  source: 'github-rest-api';
  games: Record<string, RepoSnapshot>;
  /** Releases del launcher Retro Online Hub (repositorio público de distribución). */
  launcher?: RepoSnapshot;
}

/** Subconjunto de la respuesta de la API de GitHub que utilizamos. */
export interface GitHubReleaseRaw {
  tag_name: string;
  name?: string | null;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string | null;
  created_at?: string | null;
  html_url: string;
  body?: string | null;
  assets?: GitHubAssetRaw[];
}

export interface GitHubAssetRaw {
  name: string;
  size: number;
  download_count?: number;
  browser_download_url: string;
  digest?: string | null;
  updated_at?: string | null;
}

export interface NormalizeOptions {
  /** Si es false se descartan los archivos (p. ej. distribución no auditada). */
  includeAssets: boolean;
  /** Expresión regular (string) que identifica el instalador principal. */
  installerPattern?: string;
  /** Expresión regular (string) de archivos que nunca deben enlazarse. */
  excludeAssetPattern?: string;
  /** Longitud máxima de las notas guardadas. */
  maxNotesLength?: number;
}

const CHANNEL_ORDER: Channel[] = ['stable', 'rc', 'beta', 'preview', 'prerelease'];

/** Clasifica el canal a partir de la etiqueta semver y la marca `prerelease`. */
export function classifyChannel(tag: string, prerelease = false): Channel {
  const t = tag.toLowerCase();
  if (/(^|[-.+_])preview/.test(t)) return 'preview';
  if (/(^|[-.+_])rc(\d|\b|$|[.-])/.test(t)) return 'rc';
  if (/(^|[-.+_])(beta|alpha|playtest)/.test(t)) return 'beta';
  if (prerelease) return 'prerelease';
  return 'stable';
}

export function isExperimental(channel: Channel): boolean {
  return channel !== 'stable';
}

export function channelRank(channel: Channel): number {
  return CHANNEL_ORDER.indexOf(channel);
}

/** Quita la "v" inicial de una etiqueta: v1.2.0 → 1.2.0 */
export function versionFromTag(tag: string): string {
  return tag.replace(/^v(?=\d)/i, '');
}

export function classifyAsset(name: string): AssetKind {
  const n = name.toLowerCase();
  if (/\.(sig|minisig|asc)$/.test(n)) return 'signature';
  if (/sha256|\.sha256$|checksums?/.test(n)) return 'checksum';
  if (/(^|[-_.])source(s)?([-_.]|$)|\.tar\.gz$|third-party-sources/.test(n)) return 'source';
  if (/licen[cs]i?as?|license|notices?/.test(n)) return 'license';
  if (/\.(exe|msi|msix|dmg|pkg|appimage|deb|rpm)$/.test(n)) return 'installer';
  if (/update.*\.zip$|\.zip$/.test(n)) return 'update-package';
  if (/\.json$/.test(n)) return 'manifest';
  if (/\.(txt|md|pdf)$/.test(n)) return 'doc';
  return 'other';
}

/** Extrae el hash de un campo `digest` con formato `sha256:<hex>`. */
export function parseDigest(digest: string | null | undefined): string | null {
  if (!digest) return null;
  const m = /^sha256:([a-f0-9]{64})$/i.exec(digest.trim());
  return m ? m[1]!.toLowerCase() : null;
}

function isMostlyUppercase(text: string): boolean {
  const letters = text.replace(/[^\p{L}]/gu, '');
  if (letters.length < 8) return false;
  const upper = letters.replace(/[^\p{Lu}]/gu, '').length;
  return upper / letters.length > 0.7;
}

/** Resumen corto en texto plano a partir de notas Markdown. */
export function summarizeNotes(markdown: string, maxLength = 220): string {
  const lines = markdown
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !/^#{1,6}\s/.test(l) && !/^```/.test(l) && !/^[-=_*]{3,}$/.test(l) && !/^>\s*$/.test(l));
  const meaningful = lines.filter((l) => l.replace(/[*_`>#-]/g, '').trim().length > 24);
  const first = meaningful.find((l) => !isMostlyUppercase(l)) ?? meaningful[0] ?? lines[0] ?? '';
  const plain = first
    .replace(/^>\s*/, '')
    .replace(/^[-*+]\s+/, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) return plain;
  const cut = plain.slice(0, maxLength);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), maxLength - 20)).trim()}…`;
}

function safeRegExp(pattern: string | undefined): RegExp | null {
  if (!pattern) return null;
  try {
    return new RegExp(pattern, 'i');
  } catch {
    return null;
  }
}

function isHttpsGithubUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && (u.hostname === 'github.com' || u.hostname.endsWith('.githubusercontent.com'));
  } catch {
    return false;
  }
}

const FILE_RE = /`?[\w.+-]+\.(?:exe|msi|zip|7z|rar|tar|gz|txt|json|sig|bin|pak)`?/gi;
const FILE_SECTION_RE = /^#{1,6}\s*.*\b(archivos|files|assets|descargas?|downloads?)\b.*$/i;

/**
 * Elimina de las notas las secciones de archivos y los nombres de archivo concretos.
 * Se usa cuando la descarga de un juego está deshabilitada en el sitio.
 */
export function redactFileReferences(markdown: string): string {
  const out: string[] = [];
  let skipping = false;
  for (const line of markdown.split('\n')) {
    if (/^#{1,6}\s/.test(line)) skipping = FILE_SECTION_RE.test(line);
    if (skipping) continue;
    out.push(line.replace(FILE_RE, (m) => (/\.(exe|msi)`?$/i.test(m) ? 'instalador / installer' : 'archivo / file')));
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function normalizeRelease(raw: GitHubReleaseRaw, opts: NormalizeOptions): NormalizedRelease | null {
  if (!raw || raw.draft || !raw.tag_name) return null;
  const publishedAt = raw.published_at ?? null;
  if (!publishedAt) return null; // sin fecha de publicación = no público

  const exclude = safeRegExp(opts.excludeAssetPattern);
  const installerRe = safeRegExp(opts.installerPattern);

  const assets: ReleaseAsset[] = opts.includeAssets
    ? (raw.assets ?? [])
        .filter((a) => a && a.name && isHttpsGithubUrl(a.browser_download_url))
        .filter((a) => !(exclude && exclude.test(a.name)))
        .map((a) => ({
          name: a.name,
          kind: classifyAsset(a.name),
          size: Number.isFinite(a.size) ? a.size : 0,
          downloadCount: a.download_count ?? 0,
          url: a.browser_download_url,
          sha256: parseDigest(a.digest),
          updatedAt: a.updated_at ?? null,
        }))
    : [];

  const installer =
    assets.find((a) => a.kind === 'installer' && (!installerRe || installerRe.test(a.name))) ?? null;

  const body = (raw.body ?? '').replace(/\r\n/g, '\n').trim();
  // Si la distribución no está habilitada, no se publican nombres de archivo ni secciones de descarga.
  const notes = opts.includeAssets ? body : redactFileReferences(body);
  const max = opts.maxNotesLength ?? 8000;

  return {
    tag: raw.tag_name,
    version: versionFromTag(raw.tag_name),
    name: (raw.name ?? '').trim() || raw.tag_name,
    channel: classifyChannel(raw.tag_name, Boolean(raw.prerelease)),
    prerelease: Boolean(raw.prerelease),
    publishedAt,
    url: raw.html_url,
    notes: notes.length > max ? `${notes.slice(0, max).trimEnd()}\n\n…` : notes,
    summary: summarizeNotes(notes),
    assets,
    installer,
  };
}

/** Normaliza, descarta borradores y ordena de más reciente a más antigua. */
export function normalizeReleases(
  raws: GitHubReleaseRaw[],
  opts: NormalizeOptions,
  limit = 12,
): NormalizedRelease[] {
  return raws
    .map((r) => normalizeRelease(r, opts))
    .filter((r): r is NormalizedRelease => r !== null)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, limit);
}

export function latestRelease(releases: NormalizedRelease[]): NormalizedRelease | null {
  return releases[0] ?? null;
}

export function latestStable(releases: NormalizedRelease[]): NormalizedRelease | null {
  return releases.find((r) => r.channel === 'stable') ?? null;
}

/** Último release que tiene instalador publicado. */
export function latestDownloadable(releases: NormalizedRelease[]): NormalizedRelease | null {
  return releases.find((r) => r.installer !== null) ?? null;
}

/** Suma de descargas del instalador en las releases sincronizadas (no son usuarios únicos). */
export function installerDownloadTotal(releases: NormalizedRelease[]): number {
  return releases.reduce((acc, r) => acc + (r.installer?.downloadCount ?? 0), 0);
}

/**
 * Combina un intento de sincronización con los datos previos.
 * Si el intento falla se conservan los datos anteriores marcados como `stale`.
 */
export function mergeSnapshot(
  previous: RepoSnapshot | undefined,
  attempt:
    | { ok: true; repo: string; at: string; releases: NormalizedRelease[]; assetsPublished: boolean }
    | { ok: false; repo: string; at: string; error: string; assetsPublished: boolean },
): RepoSnapshot {
  if (attempt.ok) {
    return {
      repo: attempt.repo,
      ok: true,
      attemptedAt: attempt.at,
      syncedAt: attempt.at,
      stale: false,
      error: null,
      assetsPublished: attempt.assetsPublished,
      releases: attempt.releases,
    };
  }
  const prevReleases =
    previous && previous.repo === attempt.repo
      ? attempt.assetsPublished
        ? previous.releases
        : previous.releases.map((r) => ({ ...r, assets: [], installer: null }))
      : [];
  return {
    repo: attempt.repo,
    ok: false,
    attemptedAt: attempt.at,
    syncedAt: previous && previous.repo === attempt.repo ? previous.syncedAt : null,
    stale: prevReleases.length > 0,
    error: attempt.error,
    assetsPublished: attempt.assetsPublished,
    releases: prevReleases,
  };
}

export function emptyReleasesFile(now = new Date().toISOString()): ReleasesFile {
  return { schema: 1, generatedAt: now, source: 'github-rest-api', games: {} };
}

/** Valida de forma defensiva un archivo de releases leído del disco. */
export function parseReleasesFile(input: unknown): ReleasesFile {
  if (!input || typeof input !== 'object') return emptyReleasesFile();
  const f = input as Partial<ReleasesFile>;
  if (f.schema !== 1 || typeof f.games !== 'object' || f.games === null) return emptyReleasesFile();
  return f as ReleasesFile;
}
