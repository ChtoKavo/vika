const API_URL = 'http://localhost:3000';

// Проверка авторизации
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');

if (!token) {
    window.location.href = 'login.html';
}

// Отображение информации о пользователе
document.getElementById('userInfo').textContent = `Привет, ${username}!`;

// Обновление счетчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Выход
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('cart');
    window.location.href = 'login.html';
});

// Загрузка товаров
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/api/products`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (!response.ok) {
            if (response.status === 401) {
                // Токен недействителен
                localStorage.removeItem('token');
                localStorage.removeItem('username');
                window.location.href = 'login.html';
                return;
            }
            throw new Error('Ошибка загрузки товаров');
        }
        
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('productsGrid').innerHTML = 
            '<p style="color: white; text-align: center;">Ошибка загрузки товаров</p>';
    }
}

// Отображение товаров
function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="color: white; text-align: center;">Товары не найдены</p>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            ${product.image_url 
                ? `<img src="${product.image_url}" alt="${product.name}" class="product-image" style="width: 100%; height: 250px; object-fit: cover;">`
                : `<div class="product-image">${product.name}</div>`
            }
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">${product.price} ₽</div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}

// Добавление в корзину
function addToCart(productId) {
    // Получаем текущую корзину
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Находим товар в списке products
    fetch(`${API_URL}/api/products`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    .then(response => response.json())
    .then(products => {
        const product = products.find(p => p.id === productId);
        
        if (!product) {
            alert('Товар не найден');
            return;
        }
        
        // Проверяем, есть ли товар уже в корзине
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                image_url: product.image_url || null,
                quantity: 1
            });
        }
        
        // Сохраняем корзину
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Обновляем счетчик
        updateCartCount();
        
        // Показываем уведомление
        alert(`${product.name} добавлен в корзину!`);
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Ошибка при добавлении товара в корзину');
    });
}

// Загружаем товары при загрузке страницы
loadProducts();
updateCartCount();
