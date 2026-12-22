/**
 * Lógica de sincronización con GitHub Releases, independiente de Node/disco para poder probarla.
 */
import { mergeSnapshot, normalizeReleases, type GitHubReleaseRaw, type ReleasesFile } from './releases.ts';

export class RateLimitError extends Error {}

export type FetchLike = (url: string, init?: { headers?: Record<string, string>; signal?: AbortSignal }) => Promise<{
  ok: boolean;
  status: number;
  headers: { get(name: string): string | null };
  json(): Promise<unknown>;
}>;

export interface SyncOptions {
  fetchImpl: FetchLike;
  token?: string;
  offline?: boolean;
  now?: string;
  retries?: number;
  retryDelayMs?: number;
  log?: (msg: string) => void;
  launcher: { repo: string; installerPattern?: string; excludeAssetPattern?: string };
}

const API = 'https://api.github.com';

export async function fetchReleasesJson(url: string, o: SyncOptions, attempt = 1): Promise<unknown> {
  const retries = o.retries ?? 3;
  const delay = o.retryDelayMs ?? 800;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'retro-online-hub-release-sync',
  };
  if (o.token) headers.Authorization = `Bearer ${o.token}`;
  let res: Awaited<ReturnType<FetchLike>>;
  try {
    res = await o.fetchImpl(url, { headers, signal: AbortSignal.timeout(15_000) });
  } catch (err) {
    if (attempt < retries) {
      await new Promise((r) => setTimeout(r, delay * attempt));
      return fetchReleasesJson(url, o, attempt + 1);
    }
    throw new Error(`network: ${(err as Error).name || 'error'}`);
  }
  const remaining = res.headers.get('x-ratelimit-remaining');
  if (res.status === 429 || (res.status === 403 && remaining === '0')) {
    throw new RateLimitError(`rate-limited (reset ${res.headers.get('x-ratelimit-reset') ?? '?'})`);
  }
  if (res.status >= 500 && attempt < retries) {
    await new Promise((r) => setTimeout(r, delay * attempt));
    return fetchReleasesJson(url, o, attempt + 1);
  }
  if (!res.ok) throw new Error(`http ${res.status}`);
  return res.json();
}

/** Descarga las releases del launcher; si la API falla conserva los datos anteriores. */
export async function syncReleases(previous: ReleasesFile, o: SyncOptions): Promise<{ file: ReleasesFile; ok: boolean }> {
  const at = o.now ?? new Date().toISOString();
  const { repo, installerPattern, excludeAssetPattern } = o.launcher;
  const base = { schema: 2, generatedAt: at, source: 'github-rest-api' } as const;
  try {
    if (o.offline) throw new Error('offline mode');
    const data = await fetchReleasesJson(`${API}/repos/${repo}/releases?per_page=30`, o);
    if (!Array.isArray(data)) throw new Error('unexpected payload');
    const releases = normalizeReleases(data as GitHubReleaseRaw[], { installerPattern, excludeAssetPattern });
    o.log?.(`✔ ${repo} → ${releases.length} releases (latest ${releases[0]?.tag ?? '—'})`);
    return { ok: true, file: { ...base, launcher: mergeSnapshot(previous.launcher, { ok: true, repo, at, releases }) } };
  } catch (err) {
    const error = (err as Error).message;
    const snapshot = mergeSnapshot(previous.launcher, { ok: false, repo, at, error });
    o.log?.(`⚠ ${repo} → ${error}; fallback (${snapshot.releases.length} cached)`);
    return { ok: false, file: { ...base, launcher: snapshot } };
  }
}
