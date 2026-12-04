# Arquitectura

## Visión general

```
GitHub Releases (repos públicos de cada juego)
        │  REST API (build time / cada 6 h)
        ▼
scripts/sync-releases.ts ──► src/lib/sync.ts ──► src/lib/releases.ts (normaliza)
        │
        ▼
src/data/releases.json  +  src/data/games.ts (catálogo editorial)
        │                          │
        └──────► src/lib/catalog.ts (GameView por juego) ◄──┘
                         │
                         ▼
          src/views/*.astro  ◄── src/i18n (ES/EN)
                         │
                         ▼
             astro build → dist/ → GitHub Pages
```

Todo es estático: el navegador nunca llama a la API de GitHub ni ve un token.

## Stack

| Pieza | Versión | Uso |
|---|---|---|
| Astro | 7.4 | Generación estática, i18n, rutas |
| TypeScript | 6 (estricto) | Tipado de datos y componentes |
| Tailwind CSS | 4.3 (`@tailwindcss/vite`) | Utilidades + tokens `@theme` |
| @astrojs/sitemap | 3.7 | `sitemap-index.xml` con alternos ES/EN |
| marked | 18 | Notas de versión (HTML escapado) |
| @lucide/astro | 1.x | Iconos SVG en línea |
| Fuentes | @fontsource (Chakra Petch, Inter Variable) | Autoalojadas, sin Google Fonts |
| Vitest | 5 | Pruebas unitarias |
| Playwright + axe-core | 1.65 / 4.14 | E2E, móvil, accesibilidad, capturas |

## Estructura

```
src/
  config/site.ts        Configuración central: repo, comunidad, Giscus, donaciones
  data/games.ts         Catálogo editorial tipado (5 juegos)
  data/releases.json    GENERADO por npm run sync
  i18n/ui.ts            Diccionarios ES/EN
  i18n/utils.ts         t(), rutas localizadas, url(), gameUrl(), asset()
  lib/releases.ts       Normalización pura (canal, assets, SHA-256, redacción)
  lib/sync.ts           Cliente de la API con reintentos y rate limit
  lib/catalog.ts        Une catálogo + releases → GameView
  lib/markdown.ts       Render seguro de notas
  lib/format.ts         Fechas, bytes, números por idioma
  layouts/BaseLayout.astro  SEO, OG, hreflang, redirección de idioma, animaciones
  components/           Cabecera, pie, tarjetas, carrusel, galería, descargas…
  views/                Una vista por página (compartida por ES y EN)
  pages/                Rutas: ES sin prefijo, EN bajo /en/
scripts/
  sync-releases.ts      Sincronización de releases
  generate-art.ts       Arte SVG procedural (semilla fija → reproducible)
  generate-og.ts        OG 1200×630, favicons e iconos PNG (Playwright)
  check-secrets.ts      Escaneo de secretos (parte de npm run lint)
tests/unit/             Vitest
tests/e2e/              Playwright (smoke, functional, mobile, a11y, visual)
```

## Rutas

| Página | ES | EN |
|---|---|---|
| Inicio | `/` | `/en/` |
| Biblioteca | `/juegos/` | `/en/games/` |
| Juego | `/juegos/<slug>/` | `/en/games/<slug>/` |
| Novedades | `/novedades/` | `/en/updates/` |
| Descargas | `/descargas/` | `/en/downloads/` |
| Comunidad | `/comunidad/` | `/en/community/` |
| Sobre Onset | `/sobre/` | `/en/about/` |
| Apoyar | `/apoyar/` | `/en/support/` |
| Legal | `/legal/` | `/en/legal/` |

Base `/Onset-Online`, `trailingSlash: 'always'`, `build.format: 'directory'`. El idioma elegido se guarda en `localStorage` (`onset-lang`); un script en línea redirige a la versión preferida salvo con `?lang=keep`.

## Sincronización de releases

- `syncReleases(games, previous, options)` recorre los juegos con `distribution.repo`.
- Petición: `GET /repos/{repo}/releases?per_page=30` con `Accept: application/vnd.github+json`, `X-GitHub-Api-Version` y, si existe, `Authorization: Bearer $GITHUB_TOKEN` (solo en cabecera).
- Reintentos ante errores de red y 5xx. `429` o `403` con `x-ratelimit-remaining: 0` → `RateLimitError`: se detienen las llamadas y se usa el respaldo.
- Normalización: se descartan borradores y releases sin `published_at`; canal por etiqueta (`stable`, `rc`, `beta`, `preview`, `prerelease`); solo URLs `https://github.com/...`; SHA-256 desde el campo `digest` de la API; instalador por `installerPattern`; máximo 12 versiones por juego.
- Si `distribution.enabled` es `false`, no se guardan assets y las notas pasan por `redactFileReferences` (sin nombres de archivo ni secciones de descarga).
- Respaldo: si un repositorio falla, se conserva su snapshot anterior marcado `stale: true` con el error.

## Seguridad del contenido

- Notas Markdown: HTML crudo escapado, enlaces solo `http(s)`, imágenes convertidas en enlaces, encabezados degradados.
- Descargas: enlace directo al asset oficial, sin redirecciones ni descargas automáticas.
- `scripts/check-secrets.ts` falla si encuentra patrones de tokens/claves en el repositorio o en `dist/`.
