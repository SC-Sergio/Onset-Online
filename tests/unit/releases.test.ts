import { describe, it, expect } from 'vitest';
import {
  classifyChannel, classifyAsset, parseDigest, versionFromTag, summarizeNotes, normalizeRelease, normalizeReleases,
  latestDownloadable, latestStable, mergeSnapshot, parseReleasesFile, isExperimental,
} from '../../src/lib/releases.ts';
import { release, asset } from './fixtures.ts';

describe('classifyChannel', () => {
  it.each([
    ['v1.0.0', false, 'stable'],
    ['v1.0.0', true, 'prerelease'],
    ['v1.0.0-rc15', false, 'rc'],
    ['v1.0.0-rc7.1', false, 'rc'],
    ['1.1.0-RC21', false, 'rc'],
    ['v0.3.8-rc', true, 'rc'],
    ['v0.6.0-preview.3', false, 'preview'],
    ['v2.0.0-beta.1', false, 'beta'],
    ['v2.0.0-alpha', true, 'beta'],
  ])('%s (prerelease=%s) → %s', (tag, pre, expected) => {
    expect(classifyChannel(tag, pre)).toBe(expected);
  });
  it('only stable is non-experimental', () => {
    expect(isExperimental('stable')).toBe(false);
    expect(isExperimental('rc')).toBe(true);
  });
});

describe('assets', () => {
  it.each([
    ['ZombiePanicOnline-V1.0-RC15-Setup.exe', 'installer'],
    ['ZombiePanicOnline-V1.0-RC15-Setup.exe.sha256', 'checksum'],
    ['SHA256SUMS.txt', 'checksum'],
    ['Bomberman64-Online-v0.6.0-Setup.exe.sig', 'signature'],
    ['latest.json', 'manifest'],
    ['RetroArch-1.22.2-source.tar.gz', 'source'],
    ['BMFMO-Online-Licencias-y-Fuentes-v0.3.8-rc.zip', 'license'],
    ['PvZ-Coop-Online-1.1.0-RC21-update.zip', 'update-package'],
    ['GUIA_ACTUALIZACIONES.txt', 'doc'],
  ])('%s → %s', (name, kind) => expect(classifyAsset(name)).toBe(kind));

  it('parses GitHub digests', () => {
    expect(parseDigest(`sha256:${'AB'.repeat(32)}`)).toBe('ab'.repeat(32));
    expect(parseDigest('md5:123')).toBeNull();
    expect(parseDigest(null)).toBeNull();
  });
  it('strips v prefix', () => {
    expect(versionFromTag('v1.2.3')).toBe('1.2.3');
    expect(versionFromTag('1.1.0-RC21')).toBe('1.1.0-RC21');
    expect(versionFromTag('vanilla')).toBe('vanilla');
  });
});

describe('summarizeNotes', () => {
  it('skips headings and markup', () => {
    expect(summarizeNotes('## Title\n\n**Pulido a partir de la primera campaña completa.**')).toBe('Pulido a partir de la primera campaña completa.');
  });
  it('prefers non-uppercase lines', () => {
    const md = '```text\nTITULO EN MAYUSCULAS MUY LARGO PARA PROBAR\n- Una línea normal con suficiente longitud.\n```';
    expect(summarizeNotes(md)).toBe('Una línea normal con suficiente longitud.');
  });
  it('truncates long text', () => {
    const s = summarizeNotes('palabra '.repeat(80), 60);
    expect(s.length).toBeLessThanOrEqual(61);
    expect(s.endsWith('…')).toBe(true);
  });
  it('handles empty notes', () => expect(summarizeNotes('')).toBe(''));
});

