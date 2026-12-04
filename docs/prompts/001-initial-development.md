# Prompt 001 — Desarrollo inicial (Fase 1)

> Especificación original con la que se construyó la Fase 1 de ONSET ONLINE (3 de diciembre de 2026). Se conserva como registro de requisitos. Revisada antes de publicar: no contiene secretos, rutas locales ni datos personales.
>
> Instrucción adicional del propietario en la misma sesión: autorización para publicar el sitio en GitHub Pages al terminar.

---

PROYECTO ONSET ONLINE — FASE 1: DESARROLLO INTEGRAL, DISEÑO PREMIUM Y PUBLICACIÓN WEB
1. Rol y objetivo principal
Actúa como un equipo multidisciplinario senior compuesto por:

* Arquitecto de software.
* Desarrollador frontend senior.
* Diseñador UI/UX especializado en videojuegos.
* Director artístico digital.
* Especialista en animaciones e interfaces interactivas.
* Ingeniero DevOps.
* Ingeniero QA especializado en pruebas automatizadas y visuales.
* Especialista en seguridad, accesibilidad, rendimiento y SEO.

Tu misión es construir desde cero una plataforma web pública llamada ONSET ONLINE, destinada a presentar y distribuir mis proyectos independientes de videojuegos clásicos modificados para incorporar multijugador online, cooperativo, nuevas funcionalidades y mejoras.
Quiero una plataforma completa, atractiva, funcional, moderna y preparada para crecer.
NO quiero una plantilla genérica, una demostración superficial, una página compuesta principalmente por texto ni una interfaz que parezca un proyecto académico básico.
Quiero una web que visualmente pueda competir con plataformas independientes profesionales de videojuegos.
Debes implementar, ejecutar, probar, corregir, documentar y publicar el proyecto. No te limites a explicarme cómo podría desarrollarse.
2. Repositorio oficial y entorno de trabajo
El repositorio público del proyecto ya está creado:
https://github.com/SC-Sergio/Onset-Online
Rama principal:
main
La URL pública esperada es:
https://sc-sergio.github.io/Onset-Online/
Trabajo desde Windows 11 y ya he creado una carpeta local destinada al proyecto.
Antes de comenzar:

1. Identifica el directorio de trabajo actual.
2. Comprueba si ya existe un repositorio Git local.
3. Comprueba el remoto configurado.
4. Si la carpeta está vacía y todavía no es un repositorio, clona el repositorio oficial dentro de ella.
5. Evita crear carpetas Onset-Online duplicadas o anidadas innecesariamente.
6. Conserva el README, el commit inicial y el historial existente.
7. Comprueba la disponibilidad de Git, Node.js, npm, GitHub CLI y las herramientas necesarias.
8. Instala las dependencias que falten mediante mecanismos oficiales y seguros.
9. Comprueba si existe autenticación válida con GitHub.
10. No solicites ni expongas contraseñas, tokens o claves privadas.

No utilices force push ni elimines archivos del usuario que no pertenezcan al proyecto.
Puedes tomar decisiones técnicas de implementación sin consultarme constantemente. Si existe un bloqueo real de autenticación o permisos que requiera intervención humana, documenta el bloqueo y completa todo lo demás que sea posible.
3. Investigación previa obligatoria
Antes de implementar, realiza una investigación breve y enfocada utilizando fuentes oficiales y referencias profesionales.
Consulta:

* https://docs.astro.build/en/guides/deploy/github/
* https://docs.github.com/en/pages
* https://docs.github.com/en/rest/releases
* https://playwright.dev/
* https://web.dev/
* https://www.w3.org/WAI/

Analiza como referencias visuales plataformas como:

* Steam.
* Epic Games Store.
* GOG.
* itch.io.
* Mod DB.
* Nexus Mods.
* PlayStation.
* Xbox Game Pass.
* Sitios oficiales modernos de videojuegos independientes.

Identifica qué elementos hacen que sus interfaces resulten profesionales, atractivas, comprensibles y fáciles de utilizar.
No copies directamente sus diseños, logotipos, código ni identidad visual.
Utiliza la investigación para construir una identidad propia y superior a una plantilla frontend convencional.
La investigación debe traducirse en decisiones concretas de implementación. No dediques la mayor parte de la sesión a generar informes teóricos.
4. Stack tecnológico
Utiliza preferentemente:

