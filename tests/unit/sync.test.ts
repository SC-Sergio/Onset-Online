import { describe, it, expect, vi } from 'vitest';
import { syncReleases, type FetchLike } from '../../src/lib/sync.ts';
import { parseReleasesFile } from '../../src/lib/releases.ts';
import { games } from '../../src/data/games.ts';
import { release } from './fixtures.ts';

const res = (status: number, body: unknown, headers: Record<string, string> = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: (k: string) => headers[k.toLowerCase()] ?? null },
  json: async () => body,
});
const opts = { retries: 2, retryDelayMs: 1, now: '2026-12-03T00:00:00Z' };

describe('syncReleases', () => {
  it('syncs every game with a public repo and never sends a token when absent', async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => res(200, [release('v1.0.0', '2026-12-01T00:00:00Z')]));
    const { file, failures } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl });
    expect(failures).toBe(0);
    const withRepo = games.filter((g) => g.distribution.repo);
    expect(Object.keys(file.games).sort()).toEqual(withRepo.map((g) => g.id).sort());
    for (const call of fetchImpl.mock.calls) expect(call[1]?.headers?.Authorization).toBeUndefined();
  });

  it('uses the token only in the Authorization header', async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => res(200, []));
    const { file } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl, token: 'test-token' });
    expect(fetchImpl.mock.calls[0]![1]?.headers?.Authorization).toBe('Bearer test-token');
    expect(JSON.stringify(file)).not.toContain('test-token');
  });

  it('omits assets for games whose distribution is disabled', async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => res(200, [release('v1.0.0', '2026-12-01T00:00:00Z')]));
    const { file } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl });
    const disabled = games.find((g) => g.distribution.repo && !g.distribution.enabled)!;
    expect(file.games[disabled.id]!.releases[0]!.assets).toEqual([]);
    const enabled = games.find((g) => g.distribution.enabled)!;
    expect(file.games[enabled.id]!.releases[0]!.installer).not.toBeNull();
  });

  it('falls back to cached data when the API is down (5xx with retries)', async () => {
    const ok = vi.fn<FetchLike>(async () => res(200, [release('v1.0.0', '2026-12-01T00:00:00Z')]));
    const { file: previous } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl: ok });
    const down = vi.fn<FetchLike>(async () => res(503, { message: 'unavailable' }));
    const { file, failures } = await syncReleases(games, previous, { ...opts, fetchImpl: down, now: '2026-12-04T00:00:00Z' });
    expect(failures).toBeGreaterThan(0);
    for (const snap of Object.values(file.games)) {
      expect(snap.ok).toBe(false);
      expect(snap.stale).toBe(true);
      expect(snap.releases.length).toBe(1);
      expect(snap.syncedAt).toBe('2026-12-03T00:00:00Z');
    }
    expect(down.mock.calls.length).toBeGreaterThanOrEqual(2 * Object.keys(file.games).length);
  });

  it('stops calling the API after a rate limit', async () => {
    const limited = vi.fn<FetchLike>(async () => res(403, { message: 'rate limit' }, { 'x-ratelimit-remaining': '0' }));
    const { file } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl: limited });
    expect(limited).toHaveBeenCalledTimes(1);
    expect(Object.values(file.games).every((s) => !s.ok)).toBe(true);
  });

  it('handles network errors and unexpected payloads', async () => {
    const boom = vi.fn<FetchLike>(async () => { throw new TypeError('fetch failed'); });
    const r1 = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl: boom });
    expect(Object.values(r1.file.games).every((s) => s.error?.startsWith('network'))).toBe(true);
    const weird = vi.fn<FetchLike>(async () => res(200, { not: 'an array' }));
    const r2 = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl: weird });
    expect(Object.values(r2.file.games).every((s) => s.error === 'unexpected payload')).toBe(true);
  });

  it('supports offline mode without network calls', async () => {
    const fetchImpl = vi.fn<FetchLike>();
    const { file } = await syncReleases(games, parseReleasesFile(null), { ...opts, fetchImpl, offline: true });
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(Object.values(file.games).every((s) => s.error === 'offline mode')).toBe(true);
  });
});
