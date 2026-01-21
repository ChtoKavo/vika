@echo off
chcp 65001 >nul
echo ================================
echo Запуск интернет-магазина
echo ================================
echo.

cd /d "%~dp0"

echo 1. Установка зависимостей...
cd back
if not exist "node_modules" (
    echo Установка пакетов Node.js...
    call npm install
) else (
    echo ✓ Зависимости уже установлены
)

echo.
echo 2. Запуск backend сервера...
cd ..
start "Backend Server" cmd /k "cd back && npm start"

timeout /t 3 /nobreak >nul

echo ✓ Backend запущен
echo ✓ Сервер доступен на http://localhost:3000

echo.
echo 3. Открытие frontend...

where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Запуск с помощью Python HTTP сервера...
    cd front
    start "Frontend Server" cmd /k "python -m http.server 8080"
    timeout /t 2 /nobreak >nul
    echo ✓ Frontend запущен
    echo ✓ Сайт доступен на http://localhost:8080
    start http://localhost:8080
) else (
    echo Открытие файла в браузере...
    start "" "%~dp0front\index.html"
    echo ✓ Frontend открыт в браузере
)

echo.
echo ================================
echo Сайт запущен!
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8080
echo ================================
echo.
echo Закройте окна серверов для остановки
pause
