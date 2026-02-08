/* ================================
   NoorCart - Main JavaScript
   ================================ */

// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Features
    initThemeToggle();
    initWishlist();
    initCartFunctionality();
    initProductFilters();
    initSmoothScrolling();
    initFormValidation();
    initAnimations();
});

// ================================
// Theme Toggle (Dark/Light Mode)
// ================================

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) return;

    // Get saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon('light');
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        // Update icon
        if (document.body.classList.contains('dark-mode')) {
            updateThemeIcon('light');
            localStorage.setItem('theme', 'dark');
        } else {
            updateThemeIcon('moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

function updateThemeIcon(icon) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.innerHTML = icon === 'light' 
            ? '<i class="bi bi-sun"></i>' 
            : '<i class="bi bi-moon"></i>';
    }
}

// ================================
// Wishlist Functionality
// ================================

function initWishlist() {
    const wishlistIcons = document.querySelectorAll('.wishlist-icon');
    
    // Get saved wishlist from localStorage
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    wishlistIcons.forEach((icon, index) => {
        // Check if item is in wishlist
        if (savedWishlist.includes(index)) {
            icon.classList.add('active');
            icon.style.color = '#F5B700';
        }

        // Toggle wishlist on click
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (icon.classList.contains('active')) {
                icon.classList.remove('active');
                icon.style.color = '';
                savedWishlist.splice(savedWishlist.indexOf(index), 1);
            } else {
                icon.classList.add('active');
                icon.style.color = '#F5B700';
                savedWishlist.push(index);
            }

            // Save to localStorage
            localStorage.setItem('wishlist', JSON.stringify(savedWishlist));
            
            // Show notification
            showNotification('Item added to wishlist!');
        });
    });
}

// ================================
// Cart Functionality
// ================================

function initCartFunctionality() {
    const addToCartButtons = document.querySelectorAll('.btn-primary-custom');
    
    addToCartButtons.forEach(button => {
        // Only attach to "Add to Cart" buttons
        if (button.innerHTML.includes('cart')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get product info
                const productCard = this.closest('.product-card');
                const productTitle = productCard.querySelector('.product-title').textContent;
                
                // Get or create cart from localStorage
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                
                // Check if product already in cart
                const existingItem = cart.find(item => item.name === productTitle);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        name: productTitle,
                        quantity: 1
                    });
                }
                
                // Save to localStorage
                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Show notification
                showNotification('Product added to cart!');
                
                // Add animation
                this.innerHTML = '<i class="bi bi-check-circle"></i> Added!';
                setTimeout(() => {
                    this.innerHTML = '<i class="bi bi-cart-plus"></i> Add to Cart';
                }, 2000);
            });
        }
    });

    // Handle cart page quantity changes
    const quantityInputs = document.querySelectorAll('input[type="number"]');
    quantityInputs.forEach(input => {
        input.addEventListener('change', updateCartTotal);
    });
}

function updateCartTotal() {
    // This would update the total in a real application
    console.log('Cart updated');
}

// ================================
// Product Filters
// ================================

function initProductFilters() {
    const searchInput = document.getElementById('searchInput');
    const filterCheckboxes = document.querySelectorAll('.form-check-input');
    const sortSelect = document.getElementById('sortBy');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Filter checkboxes
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });

    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }

    // Price range filter
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = '$' + this.value;
            filterProducts();
        });
    }
}

function filterProducts() {
    // In a real application, this would filter products from a database
    console.log('Filtering products...');
}

function sortProducts(sortBy) {
    // In a real application, this would sort products
    console.log('Sorting by:', sortBy);
}

// ================================
// Form Validation
// ================================

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const inputs = this.querySelectorAll('input[required], textarea[required], select[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.classList.add('is-invalid');
                    isValid = false;
                } else {
                    input.classList.remove('is-invalid');
                }
            });

            if (isValid) {
                showNotification('Form submitted successfully!');
                // In a real application, the form would be sent to a server
                // form.submit();
            } else {
                showNotification('Please fill all required fields', 'error');
            }
        });

        // Remove invalid class on input
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('is-invalid');
            });
        });
    });
}

// ================================
// Smooth Scrolling
// ================================

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// Animations
// ================================

function initAnimations() {
    // Add animation classes to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.5s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe product cards
    document.querySelectorAll('.product-card, .feature-card, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

// ================================
// Notifications/Toast
// ================================

function showNotification(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'error' ? 'danger' : 'success'} position-fixed`;
    toast.style.cssText = `
        bottom: 20px;
        right: 20px;
        min-width: 300px;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    
    toast.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-${type === 'error' ? 'exclamation-circle' : 'check-circle'} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
        </div>
    `;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ================================
// Modal Handling
// ================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        if (bootstrapModal) {
            bootstrapModal.hide();
        }
    }
}

// ================================
// Utility Functions
// ================================

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

// Get query parameters
function getQueryParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ================================
// Admin Dashboard Specific
// ================================

// Initialize admin sidebar menu
function initAdminMenu() {
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default if it's a real link
            if (this.getAttribute('href') !== '#') {
                return;
            }
            
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Initialize charts (if Chart.js is loaded)
function initCharts() {
    if (typeof Chart === 'undefined') return;
    
    // Charts are already initialized in the HTML
    console.log('Charts initialized');
}

// Auto-call admin initialization if on admin page
if (document.querySelector('.admin-wrapper')) {
    initAdminMenu();
    initCharts();
}

// ================================
// Session Storage for Cart
// ================================

// Save cart to session
function saveCart(items) {
    localStorage.setItem('cart', JSON.stringify(items));
}

// Get cart from session
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Clear cart
function clearCart() {
    localStorage.removeItem('cart');
    showNotification('Cart cleared');
}

// ================================
// Responsive Menu Toggle
// ================================

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.navbar-toggler');
    const navCollapse = document.querySelector('.navbar-collapse');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navCollapse.classList.toggle('show');
        });
    }
});

// ================================
// Dynamic Content Loading
// ================================

// Load more products
function loadMoreProducts() {
    // In a real application, this would fetch more products
    showNotification('Loading more products...');
}

// Pagination
function goToPage(pageNumber) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    console.log('Going to page:', pageNumber);
}

// ================================
// Export Functions for Global Use
// ================================

window.showNotification = showNotification;
window.formatPrice = formatPrice;
window.getQueryParam = getQueryParam;
window.openModal = openModal;
window.closeModal = closeModal;
window.saveCart = saveCart;
window.getCart = getCart;
window.clearCart = clearCart;
window.loadMoreProducts = loadMoreProducts;
window.goToPage = goToPage;
