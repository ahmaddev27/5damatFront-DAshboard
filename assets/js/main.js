// SocialBoost Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initTabs();
    initSettingsTabs();
    initQuantityCalculator();
    initFilters();
    initFAQ();
    initPaymentMethods();
    initAmountButtons();
    initScrollEffects();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Tab switching (Auth page)
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const tabLinks = document.querySelectorAll('.tab-link');

    function switchTab(tabName) {
        // Update buttons
        tabButtons.forEach(btn => {
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update content
        tabContents.forEach(content => {
            if (content.id === tabName + '-form') {
                content.classList.remove('hidden');
            } else {
                content.classList.add('hidden');
            }
        });
    }

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this.dataset.tab);
        });
    });
}

// Quantity calculator (Service detail page)
function initQuantityCalculator() {
    const quantitySlider = document.getElementById('quantity-slider');
    const quantityInput = document.getElementById('quantity-input');
    const quantityDisplay = document.getElementById('quantity-display');
    const totalPrice = document.getElementById('total-price');

    if (!quantitySlider || !quantityInput || !quantityDisplay || !totalPrice) return;

    const basePrice = 0.00299; // $2.99 per 1000

    function updatePrice() {
        const quantity = parseInt(quantitySlider.value);
        const price = (quantity * basePrice).toFixed(2);
        quantityDisplay.textContent = quantity.toLocaleString();
        totalPrice.textContent = '$' + price;
    }

    quantitySlider.addEventListener('input', function() {
        quantityInput.value = this.value;
        updatePrice();
    });

    quantityInput.addEventListener('input', function() {
        const value = Math.max(100, Math.min(10000, parseInt(this.value) || 100));
        this.value = value;
        quantitySlider.value = value;
        updatePrice();
    });

    updatePrice(); // Initial calculation
}

// Filters (Services and Orders pages)
function initFilters() {
    // Platform filters
    const platformFilters = document.querySelectorAll('.platform-filter');
    platformFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all
            platformFilters.forEach(f => f.classList.remove('active'));
            // Add active class to clicked
            this.classList.add('active');

            const platform = this.dataset.platform;
            filterServices('platform', platform);
        });
    });

    // Service type filters
    const serviceTypeFilters = document.querySelectorAll('.service-type-filter');
    serviceTypeFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            serviceTypeFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');

            const type = this.dataset.type;
            filterServices('type', type);
        });
    });

    // Status filters (Orders page)
    const statusFilters = document.querySelectorAll('.status-filter');
    statusFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            statusFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');

            const status = this.dataset.status;
            filterOrders(status);
        });
    });
}

function filterServices(filterType, value) {
    const services = document.querySelectorAll('.service-card');
    services.forEach(service => {
        const platform = service.dataset.platform;
        const type = service.dataset.type;

        let show = false;
        if (filterType === 'platform') {
            show = value === 'all' || platform === value;
        } else if (filterType === 'type') {
            show = value === 'all' || type === value;
        }

        service.style.display = show ? 'block' : 'none';
    });
}

function filterOrders(status) {
    const orders = document.querySelectorAll('#orders-table tbody tr');
    orders.forEach(order => {
        const orderStatus = order.querySelector('.status-badge').textContent.trim();
        let show = false;

        if (status === 'all') {
            show = true;
        } else if (status === 'pending' && orderStatus.includes('قيد الانتظار')) {
            show = true;
        } else if (status === 'processing' && orderStatus.includes('قيد التنفيذ')) {
            show = true;
        } else if (status === 'completed' && orderStatus.includes('مكتمل')) {
            show = true;
        } else if (status === 'cancelled' && orderStatus.includes('ملغي')) {
            show = true;
        }

        order.style.display = show ? 'table-row' : 'none';
    });
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const toggle = item.querySelector('.faq-toggle');
        const content = item.querySelector('.faq-content');

        toggle.addEventListener('click', function() {
            const isOpen = !content.classList.contains('hidden');

            // Close all FAQs
            faqItems.forEach(otherItem => {
                const otherContent = otherItem.querySelector('.faq-content');
                const otherToggle = otherItem.querySelector('.faq-toggle i');
                otherContent.classList.add('hidden');
                otherToggle.classList.remove('fa-chevron-up');
                otherToggle.classList.add('fa-chevron-down');
            });

            // Toggle current FAQ
            if (isOpen) {
                content.classList.add('hidden');
                toggle.querySelector('i').classList.remove('fa-chevron-up');
                toggle.querySelector('i').classList.add('fa-chevron-down');
            } else {
                content.classList.remove('hidden');
                toggle.querySelector('i').classList.remove('fa-chevron-down');
                toggle.querySelector('i').classList.add('fa-chevron-up');
            }
        });
    });
}

// Payment method switching
function initPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method input[type="radio"]');

    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            const methodValue = this.value;

            // Hide all payment forms
            document.querySelectorAll('[id$="-form"]').forEach(form => {
                form.classList.add('hidden');
            });

            // Show selected payment form
            const selectedForm = document.getElementById(methodValue + '-form');
            if (selectedForm) {
                selectedForm.classList.remove('hidden');
            }
        });
    });
}

// Amount buttons (Funds page)
function initAmountButtons() {
    const amountButtons = document.querySelectorAll('.amount-btn');
    const amountInput = document.getElementById('amount-input');

    if (!amountButtons.length || !amountInput) return;

    amountButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            amountButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Set input value
            const amount = this.dataset.amount;
            amountInput.value = amount;
        });
    });
}

// Scroll effects
function initScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Settings tabs functionality
function initSettingsTabs() {
    const tabButtons = document.querySelectorAll('.settings-tab-btn');
    const tabContents = document.querySelectorAll('.settings-tab-content');

    if (!tabButtons.length) return;

    function switchTab(tabName) {
        // Remove active class from all buttons
        tabButtons.forEach(btn => {
            btn.classList.remove('active', 'bg-primary', 'text-white');
            btn.classList.add('bg-glass-bg', 'hover:bg-glass-border');
        });

        // Add active class to clicked button
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeButton) {
            activeButton.classList.add('active', 'bg-primary', 'text-white');
            activeButton.classList.remove('bg-glass-bg', 'hover:bg-glass-border');
        }

        // Hide all tab contents
        tabContents.forEach(content => content.classList.add('hidden'));

        // Show selected tab content
        const activeContent = document.getElementById(tabName + '-tab');
        if (activeContent) {
            activeContent.classList.remove('hidden');
        }
    }

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
}

// Utility functions
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg z-50 ${type === 'success' ? 'bg-success' : 'bg-error'} text-white`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

// Export functions for potential use
window.SocialBoost = {
    showNotification,
    validateEmail,
    validatePassword
};};
