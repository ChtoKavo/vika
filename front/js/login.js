const API_URL = 'http://localhost:3000';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');
    
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            messageDiv.className = 'message success';
            messageDiv.textContent = 'Вход выполнен успешно!';
            
            // Сохраняем токен и информацию о пользователе
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            
            // Перенаправляем на страницу товаров
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 1000);
        } else {
            messageDiv.className = 'message error';
            messageDiv.textContent = data.message || 'Ошибка входа';
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'Ошибка подключения к серверу';
        console.error('Error:', error);
    }
});