* Astro en una versión estable compatible.
* TypeScript.
* Tailwind CSS o un sistema CSS moderno equivalente.
* Componentes reutilizables.
* JavaScript para funcionalidades interactivas.
* React únicamente cuando una interacción justifique su incorporación.
* Lucide Icons o una biblioteca de iconos con licencia adecuada.
* CSS Animations, Web Animations API o una biblioteca ligera de animaciones.
* Vitest o un framework equivalente para pruebas unitarias.
* Playwright para pruebas E2E y visuales.
* GitHub Actions.
* GitHub Pages.
* GitHub REST API.

Utiliza versiones estables y compatibles verificadas mediante documentación oficial.
El sitio debe funcionar como una aplicación web estática y no depender de un backend de pago, una base de datos privada ni un servidor que deba permanecer encendido en mi computador.
Configura correctamente Astro para GitHub Pages:

* site: https://sc-sergio.github.io
* base: /Onset-Online
* Generación estática.
* Rutas internas compatibles con el subdirectorio de despliegue.
* Recursos, imágenes, iconos y fuentes compatibles con dicha ruta.
* Página 404 personalizada.
* Sitemap.
* Metadatos SEO.
* HTTPS.

Evita dependencias innecesarias, sobreingeniería y servicios con costos recurrentes.
5. Identidad visual de Onset Online
Quiero construir una marca propia alrededor del nombre ONSET ONLINE.
Concepto:
Los clásicos regresan. Ahora online.
La identidad debe transmitir:

* Nostalgia.
* Tecnología.
* Multijugador.
* Modernización.
* Comunidad.
* Pasión por los videojuegos clásicos.
* Calidad profesional.
* Confianza.

Dirección artística:

* Interfaz oscura premium.
* Fondo negro azulado o grafito.
* Acentos en cian eléctrico, azul y violeta.
* Colores secundarios personalizados por juego.
* Degradados sutiles.
* Iluminación ambiental controlada.
* Bordes modernos.
* Profundidad visual.
* Tipografías gaming para titulares y tipografías altamente legibles para el contenido.
* Composición cinematográfica.
* Tarjetas de gran calidad visual.
* Espacios correctamente distribuidos.

Evita:

* Exceso de texto.
* Exceso de neón.
* Estética infantil genérica.
* Emojis utilizados como iconos principales.
* Sombras desproporcionadas.
* Animaciones molestas.
* Interfaces saturadas.
* Tarjetas repetitivas sin personalidad.
* Diseños que parezcan generados automáticamente.
* Botones que no funcionan.

Crea un logotipo original para Onset Online mediante SVG u otros recursos gráficos propios.
También crea:

* Favicon.
* Logotipo horizontal.
* Isotipo.
* Imagen para compartir en redes sociales.
* Identidad visual reutilizable.
* Sistema de colores y tipografías.

No utilices logotipos de terceros como identidad principal de la plataforma.
6. Experiencia visual y animaciones
El sitio debe sentirse vivo desde el primer momento.
Implementa, cuando aporten valor:

* Aparición progresiva de elementos.
* Transiciones suaves entre estados.
* Efectos hover profesionales.
* Animaciones de desplazamiento.
* Fondos ambientales discretos.
* Tarjetas con profundidad.
* Cambios suaves de imágenes.
* Carrusel cinematográfico de juegos destacados.
* Microinteracciones en botones.
* Animaciones en filtros y buscadores.
* Transiciones en menús.
* Efectos visuales personalizados por videojuego.
* Indicadores de carga elegantes.
* Galerías con ampliación de imágenes.

No sacrifiques rendimiento ni accesibilidad.
Respeta prefers-reduced-motion y garantiza una navegación cómoda mediante teclado, mouse y pantallas táctiles.
Si tienes capacidades de generación gráfica disponibles, utilízalas para crear recursos originales coherentes con la plataforma.
Si no tienes dichas capacidades, crea recursos propios mediante SVG, CSS, Canvas u otras herramientas apropiadas. No inventes que generaste imágenes que realmente no existen.
7. Estructura completa de la plataforma
Implementa las siguientes secciones y páginas.
7.1 Página principal
Debe incluir:

* Barra de navegación profesional.
* Logotipo Onset Online.
* Selector de idioma.
* Hero cinematográfico.
* Juegos destacados.
* Biblioteca de proyectos.
* Últimas actualizaciones.
* Explicación visual de cómo comenzar a jugar.
* Próximos proyectos.
* Acceso a la comunidad.
* Información sobre el desarrollador.
* Footer completo.

