# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado del sitio: [SemVer](https://semver.org/lang/es/).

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
