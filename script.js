// Mahsulotlar ma'lumotlari
const products = [
    {
        id: 1,
        name: "Classic Erkaklar Ko'ylagi",
        price: 189000,
        originalPrice: 229000,
        category: "erkak",
        subcategory: "ko'ylaklar",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "Premium sifatli klassik erkaklar ko'ylagi. 100% paxta, nafas oluvchi material. Ofis va kundalik foydalanish uchun ideal.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Qora", "Oq", "Ko'k", "Kulrang"],
        rating: 4.5,
        reviews: 125,
        badge: "Yangi",
        inStock: true,
        sku: "MB-001-2024"
    },
    {
        id: 2,
        name: "Elegant Ayollar Ko'ylagi",
        price: 215000,
        originalPrice: 0,
        category: "ayol",
        subcategory: "ko'ylaklar",
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "Zamonaviy dizayndagi ayollar ko'ylagi. Premium viskoza, yumshoq va qulay. Rasmiy va norasmiy tadbirlar uchun mos.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Qizil", "Pushti", "Oq", "Moviy"],
        rating: 4.8,
        reviews: 98,
        badge: "Premium",
        inStock: true,
        sku: "MB-002-2024"
    },
    {
        id: 3,
        name: "Sport Bolalar Kostyumi",
        price: 145000,
        originalPrice: 189000,
        category: "bola",
        subcategory: "sport",
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "Bolalar uchun qulay sport kostyumi. Yuqori sifatli material, tez quriydi, harakatni cheklamaydi.",
        sizes: ["6Y", "8Y", "10Y", "12Y", "14Y"],
        colors: ["Ko'k", "Qizil", "Yashil", "Sariq"],
        rating: 4.3,
        reviews: 67,
        badge: "Chegirma",
        inStock: true,
        sku: "MB-003-2024"
    },
    {
        id: 4,
        name: "Premium Jinsi Shim",
        price: 220000,
        originalPrice: 0,
        category: "erkak",
        subcategory: "shimlar",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "Yuqori sifatli denimdan tayyorlangan klassik jinsi shim. Uzoq muddatli foydalanishga mo'ljallangan.",
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: ["Ko'k", "Qora", "Kulrang"],
        rating: 4.6,
        reviews: 156,
        badge: "",
        inStock: true,
        sku: "MB-004-2024"
    },
    {
        id: 5,
        name: "Yozlik Ayollar Ko'ylagi",
        price: 165000,
        originalPrice: 199000,
        category: "ayol",
        subcategory: "ko'ylaklar",
        image: "https://buka.uz/wp-content/uploads/2020/11/synt_grey-2.jpg",
        images: [
            "https://buka.uz/wp-content/uploads/2020/11/synt_grey-2.jpg",
            "https://buka.uz/wp-content/uploads/2020/11/synt_grey-2.jpg",
            "https://buka.uz/wp-content/uploads/2020/11/synt_grey-2.jpg"
        ],
        description: "Yengil yozlik ko'ylak. Tabiiy material, ajoyib dizayn. Issiq kunlar uchun ideal tanlov.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Oq", "Sariq", "Pushti", "Moviy"],
        rating: 4.4,
        reviews: 89,
        badge: "Yangi",
        inStock: true,
        sku: "MB-005-2024"
    },
    {
        id: 6,
        name: "Bolalar Futbolkalar To'plami",
        price: 99000,
        originalPrice: 129000,
        category: "bola",
        subcategory: "futbolkalar",
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "3 ta futbolkadan iborat to'plam. Sifatli paxta, yumshoq va qulay. Tez-tez yuvishga chidamli.",
        sizes: ["4Y", "6Y", "8Y", "10Y"],
        colors: ["Oq", "Ko'k", "Yashil", "Multicolor"],
        rating: 4.7,
        reviews: 203,
        badge: "To'plam",
        inStock: true,
        sku: "MB-006-2024"
    },
    {
        id: 7,
        name: "Classic Soat",
        price: 275000,
        originalPrice: 0,
        category: "aksesuar",
        subcategory: "soatlar",
        image: "https://castore.uz/upload/iblock/b7b/eynjanqj41229mmuvzu5m27zpltzsfw5/smart-chasy-apple-watch-series-11-gps-42mm-rose-meu04rk-a.jpg",
        images: [
            "https://castore.uz/upload/iblock/b7b/eynjanqj41229mmuvzu5m27zpltzsfw5/smart-chasy-apple-watch-series-11-gps-42mm-rose-meu04rk-a.jpg",
            "https://castore.uz/upload/iblock/b7b/eynjanqj41229mmuvzu5m27zpltzsfw5/smart-chasy-apple-watch-series-11-gps-42mm-rose-meu04rk-a.jpg",
            "https://castore.uz/upload/iblock/b7b/eynjanqj41229mmuvzu5m27zpltzsfw5/smart-chasy-apple-watch-series-11-gps-42mm-rose-meu04rk-a.jpg"
        ],
        description: "Elegant dizayndagi erkaklar soati. Zanglamas po'lat, suv o'tkazmaydi. Har qanday uslubga mos keladi.",
        sizes: ["S", "M", "L"],
        colors: ["Oltin", "Kumush", "Qora"],
        rating: 4.9,
        reviews: 45,
        badge: "Premium",
        inStock: true,
        sku: "MB-007-2024"
    },
    {
        id: 8,
        name: "Sport Krossovkalar",
        price: 189000,
        originalPrice: 249000,
        category: "poyabzal",
        subcategory: "krossovkalar",
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
        ],
        description: "Zamonaviy sport krossovkalari. Yengil va qulay, aşınmaya bardoshli. Yugurish va kundalik foydalanish uchun.",
        sizes: ["39", "40", "41", "42", "43", "44"],
        colors: ["Oq", "Qora", "Ko'k"],
        rating: 4.5,
        reviews: 167,
        badge: "Chegirma",
        inStock: true,
        sku: "MB-008-2024"
    }
];