El Hero debe transmitir inmediatamente que se trata de una plataforma de videojuegos clásicos modernizados para jugar online.
Texto sugerido:
Los clásicos regresan. Ahora online.
Subtítulo:
Redescubre tus videojuegos favoritos, comparte nuevas aventuras con tus amigos y disfruta experiencias multijugador que antes no eran posibles.
Botones principales:

* Explorar juegos.
* Ver novedades.

No conviertas el Hero en una sección excesivamente textual.
7.2 Biblioteca de videojuegos
Construye una biblioteca visual con:

* Portadas o ilustraciones propias/autorizadas.
* Nombre del videojuego.
* Plataforma original.
* Género.
* Número de jugadores actualmente verificado.
* Estado del proyecto.
* Última versión pública, si existe.
* Fecha de actualización verificada.
* Botón de información.
* Botón de descarga cuando corresponda.

Estados posibles:

* Disponible.
* Acceso anticipado.
* Beta.
* Preview.
* En desarrollo.
* Próximamente.

Implementa filtros por:

* Plataforma.
* Género.
* Estado.
* Cooperativo.
* Competitivo.
* Cantidad de jugadores.
* Actualizados recientemente.

Agrega un buscador funcional, ordenamiento y estados vacíos bien diseñados.
7.3 Página individual de cada videojuego
Cada proyecto debe disponer de su propia página.
Incluye:

* Banner temático.
* Nombre del proyecto.
* Descripción.
* Estado actual.
* Versión pública.
* Número de jugadores.
* Características verificadas.
* Funcionalidades previstas claramente diferenciadas.
* Capturas reales del proyecto cuando estén disponibles.
* Galería.
* Tráiler cuando exista.
* Requisitos de sistema.
* Instrucciones de instalación.
* Instrucciones para crear una partida.
* Instrucciones para unirse a una partida.
* Información sobre el sistema de actualización automática.
* Changelog.
* Preguntas frecuentes.
* Problemas conocidos que sean apropiados para comunicar públicamente.
* Botón de descarga.
* Botón para reportar errores.
* Enlace al repositorio público de distribución, cuando corresponda.

Las páginas individuales deben compartir la identidad de Onset Online, pero cada juego debe tener su propia personalidad visual.
No presentes capturas conceptuales como si fueran capturas reales del juego modificado.
7.4 Centro de actualizaciones
Crea una página dedicada a novedades y versiones.
Debe mostrar:

* Juego actualizado.
* Número de versión.
* Fecha.
* Canal de publicación.
* Descripción de cambios.
* Correcciones.
* Nuevas funcionalidades.
* Enlace a las notas de lanzamiento oficiales.
* Descarga cuando corresponda.

Permite filtrar las actualizaciones por juego y canal.
Diferencia correctamente entre versiones estables, betas, previews y prereleases.
7.5 Centro de descargas
Construye una página dedicada a facilitar las descargas.
El visitante debe poder identificar rápidamente:

* Qué videojuego desea descargar.
* Qué versión está disponible.
* Si es estable o experimental.
* Qué sistema operativo es compatible.
* Tamaño del archivo, si se conoce.
* Requisitos previos.
* Instrucciones de instalación.
* Enlace oficial de descarga.
* Hash de verificación, cuando esté publicado y confirmado.

No obligues al visitante a navegar manualmente por múltiples repositorios de GitHub para encontrar un instalador.
Los botones de descarga deben conducir únicamente a recursos públicos reales, auditados y autorizados.
No inicies descargas automáticamente.
7.6 Comunidad
Crea una sección para:

* Reportar errores.
* Solicitar nuevas funcionalidades.
* Proponer videojuegos.
* Consultar preguntas frecuentes.
* Compartir feedback.
* Acceder a discusiones públicas.

Evalúa GitHub Discussions y GitHub Issues como soluciones gratuitas.
Si resulta viable, puedes preparar una integración con Giscus para comentarios asociados a GitHub Discussions.
No inventes comunidades, usuarios, comentarios, redes sociales ni estadísticas.
Si una integración requiere configuración adicional, ofrece una alternativa funcional mediante enlaces directos y documenta el requisito pendiente.
No implementes formularios que aparenten enviar información cuando en realidad no funcionan.
7.7 Sobre Onset Online
Crea una sección que explique:

