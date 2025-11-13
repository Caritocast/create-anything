@echo off
cd /d "c:\Users\d1c4r\Downloads\create-anything\create-anything\_\apps\web"

echo ========================================
echo  Smart Locker Dev Server
echo ========================================
echo.
echo Starting: npm run dev
echo URL: http://localhost:4000/
echo.

npm run dev

echo.
echo Servidor detenido. Reiniciando en 5 segundos...
timeout /t 5 /nobreak
goto :start
