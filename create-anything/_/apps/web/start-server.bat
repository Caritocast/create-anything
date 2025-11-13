@echo off
:restart
cd /d "c:\Users\d1c4r\Downloads\create-anything\create-anything\_\apps\web"
echo [%date% %time%] Iniciando servidor...
node run-dev.cjs
echo [%date% %time%] Servidor detenido, reiniciando en 3 segundos...
timeout /t 3 /nobreak
goto restart