* Qué es Onset Online.
* Por qué existe.
* Su propósito de modernizar experiencias multijugador clásicas.
* Su carácter independiente.
* La importancia del feedback de la comunidad.
* La filosofía del proyecto.
* El proceso general de desarrollo y pruebas.

Presenta al desarrollador como Onset, alias de un desarrollador independiente de Chile, especializado en tecnología y videojuegos.
No publiques mi nombre completo, domicilio, información privada, correo personal ni datos sensibles sin autorización explícita.
7.8 Apoyar el desarrollo
Diseña una sección atractiva preparada para recibir donaciones voluntarias en el futuro.
Debe explicar que apoyar el desarrollo es completamente opcional y no desbloquea videojuegos comerciales ni ventajas exclusivas relacionadas con contenido ajeno.
No inventes enlaces de Patreon, PayPal, Ko-fi ni datos bancarios.
No publiques métodos de pago hasta que yo proporcione y autorice los datos correspondientes.
Utiliza una configuración centralizada que permita activar estas opciones posteriormente.
La plataforma debe permanecer orientada a proyectos independientes no comerciales y respetar las políticas de GitHub Pages.
8. Videojuegos iniciales del catálogo
Incorpora los siguientes proyectos.
Proyecto 1: Plants vs. Zombies Online
Juego original: Plants vs. Zombies GOTY.
Plataforma original: PC.
Objetivos del proyecto:

* Cooperativo online.
* Entre 2 y 4 jugadores.
* Campaña cooperativa.
* Escenarios adicionales.
* Nuevas funcionalidades.
* Mejoras visuales y de jugabilidad.

Debe tener una estética asociada a jardines, naturaleza y defensa contra zombis, utilizando recursos gráficos propios o autorizados.
No presentes todas las funcionalidades previstas como terminadas.
Si todavía no existe una distribución pública autorizada, muestra información del proyecto y su estado, sin habilitar descargas.
Proyecto 2: Zombie Panic Online
Juego original: Zombies Ate My Neighbors.
Plataforma original: Super Nintendo.
Objetivos y características por verificar:

* Cooperativo online.
* Ampliación del número de jugadores.
* Pantalla individual.
* Mejoras de interfaz.
* Creación y unión a partidas.
* Sistema de actualización automática.

Repositorio público de distribución conocido:
https://github.com/SC-Sergio/Zombie-Panic-Online-Updates
Comprueba su existencia, releases, manifiestos, archivos y estado actual antes de integrar cualquier descarga.
Identidad visual:

* Terror retro.
* Supervivencia.
* Verde tóxico.
* Ambiente nocturno.
* Estética arcade de los años noventa.

Proyecto 3: Biker Mice from Mars Online
Juego original: Biker Mice from Mars.
Plataforma original: Super Nintendo.
Objetivos:

* Carreras multijugador online.
* Ampliación del número de jugadores.
* Pantallas individuales.
* Mejoras de resolución.
* Selección independiente.
* Mejoras de jugabilidad y estabilidad.
* Objetivo futuro de hasta seis jugadores.

Identidad visual:

* Carreras futuristas.
* Motocicletas.
* Fuego.
* Neón industrial.
* Sensación de velocidad.

No anuncies seis jugadores como funcionalidad disponible hasta disponer de evidencia.
Proyecto 4: Bomberman 64 Online Multiplayer
Juego original: Bomberman 64.
Plataforma original: Nintendo 64.
Objetivos y características por verificar:

* Multijugador online de 2 a 4 jugadores.
* Nuevos mapas.
* Mejoras en modos de batalla.
* Nuevos niveles de dificultad.
* Inteligencia artificial mejorada.
* Mejoras visuales.
* Launcher.
* Actualización automática.

Repositorio público de distribución conocido:
https://github.com/SC-Sergio/BombermanN64-Online-Releases
Comprueba las releases actuales, su canal de distribución y los manifiestos publicados.
Identidad visual:

* Explosiones estilizadas.
* Arenas competitivas.
* Colores cálidos.
* Energía arcade.
* Estética 3D retro modernizada.

Proyecto 5: GoldenEye 007 Online
Juego original: GoldenEye 007.
Plataforma original: Nintendo 64.
Objetivos:

* Multijugador online.
* Entre 2 y 4 jugadores.
* Pantalla individual para cada jugador.
* Interfaz moderna de conexión.
* Creación y unión a salas.
* Mejoras de resolución y experiencia de usuario.

