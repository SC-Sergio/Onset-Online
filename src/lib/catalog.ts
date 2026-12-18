import releasesData from '../data/releases.json';
import { games, type Game } from '../data/games.ts';
import {
  installerDownloadTotal,
  latestDownloadable,
  latestRelease,
  parseReleasesFile,
  type NormalizedRelease,
  type ReleasesFile,
  type RepoSnapshot,
} from './releases.ts';

export interface GameView {
  game: Game;
  snapshot: RepoSnapshot | null;
  releases: NormalizedRelease[];
  latest: NormalizedRelease | null;
  downloadable: NormalizedRelease | null;
  downloadsEnabled: boolean;
  lastUpdated: string | null;
  installerDownloads: number;
}

export interface FeedItem {
  game: Game;
  release: NormalizedRelease;
}

let cachedFile: ReleasesFile | null = null;

export function releasesFile(): ReleasesFile {
  cachedFile ??= parseReleasesFile(releasesData);
  return cachedFile;
}

export function buildGameView(game: Game, file: ReleasesFile = releasesFile()): GameView {
  const snapshot = (game.distribution.repo && file.games[game.id]) || null;
  const releases = snapshot && snapshot.repo === game.distribution.repo ? snapshot.releases : [];
  const downloadsEnabled = game.distribution.enabled && !!game.distribution.repo;
  const downloadable = downloadsEnabled ? latestDownloadable(releases) : null;
  const latest = latestRelease(releases);
  return {
    game,
    snapshot,
    releases,
    latest,
    downloadable,
    downloadsEnabled: downloadsEnabled && downloadable !== null,
    lastUpdated: latest?.publishedAt ?? null,
    installerDownloads: downloadsEnabled ? installerDownloadTotal(releases) : 0,
  };
}

export function getCatalog(file: ReleasesFile = releasesFile()): GameView[] {
  return [...games].sort((a, b) => a.order - b.order).map((g) => buildGameView(g, file));
}

export function getGameView(slug: string): GameView | undefined {
  const g = games.find((x) => x.slug === slug);
  return g ? buildGameView(g) : undefined;
}

export function releaseFeed(file: ReleasesFile = releasesFile()): FeedItem[] {
  return getCatalog(file)
    .flatMap((v) => v.releases.map((release) => ({ game: v.game, release })))
    .sort((a, b) => Date.parse(b.release.publishedAt) - Date.parse(a.release.publishedAt));
}

export interface LauncherView {
  snapshot: RepoSnapshot | null;
  latest: NormalizedRelease | null;
  /** Release con instalador y su archivo de sumas SHA-256, si existe. */
  downloadable: NormalizedRelease | null;
  checksums: string | null;
}

export function getLauncher(file: ReleasesFile = releasesFile()): LauncherView {
  const snapshot = file.launcher ?? null;
  const releases = snapshot?.releases ?? [];
  const downloadable = latestDownloadable(releases);
  return {
    snapshot,
    latest: latestRelease(releases),
    downloadable,
    checksums: downloadable?.assets.find((a) => a.kind === 'checksum')?.url ?? null,
  };
}

export function syncStatus(file: ReleasesFile = releasesFile()) {
  const snaps = Object.values(file.games);
  const synced = snaps.map((s) => s.syncedAt).filter((x): x is string => !!x).sort();
  return {
    generatedAt: file.generatedAt,
    lastSuccess: synced.at(-1) ?? null,
    anyStale: snaps.some((s) => s.stale || !s.ok),
    repos: snaps.length,
  };
}
