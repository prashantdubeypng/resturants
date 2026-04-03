/* ==============================
   PALM RESORT — Main Script
   ============================== */

// ===== Menu Data =====
const menuItems = [
    {
        id: 1,
        name: "Grilled Atlantic Salmon",
        desc: "Pan-seared salmon with citrus herb butter, seasonal vegetables, and lemon caper sauce.",
        price: 32.99,
        rating: 4.9,
        reviews: 324,
        category: "main",
        badge: "Bestseller",
        image: "images/dish-salmon.png"
    },
    {
        id: 2,
        name: "Truffle Risotto",
        desc: "Creamy Arborio risotto with black truffle, aged Parmigiano-Reggiano, and fresh chives.",
        price: 28.99,
        rating: 4.8,
        reviews: 287,
        category: "main",
        badge: "Chef's Pick",
        image: "images/dish-risotto.png"
    },
    {
        id: 3,
        name: "Wagyu Tenderloin",
        desc: "A5 Wagyu beef tenderloin with red wine reduction, roasted asparagus, and truffle mash.",
        price: 58.99,
        rating: 5.0,
        reviews: 412,
        category: "main",
        badge: "Premium",
        image: "images/dish-steak.png"
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        desc: "Rich dark chocolate molten cake with gold leaf, vanilla bean ice cream, and raspberry coulis.",
        price: 16.99,
        rating: 4.9,
        reviews: 198,
        category: "dessert",
        badge: "Signature",
        image: "images/dish-dessert.png"
    },
    {
        id: 5,
        name: "Lobster Bisque",
        desc: "Velvety lobster bisque with cognac cream, fresh herbs, and artisan sourdough croutons.",
        price: 19.99,
        rating: 4.7,
        reviews: 156,
        category: "starter",
        badge: "Popular",
        image: "images/dish-soup.png"
    },
    {
        id: 6,
        name: "Mediterranean Bruschetta",
        desc: "Crispy artisan bread topped with heirloom tomatoes, basil pesto, and aged balsamic glaze.",
        price: 14.99,
        rating: 4.6,
        reviews: 203,
        category: "starter",
        badge: "Fresh",
        image: "images/dish-bruschetta.png"
    }
];

// ===== State =====
let cart = [];
let currentTestimonial = 0;
let liked = new Set();

// ===== DOM Elements =====
const DOM = {
    navbar: document.getElementById('navbar'),
    navLinks: document.getElementById('navLinks'),
    hamburger: document.getElementById('hamburger'),
    themeToggle: document.getElementById('themeToggle'),
    menuGrid: document.getElementById('menuGrid'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    cartOverlay: document.getElementById('cartOverlay'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartFooter: document.getElementById('cartFooter'),
    cartTotal: document.getElementById('cartTotal'),
    bookingModal: document.getElementById('bookingModal'),
    modalClose: document.getElementById('modalClose'),
    bookingForm: document.getElementById('bookingForm'),
    heroBookBtn: document.getElementById('heroBookBtn'),
    navReserveBtn: document.getElementById('navReserveBtn'),
    orderSpecialBtn: document.getElementById('orderSpecialBtn'),
    testPrev: document.getElementById('testPrev'),
    testNext: document.getElementById('testNext'),
    testDots: document.getElementById('testDots'),
    toastContainer: document.getElementById('toastContainer'),
    heroParticles: document.getElementById('heroParticles')
};

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    initParticles();
    initScrollAnimations();
    initNavScroll();
    initCountUp();
    setMinDate();
});

// ===== Render Menu Cards =====
function renderMenu(filter = 'all') {
    const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);

    DOM.menuGrid.innerHTML = filtered.map((item, i) => `
        <article class="menu-card" style="animation-delay: ${i * 0.1}s" data-category="${item.category}">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-card-badge">${item.badge}</span>
                <button class="menu-card-fav ${liked.has(item.id) ? 'liked' : ''}" data-id="${item.id}" aria-label="Like ${item.name}">
                    <svg viewBox="0 0 24 24" fill="${liked.has(item.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" width="18" height="18">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
            </div>
            <div class="menu-card-body">
                <div class="menu-card-top">
                    <h3 class="menu-card-name">${item.name}</h3>
                    <span class="menu-card-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-card-desc">${item.desc}</p>
                <div class="menu-card-footer">
                    <div class="menu-card-rating">
                        <span class="stars">${getStars(item.rating)}</span>
                        <span class="rating-num">${item.rating}</span>
                    </div>
                    <button class="btn-add-cart" data-id="${item.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                        Add
                    </button>
                </div>
            </div>
        </article>
    `).join('');

    // Animate cards
    requestAnimationFrame(() => {
        document.querySelectorAll('.menu-card').forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, i * 80);
        });
    });
}