Inicialmente debe aparecer como proyecto en desarrollo o próximamente, salvo que exista evidencia pública posterior que permita establecer otro estado.
Identidad visual:

* Espionaje.
* Interfaces tácticas.
* Misterio.
* Estética cinematográfica.
* Equipamiento tecnológico.

No inventes repositorios, versiones, fechas de lanzamiento ni funcionalidades terminadas.
9. Integración automática con GitHub Releases
Esta funcionalidad es fundamental.
La página debe poder obtener información actualizada de los repositorios públicos de distribución sin que yo tenga que modificar manualmente todas las páginas al publicar una nueva versión.
Implementa un catálogo centralizado de videojuegos, por ejemplo:

* src/data/games.ts
* src/data/games.json
* src/lib/releases.ts

O una estructura equivalente correctamente organizada.
Cada videojuego debe poder configurarse mediante:

* ID.
* Slug.
* Nombre.
* Nombre del juego original.
* Descripción.
* Plataforma.
* Género.
* Jugadores verificados.
* Jugadores previstos.
* Estado.
* Recursos visuales.
* Repositorio público de releases.
* Canal de actualización.
* Compatibilidad.
* Requisitos.
* Enlaces públicos.
* Preguntas frecuentes.
* Información adicional.

Investiga las APIs y manifiestos que ya utilizan los repositorios públicos.
Prioriza información real y comprobable.
Implementa:

* Obtención de releases.
* Obtención de versiones.
* Fecha de publicación.
* Notas de lanzamiento.
* Archivos disponibles.
* Tamaño de los archivos.
* Estadísticas de descarga disponibles.
* Manejo de errores.
* Caché.
* Última sincronización.
* Fallback de datos.
* Control de rate limits.
* Diferenciación entre canales estables y experimentales.

Utiliza preferentemente una sincronización durante la compilación y mediante GitHub Actions, con un catálogo estático actualizado.
El sitio debe seguir funcionando si GitHub API está temporalmente indisponible.
Configura una sincronización periódica razonable y una ejecución manual.
Cuando un proyecto publique una nueva release, la plataforma deberá reflejarla después de la siguiente sincronización exitosa.
No publiques tokens de GitHub en código frontend, archivos JavaScript, JSON públicos, historial Git ni registros de ejecución.
Si se muestran estadísticas, identifica claramente qué representan. Los conteos de descargas de GitHub no equivalen a usuarios únicos ni jugadores activos.
10. Seguridad, privacidad y propiedad intelectual
Este punto es obligatorio.
Onset Online será un proyecto independiente, no afiliado oficialmente con los propietarios de los videojuegos originales.
Implementa avisos adecuados sobre:

* Marcas registradas.
* Propiedad intelectual.
* Uso de modificaciones.
* Licencias de terceros.
* Privacidad.
* Distribución de archivos.

No incluyas ni distribuyas:

* ROM comerciales.
* Juegos comerciales completos no autorizados.
* Archivos propietarios extraídos sin autorización.
* BIOS comerciales.
* Claves privadas.
* Tokens.
* Credenciales.
* Datos personales.
* Archivos internos de otros proyectos.
* Savestates o material cuya distribución no esté autorizada.

Utiliza parches, launchers, código propio y recursos cuya distribución esté permitida.
Cuando sea necesario, explica que el usuario debe disponer de una copia legítima y compatible del videojuego original.
Antes de habilitar descargas existentes, comprueba razonablemente que los archivos y su contenido son apropiados para distribución pública.
Si no puedes verificar su procedencia o contenido, deja temporalmente deshabilitada esa descarga y documenta el motivo.
Utiliza imágenes propias, autorizadas o con licencias compatibles. No descargues portadas comerciales indiscriminadamente para redistribuirlas.
Registra las fuentes y licencias de recursos visuales y dependencias.
No afirmes que una modificación es legal únicamente por ser gratuita o independiente.
No publiques información privada procedente de repositorios de desarrollo, aunque tengas acceso a ellos.
No modifiques otros repositorios, launchers, manifiestos ni releases desde esta tarea.
La plataforma es un catálogo centralizado; no debe alterar la infraestructura de actualización de los juegos.
11. Internacionalización
Implementa inicialmente:

* Español como idioma predeterminado.
* Inglés como idioma alternativo.

