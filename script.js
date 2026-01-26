// Mock Products Database
const products = {
    mens: [
        { id: 1, name: 'Classic T-Shirt', price: 29.99, category: 'Men\'s Wear', emoji: '👔' },
        { id: 2, name: 'Denim Jeans', price: 79.99, category: 'Men\'s Wear', emoji: '👖' },
        { id: 3, name: 'Casual Shirt', price: 49.99, category: 'Men\'s Wear', emoji: '👕' },
        { id: 4, name: 'Hoodie', price: 59.99, category: 'Men\'s Wear', emoji: '🧥' },
        { id: 5, name: 'Shorts', price: 39.99, category: 'Men\'s Wear', emoji: '👕' },
        { id: 6, name: 'Polo Shirt', price: 44.99, category: 'Men\'s Wear', emoji: '👔' },
    ],
    womens: [
        { id: 7, name: 'Summer Dress', price: 59.99, category: 'Women\'s Wear', emoji: '👗' },
        { id: 8, name: 'Designer Jeans', price: 89.99, category: 'Women\'s Wear', emoji: '👖' },
        { id: 9, name: 'Elegant Blouse', price: 49.99, category: 'Women\'s Wear', emoji: '👚' },
        { id: 10, name: 'Casual Sweater', price: 54.99, category: 'Women\'s Wear', emoji: '🧶' },
        { id: 11, name: 'Skirt', price: 44.99, category: 'Women\'s Wear', emoji: '👗' },
        { id: 12, name: 'Cardigans', price: 64.99, category: 'Women\'s Wear', emoji: '🧥' },
    ],
    children: [
        { id: 13, name: 'Kids T-Shirt', price: 19.99, category: 'Children\'s Wear', emoji: '👕' },
        { id: 14, name: 'Kids Jeans', price: 39.99, category: 'Children\'s Wear', emoji: '👖' },
        { id: 15, name: 'Colorful Top', price: 24.99, category: 'Children\'s Wear', emoji: '👕' },
        { id: 16, name: 'Kids Hoodie', price: 34.99, category: 'Children\'s Wear', emoji: '🧥' },
        { id: 17, name: 'Play Shorts', price: 22.99, category: 'Children\'s Wear', emoji: '👖' },
        { id: 18, name: 'Striped Shirt', price: 19.99, category: 'Children\'s Wear', emoji: '👕' },
    ]
};

let currentCategory = 'mens';
let cartItems = [];

// DOM Elements
const authContainer = document.getElementById('authContainer');
const dashboardContainer = document.getElementById('dashboardContainer');
const loginToggle = document.getElementById('loginToggle');
const registerToggle = document.getElementById('registerToggle');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const productsGrid = document.getElementById('productsGrid');
const miniDashboard = document.getElementById('miniDashboard');
const closeMiniBtn = document.querySelector('.close-mini-dashboard');
const logoutBtn = document.querySelector('.logout-btn');
const addToCartBtn = document.querySelector('.btn-add-cart');
const buyNowBtn = document.querySelector('.btn-buy-now');
const cartCount = document.querySelector('.cart-count');
const categoryBtns = document.querySelectorAll('.category');

// ============ AUTH HANDLERS ============
loginToggle.addEventListener('click', () => {
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
    loginToggle.classList.add('active');
    registerToggle.classList.remove('active');
});

registerToggle.addEventListener('click', () => {
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
    registerToggle.classList.add('active');
    loginToggle.classList.remove('active');
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        showDashboard();
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (name && email && password && password === confirmPassword) {
        showDashboard();
    } else if (password !== confirmPassword) {
        alert('Passwords do not match!');
    }
});

// ============ DASHBOARD HANDLERS ============
function showDashboard() {
    authContainer.style.display = 'none';
    dashboardContainer.style.display = 'flex';
    renderProducts(currentCategory);
}

function showAuthentication() {
    authContainer.style.display = 'flex';
    dashboardContainer.style.display = 'none';
    miniDashboard.style.display = 'none';
    loginForm.reset();
    registerForm.reset();
}

logoutBtn.addEventListener('click', showAuthentication);

// ============ CATEGORY HANDLERS ============
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentCategory = btn.dataset.category;
        renderProducts(currentCategory);
    });
});

// ============ PRODUCTS HANDLERS ============
function renderProducts(category) {
    productsGrid.innerHTML = '';
    const items = products[category];

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="product-btn">View</button>
            </div>
        `;

        card.querySelector('.product-btn').addEventListener('click', () => {
            showMiniDashboard(product);
        });

        productsGrid.appendChild(card);
    });
}

// ============ MINI DASHBOARD HANDLERS ============
function showMiniDashboard(product) {
    miniDashboard.style.display = 'block';
    document.getElementById('miniImage').textContent = product.emoji;
    document.getElementById('miniName').textContent = product.name;
    document.getElementById('miniCategory').textContent = product.category;
    document.getElementById('miniPrice').textContent = product.price.toFixed(2);
    document.getElementById('quantity').value = 1;
    document.getElementById('sizeSelect').value = 'M';
    document.getElementById('colorSelect').value = 'Black';

    // Store current product for cart operations
    miniDashboard.dataset.productId = product.id;
    miniDashboard.dataset.productName = product.name;
    miniDashboard.dataset.productPrice = product.price;
}

closeMiniBtn.addEventListener('click', () => {
    miniDashboard.style.display = 'none';
});

// ============ QUANTITY CONTROLS ============
const quantityInput = document.getElementById('quantity');
const increaseQtyBtn = document.getElementById('increaseQty');
const decreaseQtyBtn = document.getElementById('decreaseQty');

increaseQtyBtn.addEventListener('click', () => {
    let value = parseInt(quantityInput.value);
    if (value < 10) {
        quantityInput.value = value + 1;
    }
});

decreaseQtyBtn.addEventListener('click', () => {
    let value = parseInt(quantityInput.value);
    if (value > 1) {
        quantityInput.value = value - 1;
    }
});

// ============ CART HANDLERS ============
addToCartBtn.addEventListener('click', () => {
    const productId = miniDashboard.dataset.productId;
    const productName = miniDashboard.dataset.productName;
    const productPrice = parseFloat(miniDashboard.dataset.productPrice);
    const quantity = parseInt(quantityInput.value);
    const size = document.getElementById('sizeSelect').value;
    const color = document.getElementById('colorSelect').value;

    const cartItem = {
        id: productId,
        name: productName,
        price: productPrice,
        quantity,
        size,
        color
    };

    cartItems.push(cartItem);
    updateCartCount();
    miniDashboard.style.display = 'none';

    // Show success message
    showNotification('Added to cart! ✓');
});

buyNowBtn.addEventListener('click', () => {
    showNotification('Proceeding to checkout... 🛒');
    setTimeout(() => {
        miniDashboard.style.display = 'none';
    }, 1500);
});

// ============ UTILITY FUNCTIONS ============
function updateCartCount() {
    let totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #667eea;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        animation: slideInNotif 0.3s ease;
        z-index: 300;
    `;
    notification.textContent = message;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInNotif {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInNotif 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialize with loading the login page
window.addEventListener('load', () => {
    // Reset to login on page load
    loginForm.classList.add('active');
    loginToggle.classList.add('active');
});