// DOM elementlari
const productGrid = document.getElementById('productGrid');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartShipping = document.getElementById('cartShipping');
const checkoutBtn = document.getElementById('checkoutBtn');
const continueShopping = document.getElementById('continueShopping');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const notification = document.getElementById('notification');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const searchToggle = document.querySelector('.search-toggle');
const searchBarContainer = document.querySelector('.search-bar-container');
const backToTop = document.getElementById('backToTop');
const loadMoreBtn = document.getElementById('loadMoreBtn');

// State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let currentSort = 'default';
let currentPage = 1;
const productsPerPage = 8;
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    loadProducts();
    updateCart();
    initBackToTop();
    initSearch();
    initWishlist();
});

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    // Auto slide
    setInterval(nextSlide, 5000);
}

// Load Products
function loadProducts() {
    productGrid.innerHTML = '';

    // Filter products
    let filteredProducts = filterProducts();

    // Sort products
    filteredProducts = sortProducts(filteredProducts);

    // Pagination
    const start = 0;
    const end = currentPage * productsPerPage;
    const paginatedProducts = filteredProducts.slice(start, end);

    // Render products
    paginatedProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });

    // Hide load more if no more products
    if (end >= filteredProducts.length) {
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    } else {
        if (loadMoreBtn) loadMoreBtn.style.display = 'inline-block';
    }
}

// Filter Products
function filterProducts() {
    let filtered = [...products];

    if (currentFilter !== 'all') {
        if (currentFilter === 'yangi') {
            filtered = filtered.filter(p => p.badge === 'Yangi');
        } else if (currentFilter === 'chegirma') {
            filtered = filtered.filter(p => p.originalPrice > 0);
        } else {
            filtered = filtered.filter(p => p.category === currentFilter);
        }
    }

    return filtered;
}

