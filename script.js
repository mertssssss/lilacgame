// Массив товаров (настольные игры)
const products = [
    {
        id: 1,
        name: "Монополия",
        description: "Классическая экономическая стратегия о торговле недвижимостью. Для 2-6 игроков.",
        price: 6849,
        image: "media/game1.jpg",
        imageWebp: "media/game1.webp"
    },
    {
        id: 2,
        name: "Каркассон",
        description: "Строительство средневековых городов и дорог. Для 2-5 игроков.",
        price: 1970,
        image: "media/game2.jpg",
        imageWebp: "media/game2.webp"
    },
    {
        id: 3,
        name: "Манчкин",
        description: "Юмористическая карточная RPG-игра. Для 3-6 игроков.",
        price: 1789,
        image: "media/game3.jpg",
        imageWebp: "media/game3.webp"
    },
    {
        id: 4,
        name: "Ticket to Ride",
        description: "Железнодорожная стратегия по строительству маршрутов. Для 2-5 игроков.",
        price: 3989,
        image: "media/game4.jpg",
        imageWebp: "media/game4.webp"
    },
    {
        id: 5,
        name: "Имаджинариум",
        description: "Ассоциативная игра для развития воображения. Для 4-7 игроков.",
        price: 2289,
        image: "media/game5.jpg",
        imageWebp: "media/game5.webp"
    }
];

// Состояние корзины
let cart = [];

// Получение DOM-элементов
const productsContainer = document.getElementById('products-container');
const cartItemsEl = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

