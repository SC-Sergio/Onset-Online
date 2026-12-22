# Despliegue

## GitHub Pages

- URL: https://sc-sergio.github.io/RetroOnlineHub/
- Fuente de Pages: **GitHub Actions** (Settings → Pages → Build and deployment → Source: GitHub Actions).
- `astro.config.mjs`: `site: 'https://sc-sergio.github.io'`, `base: '/RetroOnlineHub'`.

## Flujo `.github/workflows/deploy.yml`

Se ejecuta con:

| Disparador | Para qué |
|---|---|
| `push` a `main` | Publicar cambios del sitio |
| `schedule` (`17 */6 * * *`, cada 6 h) | Recoger una versión nueva del launcher sin tocar el código |
| `workflow_dispatch` | Ejecución manual (Actions → Deploy to GitHub Pages → Run workflow) |

Pasos del job `build`: checkout → Node 24 con caché npm → `npm ci` → `node scripts/sync-releases.ts` (con `GITHUB_TOKEN` del propio Actions, solo lectura) → `npm run lint` → `npm test` → `npm run build` → Playwright (Chromium) → E2E escritorio y móvil + accesibilidad → `upload-pages-artifact` (`dist`). El job `deploy` publica con `actions/deploy-pages`.

Permisos mínimos: `contents: read` global; `pages: write` e `id-token: write` solo en `deploy`. Si una prueba falla no se publica y el informe de Playwright queda como artefacto durante 7 días.

> GitHub desactiva los flujos programados de repositorios sin actividad durante 60 días. Si las versiones dejan de actualizarse, reactívalo en la pestaña Actions o haz cualquier push.

## Publicar a mano

```bash
git add -A
git commit -m "Describe el cambio"
git push origin main
```

O desde GitHub: Actions → **Deploy to GitHub Pages** → **Run workflow**.

## Comprobación tras publicar

1. Actions → la ejecución debe terminar en verde (`build` y `deploy`).
2. Abrir https://sc-sergio.github.io/RetroOnlineHub/ y https://sc-sergio.github.io/RetroOnlineHub/en/.
3. Comprobar la versión, el tamaño y el SHA-256, y que el botón apunte a `github.com/.../releases/download/...`.

## Ejecución local de la sincronización

```bash
npm run sync                 # sin token: 60 peticiones/hora (suficiente)
npm run sync -- --offline    # no llama a la API, mantiene los datos guardados
npm run sync -- --strict     # termina con error si algún repositorio falla
```

Para más cuota en local se puede definir `GITHUB_TOKEN` solo en la sesión de la terminal (nunca en un archivo del repositorio).

## Cambio de nombre

El repositorio se llamó `Onset-Online` hasta el 22 de diciembre de 2026. GitHub redirige los enlaces
antiguos del repositorio, pero **no** los de GitHub Pages: `sc-sergio.github.io/Onset-Online/` ya no
existe. Si se vuelve a renombrar hay que cambiar `base` en `astro.config.mjs`, `src/config/site.ts`,
`public/robots.txt`, `public/site.webmanifest` y `playwright.config.ts`.

## Etiquetas de Issues

Las plantillas usan las etiquetas `bug`, `enhancement`, `game-proposal` y `feedback`. Si alguna no existe en el repositorio, GitHub simplemente no la aplica; se pueden crear en Issues → Labels.