// Sort Products
function sortProducts(products) {
    const sorted = [...products];

    switch (currentSort) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Default sorting (featured)
            sorted.sort((a, b) => b.id - a.id);
    }

    return sorted;
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const discount = product.originalPrice ?
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    const badgeClass = product.badge === 'Chegirma' ? 'sale' :
                      product.badge === 'Yangi' ? 'new' : '';

    card.innerHTML = `
        ${product.badge ? `<div class="product-badge ${badgeClass}">${product.badge}</div>` : ''}
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-overlay">
                <button class="overlay-btn quick-view" data-id="${product.id}" title="Tez ko'rish">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="overlay-btn add-to-wishlist" data-id="${product.id}" title="Sevimlilar">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.subcategory || product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-rating">
                <div class="stars">
                    ${getStarRating(product.rating)}
                </div>
                <span class="reviews">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="current-price">${product.price.toLocaleString()} so'm</span>
                ${product.originalPrice ? `
                    <span class="original-price">${product.originalPrice.toLocaleString()} so'm</span>
                    <span class="discount">-${discount}%</span>
                ` : ''}
            </div>
            <div class="product-actions">
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-shopping-bag"></i> Savatga
                </button>
                <button class="wishlist-btn" data-id="${product.id}">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    // Event Listeners
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            openProductModal(product);
        }
    });

    const addToCartBtn = card.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product.id);
    });

    const wishlistBtn = card.querySelector('.wishlist-btn');
    wishlistBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
    });

    const quickViewBtn = card.querySelector('.quick-view');
    if (quickViewBtn) {
        quickViewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openQuickView(product);
        });
    }

    return card;
}

// Get Star Rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Open Product Modal
function openProductModal(product) {
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDescription = document.getElementById('modalDescription');
    const modalCategory = document.getElementById('modalCategory');
    const modalRating = document.getElementById('modalRating');
    const modalCategoryLink = document.getElementById('modalCategoryLink');
    const sizeButtons = document.getElementById('sizeButtons');
    const colorButtons = document.getElementById('colorButtons');
    const stockStatus = document.getElementById('stockStatus');
    const quantityInput = document.getElementById('quantityInput');

    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalTitle.textContent = product.name;
    modalCategory.textContent = product.subcategory || product.category;
    modalCategoryLink.textContent = product.category;
    modalCategoryLink.href = '#';

    // Rating
    modalRating.innerHTML = getStarRating(product.rating);

    // Price
    if (product.originalPrice) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        modalPrice.innerHTML = `
            ${product.price.toLocaleString()} so'm
            <span style="text-decoration: line-through; color: var(--gray); font-size: 1.2rem; margin-left: 1rem;">
                ${product.originalPrice.toLocaleString()} so'm
            </span>
            <span style="color: var(--success); font-size: 1.2rem; margin-left: 1rem;">-${discount}%</span>
        `;
    } else {
        modalPrice.textContent = `${product.price.toLocaleString()} so'm`;
    }

    modalDescription.textContent = product.description;

    // Stock Status
    stockStatus.textContent = product.inStock ? 'Mavjud' : 'Tugagan';
    stockStatus.style.color = product.inStock ? 'var(--success)' : 'var(--danger)';

    // Size buttons
    sizeButtons.innerHTML = '';
    product.sizes.forEach(size => {
        const button = document.createElement('button');
        button.className = 'size-btn';
        button.textContent = size;
        button.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
        sizeButtons.appendChild(button);
    });

    // Color buttons
    colorButtons.innerHTML = '';
    product.colors.forEach(color => {
        const button = document.createElement('button');
        button.className = 'color-btn';
        button.textContent = color;
        button.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
        colorButtons.appendChild(button);
    });

    // Select first options
    if (sizeButtons.firstChild) sizeButtons.firstChild.classList.add('active');
    if (colorButtons.firstChild) colorButtons.firstChild.classList.add('active');

    // Quantity controls
    const decreaseQty = document.getElementById('decreaseQty');
    const increaseQty = document.getElementById('increaseQty');

    decreaseQty.onclick = () => {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    };

    increaseQty.onclick = () => {
        if (quantityInput.value < 10) {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }
    };

    // Add to cart from modal
    const addToCartModalBtn = document.getElementById('addToCartModalBtn');
    addToCartModalBtn.onclick = () => {
        const selectedSize = document.querySelector('.size-btn.active')?.textContent || product.sizes[0];
        const selectedColor = document.querySelector('.color-btn.active')?.textContent || product.colors[0];
        const quantity = parseInt(quantityInput.value);

        addToCart(product.id, quantity, selectedSize, selectedColor);
        productModal.style.display = 'none';
    };

    // Wishlist from modal
    const wishlistModalBtn = document.getElementById('wishlistModalBtn');
    wishlistModalBtn.onclick = () => {
        toggleWishlist(product.id);
        showNotification(product.wishlist ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga qo\'shildi');
    };

    // Show modal
    productModal.style.display = 'flex';
}

