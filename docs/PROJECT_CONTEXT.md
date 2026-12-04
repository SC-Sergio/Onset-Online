# Contexto del proyecto

## Qué es

**ONSET ONLINE** es la plataforma pública que reúne los proyectos de **Onset**, desarrollador independiente de Chile: clásicos de videojuegos modernizados con multijugador online, cooperativo y nuevas funciones. El sitio presenta cada proyecto, su estado real, sus novedades y sus descargas oficiales.

- Sitio: https://sc-sergio.github.io/Onset-Online/
- Repositorio: https://github.com/SC-Sergio/Onset-Online (rama `main`)
- Lema: *Los clásicos regresan. Ahora online.* / *The classics are back. Now online.*

## Público

Jugadores que quieren volver a jugar clásicos con amigos por Internet. Muchos no son técnicos: el sitio debe explicar con claridad qué está listo, qué es experimental y qué está solo previsto, y cómo instalar y jugar paso a paso.

## Principios

1. **Honestidad del estado.** Cada función se clasifica como *disponible y verificada*, *experimental* o *prevista*. Nunca se presenta una función como terminada sin evidencia publicada.
2. **Fuentes oficiales.** Versiones, fechas, tamaños y SHA-256 se obtienen de GitHub Releases públicos. No se inventan datos.
3. **Legalidad.** No se distribuyen ROMs, BIOS, juegos comerciales completos, archivos propietarios extraídos ni savestates. Cada jugador usa su propia copia legítima. Proyecto no afiliado a los propietarios de los juegos originales.
4. **Privacidad.** Sin cookies de seguimiento ni analítica. Solo `localStorage` para recordar el idioma. No se publican datos personales del desarrollador.
5. **Seguridad.** Ningún token o secreto en el código, el sitio, los JSON públicos, los registros ni el historial.
6. **Arte conceptual rotulado.** Las ilustraciones son originales y se marcan como "Arte conceptual"; no se presentan como capturas del juego.

## Alcance de la Fase 1

- Sitio completo ES/EN con inicio, biblioteca, páginas por juego, novedades, descargas, comunidad (GitHub Issues), sobre Onset, apoyar (desactivado), legal/privacidad y 404.
- Sincronización automática de releases en compilación y cada 6 horas.
- Pruebas automatizadas y QA visual en cinco resoluciones.
- Publicación con GitHub Actions en GitHub Pages.

Fuera de alcance: cuentas de usuario, backend propio, foros propios, pagos, analítica.

## Decisiones sobre el catálogo (diciembre de 2026)

- **Plants vs. Zombies Online:** descarga deshabilitada. Las versiones publicadas son de prueba y su paquete de distribución pública aún no se ha auditado para enlazarlo desde el sitio. Las notas de sus versiones se muestran sin nombres de archivo.
- **GoldenEye 007 Online:** en desarrollo, sin versión pública, sin repositorio enlazado y sin funciones presentadas como terminadas.
- **Biker Mice from Mars Online:** 2 jugadores verificados; el modo de 4–6 jugadores es un objetivo futuro.
- **Bomberman 64:** la release en borrador (draft) no se muestra.