// Функция отображения каталога
function renderCatalog() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <picture>
                <source srcset="${product.imageWebp}" type="image/webp">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </picture>
            <h3>🎲 ${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">${product.price.toLocaleString('ru-RU')} ₽</p>
            <button onclick="addToCart(${product.id})" 
                    onmouseover="this.innerHTML='🛒 В корзину'" 
                    onmouseout="this.innerHTML='🎁 В корзину'">
                🎁 В корзину
            </button>
        `;
        productsContainer.appendChild(card);
    });
}

// Функция добавления товара в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.product.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Анимация добавления
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.style.transform = 'scale(1.3)';
    cartBtn.style.backgroundColor = '#ff4081';
    
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
        cartBtn.style.backgroundColor = '';
    }, 300);
    
    // Визуальная обратная связь
    const button = event.target;
    button.style.background = 'linear-gradient(135deg, #8a2be2 0%, #ff4081 100%)';
    button.innerHTML = '✅ Добавлено!';
    
    setTimeout(() => {
        button.style.background = '';
        button.innerHTML = '🎁 В корзину';
    }, 1000);
}

// Функция обновления интерфейса корзины
function updateCartUI() {
    // Обновляем счетчик
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalCount;
    
    // Добавляем анимацию к счетчику при изменении
    if (totalCount > 0) {
        cartCountEl.style.transform = 'scale(1.5)';
        setTimeout(() => {
            cartCountEl.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Обновляем содержимое модального окна (если открыто)
    renderCartItems();
    updateTotalPrice();
    
    // Сохраняем в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Функция отображения товаров в корзине
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div style="text-align: center; padding: 3rem 1rem;">
                <div style="font-size: 4rem; color: #e8d6ff; margin-bottom: 1rem;">🛒</div>
                <p style="color: #9c27b0; font-size: 1.2rem; margin-bottom: 0.5rem;">Корзина пуста</p>
                <p style="color: #888; font-size: 0.9rem;">Добавьте игры из каталога, чтобы начать покупки!</p>
            </div>
        `;
    } else {
        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>🎲 <strong>${item.product.name}</strong> × ${item.quantity}</span>
                <span>${(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
            </div>
        `).join('');
    }
}

// Функция подсчета общей суммы
function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    totalPriceEl.textContent = `${total.toLocaleString('ru-RU')} ₽`;
    
    // Добавляем скидку при большой сумме
    const discountInfo = document.querySelector('.discount-info');
    if (total >= 5000) {
        if (!discountInfo) {
            const discountElement = document.createElement('p');
            discountElement.className = 'discount-info';
            discountElement.innerHTML = '🎉 <strong>Поздравляем!</strong> Вы получили бесплатную доставку!';
            discountElement.style.cssText = 'text-align: center; color: #ff4081; font-size: 0.9rem; margin: 0.5rem 0;';
            totalPriceEl.parentElement.insertBefore(discountElement, totalPriceEl.nextSibling);
        }
    } else if (discountInfo) {
        discountInfo.remove();
    }
}

// Управление модальным окном
cartBtn.addEventListener('click', () => {
    cartModal.classList.remove('hidden');
    renderCartItems();
    updateTotalPrice();
    document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.add('hidden');
    document.body.style.overflow = ''; // Разблокируем скролл страницы
});

// Закрытие по клику вне окна
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
});

// Функциональность кнопки "Оформить заказ"
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('🎮 Ваша корзина пуста!\n\nДобавьте игры из каталога, чтобы оформить заказ.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const gameCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const gamesList = cart.map(item => `• ${item.product.name} × ${item.quantity}`).join('\n');
    
    // Красивое модальное окно подтверждения
    const confirmationHTML = `
        <div style="background: linear-gradient(135deg, #8a2be2, #ff4081); color: white; padding: 20px; border-radius: 15px; text-align: center; max-width: 400px; margin: 0 auto;">
            <h2 style="margin: 0 0 15px 0;">🎉 Заказ оформлен!</h2>
            <p><strong>Игр в заказе:</strong> ${gameCount} шт.</p>
            <p><strong>Общая сумма:</strong> ${total.toLocaleString('ru-RU')} ₽</p>
            ${total >= 5000 ? '<p style="background: white; color: #8a2be2; padding: 5px; border-radius: 5px; margin: 10px 0;">🎁 Бесплатная доставка!</p>' : ''}
            <p>Спасибо за покупку! Скоро с вами свяжется наш менеджер.</p>
        </div>
    `;
    
    // Создаем кастомное модальное окно
    const customModal = document.createElement('div');
    customModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(138, 43, 226, 0.95);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        backdrop-filter: blur(10px);
    `;
    
    customModal.innerHTML = confirmationHTML;
    
    // Кнопка закрытия
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Закрыть';
    closeBtn.style.cssText = `
        background: white;
        color: #8a2be2;
        border: none;
        padding: 10px 30px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: bold;
        margin-top: 20px;
        cursor: pointer;
        transition: all 0.3s;
    `;
    
    closeBtn.onmouseover = () => {
        closeBtn.style.background = '#ff4081';
        closeBtn.style.color = 'white';
        closeBtn.style.transform = 'scale(1.05)';
    };
    
    closeBtn.onmouseout = () => {
        closeBtn.style.background = 'white';
        closeBtn.style.color = '#8a2be2';
        closeBtn.style.transform = 'scale(1)';
    };
    
    closeBtn.onclick = () => {
        document.body.removeChild(customModal);
    };
    
    customModal.querySelector('div').appendChild(closeBtn);
    document.body.appendChild(customModal);
    
    // Автоматическое закрытие через 5 секунд
    setTimeout(() => {
        if (document.body.contains(customModal)) {
            document.body.removeChild(customModal);
        }
    }, 5000);
    
    // Очищаем корзину
    cart = [];
    updateCartUI();
    cartModal.classList.add('hidden');
    document.body.style.overflow = '';
});

// Загрузка корзины из localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    loadCartFromStorage();
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Добавляем украшающие элементы
    const header = document.querySelector('header h1');
    if (header) {
        const sparkle = document.createElement('span');
        sparkle.textContent = ' ✨';
        sparkle.style.cssText = 'animation: sparkle 1.5s infinite; display: inline-block;';
        header.appendChild(sparkle);
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkle {
                0%, 100% { opacity: 1; transform: scale(1); }
                50% { opacity: 0.5; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
});