describe('normalizeRelease', () => {
  const opts = { installerPattern: 'Setup\\.exe$' };
  it('discards drafts and unpublished releases', () => {
    expect(normalizeRelease(release('v1', '2026-01-01T00:00:00Z', { draft: true }), opts)).toBeNull();
    expect(normalizeRelease(release('v1', null), opts)).toBeNull();
  });
  it('detects installer, size, digest and counts', () => {
    const r = normalizeRelease(release('v1.0.0-rc1', '2026-01-01T00:00:00Z'), opts)!;
    expect(r.installer?.name).toBe('App-v1.0.0-rc1-Setup.exe');
    expect(r.installer?.size).toBe(16_000_000);
    expect(r.installer?.sha256).toBe('a'.repeat(64));
    expect(r.channel).toBe('rc');
    expect(r.version).toBe('1.0.0-rc1');
  });
  it('handles releases with missing assets', () => {
    const r = normalizeRelease(release('v1', '2026-01-01T00:00:00Z', { assets: undefined }), opts)!;
    expect(r.installer).toBeNull();
    const r2 = normalizeRelease(release('v2', '2026-01-01T00:00:00Z', { assets: [asset('notes.txt')] }), opts)!;
    expect(r2.installer).toBeNull();
  });
  it('excludes assets by pattern and non-GitHub URLs', () => {
    const raw = release('v1', '2026-01-01T00:00:00Z', {
      assets: [asset('Complete-Private-Setup.exe'), asset('Evil-Setup.exe', 1, { browser_download_url: 'http://evil.example/x.exe' })],
    });
    const r = normalizeRelease(raw, { excludeAssetPattern: 'Private' })!;
    expect(r.assets).toEqual([]);
    expect(r.installer).toBeNull();
  });
  it('survives an invalid regex', () => {
    const r = normalizeRelease(release('v1', '2026-01-01T00:00:00Z'), { installerPattern: '([' })!;
    expect(r.installer).not.toBeNull();
  });
});

describe('collections', () => {
  const raws = [
    release('v1.0.0-rc9', '2026-11-30T10:00:00Z'),
    release('v1.0.0-rc11', '2026-12-01T03:00:00Z'),
    release('v0.9.0', '2026-10-01T00:00:00Z'),
    release('v1.0.0-rc12', '2026-12-01T13:00:00Z', { draft: true }),
  ];
  const list = normalizeReleases(raws, {});
  it('sorts by date, excludes drafts and respects limit', () => {
    expect(list.map((r) => r.tag)).toEqual(['v1.0.0-rc11', 'v1.0.0-rc9', 'v0.9.0']);
    expect(normalizeReleases(raws, {}, 1)).toHaveLength(1);
  });
  it('finds latest stable/downloadable', () => {
    expect(latestStable(list)?.tag).toBe('v0.9.0');
    expect(latestDownloadable(list)?.tag).toBe('v1.0.0-rc11');
    expect(latestDownloadable([])).toBeNull();
  });
});

describe('mergeSnapshot / fallback', () => {
  const rel = normalizeReleases([release('v1', '2026-01-01T00:00:00Z')], {});
  const prev = mergeSnapshot(undefined, { ok: true, repo: 'o/r', at: '2026-01-02T00:00:00Z', releases: rel });
  it('keeps previous data when sync fails', () => {
    const s = mergeSnapshot(prev, { ok: false, repo: 'o/r', at: '2026-01-03T00:00:00Z', error: 'http 503' });
    expect(s.stale).toBe(true);
    expect(s.releases).toHaveLength(1);
    expect(s.syncedAt).toBe('2026-01-02T00:00:00Z');
    expect(s.error).toBe('http 503');
  });
  it('returns empty when there is no previous data', () => {
    const s = mergeSnapshot(undefined, { ok: false, repo: 'o/r', at: 'x', error: 'e' });
    expect(s.releases).toEqual([]);
    expect(s.stale).toBe(false);
  });
  it('ignores cache from a different repository', () => {
    const s = mergeSnapshot(prev, { ok: false, repo: 'o/other', at: 'x', error: 'e' });
    expect(s.releases).toEqual([]);
  });
  it('parses invalid files defensively', () => {
    expect(parseReleasesFile(null).launcher).toBeUndefined();
    expect(parseReleasesFile({ schema: 1, launcher: {} }).launcher).toBeUndefined();
  });
});
