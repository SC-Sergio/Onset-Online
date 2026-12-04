import type { GitHubReleaseRaw } from '../../src/lib/releases.ts';

export const asset = (name: string, size = 1000, extra: Record<string, unknown> = {}) => ({
  name,
  size,
  download_count: 3,
  browser_download_url: `https://github.com/o/r/releases/download/v1/${name}`,
  digest: `sha256:${'a'.repeat(64)}`,
  updated_at: '2026-12-01T00:00:00Z',
  ...extra,
});

export const release = (tag: string, published: string | null, extra: Partial<GitHubReleaseRaw> = {}): GitHubReleaseRaw => ({
  tag_name: tag,
  name: `Release ${tag}`,
  draft: false,
  prerelease: false,
  published_at: published,
  html_url: `https://github.com/o/r/releases/tag/${tag}`,
  body: '## Cambios\n\n- **Nueva función** muy importante para todos los jugadores.\n- Corrección menor.',
  assets: [asset(`App-${tag}-Setup.exe`, 16_000_000), asset(`App-${tag}-Setup.exe.sha256`, 100), asset('manifest.json', 2000)],
  ...extra,
});
