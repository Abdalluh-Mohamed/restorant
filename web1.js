// script.js
// Pizza Menu Data
const pizzas = [
    { id: 1, name: "Margherita", category: "classic", price: 12.99, description: "Fresh mozzarella, tomato sauce, basil, extra virgin olive oil", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=250&fit=crop" },
    { id: 2, name: "Pepperoni", category: "classic", price: 14.99, description: "Spicy pepperoni, mozzarella, tomato sauce", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=250&fit=crop" },
    { id: 3, name: "Quattro Formaggi", category: "classic", price: 15.99, description: "Four cheese blend: mozzarella, gorgonzola, parmesan, fontina", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=250&fit=crop" },
    { id: 4, name: "Diavola", category: "specialty", price: 16.99, description: "Spicy salami, fresh chili peppers, mozzarella, tomato sauce", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=250&fit=crop" },
    { id: 5, name: "Vegetariana", category: "vegetarian", price: 13.99, description: "Grilled zucchini, eggplant, bell peppers, mushrooms, olives", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=250&fit=crop" },
    { id: 6, name: "Truffle Mushroom", category: "specialty", price: 18.99, description: "Porcini mushrooms, truffle oil, mozzarella, parmesan", image: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&h=250&fit=crop" },
    { id: 7, name: "Hawaiian", category: "specialty", price: 15.99, description: "Ham, pineapple, mozzarella, tomato sauce", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=250&fit=crop" },
    { id: 8, name: "Capricciosa", category: "classic", price: 16.99, description: "Ham, mushrooms, artichokes, olives, mozzarella", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=250&fit=crop" },
    { id: 9, name: "Pesto Genovese", category: "vegetarian", price: 14.99, description: "Basil pesto, cherry tomatoes, fresh mozzarella, pine nuts", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&h=250&fit=crop" }
];

// Cart array
let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const cartSidebar = document.getElementById('cartSidebar');
const toast = document.getElementById('toast');

// Load menu on page load
document.addEventListener('DOMContentLoaded', () => {
    displayPizzas(pizzas);
    setupEventListeners();
    updateCartDisplay();
});

// Display pizzas in grid
function displayPizzas(pizzasToShow) {
    if (!menuGrid) return;
    
    menuGrid.innerHTML = pizzasToShow.map(pizza => `
        <div class="pizza-card" data-category="${pizza.category}">
            <img src="${pizza.image}" alt="${pizza.name}" class="pizza-image">
            <div class="pizza-info">
                <div class="pizza-category">${pizza.category}</div>
                <h3 class="pizza-name">${pizza.name}</h3>
                <p class="pizza-description">${pizza.description}</p>
                <div class="pizza-footer">
                    <span class="pizza-price">$${pizza.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${pizza.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to cart function
function addToCart(pizzaId) {
    const pizza = pizzas.find(p => p.id === pizzaId);
    if (!pizza) return;
    
    const existingItem = cart.find(item => item.id === pizzaId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...pizza, quantity: 1 });
    }
    
    updateCartDisplay();
    showToast(`Added ${pizza.name} to cart!`);
    animateAddToCart();
}

// Remove from cart
function removeFromCart(pizzaId) {
    const item = cart.find(i => i.id === pizzaId);
    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(item => item.id !== pizzaId);
    }
    updateCartDisplay();
    showToast('Item removed from cart');
}

// Update cart display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    // Update cart sidebar
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <small>Quantity: ${item.quantity}</small>
                        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\nTotal: $${total.toFixed(2)}\nYour pizza will be delivered in 30 minutes!`);
    cart = [];
    updateCartDisplay();
    toggleCart();
    showToast('Order placed successfully! 🍕');
}

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('open');
}

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Animate add to cart button
function animateAddToCart() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

// Filter pizzas by category
function filterPizzas(category) {
    if (category === 'all') {
        displayPizzas(pizzas);
    } else {
        const filtered = pizzas.filter(pizza => pizza.category === category);
        displayPizzas(filtered);
    }
}

// Scroll to menu section
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-filter');
            filterPizzas(category);
        });
    });
    
    // Smooth scroll for nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Cart icon click
    const cartIconLink = document.querySelector('.cart-icon');
    if (cartIconLink) {
        cartIconLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });
    }
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (cartSidebar.classList.contains('open') && 
            !cartSidebar.contains(e.target) && 
            !cartIconLink?.contains(e.target)) {
            toggleCart();
        }
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message sent successfully! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                showToast('Subscribed successfully!');
                newsletterForm.reset();
            }
        });
    }
    
    // Active nav link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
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
}