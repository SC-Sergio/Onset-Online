@echo off
setlocal
title ONSET ONLINE - Compilar
cd /d "%~dp0"

echo.
echo  ==========================================
echo    ONSET ONLINE - Compilar sitio estatico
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

echo  1/3 Sincronizando releases publicas de GitHub...
call npm run sync
if errorlevel 1 echo  [AVISO] La sincronizacion fallo; se usaran los datos guardados.

echo  2/3 Revisando tipos y secretos...
call npm run lint || goto :fail

echo  3/3 Compilando...
call npm run build || goto :fail

echo.
echo  [OK] Sitio compilado en la carpeta "dist".
echo  Para verlo:  npm run preview   y abre http://localhost:4321/Onset-Online/
echo.
pause
exit /b 0

:fail
echo.
echo  [ERROR] La compilacion fallo. Revisa los mensajes de arriba.
pause
exit /b 1
