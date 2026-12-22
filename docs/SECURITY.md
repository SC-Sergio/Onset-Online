# Seguridad

## Reportar una vulnerabilidad

Si encuentras un problema de seguridad en el sitio o en un enlace de descarga, abre un Issue **sin incluir detalles explotables ni datos personales** pidiendo un canal privado, o usa *Security → Report a vulnerability* del repositorio si está habilitado.

## Modelo

El sitio es 100 % estático (GitHub Pages). No hay backend, cuentas, formularios que envíen datos, cookies ni analítica. La única persistencia es `localStorage` (`hub-idioma`) para recordar el idioma.

## Secretos

- La API de GitHub se consulta **solo durante la compilación**. El token es el `GITHUB_TOKEN` efímero de Actions, con permiso `contents: read`, y viaja únicamente en la cabecera `Authorization`.
- El token nunca se escribe en `releases.json`, en `dist/`, en registros ni en el historial. `scripts/sync-releases.ts` no lo imprime.
- `npm run lint` ejecuta `scripts/check-secrets.ts`, que busca tokens de GitHub (`ghp_`, `github_pat_`…), claves privadas PEM, claves AWS y tokens de Slack en el repositorio y en `dist/`.
- `.gitignore` excluye `.env*`, `*.pem`, `*.key`.

## Enlaces de descarga

- Solo se aceptan archivos `https://github.com/...` del repositorio de releases declarado en `src/config/site.ts`.
- El instalador debe cumplir el patrón de nombre del launcher; los archivos del actualizador se ignoran.
- No hay redirecciones ni descargas automáticas, y la web no llama a la API de GitHub desde el navegador.

## Verificación de descargas

La página muestra el SHA-256 calculado por GitHub (`digest` de la API) y el comando:

```powershell
Get-FileHash .\NombreDelInstalador.exe -Algorithm SHA256
```

## Cadena de suministro

- Dependencias fijadas en `package-lock.json`; CI usa `npm ci`.
- Acciones oficiales de GitHub (`actions/*`) en versiones mayores actuales.
- Permisos mínimos por job en el flujo de despliegue.
