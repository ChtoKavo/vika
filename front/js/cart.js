const API_URL = 'http://localhost:3000';

// Проверка авторизации
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');

if (!token) {
    window.location.href = 'login.html';
}

// Отображение информации о пользователе
document.getElementById('userInfo').textContent = `${username}`;

// Выход
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('cart');
    window.location.href = 'login.html';
});

// Получение корзины из localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Сохранение корзины в localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Отображение корзины
function displayCart() {
    const cart = getCart();
    const cartContent = document.getElementById('cartContent');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h2>Ваша корзина пуста</h2>
                <p>Добавьте товары из каталога</p>
                <a href="products.html" class="btn-primary" style="display: inline-block; margin-top: 20px; text-decoration: none;">
                    Перейти к покупкам
                </a>
            </div>
        `;
        return;
    }
    
    let totalPrice = 0;
    
    const cartItemsHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        return `
            <div class="cart-item">
                ${item.image_url 
                    ? `<img src="${item.image_url}" alt="${item.name}" class="cart-item-image" style="width: 100px; height: 100px; object-fit: cover; border-radius: 10px;">`
                    : `<div class="cart-item-image">${item.name.substring(0, 3)}</div>`
                }
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-description">${item.description}</div>
                    <div class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">Удалить</button>
                </div>
            </div>
        `;
    }).join('');
    
    cartContent.innerHTML = `
        <div class="cart-items">
            ${cartItemsHTML}
        </div>
        
        <div class="cart-summary">
            <div class="summary-row">
                <span>Товары (${cart.length}):</span>
                <span>${totalPrice.toLocaleString('ru-RU')} ₽</span>
            </div>
            <div class="summary-row">
                <span>Доставка:</span>
                <span>Бесплатно</span>
            </div>
            <div class="summary-row total">
                <span>Итого:</span>
                <span>${totalPrice.toLocaleString('ru-RU')} ₽</span>
            </div>
            
            <div class="checkout-actions">
                <button class="btn-primary btn-checkout" onclick="checkout()">
                    Оформить заказ
                </button>
                <a href="products.html" class="btn-primary btn-continue" style="text-decoration: none; text-align: center; line-height: 40px;">
                    Продолжить покупки
                </a>
            </div>
        </div>
    `;
}

// Обновление количества товара
function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        
        saveCart(cart);
        displayCart();
    }
}

// Удаление товара из корзины
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    displayCart();
}

// Оформление заказа
function checkout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    
    // Здесь можно добавить отправку заказа на сервер
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (confirm(`Оформить заказ на сумму ${totalAmount.toLocaleString('ru-RU')} ₽?`)) {
        // Очистка корзины
        localStorage.removeItem('cart');
        
        alert('Заказ успешно оформлен! Спасибо за покупку!');
        window.location.href = 'products.html';
    }
}

// Загружаем корзину при загрузке страницы
displayCart();
