const API_URL = 'http://localhost:3000';

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageDiv = document.getElementById('message');
    
    // Проверка совпадения паролей
    if (password !== confirmPassword) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'Пароли не совпадают!';
        return;
    }
    
    // Проверка длины пароля
    if (password.length < 6) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'Пароль должен содержать минимум 6 символов!';
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            messageDiv.className = 'message success';
            messageDiv.textContent = 'Регистрация успешна! Перенаправление на страницу входа...';
            
            // Перенаправляем на страницу входа
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            messageDiv.className = 'message error';
            messageDiv.textContent = data.message || 'Ошибка регистрации';
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'Ошибка подключения к серверу';
        console.error('Error:', error);
    }
});