Agrega un selector de idioma visible y elegante.
Traduce:

* Navegación.
* Botones.
* Descripciones.
* Estados.
* Instrucciones.
* Preguntas frecuentes.
* Avisos.
* Información general.
* Mensajes de error.

Conserva la elección del idioma cuando sea posible.
No traduzcas los nombres propios de videojuegos ni las versiones.
La arquitectura debe permitir incorporar nuevos idiomas fácilmente en el futuro.
12. Diseño responsive
La web debe verse correctamente en:

* Escritorio Full HD: 1920 × 1080.
* Escritorio: 1366 × 768.
* Portátiles.
* Tablets.
* Teléfonos Android.
* iPhone.
* Pantallas pequeñas desde aproximadamente 360 píxeles de ancho.

Presta atención a:

* Menú móvil.
* Tarjetas.
* Imágenes.
* Tipografía.
* Carruseles.
* Botones.
* Galerías.
* Tablas.
* Navegación.
* Filtros.
* Espaciados.
* Legibilidad.
* Zonas táctiles.

No aceptes scroll horizontal accidental, elementos cortados, textos superpuestos ni botones inaccesibles.
El diseño móvil debe ser una experiencia cuidada, no solamente una versión comprimida del escritorio.
13. SEO, rendimiento y accesibilidad
Implementa:

* Títulos y descripciones por página.
* Open Graph.
* Metadatos para redes sociales.
* Sitemap.
* robots.txt.
* URLs descriptivas.
* Canonical URLs correctas.
* HTML semántico.
* Textos alternativos.
* Jerarquía de encabezados.
* Navegación mediante teclado.
* Indicadores de foco.
* Contraste adecuado.
* Reducción de movimiento.
* Optimización de imágenes.
* Lazy loading cuando corresponda.
* Fuentes optimizadas.
* Reducción de JavaScript innecesario.

Utiliza WebP o AVIF cuando resulte apropiado.
Apunta a los siguientes objetivos orientativos de Lighthouse:

* Performance: 90 o superior.
* Accessibility: 95 o superior.
* Best Practices: 95 o superior.
* SEO: 95 o superior.

Son metas de calidad, no valores que debas inventar.
Ejecuta mediciones reales cuando las herramientas estén disponibles y comunica los resultados obtenidos y cualquier limitación.
14. Pruebas automatizadas y QA visual
No consideres terminada la web únicamente porque compila.
Debes realizar pruebas reales.
Pruebas funcionales
Verifica como mínimo:

* Carga de la página principal.
* Navegación entre páginas.
* Buscador.
* Filtros.
* Selector de idioma.
* Menú móvil.
* Páginas individuales de videojuegos.
* Centro de actualizaciones.
* Centro de descargas.
* Enlaces externos.
* Botones.
* Galerías.
* Carruseles.
* Página 404.
* Persistencia de preferencias.
* Fallos simulados de GitHub API.
* Catálogo sin releases disponibles.
* Releases con archivos faltantes.
* Rutas y recursos bajo /Onset-Online/.
* Ausencia de errores JavaScript inesperados.
* Accesibilidad básica.

Pruebas visuales
Utiliza Playwright para capturar y revisar el sitio en un navegador real.
Resoluciones mínimas:

* 1920 × 1080.
* 1366 × 768.
* 768 × 1024.
* 390 × 844.
* 360 × 800.

Captura:

* Página principal.
* Biblioteca.
* Una página individual por juego.
* Centro de actualizaciones.
* Centro de descargas.
* Comunidad.
* Menú móvil.
* Estados interactivos importantes.

Guarda evidencia en:
docs/qa/screenshots/
O en artefactos de GitHub Actions si resulta más conveniente.
Inspecciona visualmente las capturas si tienes herramientas de visión disponibles.
No te limites a generarlas y afirmar que están bien sin examinarlas.
Corrige todos los problemas visuales y funcionales relevantes encontrados.
Realiza al menos dos ciclos de revisión visual y mejora, priorizando calidad real por encima de cantidad de cambios.
15. Publicación automática en GitHub Pages
Configura un workflow de GitHub Actions en:
.github/workflows/
El pipeline deberá:

1. Descargar el repositorio.
2. Instalar Node.js.
3. Instalar dependencias mediante el lockfile.
4. Sincronizar los datos públicos de releases.
5. Validar el código.
6. Ejecutar las pruebas apropiadas.
7. Compilar el sitio.
8. Preparar los artefactos de publicación.
9. Desplegar en GitHub Pages.
10. Informar del resultado.

