# Sistema de diseño

Estética: *gaming premium*, oscura, con acentos neón cian → azul → violeta y un color propio por juego. Movimiento sutil que respeta `prefers-reduced-motion`.

## Marca

- **Isotipo:** anillo abierto (botón de encendido) con triángulo de "play" y un punto de señal. Degradado cian `#22d3ee` → azul `#3b82f6` → violeta `#8b5cf6`.
- **Logotipo:** `ONSET` en blanco + `ONLINE` con el degradado de marca, Chakra Petch 700, espaciado 0.14em.
- Archivos: `public/brand/isotype.svg`, `isotype-tile.svg`, `logo-horizontal.svg/.png`, `public/favicon.svg`, iconos PNG 32/180/192/512.
- Componente: `src/components/Logo.astro`.

## Color (tokens en `src/styles/global.css` → `@theme`)

| Token | Valor | Uso |
|---|---|---|
| `ink-950` | `#05070d` | Fondo base |
| `ink-900/850/800` | `#080b14` / `#0b0f1b` / `#0f1424` | Superficies |
| `ink-700/600` | `#161d31` / `#1f2842` | Bordes elevados |
| `fog-100` | `#eef1f8` | Texto principal |
| `fog-300` | `#aab4cb` | Texto secundario (`--muted`) |
| `fog-400` | `#8792ad` | Texto terciario (`--dim`), AA sobre fondos oscuros |
| `cyan` / `azure` / `violet` | `#22d3ee` / `#3b82f6` / `#8b5cf6` | Marca, foco, enlaces |
| `ok` / `warn` / `danger` | `#34d399` / `#fbbf24` / `#fb7185` | Estados |

**Color por juego** (`theme` en `games.ts`): `accent`, `accent2`, `glow`, `surface`. Se inyectan como variables CSS (`--accent`, `--accent2`, `--glow`) en tarjetas, banners y paneles de descarga.

| Juego | Acento |
|---|---|
| Zombie Panic Online | verde ácido |
| Bomberman 64 | ámbar |
| Biker Mice from Mars | rojo/naranja |
| Plants vs. Zombies | verde hoja / sol |
| GoldenEye 007 | verde radar |

## Tipografía

- **Display:** Chakra Petch 500/600/700 (`font-display`), títulos y etiquetas.
- **Texto:** Inter Variable (`font-sans`).
- **Mono:** pila del sistema (`ui-monospace`, Cascadia Code, Consolas) para versiones y hashes.
- Escalas: `.h-display` (clamp hasta ~5rem), `.h-section`, `.kicker` (mayúsculas con línea).

## Componentes (en `@layer components`)

`.wrap`, `.section`, `.panel`, `.btn` (`-primary`, `-accent`, `-ghost`, `-sm`), `.chip`, `.badge[data-status|data-channel]`, `.game-card`, `.stat-row`, `.field`, `.label`, `.toggle-chip`, `.prose-notes`, `.disclosure`, `.lightbox`, `.skip-link`, `[data-reveal]`.

Componentes Astro: `Header`, `Footer`, `GameCard`, `FeaturedCarousel`, `ReleaseCard`, `DownloadPanel`, `Gallery`, `Faq`, `StatusBadge`, `ChannelBadge`, `CopyButton`, `SectionHeading`.

## Estados de proyecto y canales

| Estado | Etiqueta ES | Canal | Etiqueta ES |
|---|---|---|---|
| `available` | Disponible | `stable` | Estable |
| `early-access` | Acceso anticipado | `rc` | Release candidate |
| `beta` | Beta | `beta` | Beta |
| `preview` | Preview | `preview` | Preview |
| `in-development` | En desarrollo | `prerelease` | Pre-release |
| `coming-soon` | Próximamente | | |

## Movimiento

- Entrada del hero escalonada (`.hero-in`, `--k`), revelado al hacer scroll (`[data-reveal]` + IntersectionObserver), foco luminoso que sigue al puntero en tarjetas.
- Carrusel: autoplay de 7 s que se pausa con hover, foco, pestaña oculta o fuera de pantalla; sin autoplay con movimiento reducido.
- `prefers-reduced-motion: reduce` desactiva animaciones y transiciones largas.

## Accesibilidad

Enlace "Saltar al contenido", foco visible cian, objetivos táctiles ≥ 44 px en móvil, `aria-current` en navegación, menú móvil con `inert`/`aria-expanded`/Escape, lightbox con `<dialog>` y teclado, textos alternativos en todas las imágenes, contraste AA verificado con axe-core.

## Responsivo

Verificado en 1920×1080, 1366×768, 768×1024, 390×844 y 360×800 (capturas en `docs/qa/screenshots`). Navegación de escritorio a partir de `lg` (1024 px); menú móvil por debajo.
