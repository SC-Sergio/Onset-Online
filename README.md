# Retro Online Hub · página de descarga

Página pública para descargar **Retro Online Hub**, el launcher gratuito para Windows que instala,
actualiza y conecta juegos clásicos online. En español e inglés.

**Web:** https://sc-sergio.github.io/RetroOnlineHub/

La página ofrece una sola cosa: el instalador del launcher. Lo enlaza desde
[sus releases públicas](https://github.com/SC-Sergio/Retro-Online-Hub-Releases/releases). El código
del launcher es privado.

> Proyecto independiente y sin ánimo de lucro, sin relación con los dueños de los juegos originales.
> No se distribuyen ROM, BIOS ni archivos comerciales: cada jugador necesita su propia copia.

## Trabajar en local

En Windows, doble clic en `INICIAR-WEB.bat`. O con Node.js 22.12 o superior:

```bash
npm install
npm run dev          # http://localhost:4321/RetroOnlineHub/
npm run sync         # lee la última versión publicada → src/data/releases.json
npm run lint         # tipos y búsqueda de secretos
npm test             # pruebas unitarias
npm run build
npx playwright test --project=desktop --project=mobile   # PW_CHANNEL=msedge usa el Edge instalado
npm run test:visual  # capturas → test-results/capturas
npm run brand        # regenera iconos e imágenes para compartir
```

## Publicar

Cada push a `main` prueba y publica la web. También se republica sola cada 6 horas para recoger una
versión nueva del launcher. Detalles en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Más: [guía para agentes](AGENTS.md) · [licencias de recursos](docs/ASSET_LICENSES.md) ·
[seguridad](docs/SECURITY.md) · [cambios](CHANGELOG.md) ·
[informar de un problema](https://github.com/SC-Sergio/RetroOnlineHub/issues/new/choose)
