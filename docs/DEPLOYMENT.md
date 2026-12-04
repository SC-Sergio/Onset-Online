# Despliegue

## GitHub Pages

- URL: https://sc-sergio.github.io/Onset-Online/
- Fuente de Pages: **GitHub Actions** (Settings → Pages → Build and deployment → Source: GitHub Actions).
- `astro.config.mjs`: `site: 'https://sc-sergio.github.io'`, `base: '/Onset-Online'`.

## Flujo `.github/workflows/deploy.yml`

Se ejecuta con:

| Disparador | Para qué |
|---|---|
| `push` a `main` | Publicar cambios del sitio |
| `schedule` (`17 */6 * * *`, cada 6 h) | Recoger releases nuevas sin tocar el código |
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
2. Abrir https://sc-sergio.github.io/Onset-Online/ y https://sc-sergio.github.io/Onset-Online/en/.
3. Revisar que un juego con descarga muestre versión, tamaño y SHA-256, y que el botón apunte a `github.com/.../releases/download/...`.

## Ejecución local de la sincronización

```bash
npm run sync                 # sin token: 60 peticiones/hora (suficiente)
npm run sync -- --offline    # no llama a la API, mantiene los datos guardados
npm run sync -- --strict     # termina con error si algún repositorio falla
```

Para más cuota en local se puede definir `GITHUB_TOKEN` solo en la sesión de la terminal (nunca en un archivo del repositorio).

## Comunidad: GitHub Discussions y Giscus (opcional)

Hoy toda la participación funciona con **GitHub Issues** y las plantillas de `.github/ISSUE_TEMPLATE/`.

Para activar Discussions:
1. Repositorio → Settings → General → Features → marcar **Discussions**.
2. En `src/config/site.ts`, `community.discussions.enabled = true`.

Para activar comentarios con Giscus (requiere Discussions):
1. Instalar la app https://github.com/apps/giscus en el repositorio.
2. En https://giscus.app obtener `repoId` y `categoryId` (son identificadores públicos, no secretos).
3. Completar `community.giscus` en `src/config/site.ts` y poner `enabled: true`.
4. Compilar, probar y publicar.

## Etiquetas de Issues

Las plantillas usan las etiquetas `bug`, `enhancement`, `game-proposal` y `feedback`. Si alguna no existe en el repositorio, GitHub simplemente no la aplica; se pueden crear en Issues → Labels.
