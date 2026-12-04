# Informe de QA — Fase 1

Fecha: 3 de diciembre de 2026 · Entorno: Windows 11, Node 24.19, Chromium de Playwright 1.65, compilación de producción servida con `astro preview`.

Todos los resultados de este documento son de ejecuciones reales. Las capturas están en `docs/qa/screenshots/<viewport>/`.

## Resumen

| Verificación | Resultado |
|---|---|
| `astro check` (tipos) | 0 errores |
| Escaneo de secretos (`scripts/check-secrets.ts`) | Sin hallazgos |
| Vitest (unitarias) | **61 / 61** |
| Playwright · escritorio 1366×768 (E2E + accesibilidad) | **57 / 57** |
| Playwright · móvil Pixel 7 (smoke + móvil) | **39 / 39** |
| Playwright · capturas visuales (5 resoluciones) | **5 / 5** |
| Compilación | 27 páginas, ~5,4 MB en `dist/` (la mayor parte, arte SVG y fuentes) |

## Pruebas unitarias (`tests/unit`)

- `releases.test.ts`: canales (`stable`, `rc`, `beta`, `preview`, `prerelease`), clasificación de assets, SHA-256 desde `digest`, resumen de notas, descarte de borradores y releases sin fecha, filtrado de URLs que no son de GitHub, `excludeAssetPattern`, instalador por patrón, `mergeSnapshot` con respaldo, redacción de nombres de archivo en notas.
- `sync.test.ts`: reintentos ante 5xx, rate limit (429 y 403 con cuota 0) que detiene la sincronización y conserva datos, modo offline, token solo en cabecera.
- `catalog.test.ts`: coherencia del catálogo (slugs únicos, textos ES/EN completos, BMFMO con 2 verificados, GoldenEye sin funciones verificadas ni repositorio, PvZ sin descarga).

## Pruebas E2E (`tests/e2e`)

- **smoke** (escritorio y móvil): las 26 rutas ES/EN (8 secciones × 2 idiomas + 5 juegos × 2) cargan sin errores de consola, sin peticiones fallidas y sin respuestas ≥ 400.
- **functional**: menú principal; todos los enlaces internos y recursos responden 200; enlaces externos con `target="_blank"` y `rel` seguro; 404 personalizada; SEO (canonical, hreflang, OG, sitemap, robots); biblioteca (búsqueda, filtros, orden, estado vacío, persistencia en URL, búsqueda sin acentos y en inglés); selector de idioma con preferencia persistente; descargas solo hacia `github.com/.../releases/download/` y sin descargas automáticas; PvZ y GoldenEye sin descarga ni nombres de archivo privados; GoldenEye sin funciones terminadas; BMFMO sin anunciar 6 jugadores como disponibles; galería con lightbox centrado y teclado; changelog desplegable; filtros de novedades por juego y canal (`?game=`); carrusel (controles, miniaturas, pausa).
- **mobile**: menú móvil (abre a pantalla completa, navega, cierra con Escape); sin scroll horizontal en todas las páginas; zonas táctiles ≥ 44 px; cabecera que cabe a 360 px.
- **a11y**: axe-core (WCAG 2.1 A/AA) sin violaciones *serious* ni *critical* en las páginas principales y de juego; skip link y foco visible; `prefers-reduced-motion` desactiva el autoplay del carrusel.

## Lighthouse 12 (compilación local, `astro preview`)

| Página | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Inicio | Móvil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms |
| Inicio | Escritorio | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms |
| Zombie Panic Online | Móvil | 99 | 100 | 100 | 100 | 1,8 s | 0,001 | 0 ms |
| Zombie Panic Online | Escritorio | 100 | 100 | 100 | 100 | 0,5 s | 0,001 | 0 ms |
| Descargas | Móvil | 99 | 100 | 100 | 100 | 1,8 s | 0,013 | 0 ms |
| Descargas | Escritorio | 100 | 100 | 100 | 100 | 0,4 s | 0,01 | 0 ms |

Medido en local.

### Lighthouse 12 en el sitio publicado (GitHub Pages)

| Página | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Inicio | Móvil | 94 | 100 | 100 | 100 | 1,3 s | 0 | 290 ms |
| Inicio | Escritorio | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms |
| Zombie Panic Online | Móvil | 99 | 100 | 100 | 100 | 1,1 s | 0 | 130 ms |
| Zombie Panic Online | Escritorio | 100 | 100 | 100 | 100 | 0,4 s | 0,001 | 0 ms |

