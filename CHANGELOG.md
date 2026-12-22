# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado del sitio: [SemVer](https://semver.org/lang/es/).

## [3.0.0] — 2026-12-22

La web pasa a ser una sola página: descargar Retro Online Hub.

### Cambiado
- Nueva dirección, https://sc-sergio.github.io/RetroOnlineHub/, y repositorio `RetroOnlineHub`. La
  dirección anterior deja de funcionar.
- Diseño nuevo: las ilustraciones del launcher en portada, el naranja de la marca a página completa y
  una captura real de la aplicación.
- Icono de pestaña completamente naranja, con otro nombre de archivo para que los navegadores no
  sigan mostrando el azul guardado.
- La descarga ofrece Retro Online Hub 0.3.0-rc.3.

### Eliminado
- Catálogo, fichas y descargas por juego, novedades, comunidad, apoyo y «Sobre». El launcher ya
  instala los juegos.
- Tailwind, Lucide, Marked y el arte SVG anterior.

## [2.1.0] — 2026-12-22

### Cambiado
- Textos al día con Retro Online Hub 0.3.0-rc.2: componentes de Windows, permiso de Visual C++,
  cola de descargas y estado de cada juego.
- Inicio y Descargas dejan claro que solo hace falta descargar el hub: los juegos se instalan
  desde él. También qué juego empieza desde la sala y cuáles usan su propia conexión.

### Añadido
- Aviso «Versión candidata» junto a la descarga cuando la última versión del hub no es estable.

## [2.0.0] — 2026-12-18

El sitio pasa a ser la web del launcher **Retro Online Hub**.

### Cambiado
- Nombre, logotipo (portal hexagonal del hub), favicon, iconos, imágenes Open Graph y paleta
  (brasa y marea del launcher) en lugar de ONSET ONLINE.
- Inicio: «Descargar para Windows» como acción principal (versión, tamaño y fecha reales de la
  última release pública del hub), sección «Todo lo que hace el hub» (lo experimental, marcado) y
  primeros pasos con el hub.
- Descargas: tarjeta del launcher con requisitos, instalación, SHA-256 y verificación en
  PowerShell, antes de las descargas de cada juego.
- Menú completo desde 1280 px (antes se partía «Sobre…» en dos líneas cerca de 1024 px).

### Añadido
- `npm run sync` sincroniza también `SC-Sergio/Retro-Online-Hub-Releases` (`launcher` en
  `releases.json`), con respaldo en caché si la API falla y sin enlazar `.sig` ni `latest.json`.
- Pruebas: descarga del launcher solo desde su repositorio de releases; sincronización del
  launcher y su respaldo.
- `PW_CHANNEL=msedge` para ejecutar Playwright con el Edge del sistema.

## [1.0.0] — 2026-12-03

Primera versión pública de la plataforma (Fase 1).

### Añadido
- Sitio estático con Astro 7, TypeScript y Tailwind CSS 4, publicado en GitHub Pages.
- Páginas: inicio, biblioteca con búsqueda/filtros/orden, página por juego, novedades, centro de descargas, comunidad, sobre Onset, apoyar, legal y privacidad, 404. Español (predeterminado) e inglés.
- Catálogo de cinco proyectos: Zombie Panic Online, Bomberman 64 Online Multiplayer, Biker Mice from Mars Online, Plants vs. Zombies Online y GoldenEye 007 Online.
- Sincronización de GitHub Releases en compilación y cada 6 horas (GitHub Actions), con caché de respaldo, reintentos y manejo de rate limit.
- Centro de descargas con enlaces directos a instaladores oficiales, SHA-256 calculado por GitHub y comando de verificación en PowerShell.
- Identidad visual propia: isotipo, logotipo, arte conceptual SVG procedural por juego, imágenes Open Graph e iconos.
- SEO: metadatos, Open Graph/Twitter, `hreflang`, sitemap, robots.txt y manifiesto web.
- Accesibilidad: navegación por teclado, `prefers-reduced-motion`, contraste AA, etiquetas ARIA; axe-core sin violaciones serias.
- Plantillas de GitHub Issues: error, función, propuesta de juego y comentarios.
- Pruebas: Vitest (unitarias) y Playwright (E2E escritorio/móvil, accesibilidad y capturas en cinco resoluciones).
- Scripts de Windows: `INICIAR-WEB.bat`, `COMPILAR-WEB.bat`, `PROBAR-WEB.bat`.
- Documentación completa en `docs/`.

### Notas
- Descarga de Plants vs. Zombies Online deshabilitada hasta auditar su distribución pública.
- Donaciones y GitHub Discussions/Giscus desactivados hasta su configuración por el propietario.
