# Retro Online Hub — sitio web

**Retro Online Hub** — *Tus clásicos online, en un solo hub.*

Web pública del launcher gratuito Retro Online Hub (Windows): descarga del launcher desde su
release pública firmada, catálogo de los proyectos que modernizan clásicos con multijugador
online, novedades, descargas de cada juego y comunidad, en español (predeterminado) e inglés.
El código del launcher es privado; aquí solo se enlazan sus instaladores publicados.

🌐 **Sitio:** https://sc-sergio.github.io/Onset-Online/

| Proyecto | Original | Estado | Descarga |
|---|---|---|---|
| Zombie Panic Online | Zombies Ate My Neighbors · SNES 1993 | Acceso anticipado | GitHub Releases |
| Bomberman 64 Online Multiplayer | Bomberman 64 · N64 1997 | Preview | GitHub Releases |
| Biker Mice from Mars Online | Biker Mice from Mars · SNES 1994 | Beta | GitHub Releases |
| Plants vs. Zombies Online | Plants vs. Zombies GOTY · PC 2009 | Beta | En revisión (deshabilitada) |
| GoldenEye 007 Online | GoldenEye 007 · N64 1997 | En desarrollo | Sin versión pública |

> Proyecto independiente y sin ánimo de lucro, no afiliado con los propietarios de los juegos originales. No se distribuyen ROMs, BIOS ni archivos comerciales: cada jugador necesita su propia copia legítima.

## Uso rápido (Windows)

| Archivo | Qué hace |
|---|---|
| `INICIAR-WEB.bat` | Comprueba Node.js, instala dependencias si faltan y abre el sitio en `http://localhost:4321/Onset-Online/` |
| `COMPILAR-WEB.bat` | Sincroniza releases, revisa tipos/secretos y genera `dist/` |
| `PROBAR-WEB.bat` | Ejecuta todas las pruebas (unitarias, navegador, accesibilidad y capturas) |

## Uso con la terminal

Requiere **Node.js 22.12+** (desarrollado con Node 24).

```bash
npm install
npm run dev          # servidor local con recarga
npm run sync         # actualiza src/data/releases.json desde GitHub Releases
npm run build        # compila a dist/
npm run preview      # sirve dist/ en http://localhost:4321/Onset-Online/
npm run lint         # astro check + búsqueda de secretos
npm test             # pruebas unitarias (Vitest)
npx playwright install chromium
npm run test:e2e     # pruebas E2E, móvil, accesibilidad y capturas
```

## Publicación

Cada push a `main` (y cada 6 horas, para recoger nuevas releases) el flujo `.github/workflows/deploy.yml` sincroniza, prueba, compila y publica en GitHub Pages. Detalles en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentación

- [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) — qué es y reglas del proyecto
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — estructura, datos y sincronización
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — marca, colores, tipografía y componentes
- [docs/GAMES_CATALOG.md](docs/GAMES_CATALOG.md) — catálogo y cómo añadir un juego
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — GitHub Pages, Actions, comunidad
- [docs/QA_REPORT.md](docs/QA_REPORT.md) — resultados de pruebas reales
- [docs/ROADMAP.md](docs/ROADMAP.md) · [docs/HANDOFF.md](docs/HANDOFF.md) · [docs/SECURITY.md](docs/SECURITY.md) · [docs/ASSET_LICENSES.md](docs/ASSET_LICENSES.md)
- [CHANGELOG.md](CHANGELOG.md) · [CLAUDE.md](CLAUDE.md) · [AGENTS.md](AGENTS.md)

## Comunidad

Errores, ideas y propuestas de juegos: [GitHub Issues](https://github.com/SC-Sergio/Onset-Online/issues/new/choose).
