# Guía para agentes de código

Sitio estático (Astro 7, TypeScript estricto, CSS propio) publicado en GitHub Pages en
`https://sc-sergio.github.io/RetroOnlineHub/` (base `/RetroOnlineHub`). Español sin prefijo e inglés
en `/en/`. **La página existe para descargar el launcher y nada más**: no añadas catálogo, noticias ni
otras descargas salvo que el propietario lo pida.

| Necesito… | Archivo |
|---|---|
| Textos ES/EN (mismas claves, comprobadas por tipos) | `src/i18n/textos.ts` |
| Portada, aviso legal y 404 | `src/views/` (las páginas de `src/pages` solo eligen idioma) |
| Cabecera, pie, iconos y metadatos | `src/layouts/BaseLayout.astro` |
| Estilos | `src/styles/global.css` |
| Repositorios y enlaces | `src/config/site.ts` |
| Qué versión se ofrece | `src/lib/launcher.ts` (la más reciente con instalador, aunque sea candidata) |
| Lectura de GitHub Releases | `src/lib/sync.ts`, `src/lib/releases.ts`, `scripts/sync-releases.ts` |

Antes de terminar: `npm run lint && npm test && npm run build && npx playwright test --project=desktop --project=mobile`.
Si cambia el diseño, `npm run test:visual` y mira las capturas.

## Reglas

1. Nunca publiques tokens, claves ni datos personales.
2. No inventes versiones, fechas ni funciones. La versión sale de `releases.json`, que se genera: no lo edites a mano.
3. Di siempre lo que es candidato o experimental. El aviso de versión candidata aparece y desaparece solo.
4. Nada de ROM, BIOS ni material de los juegos originales. GoldenEye no se destaca en la web: sus marcas están pendientes de revisión legal.
5. Mantén la paridad ES/EN y axe sin violaciones graves.
6. Sin force push. No modifiques otros repositorios desde este.

## Detalles que muerden

- Los navegadores guardan el icono de la pestaña durante mucho tiempo. Si cambia, usa un **nombre de archivo nuevo** (y actualiza `BaseLayout.astro`, `site.webmanifest` y `scripts/generate-brand.ts`).
- El icono es solo naranja: el propietario no quiere azul en la pestaña.
- `.slice` usa `clip-path` con la variable `--cut`; el margen negativo entre ilustraciones depende de ella.
- Los scripts `.ts` se ejecutan con `node` directamente: importa con extensión `.ts` y evita `enum` y `namespace`.
