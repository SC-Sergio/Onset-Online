/**
 * Sincroniza las releases públicas de GitHub hacia src/data/releases.json.
 *
 * - Se ejecuta en GitHub Actions antes de compilar (y manualmente con `npm run sync`).
 * - Usa GITHUB_TOKEN solo si existe en el entorno (nunca se escribe ni se imprime).
 * - Si la API falla o se agota el rate limit, conserva los datos anteriores (fallback)
 *   y marca los datos como `stale`. El sitio siempre puede compilar.
 *
 * Uso: node scripts/sync-releases.ts [--offline] [--strict]
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { launcher } from '../src/config/site.ts';
import { parseReleasesFile } from '../src/lib/releases.ts';
import { syncReleases, type FetchLike } from '../src/lib/sync.ts';

const OUT = fileURLToPath(new URL('../src/data/releases.json', import.meta.url));
const args = new Set(process.argv.slice(2));

async function main() {
  let previous = parseReleasesFile(null);
  try {
    previous = parseReleasesFile(JSON.parse(await readFile(OUT, 'utf8')));
  } catch {
    /* sin datos previos */
  }
  const { file, ok } = await syncReleases(previous, {
    fetchImpl: fetch as unknown as FetchLike,
    token: process.env.GITHUB_TOKEN?.trim() || undefined,
    offline: args.has('--offline'),
    log: (m) => console.log(m),
    launcher: { repo: launcher.releasesRepo, installerPattern: launcher.installerPattern, excludeAssetPattern: launcher.excludeAssetPattern },
  });
  await writeFile(OUT, `${JSON.stringify(file, null, 2)}\n`, 'utf8');
  console.log(`Releases written to src/data/releases.json (${ok ? 'updated' : 'cached data'}).`);
  if (args.has('--strict') && !ok) process.exitCode = 1;
}

main().catch((err) => {
  console.error('sync-releases failed:', (err as Error).message);
  process.exitCode = 1;
});