Los valores varían entre ejecuciones según la red y la CDN.

## Revisión visual

Resoluciones: 1920×1080, 1366×768, 768×1024, 390×844 y 360×800. Páginas: inicio (ES/EN), biblioteca, cada juego, novedades, descargas, comunidad, sobre, apoyar, 404 y estados (biblioteca vacía, lightbox, menú móvil).

### Ciclo 1 — problemas encontrados y corregidos (durante el desarrollo)
- Arte de tarjetas mostrando el emblema a tamaño completo → clase dedicada `.art-key`.
- Cifras del hero desalineadas → alineación de columnas.
- Icono de búsqueda superpuesto al texto (los estilos propios ganaban a las utilidades) → estilos de componentes movidos a `@layer components`.
- Comando de PowerShell mostrando una variable sin interpolar → corregido.
- Etiquetas de estadísticas desbordadas en móvil → elipsis; tarjeta secundaria del hero oculta en ≤ 520 px.

### Ciclo 2 — problemas encontrados y corregidos
- **Menú móvil colapsado a una sola fila:** el `backdrop-filter` de la cabecera la convertía en bloque contenedor del panel `position: fixed`. El desenfoque pasó a `.site-header::before`. Prueba de regresión añadida (altura del panel > 70 % de la ventana).
- **Lightbox pegado a la esquina superior izquierda:** el reset eliminaba el `margin: auto` del `<dialog>`. Corregido y probado (centrado horizontal).
- **Enlace "← Juegos" superpuesto al emblema** en la página de juego en móvil → enlace en el flujo normal.
- **Botón de menú cortado a 360 px** → logotipo y selector de idioma más compactos bajo 400 px; prueba de regresión añadida.
- **Botón "Proponer un videojuego" recortado** en la portada (1366 px) → botones con ancho natural y salto de línea.
- Icono externo del pie desalineado al partir la línea → icono en línea con el texto.
- axe: `label-content-name-mismatch` en la galería (aria-label distinto del texto visible) → texto accesible construido con contenido visible + `sr-only`.

### Ciclo 3 — verificación
Nueva batería completa y nuevas capturas: sin problemas visibles en las cinco resoluciones.

### Ciclo 4 — CI (Linux) y sitio publicado
- **Desborde de 3 px a 360 px solo en Linux:** la prueba de cabecera falló en GitHub Actions (Windows pasaba). Se añadió a las pruebas móviles un informe de elementos desbordados; reveló que la insignia "Acceso anticipado" de la ficha del juego (cuadrícula de dos columnas) quedaba a 2 px del borde en Windows y 3 px fuera en Linux por diferencias de renderizado de fuentes. La ficha pasó a `flex-wrap` con ancho mínimo por contenido (una columna en pantallas estrechas, dos en escritorio). También se permitió encoger las columnas del panel de descarga.
- **Página 404 publicada:** el selector de idioma, el canonical y los hreflang apuntaban a `/404/`, que no existe en GitHub Pages. Ahora el selector lleva a las portadas ES/EN, las páginas `noindex` no emiten canonical/hreflang y la preferencia de idioma no redirige fuera de la 404. Prueba de regresión añadida.

## Verificación del sitio publicado

En https://sc-sergio.github.io/Onset-Online/ tras el despliegue con GitHub Actions:
- 21 rutas y recursos (páginas ES/EN, juegos, sitemap, robots, OG, favicon, manifiesto) responden 200; una ruta inexistente responde 404 con la página personalizada.
- Navegador real (escritorio 1366 px y Pixel 7): sin errores de JavaScript ni recursos fallidos (salvo el 404 esperado de la ruta inexistente) y sin scroll horizontal.
- 31 enlaces internos comprobados; los únicos rotos eran los de la 404 (corregidos en el ciclo 4).
- 24 enlaces de descarga responden 302 hacia los archivos oficiales de GitHub Releases.

## Datos y contenido

- Releases sincronizadas el 3 de diciembre de 2026: Zombie Panic (9), Bomberman 64 (8, draft excluida), BMFMO (4), PvZ (8, sin assets ni nombres de archivo).
- Se verificó que el HTML compilado no contiene la palabra "Complete-Private" ni rutas locales.

## Limitaciones conocidas

- Lighthouse se midió manualmente; no forma parte del CI.
- El arte es conceptual; aún no hay capturas reales autorizadas.
- Las cifras de descargas provienen de GitHub y cuentan descargas del instalador, no usuarios.
