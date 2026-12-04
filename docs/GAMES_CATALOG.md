# Catálogo de juegos

Fuente única: `src/data/games.ts` (catálogo editorial, tipado) + `src/data/releases.json` (generado desde GitHub Releases).

## Estado actual (sincronizado el 3 de diciembre de 2026)

| Proyecto | Slug | Original | Jugadores verificados | Objetivo | Estado | Repositorio de distribución | Descarga en el sitio | Última versión publicada |
|---|---|---|---|---|---|---|---|---|
| Zombie Panic Online | `zombie-panic-online` | Zombies Ate My Neighbors · SNES 1993 | 1–4 | — | Acceso anticipado | `SC-Sergio/Zombie-Panic-Online-Updates` | Sí | `v1.0.0-rc15` (RC) |
| Bomberman 64 Online Multiplayer | `bomberman-64-online` | Bomberman 64 · N64 1997 | 2–4 | — | Preview | `SC-Sergio/BombermanN64-Online-Releases` | Sí | `v0.6.0-preview.3` (preview) |
| Biker Mice from Mars Online | `biker-mice-from-mars-online` | Biker Mice from Mars · SNES 1994 | 2 | 2–6 | Beta | `SC-Sergio/BMFMO-Online-Releases` | Sí | `v0.3.8-rc` (RC) |
| Plants vs. Zombies Online | `plants-vs-zombies-online` | Plants vs. Zombies GOTY · PC 2009 | 2–4 | — | Beta | `SC-Sergio/PvZ-Coop-Online-Updates` (no enlazado) | **No** (en revisión) | `1.1.0-RC21` (RC) |
| GoldenEye 007 Online | `goldeneye-007-online` | GoldenEye 007 · N64 1997 | — | 2–4 | En desarrollo | — | No | Sin versión pública |

Las versiones se actualizan solas: los datos de esta tabla son una foto del día de la primera publicación.

### Notas por proyecto

- **Zombie Panic Online:** instalador `Setup.exe` con SHA-256 calculado por GitHub. Funciones verificadas según las notas oficiales de sus versiones candidatas.
- **Bomberman 64:** la release en borrador del repositorio no se muestra (solo se listan releases publicadas).
- **BMFMO:** el modo original de 2 jugadores es lo verificado; 4–6 jugadores es un objetivo y aparece solo en "Previsto".
- **PvZ:** el repositorio de distribución es público, pero las versiones son de prueba y el paquete no se ha auditado para enlazarlo. El sitio muestra la versión y el changelog **sin nombres de archivo ni enlaces de descarga** (`distribution.enabled: false`, `showRepoLink: false`). Los reportes van al Issues de Onset Online.
- **GoldenEye:** sin repositorio público enlazado, sin funciones verificadas.

## Cómo añadir un juego

1. **Arte:** añade una función en `scripts/generate-art.ts` (ilustración `*-key.svg`, escena `*-scene.svg` y emblema `*-emblem.svg`) y ejecuta `node scripts/generate-art.ts`. Todo el arte debe ser original; rotúlalo como arte conceptual.
2. **Catálogo:** añade un objeto `Game` en `src/data/games.ts`:

   ```ts
   {
     id: 'mi-juego',                  // id interno (clave en releases.json)
     slug: 'mi-juego-online',         // URL: /juegos/mi-juego-online/
     name: 'Mi Juego Online',
     original: { title: 'Mi Juego', platform: 'snes', year: 1995 },
     genres: ['action'],
     coop: true, competitive: false,
     players: { verified: { min: 2, max: 2 }, planned: { min: 2, max: 4 } },
     status: 'beta',                  // available | early-access | beta | preview | in-development | coming-soon
     statusNote: { es: '…', en: '…' },
     featured: false, order: 60,
     theme: { accent: '#…', accent2: '#…', glow: 'r g b', surface: '#…' },
     art: { key: 'mi-juego-key.svg', emblem: 'mi-juego-emblem.svg', gallery: [...], screenshots: [], trailer: null },
     tagline, description,            // { es, en }
     features: { verified: [], experimental: [], planned: [] },
     requirements, install, host, join, updater, faq, knownIssues, ownCopy,
     distribution: {
       repo: 'SC-Sergio/MiJuego-Releases',   // solo repositorios PÚBLICOS
       enabled: false,                        // true solo tras revisar los archivos
       disabledReason: { es: '…', en: '…' },
       installerPattern: 'Setup\\.exe$',
       os: ['Windows 10/11'],
       issuesUrl: 'https://github.com/SC-Sergio/Onset-Online/issues/new/choose',
       showRepoLink: true,
     },
   }
   ```

   Todos los textos son `{ es, en }`. Mantén separadas las funciones verificadas, experimentales y previstas.
3. **Imagen OG:** `npm run og` genera `public/og/<slug>.png`.
4. **Datos:** `npm run sync`.
5. **Pruebas:** añade el slug a `GAMES` en `tests/e2e/helpers.ts` y ejecuta la batería completa.
6. **Habilitar descarga:** cambia `enabled` a `true` solo después de comprobar que el repositorio es público, que el instalador es oficial y que no contiene ROMs, BIOS, archivos comerciales ni datos privados.
