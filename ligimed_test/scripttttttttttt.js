gconst USD_TO_INR_RATE = 83;

// Application State
const appState = {
    user: null,
    cart: [],
    currentCompany: null,
    companies: [{
        id: 1, name: 'PharmaCorp Inc.', description: 'Leading supplier of generic and branded medicines', category: 'generic', icon: '💊', products: [{ id: 101, name: 'Paracetamol 500mg', description: 'Pain relief tablets - 100 count', price: 12.99, company: 'PharmaCorp Inc.', category: 'tablets' }, { id: 102, name: 'Ibuprofen 200mg', description: 'Anti-inflammatory - 50 tablets', price: 8.50, company: 'PharmaCorp Inc.', category: 'tablets' }, { id: 103, name: 'Amoxicillin 250mg', description: 'Antibiotic capsules - 30 count', price: 24.99, company: 'PharmaCorp Inc.', category: 'tablets' }, { id: 104, name: 'Cough Syrup', description: 'For dry coughs - 100ml', price: 18.75, company: 'PharmaCorp Inc.', category: 'syrups' }]
    }, {
        id: 2, name: 'MedSupply Co.', description: 'Comprehensive medical supplies and equipment', category: 'surgical', icon: '🏥', products: [{ id: 201, name: 'Surgical Gloves', description: 'Latex-free, powder-free - Box of 100', price: 15.99, company: 'MedSupply Co.', category: 'supplies' }, { id: 202, name: 'Face Masks N95', description: 'Respiratory protection - Pack of 20', price: 34.50, company: 'MedSupply Co.', category: 'supplies' }, { id: 203, name: 'Digital Thermometer', description: 'Fast-reading infrared thermometer', price: 29.99, company: 'MedSupply Co.', category: 'equipment' }, { id: 204, name: 'Blood Pressure Monitor', description: 'Automatic digital BP monitor', price: 45.00, company: 'MedSupply Co.', category: 'equipment' }]
    }, {
        id: 3, name: 'HealthFirst Ltd.', description: 'Premium branded pharmaceuticals and wellness products', category: 'branded', icon: '⚕️', products: [{ id: 301, name: 'Vitamin D3 5000IU', description: 'Bone health supplement - 120 softgels', price: 19.99, company: 'HealthFirst Ltd.', category: 'tablets' }, { id: 302, name: 'Omega-3 Fish Oil', description: 'Heart health support - 180 capsules', price: 27.50, company: 'HealthFirst Ltd.', category: 'tablets' }, { id: 303, name: 'Multivitamin Complex', description: 'Complete daily nutrition - 90 tablets', price: 22.99, company: 'HealthFirst Ltd.', category: 'tablets' }, { id: 304, name: 'Probiotic Blend', description: 'Digestive health - 60 capsules', price: 31.25, company: 'HealthFirst Ltd.', category: 'tablets' }]
    }, {
        id: 4, name: 'BioGeneric Labs', description: 'Affordable generic medications for everyday needs', category: 'generic', icon: '🧬', products: [{ id: 401, name: 'Metformin 500mg', description: 'Diabetes management - 90 tablets', price: 14.99, company: 'BioGeneric Labs', category: 'tablets' }, { id: 402, name: 'Lisinopril 10mg', description: 'Blood pressure control - 30 tablets', price: 11.50, company: 'BioGeneric Labs', category: 'tablets' }, { id: 403, name: 'Atorvastatin 20mg', description: 'Cholesterol management - 30 tablets', price: 16.75, company: 'BioGeneric Labs', category: 'tablets' }, { id: 404, name: 'Levothyroxine 50mcg', description: 'Thyroid hormone - 90 tablets', price: 13.25, company: 'BioGeneric Labs', category: 'tablets' }]
    }, {
        id: 5, name: 'SurgiTech Solutions', description: 'Advanced surgical and diagnostic equipment', category: 'equipment', icon: '🔬', products: [{ id: 501, name: 'Pulse Oximeter', description: 'Fingertip oxygen saturation monitor', price: 38.99, company: 'SurgiTech Solutions', category: 'equipment' }, { id: 502, name: 'Stethoscope Professional', description: 'Dual-head cardiology stethoscope', price: 89.00, company: 'SurgiTech Solutions', category: 'equipment' }, { id: 503, name: 'Nebulizer Machine', description: 'Compact portable nebulizer', price: 125.50, company: 'SurgiTech Solutions', category: 'equipment' }, { id: 504, name: 'Glucose Meter Kit', description: 'Blood sugar monitoring system', price: 42.99, company: 'SurgiTech Solutions', category: 'equipment' }]
    }, {
        id: 6, name: 'WellCare Pharma', description: 'Specialty medicines and chronic care solutions', category: 'branded', icon: '💉', products: [{ id: 601, name: 'Insulin Glargine', description: 'Long-acting insulin - 5 pens', price: 185.00, company: 'WellCare Pharma', category: 'supplies' }, { id: 602, name: 'Salbutamol Inhaler', description: 'Asthma relief - 200 doses', price: 32.50, company: 'WellCare Pharma', category: 'supplies' }, { id: 603, name: 'Gabapentin 300mg', description: 'Nerve pain relief - 90 capsules', price: 28.75, company: 'WellCare Pharma', category: 'tablets' }, { id: 604, name: 'Fluoxetine 20mg', description: 'Antidepressant - 30 capsules', price: 21.99, company: 'WellCare Pharma', category: 'tablets' }]
    }]
};

