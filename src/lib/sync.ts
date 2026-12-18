/**
 * Lógica de sincronización con GitHub Releases, independiente de Node/disco para poder probarla.
 */
import type { Game } from '../data/games.ts';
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
  /** Repositorio público de releases del launcher (se sincroniza aparte de los juegos). */
  launcher?: { repo: string; installerPattern?: string; excludeAssetPattern?: string };
}

const API = 'https://api.github.com';

export async function fetchReleasesJson(url: string, o: SyncOptions, attempt = 1): Promise<unknown> {
  const retries = o.retries ?? 3;
  const delay = o.retryDelayMs ?? 800;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'onset-online-release-sync',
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

export async function syncReleases(games: Game[], previous: ReleasesFile, o: SyncOptions): Promise<{ file: ReleasesFile; failures: number }> {
  const now = o.now ?? new Date().toISOString();
  const log = o.log ?? (() => {});
  const file: ReleasesFile = { schema: 1, generatedAt: now, source: 'github-rest-api', games: {} };
  let rateLimited = false;
  let failures = 0;
  for (const game of games) {
    const repo = game.distribution.repo;
    if (!repo) continue;
    const prev = previous.games[game.id];
    const assetsPublished = game.distribution.enabled;
    if (o.offline || rateLimited) {
      file.games[game.id] = mergeSnapshot(prev, { ok: false, repo, at: now, error: o.offline ? 'offline mode' : 'rate-limited', assetsPublished });
      if (rateLimited) failures++;
      continue;
    }
    try {
      const data = await fetchReleasesJson(`${API}/repos/${repo}/releases?per_page=30`, o);
      if (!Array.isArray(data)) throw new Error('unexpected payload');
      const releases = normalizeReleases(data as GitHubReleaseRaw[], {
        includeAssets: assetsPublished,
        installerPattern: game.distribution.installerPattern,
        excludeAssetPattern: game.distribution.excludeAssetPattern,
      });
      file.games[game.id] = mergeSnapshot(prev, { ok: true, repo, at: now, releases, assetsPublished });
      log(`✔ ${game.id.padEnd(14)} ${repo} → ${releases.length} releases (latest ${releases[0]?.tag ?? '—'})`);
    } catch (err) {
      failures++;
      if (err instanceof RateLimitError) rateLimited = true;
      file.games[game.id] = mergeSnapshot(prev, { ok: false, repo, at: now, error: (err as Error).message, assetsPublished });
      log(`⚠ ${game.id.padEnd(14)} ${repo} → ${(err as Error).message}; fallback (${file.games[game.id]!.releases.length} cached)`);
    }
  }
  if (o.launcher) {
    const { repo, installerPattern, excludeAssetPattern } = o.launcher;
    const prev = previous.launcher;
    if (o.offline || rateLimited) {
      file.launcher = mergeSnapshot(prev, { ok: false, repo, at: now, error: o.offline ? 'offline mode' : 'rate-limited', assetsPublished: true });
      if (rateLimited) failures++;
    } else {
      try {
        const data = await fetchReleasesJson(`${API}/repos/${repo}/releases?per_page=30`, o);
        if (!Array.isArray(data)) throw new Error('unexpected payload');
        const releases = normalizeReleases(data as GitHubReleaseRaw[], { includeAssets: true, installerPattern, excludeAssetPattern });
        file.launcher = mergeSnapshot(prev, { ok: true, repo, at: now, releases, assetsPublished: true });
        log(`✔ ${'launcher'.padEnd(14)} ${repo} → ${releases.length} releases (latest ${releases[0]?.tag ?? '—'})`);
      } catch (err) {
        failures++;
        file.launcher = mergeSnapshot(prev, { ok: false, repo, at: now, error: (err as Error).message, assetsPublished: true });
        log(`⚠ ${'launcher'.padEnd(14)} ${repo} → ${(err as Error).message}; fallback (${file.launcher.releases.length} cached)`);
      }
    }
  }
  return { file, failures };
}
