@echo off
setlocal enabledelayedexpansion

cd /d "c:\Users\d1c4r\Downloads\create-anything\create-anything\_\apps\web"

echo.
echo ========================================
echo  Smart Locker Dev Server - Auto Restart
echo ========================================
echo.

:loop
echo [%date% %time%] Iniciando servidor React Router...
node start-server.cjs

if errorlevel 1 (
    echo [%date% %time%] Servidor detenido. Reiniciando en 5 segundos...
    timeout /t 5 /nobreak
    goto loop
) else (
    echo [%date% %time%] Servidor finalizado normalmente
    exit /b 0
)

endlocal