// --- UTILITY FUNCTIONS ---
function formatCurrency(amountUSD) {
    const amountINR = amountUSD * USD_TO_INR_RATE;
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amountINR);
}

function showToast(message, isError = false) {
    const toast = document.getElementById("toast");
    const toastMessage = toast.querySelector("span");
    const toastIcon = toast.querySelector("i");
    toastMessage.textContent = message;
    toast.classList.remove("error");
    toastIcon.className = isError ? "fas fa-exclamation-circle" : "fas fa-check-circle";
    if (isError) {
        toast.classList.add("error");
    }
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show")
    }, 3000);
}

// --- CART LOGIC ---
function updateCartUI() {
    const cartCountElements = document.querySelectorAll(".cart-count");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartSubtotalEl = document.getElementById("cart-subtotal");
    const cartTaxEl = document.getElementById("cart-tax");
    const cartTotalEl = document.getElementById("cart-total");
    const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(el => {
        el.textContent = totalItems
    });
    
    if (appState.cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 40px 20px; color: var(--text-secondary);">Your cart is empty</p>';
        cartSubtotalEl.textContent = formatCurrency(0);
        cartTaxEl.textContent = formatCurrency(0);
        cartTotalEl.textContent = formatCurrency(0);
        return;
    }
    
    let subtotal = 0;
    cartItemsContainer.innerHTML = appState.cart.map(item => {
        subtotal += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-image">💊</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)} each</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">−</button>
                        <span style="min-width: 30px; text-align: center; font-weight: 600;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                        <button class="qty-btn" onclick="removeFromCart(${item.id})" style="margin-left: auto; color: var(--danger);">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    const tax = subtotal * 0.10;
    const total = subtotal + tax;
    cartSubtotalEl.textContent = formatCurrency(subtotal);
    cartTaxEl.textContent = formatCurrency(tax);
    cartTotalEl.textContent = formatCurrency(total);
}

function addToCart(productId, quantity = 1) {
    let product;
    for (const company of appState.companies) {
        product = company.products.find(p => p.id === productId);
        if (product) break;
    }
    if (!product) return;

    const cartItem = appState.cart.find(item => item.id === product.id);
    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        appState.cart.push({ ...product, quantity: quantity });
    }
    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

function updateCartQuantity(productId, change) {
    const cartItem = appState.cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    const itemIndex = appState.cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const removedItem = appState.cart.splice(itemIndex, 1)[0];
        updateCartUI();
        showToast(`${removedItem.name} removed from cart.`, true);
    }
}

// --- UI RENDERING ---
function renderCompanies(searchTerm = "", categoryFilter = "") {
    const companiesGrid = document.getElementById("companies-grid");
    const filteredCompanies = appState.companies.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (categoryFilter === "" || company.category === categoryFilter)
    );

    if (filteredCompanies.length === 0) {
        companiesGrid.innerHTML = '<p id="no-products-message">No companies found matching your criteria.</p>';
        return;
    }

    companiesGrid.innerHTML = filteredCompanies.map(company => `
        <div class="product-card" style="cursor:pointer;" onclick="showCompanyProducts(${company.id})">
            <div class="product-image">${company.icon}</div>
            <p class="product-category">${company.category}</p>
            <h4>${company.name}</h4>
            <p class="product-description">${company.description}</p>
            <button class="btn btn-primary btn-small">View Products</button>
        </div>
    `).join("");
}

