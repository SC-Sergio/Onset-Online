import { describe, it, expect } from 'vitest';
import { launcher } from '../../src/config/site.ts';
import { textos } from '../../src/i18n/textos.ts';
import { routes, withBase } from '../../src/i18n/utils.ts';
import { formatMegabytes } from '../../src/lib/format.ts';
import { getLauncher } from '../../src/lib/launcher.ts';
import { mergeSnapshot, normalizeReleases, parseReleasesFile, type ReleasesFile } from '../../src/lib/releases.ts';
import { asset, release } from './fixtures.ts';

const at = '2026-12-22T00:00:00Z';
const file = (...raws: ReturnType<typeof release>[]): ReleasesFile => ({
  schema: 2, generatedAt: at, source: 'github-rest-api',
  launcher: mergeSnapshot(undefined, { ok: true, repo: launcher.releasesRepo, at, releases: normalizeReleases(raws, { installerPattern: launcher.installerPattern }) }),
});
const hub = (v: string, date: string, extra = {}) => release(`v${v}`, date, { assets: [asset(`Retro-Online-Hub_${v}_x64-setup.exe`, 19_272_752)], ...extra });

describe('getLauncher', () => {
  it('elige la versión más reciente, aunque sea candidata, y lo indica', () => {
    const d = getLauncher(file(hub('0.2.1', '2026-12-19T00:00:00Z'), hub('0.3.0-rc.3', at, { prerelease: true })));
    expect(d).toMatchObject({ version: '0.3.0-rc.3', candidate: true, file: 'Retro-Online-Hub_0.3.0-rc.3_x64-setup.exe', sha256: 'a'.repeat(64) });
    expect(d.href).toContain('Retro-Online-Hub_0.3.0-rc.3_x64-setup.exe');
  });
  it('salta una release sin instalador', () => {
    expect(getLauncher(file(hub('0.2.1', '2026-12-19T00:00:00Z'), release('v0.2.2', at, { assets: [] }))).version).toBe('0.2.1');
  });
  it('sin datos enlaza la página de releases', () => {
    expect(getLauncher(parseReleasesFile(null))).toMatchObject({ href: launcher.releasesUrl, version: null });
  });
  it('los datos guardados en el repositorio tienen un instalador con SHA-256', () => {
    const d = getLauncher();
    expect(d.href).toMatch(/^https:\/\/github\.com\/SC-Sergio\/Retro-Online-Hub-Releases\/releases\/download\//);
    expect(d.sha256).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe('textos y rutas', () => {
  it('español e inglés tienen los mismos pasos y notas, sin textos vacíos', () => {
    expect(textos.en.steps).toHaveLength(textos.es.steps.length);
    expect(textos.en.notes).toHaveLength(textos.es.notes.length);
    expect(textos.en.notesStable).toHaveLength(textos.es.notesStable.length);
    for (const lang of ['es', 'en'] as const) expect(JSON.stringify(textos[lang])).not.toContain('""');
  });
  it('rutas y tamaño', () => {
    expect(withBase(routes.legal.en)).toBe('/en/legal/');
    expect(formatMegabytes(19_272_752, 'es')).toBe('18 MB');
  });
});
