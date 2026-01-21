#!/bin/bash

echo "================================"
echo "Запуск интернет-магазина"
echo "================================"

cd "$(dirname "$0")"

echo ""
echo "1. Установка зависимостей..."
cd back
if [ ! -d "node_modules" ]; then
    echo "Установка пакетов Node.js..."
    npm install
else
    echo "✓ Зависимости уже установлены"
fi

echo ""
echo "2. Запуск backend сервера..."
cd ..

gnome-terminal --tab --title="Backend Server" -- bash -c "cd '$(pwd)/back' && npm start; exec bash" 2>/dev/null || \
xterm -T "Backend Server" -e "cd '$(pwd)/back' && npm start; bash" 2>/dev/null || \
konsole --new-tab -e bash -c "cd '$(pwd)/back' && npm start; exec bash" 2>/dev/null || \
(cd back && npm start) &

BACKEND_PID=$!

echo "✓ Backend запущен (PID: $BACKEND_PID)"
echo "✓ Сервер доступен на http://localhost:3000"

sleep 3

echo ""
echo "3. Открытие frontend..."

if command -v python3 &> /dev/null; then
    echo "Запуск с помощью Python HTTP сервера..."
    cd front
    python3 -m http.server 8080 &
    FRONTEND_PID=$!
    echo "✓ Frontend запущен (PID: $FRONTEND_PID)"
    echo "✓ Сайт доступен на http://localhost:8080"
    
    sleep 2
    
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8080
    elif command -v open &> /dev/null; then
        open http://localhost:8080
    fi
    
    echo ""
    echo "================================"
    echo "Сайт запущен!"
    echo "Backend: http://localhost:3000"
    echo "Frontend: http://localhost:8080"
    echo "================================"
    echo ""
    echo "Нажмите Ctrl+C для остановки"
    
    trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
    wait
else
    FRONT_PATH="$(pwd)/front/index.html"
    echo "✓ Откройте файл в браузере:"
    echo "   file://$FRONT_PATH"
    
    if command -v xdg-open &> /dev/null; then
        xdg-open "$FRONT_PATH"
    elif command -v open &> /dev/null; then
        open "$FRONT_PATH"
    fi
    
    echo ""
    echo "Нажмите Ctrl+C для остановки backend сервера"
    wait $BACKEND_PID
fi
