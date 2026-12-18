/**
 * CATÁLOGO CENTRAL DE Retro Online Hub
 * --------------------------------
 * Para agregar un videojuego nuevo basta con añadir un objeto a `games`
 * (ver docs/GAMES_CATALOG.md). Las páginas, filtros, descargas y novedades
 * se generan automáticamente a partir de aquí y de `src/data/releases.json`.
 *
 * Reglas de contenido:
 *  - `features.verified` solo contiene funciones comprobadas en releases públicas.
 *  - `features.planned` contiene objetivos/pruebas; nunca se presentan como terminados.
 *  - `players.verified` = jugadores comprobados; `players.planned` = objetivo futuro.
 *  - `distribution.enabled` habilita botones de descarga SOLO tras auditar el repositorio público.
 *
 * Este archivo debe usar sintaxis TypeScript "borrable" (sin enums) porque también lo
 * importa Node directamente en scripts/sync-releases.ts.
 */

export type Locale = 'es' | 'en';
export type L10n = Record<Locale, string>;

export type GameStatus = 'available' | 'early-access' | 'beta' | 'preview' | 'in-development' | 'coming-soon';
export type PlatformKey = 'pc' | 'snes' | 'n64';
export type GenreKey = 'tower-defense' | 'strategy' | 'action' | 'run-and-gun' | 'racing' | 'combat-racing' | 'party' | 'battle' | 'shooter';

export interface PlayerRange {
  min: number;
  max: number;
}

export interface FaqItem {
  q: L10n;
  a: L10n;
}

export interface GameArt {
  /** Ilustración principal (public/art). Arte conceptual original de Retro Online Hub. */
  key: string;
  /** Emblema del proyecto (public/art). */
  emblem: string;
  /** Piezas adicionales de arte conceptual para la galería (public/art). */
  gallery: { file: string; alt: L10n }[];
  /** Capturas reales del juego modificado (vacío hasta disponer de capturas autorizadas). */
  screenshots: { file: string; alt: L10n }[];
  /** URL de tráiler (YouTube/sitio público) cuando exista. */
  trailer: string | null;
}

export interface GameTheme {
  accent: string;
  accent2: string;
  glow: string;
  surface: string;
}

export interface Distribution {
  /** Repositorio público de distribución (owner/name) o null. */
  repo: string | null;
  /** Habilita enlaces de descarga. Solo true tras auditar el repositorio. */
  enabled: boolean;
  disabledReason?: L10n;
  /** Expresión regular del instalador principal. */
  installerPattern?: string;
  /** Archivos que nunca se enlazan desde la plataforma. */
  excludeAssetPattern?: string;
  os: string[];
  /** Dónde reportar errores. */
  issuesUrl: string;
  /** Muestra el enlace al repositorio de distribución. */
  showRepoLink: boolean;
}

export interface Game {
  id: string;
  slug: string;
  name: string;
  /** Nombre del lanzador, si difiere. */
  launcherName?: string;
  original: { title: string; platform: PlatformKey; year: number };
  genres: GenreKey[];
  coop: boolean;
  competitive: boolean;
  players: {
    verified: PlayerRange | null;
    planned: PlayerRange | null;
    note?: L10n;
  };
  status: GameStatus;
  statusNote: L10n;
  featured: boolean;
  order: number;
  theme: GameTheme;
  art: GameArt;
  tagline: L10n;
  description: L10n;
  features: { verified: L10n[]; experimental: L10n[]; planned: L10n[] };
  requirements: L10n[];
  install: L10n[];
  host: L10n[];
  join: L10n[];
  updater: L10n;
  faq: FaqItem[];
  knownIssues: L10n[];
  ownCopy: L10n;
  distribution: Distribution;
}

const ISSUES_ONSET = 'https://github.com/SC-Sergio/Onset-Online/issues/new/choose';

