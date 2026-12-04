# Seguridad

## Reportar una vulnerabilidad

Si encuentras un problema de seguridad en el sitio o en un enlace de descarga, abre un Issue **sin incluir detalles explotables ni datos personales** pidiendo un canal privado, o usa *Security → Report a vulnerability* del repositorio si está habilitado.

## Modelo

El sitio es 100 % estático (GitHub Pages). No hay backend, cuentas, formularios que envíen datos, cookies ni analítica. La única persistencia es `localStorage` (`onset-lang`) para recordar el idioma.

## Secretos

- La API de GitHub se consulta **solo durante la compilación**. El token es el `GITHUB_TOKEN` efímero de Actions, con permiso `contents: read`, y viaja únicamente en la cabecera `Authorization`.
- El token nunca se escribe en `releases.json`, en `dist/`, en registros ni en el historial. `scripts/sync-releases.ts` no lo imprime.
- `npm run lint` ejecuta `scripts/check-secrets.ts`, que busca tokens de GitHub (`ghp_`, `github_pat_`…), claves privadas PEM, claves AWS y tokens de Slack en el repositorio y en `dist/`.
- `.gitignore` excluye `.env*`, `*.pem`, `*.key`.

## Contenido de terceros

- Las notas de releases se renderizan con HTML escapado; solo se permiten enlaces `http(s)`; las imágenes se convierten en enlaces.
- Los enlaces de descarga se limitan a `https://github.com/...` del repositorio declarado en `games.ts`. No hay redirecciones ni descargas automáticas.
- Si la distribución de un juego no está habilitada, no se guardan sus assets y se eliminan los nombres de archivo de sus notas.
- Enlaces externos con `rel="noopener noreferrer"`.

## Verificación de descargas

Cada instalador muestra el SHA-256 calculado por GitHub (`digest` de la API) y el comando:

```powershell
Get-FileHash .\NombreDelInstalador.exe -Algorithm SHA256
```

## Cadena de suministro

- Dependencias fijadas en `package-lock.json`; CI usa `npm ci`.
- Acciones oficiales de GitHub (`actions/*`) en versiones mayores actuales.
- Permisos mínimos por job en el flujo de despliegue.
