# AGENTS.md — Guía para agentes de código

Instrucciones para cualquier agente (Claude, Codex, Copilot, etc.) que trabaje en este repositorio. Lee también [CLAUDE.md](CLAUDE.md) y [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md).

## Stack

- Astro 7 (salida estática) + TypeScript estricto + Tailwind CSS 4 (`@tailwindcss/vite`, tokens en `@theme`).
- Node 24 ejecuta los scripts `.ts` directamente (type stripping): solo sintaxis TypeScript "borrable" (`erasableSyntaxOnly`), importaciones con extensión `.ts`.
- Vitest (unitarias) y Playwright + axe-core (E2E, móvil, accesibilidad, capturas).

## Comandos

```bash
npm run dev | build | preview
npm run sync          # releases → src/data/releases.json (GITHUB_TOKEN opcional)
npm run lint          # astro check + scripts/check-secrets.ts
npm test              # Vitest
npx playwright test --project=desktop --project=mobile   # E2E + a11y
npx playwright test --project=visual                     # capturas → docs/qa/screenshots
node scripts/generate-art.ts   # arte SVG procedural (public/art, public/brand)
npm run og                     # imágenes OG / iconos PNG (requiere Chromium de Playwright)
```

Antes de terminar cualquier cambio: `npm run lint && npm test && npm run build && npx playwright test --project=desktop --project=mobile`.

## Dónde está cada cosa

| Necesito… | Archivo |
|---|---|
| Añadir o editar un juego | `src/data/games.ts` (ver docs/GAMES_CATALOG.md) |
| Textos de interfaz ES/EN | `src/i18n/ui.ts` (EN tipado con las mismas claves) |
| Rutas y URLs | `src/i18n/utils.ts` (`routes`, `url()`, `gameUrl()`, `asset()`) |
| Comunidad, donaciones, enlaces | `src/config/site.ts` |
| Normalizar releases | `src/lib/releases.ts` (puro, probado) |
| Llamadas a la API de GitHub | `src/lib/sync.ts` + `scripts/sync-releases.ts` |
| Vistas de página | `src/views/*.astro` (las páginas en `src/pages` solo eligen idioma) |
| Estilos globales/componentes | `src/styles/global.css` (`@layer components`) |

## Reglas que no se negocian

1. **Nunca** expongas tokens, claves, contraseñas ni datos personales (código, JSON públicos, logs, historial Git).
2. **No inventes** versiones, fechas, enlaces, estadísticas, funciones terminadas ni capturas "reales". El arte es conceptual y se rotula así.
3. Una descarga solo se habilita si el repositorio es público, el archivo es oficial (GitHub Releases) y se revisó su contenido. En caso de duda: `distribution.enabled: false` + `disabledReason`.
4. Separa siempre funciones **verificadas**, **experimentales** y **previstas**. BMFMO: 2 jugadores verificados; 4–6 es solo objetivo.
5. Nada de ROMs, BIOS, juegos comerciales, savestates ni archivos de otros proyectos privados.
6. Sin force push. Conserva el historial.
7. No modifiques otros repositorios, launchers ni releases desde este proyecto.
8. Los formularios no deben fingir que envían datos: la comunidad usa GitHub Issues.
9. Mantén la paridad ES/EN y la accesibilidad (axe sin violaciones serias/críticas).
