@echo off
setlocal
title RETRO ONLINE HUB - Pruebas
cd /d "%~dp0"

echo.
echo  ==========================================
echo    RETRO ONLINE HUB - Ejecutar todas las pruebas
echo  ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo  [ERROR] No se encontro Node.js. Instalalo desde https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo  Instalando dependencias...
  call npm install || goto :fail
)

echo  Preparando navegador de pruebas (solo la primera vez descarga Chromium)...
call npx playwright install chromium || goto :fail

echo.
echo  1/4 Tipos y busqueda de secretos...
call npm run lint || goto :fail

echo  2/4 Pruebas unitarias...
call npm test || goto :fail

echo  3/4 Compilando...
call npm run build || goto :fail

echo  4/4 Pruebas en navegador (escritorio, movil, accesibilidad y capturas)...
call npx playwright test || goto :fail

echo.
echo  [OK] Todas las pruebas pasaron.
echo  Capturas de pantalla: test-results\capturas
echo.
pause
exit /b 0

:fail
echo.
echo  [ERROR] Alguna prueba fallo. Revisa los mensajes de arriba.
echo  Informe detallado:  npx playwright show-report
pause
exit /b 1
