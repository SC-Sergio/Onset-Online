@echo off
setlocal
title RETRO ONLINE HUB - Servidor local
cd /d "%~dp0"

echo.
echo  ==========================================
echo    RETRO ONLINE HUB - Iniciar sitio en local
echo  ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo  [ERROR] No se encontro Node.js.
  echo  Instala Node.js 22.12 o superior desde https://nodejs.org/ y vuelve a intentarlo.
  echo.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo  [ERROR] No se encontro npm. Reinstala Node.js desde https://nodejs.org/
  echo.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node -v') do echo  Node.js %%v detectado.

if not exist "node_modules\" (
  echo  Instalando dependencias por primera vez. Puede tardar unos minutos...
  call npm install
  if errorlevel 1 (
    echo  [ERROR] No se pudieron instalar las dependencias.
    pause
    exit /b 1
  )
)

echo.
echo  Abriendo http://localhost:4321/RetroOnlineHub/
echo  Para detener el servidor cierra esta ventana o pulsa Ctrl+C.
echo.
start "" "http://localhost:4321/RetroOnlineHub/"
call npm run dev
pause
