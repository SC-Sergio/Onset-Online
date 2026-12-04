# Traspaso (handoff)

Todo lo necesario para continuar el proyecto desde otra sesión, otro agente o otra persona.

## Estado al 3 de diciembre de 2026

- Fase 1 terminada: sitio completo ES/EN, sincronización de releases, pruebas y despliegue continuo.
- Publicado en https://sc-sergio.github.io/Onset-Online/ mediante GitHub Actions (ver [DEPLOYMENT.md](DEPLOYMENT.md)).
- QA: ver [QA_REPORT.md](QA_REPORT.md).

## Empezar en 5 minutos

```bash
git clone https://github.com/SC-Sergio/Onset-Online.git
cd Onset-Online
npm install
npm run dev        # http://localhost:4321/Onset-Online/
```

En Windows basta con doble clic en `INICIAR-WEB.bat`. Lee después [../AGENTS.md](../AGENTS.md) y [ARCHITECTURE.md](ARCHITECTURE.md).

## Tareas habituales

### Publicar una nueva versión de un juego
No hay que tocar este repositorio: publica la release en el repositorio de distribución del juego. El sitio la recoge en la siguiente ejecución programada (máximo 6 horas) o al lanzar el flujo a mano (Actions → Deploy to GitHub Pages → Run workflow).

### Cambiar textos de un juego
Edita `src/data/games.ts` (campos `{ es, en }`), ejecuta las pruebas y haz push a `main`.

### Añadir un juego
Sigue [GAMES_CATALOG.md](GAMES_CATALOG.md) → "Cómo añadir un juego".

### Habilitar la descarga de Plants vs. Zombies Online
1. Revisar los archivos publicados en su repositorio de distribución: que sean oficiales, que el instalador no incluya archivos del juego original ni datos privados y que el nombre del instalador sea apto para mostrarse públicamente.
2. En `src/data/games.ts` → `pvz.distribution`: `enabled: true`, ajustar `installerPattern` y, si procede, `showRepoLink: true` y `excludeAssetPattern` para archivos que no deban enlazarse.
3. `npm run sync`, pruebas (actualizar la prueba "PvZ y GoldenEye no ofrecen descarga" en `tests/e2e/functional.spec.ts`) y push.

### Activar donaciones / apoyo
1. Conseguir los enlaces oficiales (por ejemplo, Ko-fi, Patreon o PayPal.me) de la cuenta del propietario.
2. En `src/config/site.ts`:
   ```ts
   export const support = {
     enabled: true,
     methods: [
       { id: 'kofi', label: 'Ko-fi', url: 'https://ko-fi.com/<usuario>' },
     ],
   };
   ```
3. Compilar, revisar `/apoyar/` y `/en/support/`, y publicar. No inventes enlaces ni datos bancarios.

### Activar GitHub Discussions o Giscus
Ver [DEPLOYMENT.md](DEPLOYMENT.md) → "Comunidad".

### Regenerar arte e imágenes OG
```bash
node scripts/generate-art.ts
npx playwright install chromium
npm run og
```

## Pendientes y observaciones

- **PvZ:** descarga deshabilitada a la espera de auditoría. El repositorio de distribución público contiene un instalador cuyo nombre incluye "Complete-Private"; conviene revisarlo antes de habilitar enlaces.
- **Bomberman 64:** su repositorio tiene una release en borrador que el sitio ignora (correcto); su README público puede estar desactualizado respecto de las últimas releases.
- **Discussions/Giscus:** desactivados; la comunidad funciona con Issues.
- **Donaciones:** desactivadas; sin enlaces.
- **Capturas reales:** el sitio usa arte conceptual original rotulado; añadir capturas reales autorizadas en `art.screenshots`.
- **Flujo programado:** GitHub lo desactiva tras 60 días sin actividad en el repositorio.
- **Firma de código:** los instaladores no tienen Authenticode; el sitio avisa de SmartScreen y muestra el SHA-256.

## Contactos y cuentas

El sitio no publica datos personales del desarrollador. El alias público es **Onset** (Chile).