export const games: Game[] = [
  // ───────────────────────────────────────────── ZOMBIE PANIC ONLINE
  {
    id: 'zombie-panic',
    slug: 'zombie-panic-online',
    name: 'Zombie Panic Online',
    original: { title: 'Zombies Ate My Neighbors', platform: 'snes', year: 1993 },
    genres: ['action', 'run-and-gun'],
    coop: true,
    competitive: false,
    players: {
      verified: { min: 1, max: 4 },
      planned: { min: 1, max: 4 },
      note: {
        es: 'Cooperativo online de 1 a 4 jugadores, cada uno con su propio HUD.',
        en: 'Online co-op for 1 to 4 players, each with their own HUD.',
      },
    },
    status: 'early-access',
    statusNote: {
      es: 'Versiones candidatas (RC) jugables. Campaña completa jugada por tres personas.',
      en: 'Playable release candidates (RC). Full campaign completed by a three-player group.',
    },
    featured: true,
    order: 1,
    theme: { accent: '#a3ff3c', accent2: '#9b6bff', glow: 'rgba(163,255,60,.35)', surface: '#0d0b18' },
    art: {
      key: 'zombie-panic-key.svg',
      emblem: 'zombie-panic-emblem.svg',
      gallery: [
        { file: 'zombie-panic-key.svg', alt: { es: 'Arte conceptual: barrio suburbano bajo una luna verde tóxica', en: 'Concept art: suburban street under a toxic green moon' } },
        { file: 'zombie-panic-scene.svg', alt: { es: 'Arte conceptual: cuatro linternas atravesando la niebla nocturna', en: 'Concept art: four flashlights cutting through night fog' } },
        { file: 'zombie-panic-emblem.svg', alt: { es: 'Emblema del proyecto Zombie Panic Online', en: 'Zombie Panic Online project emblem' } },
      ],
      screenshots: [],
      trailer: null,
    },
    tagline: {
      es: 'Salva a los vecinos. Ahora con hasta cuatro amigos online.',
      en: 'Save the neighbors. Now with up to four friends online.',
    },
    description: {
      es: 'Una modernización cooperativa del clásico de terror arcade de Super Nintendo. Cada jugador se une desde su PC con su propia pantalla, HUD con nombre, mapa del nivel y sonido posicional, mientras la partida se guarda y se reanuda desde el lanzador.',
      en: 'A cooperative modernization of the Super Nintendo arcade horror classic. Every player joins from their own PC with their own screen, named HUD, level map and positional audio, and the campaign can be saved and resumed from the launcher.',
    },
    features: {
      verified: [
        { es: 'Cooperativo online de 1 a 4 jugadores con salas de código de 7 cifras', en: 'Online co-op for 1–4 players with 7-digit room codes' },
        { es: 'HUD de cuatro jugadores con nombres: vida, vidas, arma, munición, objeto, llaves y puntuación', en: 'Four-player HUD with names: health, lives, weapon, ammo, item, keys and score' },
        { es: 'Guardar y continuar campaña: guardado manual del anfitrión y automático por nivel y cada 10 minutos', en: 'Save and continue campaigns: host saves plus autosave per level and every 10 minutes' },
        { es: 'Campo de juego panorámico (opción de sala)', en: 'Widescreen playfield (room option)' },
        { es: 'Armas compartidas opcionales para todo el equipo', en: 'Optional shared weapons for the whole team' },
        { es: 'Mapa del nivel individual y sonido según la distancia de cada jugador', en: 'Per-player level map and distance-based audio' },
        { es: 'Teclado y mandos Xbox, PlayStation y Switch con remapeo y prueba en vivo', en: 'Keyboard plus Xbox, PlayStation and Switch controllers with remapping and live test' },
        { es: 'Lanzador con actualizaciones firmadas (Ed25519) y verificación SHA-256', en: 'Launcher with signed updates (Ed25519) and SHA-256 verification' },
      ],
      experimental: [
        { es: 'Exploración libre (beta): cada jugador con su propia cámara en zonas distintas del mapa', en: 'Free exploration (beta): each player with their own camera in different areas of the map' },
      ],
      planned: [
        { es: 'Verificar todos los jefes posteriores al nivel 8 con cuatro jugadores', en: 'Verify every boss after level 8 with four players' },
        { es: 'Versión 1.0 estable tras cerrar las versiones candidatas', en: 'Stable 1.0 once the release candidates are closed' },
      ],
    },
    requirements: [
      { es: 'Windows con conexión a Internet (instalador .exe, no requiere administrador)', en: 'Windows with an Internet connection (.exe installer, no admin rights required)' },
      { es: 'Tu propia copia legítima del cartucho original (SNES, región USA); el lanzador la verifica por SHA-256', en: 'Your own legitimate copy of the original cartridge (SNES, USA region); the launcher verifies it by SHA-256' },
      { es: 'Teclado o mando compatible', en: 'Keyboard or supported controller' },
    ],
    install: [
      { es: 'Descarga el último instalador ZombiePanicOnline-…-Setup.exe desde el Centro de descargas.', en: 'Download the latest ZombiePanicOnline-…-Setup.exe from the Download center.' },
      { es: 'Opcional: verifica el SHA-256 con PowerShell (Get-FileHash) y compáralo con el publicado.', en: 'Optional: verify the SHA-256 in PowerShell (Get-FileHash) and compare it with the published one.' },
      { es: 'Ejecútalo. Si Windows SmartScreen avisa de un editor desconocido: «Más información» → «Ejecutar de todas formas».', en: 'Run it. If Windows SmartScreen warns about an unknown publisher: “More info” → “Run anyway”.' },
      { es: 'Abre el lanzador y selecciona tu copia legítima del juego.', en: 'Open the launcher and select your legitimate copy of the game.' },
    ],
    host: [
      { es: 'En el lanzador entra en CREAR PARTIDA y elige las opciones de sala (panorámico, armas compartidas…).', en: 'In the launcher open CREATE GAME and pick the room options (widescreen, shared weapons…).' },
      { es: 'Comparte el código de sala de 7 cifras con tus amigos.', en: 'Share the 7-digit room code with your friends.' },
      { es: 'Para retomar una campaña usa CONTINUAR PARTIDA y vuelve a abrir la sala.', en: 'To resume a campaign use CONTINUE GAME and reopen the room.' },
    ],
    join: [
      { es: 'Entra en Unirse a partida → Buscar sala.', en: 'Open Join game → Find room.' },
      { es: 'Escribe el código de 7 cifras que te dio el anfitrión.', en: 'Type the 7-digit code the host gave you.' },
      { es: 'Todos los jugadores deben tener la misma versión del lanzador.', en: 'Every player must run the same launcher version.' },
    ],
    updater: {
      es: 'El botón ACTUALIZACIONES del lanzador comprueba un manifiesto firmado con Ed25519 y el SHA-256 del instalador antes de instalar. Nunca se actualiza durante una partida o con una sala abierta; tu ROM, controles, configuración y grabaciones se conservan.',
      en: 'The launcher’s UPDATES button checks an Ed25519-signed manifest and the installer’s SHA-256 before installing. It never updates during a match or with a room open; your ROM, controls, settings and recordings are kept.',
    },
    faq: [
      {
        q: { es: '¿Incluye el juego o la ROM?', en: 'Does it include the game or the ROM?' },
        a: { es: 'No. La distribución solo contiene el lanzador. Necesitas tu propia copia legítima del cartucho original.', en: 'No. The distribution only contains the launcher. You need your own legitimate copy of the original cartridge.' },
      },
      {
        q: { es: '¿Qué hago si noto un tirón o un fallo?', en: 'What should I do if I notice stutter or a bug?' },
        a: { es: 'Pulsa F10 en la partida para generar un informe y adjúntalo al reportar el error.', en: 'Press F10 in-game to generate a report and attach it when reporting the bug.' },
      },
      {
        q: { es: '¿Se pierden mis partidas guardadas al actualizar?', en: 'Will updating erase my saved games?' },
        a: { es: 'Las notas de cada versión indican la compatibilidad de guardados; por ejemplo, la RC15 mantiene las partidas de RC11 a RC14.', en: 'Each version’s notes state save compatibility; for example RC15 keeps saves from RC11 to RC14.' },
      },
    ],
    knownIssues: [
      { es: 'Los jefes posteriores al nivel 8 aún no se han comprobado con cuatro jugadores.', en: 'Bosses after level 8 have not yet been checked with four players.' },
      { es: 'El instalador no tiene firma Authenticode: Windows SmartScreen puede mostrar un aviso.', en: 'The installer is not Authenticode-signed: Windows SmartScreen may show a warning.' },
    ],
    ownCopy: {
      es: 'Necesitas tu propia copia legítima de Zombies Ate My Neighbors (SNES, USA).',
      en: 'You need your own legitimate copy of Zombies Ate My Neighbors (SNES, USA).',
    },
    distribution: {
      repo: 'SC-Sergio/Zombie-Panic-Online-Updates',
      enabled: true,
      installerPattern: 'Setup\\.exe$',
      os: ['Windows'],
      issuesUrl: 'https://github.com/SC-Sergio/Zombie-Panic-Online-Updates/issues/new',
      showRepoLink: true,
    },
  },

  // ───────────────────────────────────────────── BOMBERMAN 64 ONLINE MULTIPLAYER
  {
    id: 'bomberman-64',
    slug: 'bomberman-64-online',
    name: 'Bomberman 64 Online Multiplayer',
    original: { title: 'Bomberman 64', platform: 'n64', year: 1997 },
    genres: ['party', 'battle', 'action'],
    coop: false,
    competitive: true,
    players: {
      verified: { min: 2, max: 4 },
      planned: { min: 2, max: 4 },
      note: {
        es: 'Modo Battle online de 2 a 4 jugadores con netplay rollback.',
        en: 'Online Battle mode for 2 to 4 players with rollback netplay.',
      },
    },
    status: 'preview',
    statusNote: {
      es: 'Vistas previas jugables publicadas por fases, con actualización automática.',
      en: 'Playable previews published in phases, with automatic updates.',
    },
    featured: true,
    order: 2,
    theme: { accent: '#ffb020', accent2: '#ff4d6d', glow: 'rgba(255,150,40,.38)', surface: '#170d1c' },
    art: {
      key: 'bomberman-64-key.svg',
      emblem: 'bomberman-64-emblem.svg',
      gallery: [
        { file: 'bomberman-64-key.svg', alt: { es: 'Arte conceptual: arena de batalla con explosiones estilizadas', en: 'Concept art: battle arena with stylized blasts' } },
        { file: 'bomberman-64-scene.svg', alt: { es: 'Arte conceptual: cuadrícula isométrica de bloques y mechas encendidas', en: 'Concept art: isometric block grid and lit fuses' } },
        { file: 'bomberman-64-emblem.svg', alt: { es: 'Emblema del proyecto Bomberman 64 Online', en: 'Bomberman 64 Online project emblem' } },
      ],
      screenshots: [],
      trailer: null,
    },
    tagline: {
      es: 'Batallas explosivas de 2 a 4 jugadores, ahora por Internet.',
      en: 'Explosive 2–4 player battles, now over the Internet.',
    },
    description: {
      es: 'Un lanzador de aficionados para jugar el modo Battle de Bomberman 64 en línea con netplay rollback, salas privadas, mandos modernos, perfiles gráficos HD independientes por jugador y un Battle Mejorado con nuevas bombas, escenarios y potenciadores.',
      en: 'A fan-made launcher to play Bomberman 64’s Battle mode online with rollback netplay, private rooms, modern controllers, independent per-player HD graphics profiles and an Enhanced Battle with new bombs, stages and power-ups.',
    },
    features: {
      verified: [
        { es: 'Battle online de 2 a 4 jugadores con netplay rollback (GGRS + WebRTC)', en: 'Online Battle for 2–4 players with rollback netplay (GGRS + WebRTC)' },
        { es: 'Salas privadas con código e invitación copiable', en: 'Private rooms with a code and a copyable invite' },
        { es: 'Battle Clásico y Battle Mejorado con perfiles de reglas', en: 'Classic Battle and Enhanced Battle with rule profiles' },
        { es: 'Nuevas bombas, escenarios, potenciadores y CPU «Tryhard» (vistas previas)', en: 'New bombs, stages, power-ups and “Tryhard” CPU (previews)' },
        { es: 'Perfiles gráficos locales hasta 4× HD, independientes por jugador', en: 'Local graphics profiles up to 4× HD, independent per player' },
        { es: 'Mandos SDL, XInput y DirectInput con plantillas y asistente', en: 'SDL, XInput and DirectInput controllers with templates and a wizard' },
        { es: 'Modo de latencia automático y retraso individual por jugador', en: 'Automatic latency mode and per-player input delay' },
        { es: 'Actualizaciones firmadas (minisign) con verificación SHA-256 y canales Estable / Beta', en: 'Signed updates (minisign) with SHA-256 verification and Stable / Beta channels' },
      ],
      experimental: [
        { es: 'Panorámico 16:9 sincronizado (experimental)', en: 'Synchronized 16:9 widescreen (experimental)' },
      ],
      planned: [
        { es: 'Primera versión estable del lanzador', en: 'First stable launcher release' },
        { es: 'Más contenido para Battle Mejorado tras las pruebas de juego', en: 'More Enhanced Battle content after playtests' },
      ],
    },
    requirements: [
      { es: 'Windows 10 u 11 de 64 bits con GPU compatible con Vulkan', en: 'Windows 10 or 11 64-bit with a Vulkan-capable GPU' },
      { es: 'Tu propia copia legítima de Bomberman 64 (USA) en .z64, .v64 o .n64', en: 'Your own legitimate copy of Bomberman 64 (USA) as .z64, .v64 or .n64' },
      { es: 'Tailscale conectado a la misma red que tus amigos', en: 'Tailscale connected to the same network as your friends' },
    ],
    install: [
      { es: 'Descarga el instalador más reciente desde el Centro de descargas.', en: 'Download the latest installer from the Download center.' },
      { es: 'Si aparece SmartScreen: «Más información» → «Ejecutar de todas formas» (puedes verificar el SHA-256 antes).', en: 'If SmartScreen appears: “More info” → “Run anyway” (you can verify the SHA-256 first).' },
      { es: 'Escribe tu nombre y en Configuración → ROM selecciona tu copia de Bomberman 64 (USA).', en: 'Enter your name and in Settings → ROM select your copy of Bomberman 64 (USA).' },
      { es: 'El emulador Gopher64 se descarga desde su release oficial y se verifica por SHA-256 automáticamente.', en: 'The Gopher64 emulator is downloaded from its official release and verified by SHA-256 automatically.' },
      { es: 'Recomendado: en Configuración → Vídeo pulsa «Precalentar shaders» una vez.', en: 'Recommended: in Settings → Video press “Pre-warm shaders” once.' },
    ],
    host: [
      { es: 'Conecta Tailscale.', en: 'Connect Tailscale.' },
      { es: 'Ve a Crear partida, elige 2, 3 o 4 jugadores y pulsa «Crear sala y obtener código».', en: 'Go to Create game, choose 2, 3 or 4 players and press “Create room and get code”.' },
      { es: 'Pulsa «Copiar invitación» y envíasela a tus amigos.', en: 'Press “Copy invite” and send it to your friends.' },
      { es: 'Cuando todos estén listos, pulsa «¡Iniciar batalla!».', en: 'When everyone is ready, press “Start battle!”.' },
    ],
    join: [
      { es: 'Conecta Tailscale a la red del anfitrión.', en: 'Connect Tailscale to the host’s network.' },
      { es: 'Ve a Unirse a partida, pega la invitación BM64://… y pulsa Conectar.', en: 'Go to Join game, paste the BM64://… invite and press Connect.' },
      { es: 'Pulsa «¡Estoy listo!». Tu vídeo y tu mando son independientes del resto.', en: 'Press “I’m ready!”. Your video and controller settings are independent.' },
    ],
    updater: {
      es: 'Desde la versión 0.2.0-preview.5 el lanzador detecta, verifica (firma minisign + SHA-256) e instala nuevas versiones desde Actualizaciones, conservando tu ROM, nombre y controles.',
      en: 'Since 0.2.0-preview.5 the launcher detects, verifies (minisign signature + SHA-256) and installs new versions from Updates, keeping your ROM, name and controls.',
    },
    faq: [
      {
        q: { es: '¿Necesito abrir puertos en el router?', en: 'Do I need to open router ports?' },
        a: { es: 'No: se recomienda Tailscale para conectar a los jugadores sin abrir puertos.', en: 'No: Tailscale is recommended to connect players without opening ports.' },
      },
      {
        q: { es: '¿Se incluye el emulador?', en: 'Is the emulator included?' },
        a: { es: 'El lanzador descarga Gopher64 (GPL-3.0) desde su release oficial de GitHub y verifica su SHA-256.', en: 'The launcher downloads Gopher64 (GPL-3.0) from its official GitHub release and verifies its SHA-256.' },
      },
      {
        q: { es: '¿Puedo jugar con alguien que tenga otra versión?', en: 'Can I play with someone on another version?' },
        a: { es: 'Depende del protocolo de salas de cada versión; las notas de lanzamiento indican la compatibilidad. Conviene que todos actualicen.', en: 'It depends on each version’s room protocol; release notes state compatibility. Everyone should update.' },
      },
    ],
    knownIssues: [
      { es: 'El instalador no tiene firma Authenticode comercial: SmartScreen puede avisar la primera vez.', en: 'The installer has no commercial Authenticode signature: SmartScreen may warn the first time.' },
      { es: 'El panorámico 16:9 sincronizado es experimental.', en: 'Synchronized 16:9 widescreen is experimental.' },
    ],
    ownCopy: {
      es: 'Necesitas tu propia copia legítima de Bomberman 64 (USA).',
      en: 'You need your own legitimate copy of Bomberman 64 (USA).',
    },
    distribution: {
      repo: 'SC-Sergio/BombermanN64-Online-Releases',
      enabled: true,
      installerPattern: '-Setup\\.exe$',
      os: ['Windows 10/11 x64'],
      issuesUrl: 'https://github.com/SC-Sergio/BombermanN64-Online-Releases/issues/new',
      showRepoLink: true,
    },
  },

  // ───────────────────────────────────────────── BIKER MICE FROM MARS ONLINE
  {
    id: 'bmfmo',
    slug: 'biker-mice-from-mars-online',
    name: 'Biker Mice from Mars Online',
    launcherName: 'BMFMO Online',
    original: { title: 'Biker Mice from Mars', platform: 'snes', year: 1994 },
    genres: ['racing', 'combat-racing'],
    coop: false,
    competitive: true,
    players: {
      verified: { min: 2, max: 2 },
      planned: { min: 2, max: 6 },
      note: {
        es: '2 jugadores online verificados · 3 jugadores en vista previa experimental · hasta 6 como objetivo futuro.',
        en: '2 online players verified · 3 players in experimental preview · up to 6 as a future goal.',
      },
    },
    status: 'beta',
    statusNote: {
      es: 'Versiones candidatas experimentales publicadas como pre-release.',
      en: 'Experimental release candidates published as pre-releases.',
    },
    featured: true,
    order: 3,
    theme: { accent: '#ff6a2b', accent2: '#ff2e63', glow: 'rgba(255,90,40,.38)', surface: '#170a0b' },
    art: {
      key: 'bmfmo-key.svg',
      emblem: 'bmfmo-emblem.svg',
      gallery: [
        { file: 'bmfmo-key.svg', alt: { es: 'Arte conceptual: pista futurista bajo un planeta rojo', en: 'Concept art: futuristic track under a red planet' } },
        { file: 'bmfmo-scene.svg', alt: { es: 'Arte conceptual: estelas de velocidad y bandera a cuadros', en: 'Concept art: speed trails and a checkered flag' } },
        { file: 'bmfmo-emblem.svg', alt: { es: 'Emblema del proyecto Biker Mice from Mars Online', en: 'Biker Mice from Mars Online project emblem' } },
      ],
      screenshots: [],
      trailer: null,
    },
    tagline: {
      es: 'Carreras de combate entre amigos, cada uno con su propia moto en pantalla.',
      en: 'Combat racing with friends, each with their own bike on screen.',
    },
    description: {
      es: 'Un lanzador para Windows que permite correr el clásico de Super Nintendo por Internet, cada jugador en su PC y con sus propios controles. El parche se aplica en tu equipo a partir de tu propia copia, y la vista previa de tres jugadores da a cada piloto su cámara, selector y tienda individuales.',
      en: 'A Windows launcher to race the Super Nintendo classic over the Internet, each player on their own PC with their own controls. The patch is applied on your machine from your own copy, and the three-player preview gives every rider their own camera, selector and shop.',
    },
    features: {
      verified: [
        { es: '2 jugadores online: el modo original del juego (RetroArch Netplay + Snes9x)', en: '2 online players: the game’s original mode (RetroArch Netplay + Snes9x)' },
        { es: 'Red privada con Tailscale para crear o unirse a salas', en: 'Private network via Tailscale to create or join rooms' },
        { es: 'El parche se aplica localmente; tu archivo original nunca se modifica', en: 'The patch is applied locally; your original file is never modified' },
        { es: 'Actualizaciones automáticas con manifiesto firmado (Ed25519) y SHA-256', en: 'Automatic updates with a signed manifest (Ed25519) and SHA-256' },
        { es: 'Detección de desincronización y panel de diagnóstico', en: 'Desync detection and a diagnostics panel' },
      ],
      experimental: [
        { es: '3 jugadores online (vista previa): cada uno ve su moto a pantalla completa, con selector y tienda individuales', en: '3 online players (preview): each sees their own bike full-screen, with individual selector and shop' },
      ],
      planned: [
        { es: 'Validar el modo de 3 jugadores entre tres computadores', en: 'Validate the 3-player mode across three computers' },
        { es: 'Ampliar a 4–6 jugadores (objetivo futuro, aún no existe)', en: 'Expand to 4–6 players (future goal, not available yet)' },
        { es: 'Mejoras de resolución, jugabilidad y estabilidad', en: 'Resolution, gameplay and stability improvements' },
      ],
    },
    requirements: [
      { es: 'Windows (instalación por usuario, sin administrador)', en: 'Windows (per-user install, no admin rights)' },
      { es: 'Tu propia copia legítima de Biker Mice from Mars (edición USA)', en: 'Your own legitimate copy of Biker Mice from Mars (USA edition)' },
      { es: 'Tailscale para jugar online (no es necesario para actualizar)', en: 'Tailscale to play online (not needed to update)' },
    ],
    install: [
      { es: 'Descarga BMFMO-Online-Setup-v<versión>.exe desde el Centro de descargas.', en: 'Download BMFMO-Online-Setup-v<version>.exe from the Download center.' },
      { es: 'Comprueba el SHA-256 con el archivo SHA256SUMS de la misma release.', en: 'Check its SHA-256 against the SHA256SUMS file of the same release.' },
      { es: 'Instálalo. Si SmartScreen avisa y el hash coincide: «Más información» → «Ejecutar de todas formas».', en: 'Install it. If SmartScreen warns and the hash matches: “More info” → “Run anyway”.' },
      { es: 'Abre BMFMO Online y selecciona tu copia legítima del juego.', en: 'Open BMFMO Online and select your legitimate copy of the game.' },
    ],
    host: [
      { es: 'Instala Tailscale e invita a tus amigos a tu red.', en: 'Install Tailscale and invite your friends to your network.' },
      { es: 'Pulsa «Crear sala» en el lanzador.', en: 'Press “Create room” in the launcher.' },
    ],
    join: [
      { es: 'Instala Tailscale, inicia sesión y acepta la invitación a la red del anfitrión.', en: 'Install Tailscale, sign in and accept the invite to the host’s network.' },
      { es: 'Pulsa «Unirse a sala» e introduce la IP 100.x.y.z del anfitrión.', en: 'Press “Join room” and enter the host’s 100.x.y.z IP.' },
      { es: 'Todos deben tener la misma versión; si la sala te rechaza, el lanzador ofrece actualizar.', en: 'Everyone needs the same version; if the room rejects you, the launcher offers to update.' },
    ],
    updater: {
      es: 'Desde 0.3.5 RC, al abrirse el lanzador consulta el canal público sin cuenta de GitHub. Si hay versión nueva muestra «Actualizar ahora», verifica firma, tamaño y SHA-256, se cierra, actualiza y vuelve a abrirse. No se actualiza durante una sala o carrera.',
      en: 'Since 0.3.5 RC the launcher checks the public channel on startup without a GitHub account. If there’s a new version it shows “Update now”, verifies signature, size and SHA-256, closes, updates and reopens. It never updates during a room or a race.',
    },
    faq: [
      {
        q: { es: '¿Ya se puede jugar con seis personas?', en: 'Can six people play already?' },
        a: { es: 'No. Hoy hay 2 jugadores online y una vista previa experimental de 3. Hasta 6 jugadores es un objetivo futuro.', en: 'No. Today there are 2 online players and an experimental 3-player preview. Up to 6 players is a future goal.' },
      },
      {
        q: { es: '¿Se distribuye el juego o una ROM parcheada?', en: 'Is the game or a patched ROM distributed?' },
        a: { es: 'No. El lanzador aplica el parche en tu PC a partir de tu propia copia legítima.', en: 'No. The launcher applies the patch on your PC from your own legitimate copy.' },
      },
      {
        q: { es: '¿Qué licencias de terceros incluye?', en: 'Which third-party licenses are included?' },
        a: { es: 'RetroArch (GPLv3, con su fuente adjunta en cada release), el núcleo Snes9x (uso no comercial), Qt/PySide6 (LGPLv3), entre otros.', en: 'RetroArch (GPLv3, with its source attached to every release), the Snes9x core (non-commercial use), Qt/PySide6 (LGPLv3), among others.' },
      },
    ],
    knownIssues: [
      { es: 'El modo de 3 jugadores aún no se ha validado por completo entre tres computadores.', en: 'The 3-player mode has not yet been fully validated across three computers.' },
      { es: 'Las versiones -rc son candidatas experimentales y pueden contener errores.', en: '-rc versions are experimental candidates and may contain bugs.' },
    ],
    ownCopy: {
      es: 'Necesitas tu propia copia legítima de Biker Mice from Mars (SNES, USA).',
      en: 'You need your own legitimate copy of Biker Mice from Mars (SNES, USA).',
    },
    distribution: {
      repo: 'SC-Sergio/BMFMO-Online-Releases',
      enabled: true,
      installerPattern: 'Setup-v.*\\.exe$',
      os: ['Windows'],
      issuesUrl: 'https://github.com/SC-Sergio/BMFMO-Online-Releases/issues/new',
      showRepoLink: true,
    },
  },

  // ───────────────────────────────────────────── PLANTS VS. ZOMBIES ONLINE
  {
    id: 'pvz',
    slug: 'plants-vs-zombies-online',
    name: 'Plants vs. Zombies Online',
    launcherName: 'PvZ Co-op Online',
    original: { title: 'Plants vs. Zombies GOTY', platform: 'pc', year: 2009 },
    genres: ['tower-defense', 'strategy'],
    coop: true,
    competitive: false,
    players: {
      verified: { min: 2, max: 4 },
      planned: { min: 2, max: 4 },
      note: {
        es: 'Salas cooperativas probadas con 3 y 4 jugadores en versiones de prueba.',
        en: 'Co-op rooms tested with 3 and 4 players in playtest builds.',
      },
    },
    status: 'beta',
    statusNote: {
      es: 'Playtest: versiones candidatas para jugar con amigos. Distribución pública desde Retro Online Hub en revisión.',
      en: 'Playtest: release candidates for playing with friends. Public distribution through Retro Online Hub is under review.',
    },
    featured: true,
    order: 4,
    theme: { accent: '#7ddc4f', accent2: '#ffd23f', glow: 'rgba(125,220,79,.33)', surface: '#0b1610' },
    art: {
      key: 'pvz-key.svg',
      emblem: 'pvz-emblem.svg',
      gallery: [
        { file: 'pvz-key.svg', alt: { es: 'Arte conceptual: jardín al atardecer dividido en carriles', en: 'Concept art: lane-divided garden at dusk' } },
        { file: 'pvz-scene.svg', alt: { es: 'Arte conceptual: hojas, sol y semillas sobre una cuadrícula', en: 'Concept art: leaves, sun and seeds over a grid' } },
        { file: 'pvz-emblem.svg', alt: { es: 'Emblema del proyecto Plants vs. Zombies Online', en: 'Plants vs. Zombies Online project emblem' } },
      ],
      screenshots: [],
      trailer: null,
    },
    tagline: {
      es: 'Defiende el jardín en equipo, cada uno desde su PC.',
      en: 'Defend the garden as a team, each from their own PC.',
    },
    description: {
      es: 'Un proyecto cooperativo online para el clásico de defensa de jardines. Las versiones de prueba ya permiten partidas en sala con autoridad del anfitrión, reconexión automática, logros traducidos y un lanzador con actualizaciones firmadas.',
      en: 'An online co-op project for the garden-defense classic. Playtest builds already support host-authoritative room matches, automatic reconnection, translated achievements and a launcher with signed updates.',
    },
    features: {
      verified: [
        { es: 'Salas cooperativas con autoridad del anfitrión (probadas con 3 y 4 jugadores)', en: 'Co-op rooms with host authority (tested with 3 and 4 players)' },
        { es: 'Reconexión y resincronización automática del estado del equipo', en: 'Automatic reconnection and team-state resync' },
        { es: 'Lanzador con actualizaciones firmadas (ECDSA P-256) y protección anti-rollback', en: 'Launcher with signed updates (ECDSA P-256) and anti-rollback protection' },
        { es: 'Logros originales traducidos al español, inglés, japonés y portugués', en: 'Original achievements translated into Spanish, English, Japanese and Portuguese' },
        { es: 'Selector de frecuencia de refresco para pantalla completa exclusiva', en: 'Refresh-rate selector for exclusive fullscreen' },
        { es: 'Progreso, monedas, guardados y teclas se conservan al actualizar', en: 'Progress, coins, saves and key bindings are kept when updating' },
      ],
      experimental: [],
      planned: [
        { es: 'Campaña cooperativa completa', en: 'Full cooperative campaign' },
        { es: 'Escenarios adicionales (el «Mega Jardín» está pospuesto)', en: 'Additional scenarios (the “Mega Garden” is postponed)' },
        { es: 'Movimiento fluido (desactivado hasta cumplir el criterio de regularidad)', en: 'Smooth motion (disabled until it meets the steadiness criterion)' },
        { es: 'Nuevas funcionalidades y mejoras visuales y de jugabilidad', en: 'New features plus visual and gameplay improvements' },
      ],
    },
    requirements: [
      { es: 'Windows', en: 'Windows' },
      { es: 'Tu propia copia legal de Plants vs. Zombies GOTY (el lanzador solo la lee)', en: 'Your own legal copy of Plants vs. Zombies GOTY (the launcher only reads it)' },
    ],
    install: [
      { es: 'La descarga pública desde Retro Online Hub aún no está habilitada. Esta página se actualizará cuando la distribución esté auditada.', en: 'Public download through Retro Online Hub is not enabled yet. This page will be updated once distribution is audited.' },
    ],
    host: [
      { es: 'El anfitrión abre una sala desde el lanzador y mantiene la autoridad de la partida.', en: 'The host opens a room from the launcher and keeps match authority.' },
    ],
    join: [
      { es: 'Los invitados se unen a la sala del anfitrión con la misma versión de compatibilidad de red.', en: 'Guests join the host’s room with the same network-compatibility version.' },
    ],
    updater: {
      es: 'El lanzador descarga paquetes firmados (metadatos ECDSA P-256 con caducidad y anti-rollback) y comprueba tamaño y SHA-256 antes de aplicarlos. Se conservan progreso, monedas, guardados, teclas y configuración.',
      en: 'The launcher downloads signed packages (ECDSA P-256 metadata with expiry and anti-rollback) and checks size and SHA-256 before applying them. Progress, coins, saves, key bindings and settings are kept.',
    },
    faq: [
      {
        q: { es: '¿Por qué no hay botón de descarga?', en: 'Why is there no download button?' },
        a: { es: 'Las versiones actuales son de prueba (playtest). Retro Online Hub solo enlaza descargas cuya distribución pública esté auditada.', en: 'Current builds are playtests. Retro Online Hub only links downloads whose public distribution has been audited.' },
      },
      {
        q: { es: '¿Incluye archivos del juego original?', en: 'Does it include files from the original game?' },
        a: { es: 'Cada jugador necesita su propia copia legal de Plants vs. Zombies GOTY.', en: 'Every player needs their own legal copy of Plants vs. Zombies GOTY.' },
      },
    ],
    knownIssues: [
      { es: 'Movimiento fluido desactivado: aún no cumple el criterio de regularidad a 240 Hz en pantalla completa exclusiva.', en: 'Smooth motion disabled: it does not yet meet the steadiness criterion at 240 Hz in exclusive fullscreen.' },
      { es: 'Pendiente la batería completa de pruebas de 39 etapas.', en: 'The full 39-stage test suite is still pending.' },
    ],
    ownCopy: {
      es: 'Necesitas tu propia copia legal de Plants vs. Zombies GOTY.',
      en: 'You need your own legal copy of Plants vs. Zombies GOTY.',
    },
    distribution: {
      repo: 'SC-Sergio/PvZ-Coop-Online-Updates',
      enabled: false,
      disabledReason: {
        es: 'Distribución pública en revisión: las versiones actuales son de prueba y sus paquetes aún no se han auditado para enlazarse desde Retro Online Hub.',
        en: 'Public distribution under review: current builds are playtests and their packages have not yet been audited to be linked from Retro Online Hub.',
      },
      os: ['Windows'],
      issuesUrl: ISSUES_ONSET,
      showRepoLink: false,
    },
  },

  // ───────────────────────────────────────────── GOLDENEYE 007 ONLINE
  {
    id: 'goldeneye',
    slug: 'goldeneye-007-online',
    name: 'GoldenEye 007 Online',
    original: { title: 'GoldenEye 007', platform: 'n64', year: 1997 },
    genres: ['shooter', 'action'],
    coop: false,
    competitive: true,
    players: {
      verified: null,
      planned: { min: 2, max: 4 },
      note: {
        es: 'Objetivo: multijugador online de 2 a 4 jugadores, cada uno con su propia pantalla.',
        en: 'Goal: online multiplayer for 2 to 4 players, each with their own screen.',
      },
    },
    status: 'in-development',
    statusNote: {
      es: 'En desarrollo. Aún no hay versiones públicas.',
      en: 'In development. No public builds yet.',
    },
    featured: false,
    order: 5,
    theme: { accent: '#e8b04a', accent2: '#4fd1c5', glow: 'rgba(232,176,74,.3)', surface: '#0a1013' },
    art: {
      key: 'goldeneye-key.svg',
      emblem: 'goldeneye-emblem.svg',
      gallery: [
        { file: 'goldeneye-key.svg', alt: { es: 'Arte conceptual: interfaz táctica con radar y retícula', en: 'Concept art: tactical interface with radar and reticle' } },
        { file: 'goldeneye-scene.svg', alt: { es: 'Arte conceptual: plano de instalación y rutas de infiltración', en: 'Concept art: facility blueprint and infiltration routes' } },
        { file: 'goldeneye-emblem.svg', alt: { es: 'Emblema del proyecto GoldenEye 007 Online', en: 'GoldenEye 007 Online project emblem' } },
      ],
      screenshots: [],
      trailer: null,
    },
    tagline: {
      es: 'Espionaje clásico a pantalla completa para cada agente.',
      en: 'Classic espionage, full-screen for every agent.',
    },
    description: {
      es: 'Proyecto en desarrollo para llevar el multijugador del clásico de Nintendo 64 a Internet, con una pantalla completa para cada jugador y una interfaz moderna para crear y unirse a salas.',
      en: 'A project in development to bring the Nintendo 64 classic’s multiplayer online, with a full screen for each player and a modern interface to create and join rooms.',
    },
    features: {
      verified: [],
      experimental: [],
      planned: [
        { es: 'Multijugador online de 2 a 4 jugadores', en: 'Online multiplayer for 2 to 4 players' },
        { es: 'Pantalla individual para cada jugador', en: 'Individual screen for each player' },
        { es: 'Interfaz moderna de conexión con creación y unión a salas', en: 'Modern connection interface to create and join rooms' },
        { es: 'Mejoras de resolución y de experiencia de usuario', en: 'Resolution and user-experience improvements' },
      ],
    },
    requirements: [
      { es: 'Por confirmar cuando exista una versión pública', en: 'To be confirmed when a public build exists' },
    ],
    install: [],
    host: [],
    join: [],
    updater: {
      es: 'Se definirá junto con la primera versión pública.',
      en: 'It will be defined together with the first public build.',
    },
    faq: [
      {
        q: { es: '¿Cuándo saldrá?', en: 'When will it be released?' },
        a: { es: 'No hay fecha anunciada. Las novedades aparecerán en el Centro de actualizaciones.', en: 'There is no announced date. News will appear in the Updates center.' },
      },
    ],
    knownIssues: [],
    ownCopy: {
      es: 'Cuando exista una versión pública necesitarás tu propia copia legítima de GoldenEye 007.',
      en: 'When a public build exists you will need your own legitimate copy of GoldenEye 007.',
    },
    distribution: {
      repo: null,
      enabled: false,
      disabledReason: {
        es: 'Aún no existe una versión pública.',
        en: 'There is no public build yet.',
      },
      os: [],
      issuesUrl: ISSUES_ONSET,
      showRepoLink: false,
    },
  },
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getGameById(id: string): Game | undefined {
  return games.find((g) => g.id === id);
}

export const sortedGames = (): Game[] => [...games].sort((a, b) => a.order - b.order);