function renderCompanyProducts(company, searchTerm = "", categoryFilter = "") {
    const productGrid = document.getElementById("company-product-grid");
    let filteredProducts = [...company.products].filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (categoryFilter === "" || product.category === categoryFilter)
    );

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p id="no-products-message" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">No products found matching your criteria.</p>';
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="company-product-card">
            <div>
                <h4>${product.name}</h4>
                <p class="description">${product.description}</p>
                <div class="price">${formatCurrency(product.price)}</div>
            </div>
            <div class="action-row">
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(this, -1)" disabled>-</button>
                    <input type="number" class="qty-input" value="1" min="1" oninput="handleQtyInput(this)">
                    <button class="qty-btn" onclick="changeQty(this, 1)">+</button>
                </div>
                <button class="add-btn" onclick="addToCartWithQty(${product.id}, this)">ADD</button>
            </div>
        </div>
    `).join("");
}

function handleQtyInput(inputElement) {
    let value = parseInt(inputElement.value, 10);
    if (isNaN(value) || value < 1) {
        value = 1;
        inputElement.value = "1";
    }
    const decrementBtn = inputElement.closest('.qty-controls').querySelector('.qty-btn:first-child');
    decrementBtn.disabled = (value === 1);
}

// --- VIEW NAVIGATION ---
function showCompanyProducts(companyId) {
    const company = appState.companies.find(c => c.id === companyId);
    if (company) {
        appState.currentCompany = company;
        document.getElementById("marketplace-header").classList.add("hidden");
        document.getElementById("companies-view").classList.add("hidden");
        document.getElementById("company-products-view").classList.remove("hidden");
        document.getElementById("company-product-view-name").textContent = company.name;
        document.getElementById("company-product-view-desc").textContent = company.description;
        document.getElementById("company-product-search").value = "";

        document.querySelectorAll("#filter-pills .pill-btn").forEach(btn => btn.classList.remove("active"));
        document.querySelector('#filter-pills .pill-btn[data-category=""]').classList.add("active");

        renderCompanyProducts(company);
    }
}

function showCompanies() {
    appState.currentCompany = null;
    document.getElementById("marketplace-header").classList.remove("hidden");
    document.getElementById("companies-view").classList.remove("hidden");
    document.getElementById("company-products-view").classList.add("hidden");
}

function switchSection(sectionId) {
    document.querySelectorAll(".app-section").forEach(section => {
        section.classList.add("hidden");
    });
    document.getElementById(`${sectionId}-section`).classList.remove("hidden");

    document.querySelectorAll(".sidebar-nav li").forEach(li => {
        li.classList.remove("active");
    });
    document.querySelector(`.sidebar-nav a[data-section="${sectionId}"]`).parentElement.classList.add("active");
}

// --- AUTHENTICATION & SESSION ---
function handleLogin(email, password, pharmacyName = "City Pharmacy") {
    if (!email || !password) {
        return { success: false, message: "Email and password are required." };
    }
    appState.user = { email: email, name: pharmacyName };
    document.getElementById("landing-page-container").classList.add("hidden");
    document.getElementById("app-container").classList.remove("hidden");
    document.getElementById("login-overlay").classList.add("hidden");
    document.getElementById("signup-overlay").classList.add("hidden");
    document.getElementById("user-display").textContent = `Logged in as ${appState.user.name}`;
    switchSection("dashboard");
    return { success: true };
}

function handleSignup(formData) {
    for (const key in formData) {
        if (!formData[key]) {
            return { success: false, message: "All fields are required." };
        }
    }
    return handleLogin(formData.email, formData.password, formData.pharmacy);
}

function handleLogout() {
    appState.user = null;
    appState.cart = [];
    updateCartUI();
    switchSection("dashboard");
    document.getElementById("landing-page-container").classList.remove("hidden");
    document.getElementById("app-container").classList.add("hidden");
    showToast("You have been logged out.");
}


// --- GLOBAL EVENT HANDLERS (for dynamically created elements) ---
window.changeQty = function(button, amount) {
    const controls = button.closest('.qty-controls');
    const input = controls.querySelector('.qty-input');
    let currentValue = parseInt(input.value, 10) + amount;
    if (currentValue < 1) {
        currentValue = 1;
    }
    input.value = currentValue;
    handleQtyInput(input);
};

window.addToCartWithQty = function(productId, button) {
    const card = button.closest('.company-product-card');
    const input = card.querySelector('.qty-input');
    const quantity = parseInt(input.value, 10);
    addToCart(productId, quantity);
    input.value = "1"; // Reset after adding
    handleQtyInput(input);
};


// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    // Modal controls
    document.getElementById("login-nav-btn").addEventListener("click", () => document.getElementById("login-overlay").classList.remove("hidden"));
    document.getElementById("get-started-btn").addEventListener("click", () => document.getElementById("signup-overlay").classList.remove("hidden"));
    document.getElementById("show-signup-nav").addEventListener("click", () => document.getElementById("signup-overlay").classList.remove("hidden"));
    document.getElementById("show-signup-from-login").addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("login-overlay").classList.add("hidden");
        document.getElementById("signup-overlay").classList.remove("hidden");
    });
    document.getElementById("show-login-from-signup").addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("signup-overlay").classList.add("hidden");
        document.getElementById("login-overlay").classList.remove("hidden");
    });

    // Form submissions
    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        const result = handleLogin(email, password);
        if (!result.success) {
            document.getElementById("login-error").textContent = result.message;
        }
    });
    document.getElementById("signup-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = {
            firstname: document.getElementById("signup-firstname").value,
            lastname: document.getElementById("signup-lastname").value,
            pharmacy: document.getElementById("signup-pharmacy").value,
            email: document.getElementById("signup-email").value,
            phone: document.getElementById("signup-phone").value,
            password: document.getElementById("signup-password").value
        };
        const result = handleSignup(formData);
        if (!result.success) {
            document.getElementById("signup-error").textContent = result.message;
        }
    });

    // App controls
    document.getElementById("logout-btn").addEventListener("click", handleLogout);
    document.querySelectorAll(".sidebar-nav a").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            switchSection(e.currentTarget.dataset.section);
        });
    });

    // Marketplace filtering
    document.getElementById("company-search").addEventListener("input", (e) => {
        renderCompanies(e.target.value, document.getElementById("category-filter").value);
    });
    document.getElementById("category-filter").addEventListener("change", (e) => {
        renderCompanies(document.getElementById("company-search").value, e.target.value);
    });

    // Company product view filtering
    document.getElementById("back-to-companies-btn").addEventListener("click", showCompanies);
    document.getElementById("company-product-search").addEventListener("input", (e) => {
        if (appState.currentCompany) {
            const activeCategory = document.querySelector("#filter-pills .pill-btn.active").dataset.category;
            renderCompanyProducts(appState.currentCompany, e.target.value, activeCategory);
        }
    });
    document.getElementById("filter-pills").addEventListener("click", (e) => {
        if (e.target.classList.contains("pill-btn")) {
            document.querySelectorAll("#filter-pills .pill-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            const category = e.target.dataset.category;
            renderCompanyProducts(appState.currentCompany, document.getElementById("company-product-search").value, category);
        }
    });

    // Cart Sidebar
    const cartSidebar = document.getElementById('cart-sidebar');
    document.getElementById('view-cart-btn').addEventListener('click', () => cartSidebar.classList.add('open'));
    document.getElementById('cart-btn').addEventListener('click', () => cartSidebar.classList.add('open'));
    document.getElementById('close-cart-btn').addEventListener('click', () => cartSidebar.classList.remove('open'));

    // Checkout Logic
    const checkoutOverlay = document.getElementById('checkout-overlay');
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (appState.cart.length > 0) {
            const totalValue = document.getElementById('cart-total').textContent;
            document.getElementById('checkout-total').textContent = totalValue;
            checkoutOverlay.classList.remove('hidden');
        } else {
            showToast("Your cart is empty.", true);
        }
    });
    document.getElementById('cancel-order-btn').addEventListener('click', () => {
        checkoutOverlay.classList.add('hidden');
    });
    document.getElementById('confirm-order-btn').addEventListener('click', () => {
        const selectedPayment = document.querySelector('input[name="payment_method"]:checked').value;
        showToast(`Order placed via ${selectedPayment}!`);

        appState.cart = [];
        updateCartUI();
        checkoutOverlay.classList.add('hidden');
        cartSidebar.classList.remove('open');
    });
    
    // Initial render
    renderCompanies();
    updateCartUI();
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    const elementsToAnimate = document.querySelectorAll('.scroll-animate');
    elementsToAnimate.forEach(el => observer.observe(el));
});