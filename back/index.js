const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

// Мидлы
app.use(cors());
app.use(express.json());

// Настройка пула подключений к MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Проверка подключения к базе данных
async function checkDatabaseConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✓ Успешное подключение к MySQL базе данных');
        console.log(`✓ База данных: ${process.env.DB_NAME}`);
        console.log(`✓ Хост: ${process.env.DB_HOST}`);
        connection.release();
        return true;
    } catch (error) {
        console.error('✗ Ошибка подключения к базе данных:', error.message);
        return false;
    }
}

// Middleware для проверки токена
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Токен не предоставлен' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Недействительный токен' });
        }
        req.user = user;
        next();
    });
}

// API Routes

// Регистрация
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Валидация
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Все поля обязательны' });
        }

        // Проверка существующего пользователя
        const [existingUsers] = await pool.query(
            'SELECT id FROM users WHERE username = ? OR email = ?',
            [username, email]
        );

        if (existingUsers.length > 0) {
            return res.status(400).json({ message: 'Пользователь с таким логином или email уже существует' });
        }

        // Хеширование пароля
        const hashedPassword = await bcrypt.hash(password, 10);

        // Создание нового пользователя
        const [result] = await pool.query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );

        res.status(201).json({ 
            message: 'Регистрация успешна', 
            userId: result.insertId 
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Вход
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Валидация
        if (!username || !password) {
            return res.status(400).json({ message: 'Все поля обязательны' });
        }

        // Поиск пользователя
        const [users] = await pool.query(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );

        if (users.length === 0) {
            return res.status(401).json({ message: 'Неверный логин или пароль' });
        }

        const user = users[0];

        // Проверка пароля
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Неверный логин или пароль' });
        }

        // Создание токена
        const token = jwt.sign(
            { id: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Вход выполнен успешно',
            token,
            username: user.username
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Получение товаров (требуется авторизация)
app.get('/api/products', authenticateToken, async (req, res) => {
    try {
        const [products] = await pool.query('SELECT * FROM products');
        res.json(products);
    } catch (error) {
        console.error('Products error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Запуск сервера
async function startServer() {
    const dbConnected = await checkDatabaseConnection();
    
    if (!dbConnected) {
        console.error('✗ Не удалось подключиться к базе данных. Проверьте настройки в .env файле');
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`✓ Сервер запущен на порту ${PORT}`);
        console.log(`✓ API доступен по адресу http://localhost:${PORT}`);
    });
}

startServer();