function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '★'.repeat(full);
    if (half) stars += '½';
    stars += '☆'.repeat(5 - full - (half ? 1 : 0));
    return stars;
}

// ===== Menu Filters =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.dataset.filter);
    });
});

// ===== Add to Cart =====
document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
        const id = parseInt(addBtn.dataset.id);
        addToCart(id);
    }

    const favBtn = e.target.closest('.menu-card-fav');
    if (favBtn) {
        const id = parseInt(favBtn.dataset.id);
        toggleLike(id, favBtn);
    }
});

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;

    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
    showToast(`${item.name} added to cart! 🛒`);
}

function toggleLike(id, btn) {
    if (liked.has(id)) {
        liked.delete(id);
        btn.classList.remove('liked');
        btn.querySelector('svg').setAttribute('fill', 'none');
    } else {
        liked.add(id);
        btn.classList.add('liked');
        btn.querySelector('svg').setAttribute('fill', 'currentColor');
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => btn.style.transform = '', 300);
    }
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    DOM.cartCount.textContent = count;
    DOM.cartCount.classList.toggle('show', count > 0);

    if (cart.length === 0) {
        DOM.cartItems.innerHTML = `
            <div class="cart-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                <p>Your cart is empty</p>
                <span>Add some delicious dishes!</span>
            </div>
        `;
        DOM.cartFooter.style.display = 'none';
    } else {
        DOM.cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                        <span class="qty-num">${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
        DOM.cartFooter.style.display = 'block';
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        DOM.cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCartUI();
}

function removeFromCart(id) {
    const item = cart.find(c => c.id === id);
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
    if (item) showToast(`${item.name} removed from cart`);
}

// ===== Cart Toggle =====
DOM.cartBtn.addEventListener('click', () => {
    DOM.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

DOM.cartClose.addEventListener('click', closeCart);
DOM.cartOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.cartOverlay) closeCart();
});

function closeCart() {
    DOM.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Booking Modal =====
function openBooking() {
    DOM.bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBooking() {
    DOM.bookingModal.classList.remove('active');
    document.body.style.overflow = '';
}

DOM.heroBookBtn.addEventListener('click', openBooking);
DOM.navReserveBtn.addEventListener('click', openBooking);
DOM.modalClose.addEventListener('click', closeBooking);
DOM.bookingModal.addEventListener('click', (e) => {
    if (e.target === DOM.bookingModal) closeBooking();
});

DOM.bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Reservation confirmed! See you soon! 🎉');
    closeBooking();
    DOM.bookingForm.reset();
});

function setMinDate() {
    const dateInput = document.getElementById('guestDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        dateInput.value = today;
    }
}

// ===== Chef's Special Order =====
DOM.orderSpecialBtn.addEventListener('click', () => {
    addToCart(3); // Let's add a special item — or just show cart
    DOM.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    showToast("Chef's Special added! 🏆");
});

// ===== Theme Toggle =====
DOM.themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Load saved theme
(function() {
    const saved = localStorage.getItem('theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
})();

// ===== Navbar Scroll =====
function initNavScroll() {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        DOM.navbar.classList.toggle('scrolled', scroll > 50);
        lastScroll = scroll;
    });
}

// ===== Hamburger Menu =====
DOM.hamburger.addEventListener('click', () => {
    DOM.hamburger.classList.toggle('active');
    DOM.navLinks.classList.toggle('active');
    document.body.style.overflow = DOM.navLinks.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        DOM.hamburger.classList.remove('active');
        DOM.navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== Active Nav Link =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// ===== Count-Up Animation =====
function initCountUp() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCount(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

function animateCount(el, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + range * eased);
        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = end;
        }
    }

    requestAnimationFrame(step);
}

// ===== Hero Particles =====
function initParticles() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 6}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        DOM.heroParticles.appendChild(particle);
    }
}

// ===== Testimonials Slider =====
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    currentTestimonial = index;
    testimonials[currentTestimonial].classList.add('active');
    dots[currentTestimonial].classList.add('active');
}

DOM.testNext.addEventListener('click', () => {
    showTestimonial((currentTestimonial + 1) % testimonials.length);
});

DOM.testPrev.addEventListener('click', () => {
    showTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length);
});

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showTestimonial(i));
});

// Auto-rotate testimonials
setInterval(() => {
    showTestimonial((currentTestimonial + 1) % testimonials.length);
}, 6000);

// ===== Toast Notifications =====
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">✓</span>
        <span class="toast-msg">${message}</span>
    `;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Keyboard Escape =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBooking();
        closeCart();
        if (DOM.navLinks.classList.contains('active')) {
            DOM.hamburger.classList.remove('active');
            DOM.navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ===== Smooth Scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