Utiliza las acciones oficiales o mecanismos recomendados por Astro y GitHub.
Configura permisos mínimos necesarios.
Permite:

* Despliegue al actualizar main.
* Ejecución manual.
* Sincronización periódica de las releases.

Si GitHub CLI está autenticado y los permisos lo permiten, configura GitHub Pages para utilizar GitHub Actions y publica el sitio.
Si no puedes habilitar Pages automáticamente, deja todo preparado y especifica exactamente qué configuración manual debo realizar.
URL final prevista:
https://sc-sergio.github.io/Onset-Online/
Después del despliegue, comprueba mediante solicitudes HTTP y navegador:

* Que la URL pública responde correctamente.
* Que no existen errores 404 en recursos.
* Que las rutas internas funcionan.
* Que el contenido se visualiza correctamente.
* Que la navegación móvil funciona.
* Que los enlaces de descarga autorizados son correctos.
* Que el sitio puede visitarse sin iniciar sesión en GitHub.

No declares que la página está publicada hasta verificarlo.
16. Facilidad de mantenimiento local
Quiero poder abrir y revisar fácilmente la plataforma desde mi PC.
Crea scripts de Windows apropiados, por ejemplo:

* INICIAR-WEB.bat
* COMPILAR-WEB.bat
* PROBAR-WEB.bat

El script de inicio debe detectar errores comunes y mostrar instrucciones comprensibles.
Debe iniciar el servidor de desarrollo local y, cuando sea posible, abrir automáticamente el navegador en la URL correcta.
No requiere un instalador EXE ni Electron: esta es una plataforma web, no una aplicación de escritorio.
Documenta también los comandos npm equivalentes.
Quiero que sea muy fácil agregar un nuevo videojuego en el futuro mediante una configuración centralizada, sin tener que reconstruir manualmente toda la plataforma.
17. Continuidad del proyecto y documentación obligatoria
El repositorio oficial debe contener toda la información necesaria para continuar el desarrollo desde otro chat, otro agente o una sesión diferente.
Incluye:

* README.md
* CLAUDE.md
* AGENTS.md
* CHANGELOG.md
* docs/PROJECT_CONTEXT.md
* docs/ARCHITECTURE.md
* docs/DESIGN_SYSTEM.md
* docs/GAMES_CATALOG.md
* docs/ROADMAP.md
* docs/DEPLOYMENT.md
* docs/QA_REPORT.md
* docs/ASSET_LICENSES.md
* docs/SECURITY.md
* docs/HANDOFF.md
* docs/prompts/001-initial-development.md

Puedes adaptar la estructura para evitar documentación redundante.
Guarda este prompt como parte de la documentación de continuidad, excluyendo cualquier información que no deba publicarse.
CLAUDE.md y AGENTS.md deben explicar:

* Propósito del proyecto.
* Arquitectura.
* Convenciones.
* Comandos.
* Reglas de desarrollo.
* Reglas de publicación.
* Restricciones de seguridad.
* Integración con GitHub Releases.
* Pruebas obligatorias.
* Cómo agregar videojuegos.
* Cómo continuar el trabajo.

IMPORTANTE:
Este repositorio es público.
La documentación, evidencias, prompts y archivos deben contener únicamente información apropiada para publicación pública.
No incluyas secretos, rutas locales privadas innecesarias, detalles internos de mis otros repositorios ni información personal.
18. Plan de ejecución autónoma
Completa las siguientes etapas dentro de esta misma tarea, siempre que el entorno y los permisos lo permitan.
Etapa A — Preparación

* Inspección local y remota.
* Investigación.
* Instalación de herramientas.
* Configuración inicial.
* Definición de arquitectura.

Etapa B — Identidad visual

* Logotipo.
* Diseño gráfico.
* Paleta.
* Tipografía.
* Componentes.
* Recursos visuales.
* Animaciones.

Etapa C — Desarrollo integral

* Página principal.
* Catálogo.
* Páginas individuales.
* Descargas.
* Actualizaciones.
* Comunidad.
* Información general.
* Internacionalización.
* Diseño responsive.

Etapa D — Integraciones

* GitHub Releases.
* Datos estáticos.
* Sincronización.
* Caché.
* Manejo de errores.
* Estadísticas verificables.

