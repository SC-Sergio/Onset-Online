import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { games } from '../../src/data/games.ts';
import { buildGameView, getCatalog, releaseFeed } from '../../src/lib/catalog.ts';
import { parseReleasesFile, normalizeReleases, mergeSnapshot } from '../../src/lib/releases.ts';
import { ui } from '../../src/i18n/ui.ts';
import { t, gamePath, routePath } from '../../src/i18n/utils.ts';
import { formatBytes, playersLabel, daysBetween } from '../../src/lib/format.ts';
import { renderMarkdown } from '../../src/lib/markdown.ts';
import { release } from './fixtures.ts';

const art = (f: string) => fileURLToPath(new URL(`../../public/art/${f}`, import.meta.url));

describe('games catalog integrity', () => {
  it('has the five initial projects with unique ids and slugs', () => {
    expect(games).toHaveLength(5);
    expect(new Set(games.map((g) => g.id)).size).toBe(5);
    expect(new Set(games.map((g) => g.slug)).size).toBe(5);
    for (const g of games) expect(g.slug).toMatch(/^[a-z0-9-]+$/);
  });
  it('every localized field exists in es and en', () => {
    for (const g of games) {
      const l10n = [g.tagline, g.description, g.statusNote, g.updater, g.ownCopy, ...g.features.verified, ...g.features.experimental, ...g.features.planned, ...g.requirements, ...g.install, ...g.host, ...g.join, ...g.knownIssues, ...g.faq.flatMap((f) => [f.q, f.a])];
      for (const x of l10n) {
        expect(x.es.trim().length, `${g.id} es`).toBeGreaterThan(0);
        expect(x.en.trim().length, `${g.id} en`).toBeGreaterThan(0);
      }
    }
  });
  it('art files exist', () => {
    for (const g of games) {
      expect(existsSync(art(g.art.key)), g.art.key).toBe(true);
      expect(existsSync(art(g.art.emblem)), g.art.emblem).toBe(true);
      for (const it of g.art.gallery) expect(existsSync(art(it.file)), it.file).toBe(true);
    }
  });
  it('downloads are only enabled with a public repo; disabled ones explain why', () => {
    for (const g of games) {
      if (g.distribution.enabled) expect(g.distribution.repo).toMatch(/^SC-Sergio\/[\w.-]+$/);
      else expect(g.distribution.disabledReason?.es).toBeTruthy();
    }
  });
  it('does not claim unverified player counts', () => {
    const bm = games.find((g) => g.id === 'bmfmo')!;
    expect(bm.players.verified?.max).toBeLessThan(6);
    const ge = games.find((g) => g.id === 'goldeneye')!;
    expect(ge.players.verified).toBeNull();
    expect(ge.features.verified).toHaveLength(0);
    expect(ge.distribution.repo).toBeNull();
  });
});

describe('game views', () => {
  const g = games.find((x) => x.distribution.enabled)!;
  it('works with an empty releases file (no releases yet)', () => {
    const v = buildGameView(g, parseReleasesFile(null));
    expect(v.releases).toEqual([]);
    expect(v.downloadsEnabled).toBe(false);
    expect(v.latest).toBeNull();
  });
  it('disables download when releases have no installer', () => {
    const rel = normalizeReleases([release('v1', '2026-01-01T00:00:00Z', { assets: [] })], { includeAssets: true });
    const file = parseReleasesFile({ schema: 1, generatedAt: 'x', source: 'github-rest-api', games: { [g.id]: mergeSnapshot(undefined, { ok: true, repo: g.distribution.repo!, at: 'x', releases: rel, assetsPublished: true }) } });
    const v = buildGameView(g, file);
    expect(v.latest?.tag).toBe('v1');
    expect(v.downloadsEnabled).toBe(false);
  });
  it('never enables downloads for disabled distributions even if assets exist', () => {
    const pvz = games.find((x) => !x.distribution.enabled && x.distribution.repo)!;
    const rel = normalizeReleases([release('v1', '2026-01-01T00:00:00Z')], { includeAssets: true });
    const file = parseReleasesFile({ schema: 1, generatedAt: 'x', source: 'github-rest-api', games: { [pvz.id]: mergeSnapshot(undefined, { ok: true, repo: pvz.distribution.repo!, at: 'x', releases: rel, assetsPublished: true }) } });
    expect(buildGameView(pvz, file).downloadsEnabled).toBe(false);
  });
  it('builds a catalog sorted by order and a date-sorted feed', () => {
    const c = getCatalog();
    expect(c.map((v) => v.game.order)).toEqual([...c.map((v) => v.game.order)].sort((a, b) => a - b));
    const feed = releaseFeed();
    for (let i = 1; i < feed.length; i++) expect(Date.parse(feed[i - 1]!.release.publishedAt)).toBeGreaterThanOrEqual(Date.parse(feed[i]!.release.publishedAt));
  });
});

describe('i18n', () => {
  it('en has every es key', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.es).sort());
  });
  it('interpolates variables', () => {
    expect(t('es', 'library.results', { n: 2, total: 5 })).toBe('2 de 5 proyectos');
    expect(t('en', 'library.results', { n: 2, total: 5 })).toBe('2 of 5 projects');
  });
  it('builds localized routes', () => {
    expect(gamePath('x', 'es')).toBe('/juegos/x/');
    expect(gamePath('x', 'en')).toBe('/en/games/x/');
    expect(routePath('downloads', 'en')).toBe('/en/downloads/');
  });
});

describe('format & markdown', () => {
  it('formats bytes and players', () => {
    expect(formatBytes(16_566_246, 'en')).toBe('16 MB');
    expect(formatBytes(4_725_139, 'es')).toBe('4,5 MB');
    expect(formatBytes(0, 'es')).toBe('—');
    expect(playersLabel({ min: 1, max: 4 })).toBe('1–4');
    expect(playersLabel({ min: 2, max: 2 })).toBe('2');
    expect(playersLabel(null)).toBe('—');
    expect(daysBetween('2026-12-01T00:00:00Z', '2026-12-03T00:00:00Z')).toBe(2);
  });
  it('escapes raw HTML and unsafe links in release notes', () => {
    const html = renderMarkdown('<script>alert(1)</script>\n\n[x](javascript:alert(1)) [ok](https://github.com) ![img](https://e.com/a.png)');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('javascript:');
    expect(html).toContain('href="https://github.com"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).not.toContain('<img');
  });
  it('demotes headings below page headings', () => {
    expect(renderMarkdown('# Big')).toContain('<h4>');
  });
});
