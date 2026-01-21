# 🛒 Интернет-магазин электроники

Полнофункциональный интернет-магазин с системой авторизации, регистрации и каталогом товаров.

## 📋 Структура проекта

```
test/
├── back/                    # Backend сервер
│   ├── index.js            # Основной файл сервера
│   ├── package.json        # Зависимости Node.js
│   ├── .env                # Конфигурация базы данных
│   ├── database.json       # JSON база данных (для разработки)
│   ├── database.sql        # SQL скрипт для MySQL
│   └── database_info.txt   # Информация о базе данных
│
└── front/                   # Frontend приложение
    ├── index.html          # Главная страница
    ├── css/
    │   └── style.css       # Стили
    ├── js/
    │   ├── login.js        # Логика входа
    │   ├── register.js     # Логика регистрации
    │   └── products.js     # Логика каталога товаров
    └── pages/
        ├── login.html      # Страница входа
        ├── register.html   # Страница регистрации
        └── products.html   # Страница товаров
```

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
cd back
npm install
```

### 2. Настройка базы данных

#### Вариант A: Использование JSON базы данных (для разработки)

База данных `database.json` создастся автоматически при первом запуске сервера.

#### Вариант B: Использование MySQL

1. Подключитесь к MySQL серверу:
```bash
mysql -h 151.247.196.66 -u admin -p
# Пароль: qweasdzxc
```

2. Выполните SQL скрипт:
```bash
mysql -h 151.247.196.66 -u admin -p < database.sql
```

3. Раскомментируйте код работы с MySQL в `back/index.js`

### 3. Запуск сервера

```bash
# Разработка с автоперезагрузкой
npm run dev

# Или обычный запуск
npm start
```

Сервер запустится на `http://localhost:3000`

### 4. Открытие фронтенда

Откройте файл `front/index.html` в браузере или используйте Live Server:

```bash
cd front
python -m http.server 8000
# Или используйте любой другой локальный сервер
```

Откройте `http://localhost:8000` в браузере.

## 🔧 Конфигурация

### Backend (.env)

```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# MySQL настройки
DB_HOST=151.247.196.66
DB_USER=admin
DB_PASSWORD=qweasdzxc
DB_NAME=shop_database
DB_PORT=3306
```

### Frontend (js файлы)

Если сервер запущен на другом порту, измените `API_URL` в файлах:
- `front/js/login.js`
- `front/js/register.js`
- `front/js/products.js`

```javascript
const API_URL = 'http://localhost:3000';
```

## 📱 Функционал

### ✅ Реализовано

- **Регистрация пользователей**
  - Проверка уникальности логина и email
  - Хеширование паролей (bcrypt)
  - Валидация данных

- **Авторизация**
  - JWT токены
  - Сессии пользователей
  - Защита роутов

- **Каталог товаров**
  - Отображение карточек товаров
  - Адаптивный дизайн
  - Защищенный доступ

- **Безопасность**
  - CORS настройки
  - JWT аутентификация
  - Защита от SQL инъекций
  - Хеширование паролей

## 🔐 API Endpoints

### Публичные маршруты

```
POST /api/register
Body: { username, email, password }
Response: { message, userId }

POST /api/login
Body: { username, password }
Response: { message, token, username }
```

### Защищенные маршруты

```
GET /api/products
Headers: { Authorization: 'Bearer <token>' }
Response: [{ id, name, description, price }]
```

## 🎨 Технологии

### Backend
- Node.js
- Express.js
- bcrypt (хеширование паролей)
- jsonwebtoken (JWT токены)
- mysql2 (MySQL драйвер)
- dotenv (переменные окружения)
- cors (Cross-Origin Resource Sharing)

### Frontend
- HTML5
- CSS3 (Flexbox, Grid)
- Vanilla JavaScript
- Fetch API

## 📝 Использование

1. **Регистрация**: Перейдите на страницу регистрации и создайте аккаунт
2. **Вход**: Войдите используя свои учетные данные
3. **Просмотр товаров**: После входа откроется каталог товаров
4. **Выход**: Нажмите кнопку "Выйти" для завершения сессии

## 🔄 Разработка

### Добавление новых товаров

#### JSON база данных
Отредактируйте `back/database.json`:
```json
{
  "products": [
    {
      "id": 7,
      "name": "Новый товар",
      "description": "Описание",
      "price": 9990
    }
  ]
}
```

#### MySQL база данных
```sql
INSERT INTO products (name, description, price, stock) 
VALUES ('Новый товар', 'Описание', 9990.00, 10);
```

### Запуск в режиме разработки

```bash
cd back
npm run dev
```

Nodemon автоматически перезапустит сервер при изменении файлов.

## 🐛 Отладка

### Проверка работы сервера
```bash
curl http://localhost:3000/api/products
# Должна вернуться ошибка 401 (требуется токен)
```

### Проверка регистрации
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"123456"}'
```

## 📦 Зависимости

```json
{
  "bcrypt": "^6.0.0",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.2.1",
  "jsonwebtoken": "^9.0.2",
  "mysql2": "^3.6.5",
  "nodemon": "^3.1.11"
}
```

## 🔒 Безопасность

- ❌ Не храните `.env` файл в системе контроля версий
- ✅ Используйте сильные пароли для JWT_SECRET
- ✅ Включите HTTPS в production
- ✅ Регулярно обновляйте зависимости
- ✅ Валидируйте все входящие данные

## 📄 Лицензия

ISC

## 👨‍💻 Автор

Создано для обучения веб-разработке

---

**Примечание**: Это демо-проект. Для production использования требуется дополнительная настройка безопасности и оптимизация.