Etapa E — QA

* Pruebas unitarias.
* Pruebas E2E.
* Pruebas de accesibilidad.
* Pruebas visuales.
* Corrección de problemas.
* Optimización.

Etapa F — Publicación

* GitHub Actions.
* GitHub Pages.
* Despliegue.
* Verificación pública.
* Corrección de problemas de producción.

Etapa G — Cierre

* Documentación.
* Evidencias.
* Sincronización con GitHub.
* Informe final.
* Roadmap de mejoras futuras.

No detengas el trabajo después de presentar el plan inicial.
No me solicites aprobación para cada componente, archivo o decisión rutinaria de diseño.
Utiliza las herramientas disponibles y trabaja de manera eficiente.
Prioriza completar una versión estable, coherente y realmente utilizable sobre implementar funcionalidades experimentales innecesarias.
19. Criterios de aceptación
La primera versión puede considerarse terminada cuando:

* La plataforma dispone de identidad visual propia.
* El diseño es profesional y coherente.
* Los cinco videojuegos aparecen correctamente.
* Cada juego tiene su página individual.
* Los estados y funcionalidades no contienen afirmaciones inventadas.
* Las descargas habilitadas son reales y apropiadas para distribución.
* La integración de releases funciona.
* La navegación funciona.
* El buscador y los filtros funcionan.
* El selector de idiomas funciona.
* La web es responsive.
* Las animaciones funcionan correctamente.
* No existen errores críticos de consola.
* La compilación termina correctamente.
* Las pruebas esenciales pasan.
* Se ha realizado una revisión visual.
* El despliegue está configurado.
* La publicación pública se ha verificado o existe un bloqueo claramente documentado.
* El repositorio contiene código, documentación y evidencias.
* El historial Git se ha preservado.
* No se han publicado secretos ni archivos comerciales no autorizados.
* El proyecto puede retomarse desde otra sesión sin depender de este chat.

Si algún requisito no puede completarse, indica claramente si se encuentra pendiente, bloqueado o parcialmente implementado.
No falsifiques pruebas, capturas, resultados, estadísticas ni estados de publicación.
20. Informe final obligatorio
Al terminar, presenta un informe comprensible que incluya:
Estado general
Indica uno de los siguientes:

* PUBLICADO Y VERIFICADO.
* LISTO PARA PUBLICAR.
* PARCIALMENTE COMPLETO.
* BLOQUEADO.

Enlaces

* URL pública real.
* Repositorio.
* GitHub Actions.
* Documentación principal.
* Evidencias visuales.

Resumen

* Qué implementaste.
* Qué tecnologías utilizaste.
* Qué videojuegos incorporaste.
* Qué integraciones funcionan.
* Qué problemas encontraste.
* Qué corregiste.

Resultados QA

* Compilación.
* Pruebas unitarias.
* Pruebas E2E.
* Accesibilidad.
* Resoluciones verificadas.
* Rendimiento.
* Errores pendientes.

Estado de GitHub

* Rama.
* Último commit.
* SHA.
* Estado del remoto.
* Estado del despliegue.

Instrucciones para mí
Explícame en palabras sencillas:

1. Cómo visitar la página pública.
2. Cómo abrir la web localmente en mi PC.
3. Cómo actualizarla.
4. Cómo agregar nuevos videojuegos.
5. Cómo publicar futuras mejoras.
6. Cómo activar las donaciones cuando entregue los datos correspondientes.

Evidencia y continuidad
Actualiza el repositorio:
https://github.com/SC-Sergio/Onset-Online
Incluye todos los avances verificados, código, configuración, pruebas, documentación, recursos propios, evidencias y contexto de continuidad.
No utilices force push.
No declares completada una publicación que no se haya verificado.
INSTRUCCIÓN FINAL
Comienza inmediatamente inspeccionando la carpeta local y el repositorio.
Tu objetivo no es entregarme solamente código fuente, una maqueta o instrucciones: quiero una plataforma web completa, visualmente atractiva, funcional, optimizada, probada y publicada cuando los permisos lo permitan.
Quiero sentir que estoy entrando a una verdadera plataforma de videojuegos independiente con personalidad propia.
Toma decisiones profesionales de diseño y sorpréndeme con la calidad visual, manteniendo una experiencia intuitiva, elegante y fácil de utilizar.
Desarrolla la mejor primera versión posible de ONSET ONLINE.
