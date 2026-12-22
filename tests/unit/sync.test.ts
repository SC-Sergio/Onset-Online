import { describe, it, expect, vi } from 'vitest';
import { launcher } from '../../src/config/site.ts';
import { parseReleasesFile } from '../../src/lib/releases.ts';
import { syncReleases, type FetchLike } from '../../src/lib/sync.ts';
import { asset, release } from './fixtures.ts';

const res = (status: number, body: unknown, headers: Record<string, string> = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: (k: string) => headers[k.toLowerCase()] ?? null },
  json: async () => body,
});
const opts = {
  retries: 2,
  retryDelayMs: 1,
  now: '2026-12-03T00:00:00Z',
  launcher: { repo: launcher.releasesRepo, installerPattern: launcher.installerPattern, excludeAssetPattern: launcher.excludeAssetPattern },
};
const empty = parseReleasesFile(null);
const hub = (v = '0.2.0') => release(`v${v}`, '2026-12-18T00:00:00Z', {
  assets: [asset(`Retro-Online-Hub_${v}_x64-setup.exe`, 9_000_000), asset(`Retro-Online-Hub_${v}_x64-setup.exe.sig`, 400), asset('latest.json', 900), asset('SHA256SUMS.txt', 120)],
});

describe('syncReleases', () => {
  it('conserva el instalador, descarta los archivos del actualizador y no envía token si no hay', async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => res(200, [hub()]));
    const { file, ok } = await syncReleases(empty, { ...opts, fetchImpl });
    expect(ok).toBe(true);
    const r = file.launcher!.releases[0]!;
    expect(r.installer?.name).toBe('Retro-Online-Hub_0.2.0_x64-setup.exe');
    expect(r.assets.map((a) => a.name)).toEqual(['Retro-Online-Hub_0.2.0_x64-setup.exe', 'SHA256SUMS.txt']);
    expect(fetchImpl.mock.calls[0]![1]?.headers?.Authorization).toBeUndefined();
  });

  it('usa el token solo en la cabecera', async () => {
    const fetchImpl = vi.fn<FetchLike>(async () => res(200, []));
    const { file } = await syncReleases(empty, { ...opts, fetchImpl, token: 'test-token' });
    expect(fetchImpl.mock.calls[0]![1]?.headers?.Authorization).toBe('Bearer test-token');
    expect(JSON.stringify(file)).not.toContain('test-token');
  });

  it.each([
    ['caída (5xx, con reintento)', async () => res(503, {}), 2],
    ['límite de peticiones', async () => res(403, {}, { 'x-ratelimit-remaining': '0' }), 1],
    ['respuesta inesperada', async () => res(200, { not: 'an array' }), 1],
    ['sin red', async () => { throw new TypeError('fetch failed'); }, 2],
  ] as [string, FetchLike, number][])('conserva los datos anteriores: %s', async (_name, impl, calls) => {
    const { file: previous } = await syncReleases(empty, { ...opts, fetchImpl: async () => res(200, [hub()]) });
    const fetchImpl = vi.fn<FetchLike>(impl);
    const { file, ok } = await syncReleases(previous, { ...opts, fetchImpl, now: '2026-12-04T00:00:00Z' });
    expect(ok).toBe(false);
    expect(fetchImpl).toHaveBeenCalledTimes(calls);
    expect(file.launcher).toMatchObject({ ok: false, stale: true, syncedAt: '2026-12-03T00:00:00Z' });
    expect(file.launcher!.releases[0]!.version).toBe('0.2.0');
  });

  it('sin conexión no llama a la API', async () => {
    const fetchImpl = vi.fn<FetchLike>();
    const { file } = await syncReleases(empty, { ...opts, fetchImpl, offline: true });
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(file.launcher!.error).toBe('offline mode');
  });
});
