# CLAUDE.md

Contexto para Claude Code en este repositorio. Las reglas completas para agentes están en [AGENTS.md](AGENTS.md); el contexto del producto en [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md).

## Resumen

ONSET ONLINE es un sitio estático (Astro 7 + TS + Tailwind 4) publicado en GitHub Pages en `https://sc-sergio.github.io/Onset-Online/` (base `/Onset-Online`, `trailingSlash: 'always'`). Español sin prefijo, inglés bajo `/en/`. Los datos de versiones vienen de GitHub Releases y se generan en `src/data/releases.json` durante la compilación.

## Flujo de trabajo

- Verificación mínima antes de dar algo por terminado:
  `npm run lint && npm test && npm run build && npx playwright test --project=desktop --project=mobile`
- Cambios visuales: `npx playwright test --project=visual` y revisa `docs/qa/screenshots/<viewport>/*.jpg` (1920, 1366, 768, 390 y 360 px).
- Si cambias textos, actualiza **ambos** idiomas en `src/i18n/ui.ts` y los campos `L10n` de `src/data/games.ts`.
- Las páginas de `src/pages` son envoltorios finos; la lógica vive en `src/views`.

## Detalles técnicos que suelen morder

- Los estilos de componentes van dentro de `@layer components` para que las utilidades de Tailwind puedan sobrescribirlos.
- No pongas `backdrop-filter`, `transform` ni `filter` en `.site-header`: convertiría la cabecera en bloque contenedor del menú móvil (`position: fixed`). El desenfoque vive en `.site-header::before`.
- `<dialog>` necesita `margin: auto` explícito (el reset de Tailwind lo elimina).
- Los scripts de `scripts/*.ts` se ejecutan con `node` directamente: importa con extensión `.ts` y evita `enum`/`namespace`/parámetros de propiedad.
- `src/data/releases.json` es generado: no lo edites a mano; usa `npm run sync` (o `--offline` para recompilar sin red).
- Las notas de releases se renderizan con `src/lib/markdown.ts` (HTML escapado, solo enlaces http/https). Si la descarga de un juego está deshabilitada, `redactFileReferences` elimina nombres de archivo y secciones de descarga de sus notas.

## Seguridad

Nunca escribas tokens ni datos personales en el repositorio. `npm run lint` ejecuta `scripts/check-secrets.ts`. Ver [docs/SECURITY.md](docs/SECURITY.md).