// Open Quick View
function openQuickView(product) {
    // Implement quick view modal
    console.log('Quick view:', product);
}

// Add to Cart
function addToCart(productId, quantity = 1, size = null, color = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item =>
        item.id === productId && item.size === size && item.color === color
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size || product.sizes[0],
            color: color || product.colors[0],
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    showNotification(`${product.name} savatga qo'shildi!`);
}

// Update Cart
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--gray); margin-bottom: 1rem;"></i>
                <p style="color: var(--gray);">Savatingiz bo'sh</p>
                <button class="btn btn-primary" style="margin-top: 1rem;" onclick="document.getElementById('closeCart').click()">
                    Xaridni boshlash
                </button>
            </div>
        `;

        if (cartSubtotal) cartSubtotal.textContent = '0 so\'m';
        if (cartShipping) cartShipping.textContent = 'Bepul';
        if (cartTotalPrice) cartTotalPrice.textContent = '0 so\'m';
        return;
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} so'm</div>
                <div style="font-size: 0.8rem; color: var(--gray); margin-bottom: 0.5rem;">
                    ${item.size} • ${item.color}
                </div>
                <div class="cart-item-actions">
                    <div class="cart-quantity">
                        <button class="cart-quantity-btn" data-index="${index}" data-action="decrease">-</button>
                        <input type="text" class="cart-quantity-input" value="${item.quantity}" readonly>
                        <button class="cart-quantity-btn" data-index="${index}" data-action="increase">+</button>
                    </div>
                    <button class="remove-item" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    // Update totals
    const shipping = subtotal > 100000 ? 0 : 15000;
    const total = subtotal + shipping;

    if (cartSubtotal) cartSubtotal.textContent = `${subtotal.toLocaleString()} so'm`;
    if (cartShipping) cartShipping.textContent = shipping === 0 ? 'Bepul' : `${shipping.toLocaleString()} so'm`;
    if (cartTotalPrice) cartTotalPrice.textContent = `${total.toLocaleString()} so'm`;

    // Add event listeners to cart items
    document.querySelectorAll('.cart-quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(button.dataset.index);
            const action = button.dataset.action;

            if (action === 'increase') {
                cart[index].quantity += 1;
            } else if (action === 'decrease') {
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                } else {
                    cart.splice(index, 1);
                }
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCart();
        });
    });

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(button.dataset.index);
            cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCart();
            showNotification('Mahsulot savatdan olib tashlandi');
        });
    });
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index === -1) {
        wishlist.push(productId);
        showNotification('Sevimlilarga qo\'shildi');
    } else {
        wishlist.splice(index, 1);
        showNotification('Sevimlilardan olib tashlandi');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistButtons();
}

// Update Wishlist Buttons
function updateWishlistButtons() {
    document.querySelectorAll('.wishlist-btn, .add-to-wishlist').forEach(btn => {
        const productId = parseInt(btn.dataset.id);
        const icon = btn.querySelector('i');
        if (wishlist.includes(productId)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
}

// Initialize Wishlist
function initWishlist() {
    updateWishlistButtons();
}

// Show Notification
function showNotification(message, type = 'success') {
    notification.textContent = message;
    notification.style.background = type === 'success' ?
        'linear-gradient(135deg, var(--primary), var(--secondary))' :
        'var(--danger)';
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize Back to Top
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize Search
function initSearch() {
    searchToggle.addEventListener('click', () => {
        searchBarContainer.classList.toggle('active');
    });
}

// Event Listeners
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

continueShopping.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

closeModal.addEventListener('click', () => {
    productModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === productModal) {
        productModal.style.display = 'none';
    }
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentFilter = button.dataset.filter;
        currentPage = 1;
        loadProducts();
    });
});

sortSelect.addEventListener('change', () => {
    currentSort = sortSelect.value;
    currentPage = 1;
    loadProducts();
});

loadMoreBtn?.addEventListener('click', () => {
    currentPage++;
    loadProducts();
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Savatda mahsulot yo\'q', 'error');
        return;
    }

    showNotification('Buyurtmangiz qabul qilindi! Tez orada operator bog\'lanadi.');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    cartSidebar.classList.remove('active');
});