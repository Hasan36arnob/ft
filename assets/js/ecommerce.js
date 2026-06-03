/**
 * Footcap - E-Commerce Functionality Engine
 * Client-side State, Cart, Wishlist, Compare, Search, Checkout, and Dashboard Systems.
 */

'use strict';

// --------------------------------------------------------------------------
// 1. INITIAL PRODUCT CATALOG DEFINITION
// --------------------------------------------------------------------------
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Running Sneaker Shoes",
    price: 180.85,
    originalPrice: null,
    badge: "New",
    brand: "Nike",
    category: ["Men", "Women"],
    image: "./assets/images/product-1.jpg",
    rating: 4.5,
    description: "High-performance running sneakers featuring breathable engineered mesh, lightweight Phylon foam cushioning, and durable rubber traction patterns tailored for road running.",
    sizes: [7, 8, 9, 10, 11],
    colors: ["#ea580c", "#000000", "#ffffff"],
    colorNames: ["Orange", "Black", "White"]
  },
  {
    id: 2,
    name: "Leather Mens Slipper",
    price: 190.85,
    originalPrice: null,
    badge: "",
    brand: "Adidas",
    category: ["Men", "Sports"],
    image: "./assets/images/product-2.jpg",
    rating: 4.2,
    description: "Premium leather slippers designed for durability, convenience, and supreme orthopedic footbed support. Perfect for post-workout recovery or casual lounging.",
    sizes: [8, 9, 10, 11],
    colors: ["#000000", "#78350f"],
    colorNames: ["Black", "Brown"]
  },
  {
    id: 3,
    name: "Simple Fabric Shoe",
    price: 160.85,
    originalPrice: null,
    badge: "New",
    brand: "Puma",
    category: ["Men", "Women"],
    image: "./assets/images/product-3.jpg",
    rating: 4.0,
    description: "Lightweight canvas shoes built for maximum everyday style. Features elastic side accents for easy slip-on wearability and a padded memory foam collar.",
    sizes: [6, 7, 8, 9, 10],
    colors: ["#2563eb", "#ffffff", "#4b5563"],
    colorNames: ["Blue", "White", "Grey"]
  },
  {
    id: 4,
    name: "Air Jordan 7 Retro",
    price: 170.85,
    originalPrice: 200.21,
    badge: "-25%",
    brand: "Nike",
    category: ["Men", "Sports"],
    image: "./assets/images/product-4.jpg",
    rating: 4.9,
    description: "The classic Air Jordan 7 silhouette returns. Combining full-grain leather overlays with signature Air-Sole cushioning for elite court performance and heritage style.",
    sizes: [8, 9, 10, 11, 12],
    colors: ["#dc2626", "#000000", "#d1d5db"],
    colorNames: ["Red", "Black", "Grey"]
  },
  {
    id: 5,
    name: "Nike Air Max 270 SE",
    price: 120.85,
    originalPrice: null,
    badge: "New",
    brand: "Nike",
    category: ["Men", "Women"],
    image: "./assets/images/product-5.jpg",
    rating: 4.7,
    description: "Boasting Nike's first lifestyle Air Max unit, this model delivers visible cushioning under every step. Breathable slip-on fit wraps the foot in supportive comfort.",
    sizes: [7, 8, 9, 10, 11],
    colors: ["#16a34a", "#ffffff", "#000000"],
    colorNames: ["Green", "White", "Black"]
  },
  {
    id: 6,
    name: "Adidas Sneakers Shoes",
    price: 100.85,
    originalPrice: null,
    badge: "",
    brand: "Adidas",
    category: ["Men", "Women"],
    image: "./assets/images/product-6.jpg",
    rating: 4.1,
    description: "Timeless Adidas tennis style reimagined for modern streets. Crafted using high-performance recycled Primegreen materials with clean stitched details.",
    sizes: [6, 7, 8, 9, 10, 11],
    colors: ["#ffffff", "#000000"],
    colorNames: ["White", "Black"]
  },
  {
    id: 7,
    name: "Nike Basketball shoes",
    price: 120.85,
    originalPrice: null,
    badge: "",
    brand: "Nike",
    category: ["Men", "Sports"],
    image: "./assets/images/product-7.jpg",
    rating: 4.6,
    description: "Engineered for rapid acceleration and cuts on the hardwood. High-traction rubber outsole grids pair with low-profile responsive foam to absorb impact.",
    sizes: [8, 9, 10, 11, 12],
    colors: ["#000000", "#ea580c", "#ffffff"],
    colorNames: ["Black", "Orange", "White"]
  },
  {
    id: 8,
    name: "Simple Fabric Shoe",
    price: 100.85,
    originalPrice: null,
    badge: "",
    brand: "Bata",
    category: ["Men", "Women"],
    image: "./assets/images/product-8.jpg",
    rating: 3.9,
    description: "Versatile, canvas sneaker designed for everyday comfort. Extremely flexible vulcanized rubber soles provide exceptional ground feel and long-lasting traction.",
    sizes: [5, 6, 7, 8, 9, 10],
    colors: ["#991b1b", "#ffffff"],
    colorNames: ["Burgundy", "White"]
  },
  {
    id: 9,
    name: "Apex Leather Boot",
    price: 145.50,
    originalPrice: null,
    badge: "Sale",
    brand: "Apex",
    category: ["Men", "Sports"],
    image: "./assets/images/product-2.jpg",
    rating: 4.4,
    description: "Rugged and durable genuine leather boots from Apex. Designed for harsh terrains with speed-lacing systems, padded tongue, and waterproof linings.",
    sizes: [8, 9, 10, 11],
    colors: ["#78350f", "#000000"],
    colorNames: ["Brown", "Black"]
  }
];

// --------------------------------------------------------------------------
// 2. SYSTEM STATE CONFIGURATION
// --------------------------------------------------------------------------
let state = {
  products: [...DEFAULT_PRODUCTS],
  cart: [],
  wishlist: [],
  compare: [],
  orders: [],
  brandFilter: "All",
  sortOption: "default",
  searchQuery: ""
};

// Available Coupons
const COUPONS = {
  "WELCOME10": 0.10, // 10% off
  "SUMMER25": 0.25,  // 25% off
  "FOOTCAP50": 0.50  // 50% off
};
let activeCoupon = null;

// Shipping details configuration
const SHIPPING_COST = 15.00;
const TAX_RATE = 0.08; // 8% sales tax

// --------------------------------------------------------------------------
// 3. TOAST SYSTEM
// --------------------------------------------------------------------------
function showToast(title, message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast-notification ${type}`;
  
  let iconName = "checkmark-circle-outline";
  if (type === "info") iconName = "information-circle-outline";
  if (type === "warning") iconName = "warning-outline";

  toast.innerHTML = `
    <div class="toast-icon">
      <ion-icon name="${iconName}"></ion-icon>
    </div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <div class="toast-close">
      <ion-icon name="close-outline"></ion-icon>
    </div>
    <div class="toast-progress"></div>
  `;

  container.appendChild(toast);
  
  // Slide in
  setTimeout(() => toast.classList.add("show"), 50);

  // Close event
  toast.querySelector(".toast-close").addEventListener("click", () => {
    removeToast(toast);
  });

  // Progress bar animation & auto close
  const progressBar = toast.querySelector(".toast-progress");
  progressBar.style.transition = "width 4000ms linear";
  progressBar.style.width = "100%";
  setTimeout(() => {
    progressBar.style.width = "0%";
  }, 100);

  const autoCloseTimeout = setTimeout(() => {
    removeToast(toast);
  }, 4100);

  toast.dataset.timeoutId = autoCloseTimeout;
}

function removeToast(toast) {
  if (toast.dataset.timeoutId) {
    clearTimeout(parseInt(toast.dataset.timeoutId));
  }
  toast.classList.remove("show");
  toast.addEventListener("transitionend", () => {
    toast.remove();
  });
}

// --------------------------------------------------------------------------
// 4. STORAGE SYNCHRONIZATION
// --------------------------------------------------------------------------
function loadStateFromStorage() {
  try {
    const savedCart = localStorage.getItem("fc_cart");
    if (savedCart) state.cart = JSON.parse(savedCart);

    const savedWishlist = localStorage.getItem("fc_wishlist");
    if (savedWishlist) state.wishlist = JSON.parse(savedWishlist);

    const savedCompare = localStorage.getItem("fc_compare");
    if (savedCompare) state.compare = JSON.parse(savedCompare);

    const savedOrders = localStorage.getItem("fc_orders");
    if (savedOrders) state.orders = JSON.parse(savedOrders);

    const savedCustomProducts = localStorage.getItem("fc_custom_products");
    if (savedCustomProducts) {
      const parsedCustom = JSON.parse(savedCustomProducts);
      state.products = [...DEFAULT_PRODUCTS, ...parsedCustom];
    }
  } catch (e) {
    console.error("Failed to load local storage state", e);
  }
}

function saveCartToStorage() {
  localStorage.setItem("fc_cart", JSON.stringify(state.cart));
  updateHeaderBadges();
}

function saveWishlistToStorage() {
  localStorage.setItem("fc_wishlist", JSON.stringify(state.wishlist));
  updateHeaderBadges();
}

function saveCompareToStorage() {
  localStorage.setItem("fc_compare", JSON.stringify(state.compare));
  renderCompareBar();
}

function saveOrdersToStorage() {
  localStorage.setItem("fc_orders", JSON.stringify(state.orders));
}

function saveCustomProductsToStorage(customProducts) {
  localStorage.setItem("fc_custom_products", JSON.stringify(customProducts));
}

// Update badges in main website header
function updateHeaderBadges() {
  const cartBadge = document.querySelector(".nav-action-list li:last-child .nav-action-badge");
  const cartText = document.querySelector(".nav-action-list li:last-child .nav-action-text");
  const wishlistBadge = document.querySelector(".nav-action-list li:nth-child(3) .nav-action-badge");

  // Wishlist count
  if (wishlistBadge) {
    wishlistBadge.textContent = state.wishlist.length;
    wishlistBadge.setAttribute("value", state.wishlist.length);
  }

  // Cart values
  const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCalc = calculateCartSummary();
  
  if (cartBadge) {
    cartBadge.textContent = totalQty;
    cartBadge.setAttribute("value", totalQty);
  }

  if (cartText) {
    cartText.innerHTML = `Basket: <strong>$${cartCalc.total.toFixed(2)}</strong>`;
  }
}

// Calculate subtotals, taxes, discounts, totals
function calculateCartSummary() {
  let subtotal = 0;
  state.cart.forEach(item => {
    const product = state.products.find(p => p.id === item.id);
    if (product) {
      subtotal += product.price * item.quantity;
    }
  });

  let discount = 0;
  if (activeCoupon && COUPONS[activeCoupon]) {
    discount = subtotal * COUPONS[activeCoupon];
  }

  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal > 0 && subtotalAfterDiscount >= 150 ? 0 : (subtotal > 0 ? SHIPPING_COST : 0);
  const tax = subtotalAfterDiscount * TAX_RATE;
  const total = subtotalAfterDiscount + shipping + tax;

  return { subtotal, discount, shipping, tax, total };
}

// --------------------------------------------------------------------------
// 5. CATALOG RENDERING & DYNAMIC INTERACTION
// --------------------------------------------------------------------------
function renderProducts() {
  const productContainer = document.querySelector(".product-list");
  if (!productContainer) return;

  // Filter products by brand
  let filtered = state.products;
  if (state.brandFilter !== "All") {
    filtered = filtered.filter(p => p.brand.toLowerCase() === state.brandFilter.toLowerCase());
  }

  // Filter products by search query
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
  }

  // Sort products
  if (state.sortOption === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortOption === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortOption === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sortOption === "name-desc") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.sortOption === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (filtered.length === 0) {
    productContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--onyx);">
        <ion-icon name="alert-circle-outline" style="font-size: 48px; margin: 0 auto 10px; color: var(--gray-x-11-gray);"></ion-icon>
        <p>No products found matching the criteria.</p>
      </div>
    `;
    return;
  }

  productContainer.innerHTML = filtered.map(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    const isCompared = state.compare.includes(product.id);
    const priceDisplay = product.originalPrice 
      ? `$${product.price.toFixed(2)} <del>$${product.originalPrice.toFixed(2)}</del>`
      : `$${product.price.toFixed(2)}`;

    const badgeHtml = product.badge 
      ? `<div class="card-badge ${product.badge.toLowerCase().includes('sale') || product.badge.includes('-') ? 'sale' : ''}">${product.badge}</div>`
      : "";

    return `
      <li class="product-item" data-product-id="${product.id}">
        <div class="product-card" tabindex="0">
          <figure class="card-banner">
            <img src="${product.image}" width="312" height="350" loading="lazy" alt="${product.name}" class="image-contain">
            ${badgeHtml}
            <ul class="card-action-list">
              <li class="card-action-item">
                <button class="card-action-btn quick-add-cart-btn" aria-label="Add to Cart">
                  <ion-icon name="cart-outline"></ion-icon>
                </button>
                <div class="card-action-tooltip">Add to Cart</div>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn wish-toggle-btn ${isWishlisted ? 'wishlisted' : ''}" aria-label="Add to Wishlist">
                  <ion-icon name="${isWishlisted ? 'heart' : 'heart-outline'}"></ion-icon>
                </button>
                <div class="card-action-tooltip">${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</div>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn quick-view-trigger" aria-label="Quick View">
                  <ion-icon name="eye-outline"></ion-icon>
                </button>
                <div class="card-action-tooltip">Quick View</div>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn compare-toggle-btn ${isCompared ? 'compared' : ''}" aria-label="Compare">
                  <ion-icon name="repeat-outline"></ion-icon>
                </button>
                <div class="card-action-tooltip">${isCompared ? 'Remove Compare' : 'Compare Product'}</div>
              </li>
            </ul>
          </figure>

          <div class="card-content">
            <div class="card-cat">
              <span class="card-cat-link">${product.brand}</span>
            </div>
            <h3 class="h3 card-title">
              <a href="javascript:void(0)" class="quick-view-title-trigger">${product.name}</a>
            </h3>
            <data class="card-price" value="${product.price}">${priceDisplay}</data>
          </div>
        </div>
      </li>
    `;
  }).join("");

  attachProductCardEvents();
}

function attachProductCardEvents() {
  document.querySelectorAll(".product-item").forEach(item => {
    const id = parseInt(item.dataset.productId);
    const product = state.products.find(p => p.id === id);
    if (!product) return;

    // Quick Add Cart
    item.querySelector(".quick-add-cart-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      // Default to first size and color
      addToCart(product.id, 1, product.sizes[0], product.colorNames[0]);
    });

    // Wishlist Toggle
    item.querySelector(".wish-toggle-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(product.id);
    });

    // Quick View
    item.querySelectorAll(".quick-view-trigger, .quick-view-title-trigger").forEach(el => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openQuickView(product.id);
      });
    });

    // Compare Toggle
    item.querySelector(".compare-toggle-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCompare(product.id);
    });
  });
}

// Renders the horizontal scrolling special section (e.g. Nike Special)
function renderNikeSpecial() {
  const container = document.querySelector(".special-product ul.has-scrollbar");
  if (!container) return;

  const nikes = state.products.filter(p => p.brand.toLowerCase() === "nike").slice(0, 4);

  container.innerHTML = nikes.map(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    const isCompared = state.compare.includes(product.id);
    const priceDisplay = product.originalPrice 
      ? `$${product.price.toFixed(2)} <del>$${product.originalPrice.toFixed(2)}</del>`
      : `$${product.price.toFixed(2)}`;

    const badgeHtml = product.badge 
      ? `<div class="card-badge ${product.badge.toLowerCase().includes('sale') || product.badge.includes('-') ? 'sale' : ''}">${product.badge}</div>`
      : "";

    return `
      <li class="product-item" data-product-id="${product.id}" style="min-width: 260px;">
        <div class="product-card" tabindex="0">
          <figure class="card-banner">
            <img src="${product.image}" width="312" height="350" loading="lazy" alt="${product.name}" class="image-contain">
            ${badgeHtml}
            <ul class="card-action-list">
              <li class="card-action-item">
                <button class="card-action-btn quick-add-cart-btn" aria-label="Add to Cart">
                  <ion-icon name="cart-outline"></ion-icon>
                </button>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn wish-toggle-btn ${isWishlisted ? 'wishlisted' : ''}" aria-label="Wishlist">
                  <ion-icon name="${isWishlisted ? 'heart' : 'heart-outline'}"></ion-icon>
                </button>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn quick-view-trigger" aria-label="Quick View">
                  <ion-icon name="eye-outline"></ion-icon>
                </button>
              </li>
              <li class="card-action-item">
                <button class="card-action-btn compare-toggle-btn ${isCompared ? 'compared' : ''}" aria-label="Compare">
                  <ion-icon name="repeat-outline"></ion-icon>
                </button>
              </li>
            </ul>
          </figure>

          <div class="card-content">
            <div class="card-cat">
              <span class="card-cat-link">${product.brand}</span>
            </div>
            <h3 class="h3 card-title">
              <a href="javascript:void(0)" class="quick-view-title-trigger">${product.name}</a>
            </h3>
            <data class="card-price" value="${product.price}">${priceDisplay}</data>
          </div>
        </div>
      </li>
    `;
  }).join("");

  // Bind events to these items as well
  container.querySelectorAll(".product-item").forEach(item => {
    const id = parseInt(item.dataset.productId);
    const product = state.products.find(p => p.id === id);
    if (!product) return;

    item.querySelector(".quick-add-cart-btn")?.addEventListener("click", () => {
      addToCart(product.id, 1, product.sizes[0], product.colorNames[0]);
    });
    item.querySelector(".wish-toggle-btn")?.addEventListener("click", () => {
      toggleWishlist(product.id);
    });
    item.querySelectorAll(".quick-view-trigger, .quick-view-title-trigger").forEach(el => {
      el.addEventListener("click", () => {
        openQuickView(product.id);
      });
    });
    item.querySelector(".compare-toggle-btn")?.addEventListener("click", () => {
      toggleCompare(product.id);
    });
  });
}

// Hook up the Filter buttons (All, Nike, Adidas, Puma, Bata, Apex)
function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-list .filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle active states
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      state.brandFilter = btn.textContent;
      renderProducts();
    });
  });
}

// --------------------------------------------------------------------------
// 6. SHOPPING CART ENGINE
// --------------------------------------------------------------------------
function addToCart(id, qty = 1, size = null, color = null) {
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  const itemSize = size || product.sizes[0];
  const itemColor = color || product.colorNames[0];

  // Check if item with exact specs already in cart
  const existingItemIndex = state.cart.findIndex(
    item => item.id === id && item.size === itemSize && item.color === itemColor
  );

  if (existingItemIndex > -1) {
    state.cart[existingItemIndex].quantity += qty;
  } else {
    state.cart.push({
      id: id,
      quantity: qty,
      size: itemSize,
      color: itemColor
    });
  }

  saveCartToStorage();
  renderCart();
  openDrawer("cart-drawer");
  showToast("Added to Cart", `"${product.name}" (${itemSize} / ${itemColor}) added successfully.`, "success");
}

function updateCartQty(index, newQty) {
  if (newQty <= 0) {
    removeFromCart(index);
    return;
  }
  
  state.cart[index].quantity = newQty;
  saveCartToStorage();
  renderCart();
}

function removeFromCart(index) {
  const item = state.cart[index];
  const product = state.products.find(p => p.id === item.id);
  
  state.cart.splice(index, 1);
  saveCartToStorage();
  renderCart();

  if (product) {
    showToast("Removed from Cart", `"${product.name}" was removed.`, "info");
  }
}

function renderCart() {
  const cartBody = document.querySelector("#cart-drawer .drawer-body");
  const cartFooter = document.querySelector("#cart-drawer .drawer-footer");
  if (!cartBody || !cartFooter) return;

  if (state.cart.length === 0) {
    cartBody.innerHTML = `
      <div class="drawer-empty-state">
        <ion-icon name="bag-handle-outline"></ion-icon>
        <p>Your shopping basket is empty</p>
        <button class="btn btn-primary" onclick="closeDrawer('cart-drawer')" style="padding: 10px 20px; font-size: 1.3rem;">Shop Now</button>
      </div>
    `;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "flex";

  // Render Items list
  cartBody.innerHTML = state.cart.map((item, index) => {
    const product = state.products.find(p => p.id === item.id);
    if (!product) return "";

    const price = product.price;

    return `
      <div class="drawer-item">
        <div class="drawer-item-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="drawer-item-details">
          <div>
            <div class="drawer-item-title">${product.name}</div>
            <div class="drawer-item-variant">Size: ${item.size} | Color: ${item.color}</div>
            <div class="drawer-item-price">$${price.toFixed(2)}</div>
          </div>
          <div class="drawer-item-controls">
            <div class="quantity-picker">
              <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity - 1})">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" onclick="updateCartQty(${index}, ${item.quantity + 1})">+</button>
            </div>
            <button class="item-remove-btn" onclick="removeFromCart(${index})" aria-label="Remove item">
              <ion-icon name="trash-outline"></ion-icon>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Render Footer calculations
  const calc = calculateCartSummary();

  let promoSectionHtml = `
    <div class="promo-code-box">
      <input type="text" id="cart-promo-input" class="promo-input" placeholder="Promo Code" value="${activeCoupon || ''}">
      <button class="promo-btn" onclick="applyPromoCode()">Apply</button>
    </div>
  `;

  if (activeCoupon) {
    const savings = calc.subtotal * COUPONS[activeCoupon];
    promoSectionHtml += `
      <div style="font-size: 1.1rem; color: #10b981; display: flex; justify-content: space-between; align-items: center;">
        <span>Promo active: ${activeCoupon} (${(COUPONS[activeCoupon] * 100)}% Off)</span>
        <a href="javascript:void(0)" onclick="removePromoCode()" style="color: red; margin-left: 5px;">[Remove]</a>
      </div>
    `;
  }

  cartFooter.innerHTML = `
    ${promoSectionHtml}
    <div class="cart-summary-line">
      <span>Subtotal</span>
      <span>$${calc.subtotal.toFixed(2)}</span>
    </div>
    ${activeCoupon ? `
    <div class="cart-summary-line" style="color: #10b981;">
      <span>Discount</span>
      <span>-$${(calc.subtotal * COUPONS[activeCoupon]).toFixed(2)}</span>
    </div>` : ''}
    <div class="cart-summary-line">
      <span>Shipping</span>
      <span>${calc.shipping === 0 ? '<span style="color:#10b981;font-weight:bold;">FREE</span>' : '$' + calc.shipping.toFixed(2)}</span>
    </div>
    <div class="cart-summary-line">
      <span>Tax (8%)</span>
      <span>$${calc.tax.toFixed(2)}</span>
    </div>
    <div class="cart-summary-line total">
      <span>Order Total</span>
      <span>$${calc.total.toFixed(2)}</span>
    </div>
    <button class="btn btn-primary" onclick="openCheckout()" style="justify-content: center; border-radius: var(--radius-sm); margin-top: 5px;">
      <span>Proceed to Checkout</span>
      <ion-icon name="shield-checkmark-outline"></ion-icon>
    </button>
  `;
}

// Apply / Remove Promo Codes
window.applyPromoCode = function() {
  const input = document.getElementById("cart-promo-input");
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (COUPONS[code]) {
    activeCoupon = code;
    showToast("Promo Code Applied", `Coupon "${code}" gave you ${(COUPONS[code]*100)}% discount!`, "success");
    renderCart();
  } else {
    showToast("Invalid Promo Code", "The coupon code you entered does not exist. Try WELCOME10, SUMMER25, or FOOTCAP50.", "warning");
  }
};

window.removePromoCode = function() {
  activeCoupon = null;
  showToast("Promo Removed", "Coupon discount has been removed.", "info");
  renderCart();
};

window.updateCartQty = updateCartQty;
window.removeFromCart = removeFromCart;

// --------------------------------------------------------------------------
// 7. WISHLIST MANAGEMENT
// --------------------------------------------------------------------------
function toggleWishlist(id) {
  const index = state.wishlist.indexOf(id);
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast("Removed from Wishlist", `"${product.name}" was removed.`, "info");
  } else {
    state.wishlist.push(id);
    showToast("Added to Wishlist", `"${product.name}" added to your favorites.`, "success");
  }

  saveWishlistToStorage();
  renderWishlist();
  renderProducts(); // Refresh icon status in catalog
  renderNikeSpecial(); // Refresh specials too

  // If Quick View modal is currently open, toggle active class on its button
  const qvWishBtn = document.querySelector(".quickview-wishlist-toggle");
  if (qvWishBtn && parseInt(qvWishBtn.dataset.productId) === id) {
    qvWishBtn.classList.toggle("active", state.wishlist.includes(id));
    qvWishBtn.innerHTML = state.wishlist.includes(id) 
      ? `<ion-icon name="heart"></ion-icon>` 
      : `<ion-icon name="heart-outline"></ion-icon>`;
  }
}

function renderWishlist() {
  const wishlistBody = document.querySelector("#wishlist-drawer .drawer-body");
  if (!wishlistBody) return;

  if (state.wishlist.length === 0) {
    wishlistBody.innerHTML = `
      <div class="drawer-empty-state">
        <ion-icon name="heart-dislike-outline"></ion-icon>
        <p>Your wishlist is empty</p>
        <button class="btn btn-primary" onclick="closeDrawer('wishlist-drawer')" style="padding: 10px 20px; font-size: 1.3rem;">Add Favorites</button>
      </div>
    `;
    return;
  }

  wishlistBody.innerHTML = state.wishlist.map(id => {
    const product = state.products.find(p => p.id === id);
    if (!product) return "";

    return `
      <div class="drawer-item" data-product-id="${product.id}">
        <div class="drawer-item-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="drawer-item-details">
          <div>
            <div class="drawer-item-title">${product.name}</div>
            <div class="drawer-item-variant">${product.brand}</div>
            <div class="drawer-item-price">$${product.price.toFixed(2)}</div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 8px; align-items: center;">
            <button class="wishlist-to-cart-btn" onclick="addWishlistItemToCart(${product.id})">
              <ion-icon name="cart-outline"></ion-icon>
              <span>Add to Cart</span>
            </button>
            <button class="item-remove-btn" onclick="toggleWishlist(${product.id})" aria-label="Remove wishlist">
              <ion-icon name="trash-outline"></ion-icon>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

window.addWishlistItemToCart = function(id) {
  const product = state.products.find(p => p.id === id);
  if (product) {
    addToCart(product.id, 1, product.sizes[0], product.colorNames[0]);
    // Optionally remove from wishlist
    toggleWishlist(product.id);
  }
};

window.toggleWishlist = toggleWishlist;

// --------------------------------------------------------------------------
// 8. PRODUCT COMPARE SYSTEM
// --------------------------------------------------------------------------
function toggleCompare(id) {
  const index = state.compare.indexOf(id);
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  if (index > -1) {
    state.compare.splice(index, 1);
    showToast("Compare Removed", `"${product.name}" was removed from comparison.`, "info");
  } else {
    if (state.compare.length >= 3) {
      showToast("Compare Limit Reached", "You can compare up to 3 products at a time.", "warning");
      return;
    }
    state.compare.push(id);
    showToast("Added to Compare", `"${product.name}" added. Compare bar at the bottom.`, "info");
  }

  saveCompareToStorage();
  renderProducts(); // Refresh button states
  renderNikeSpecial();
}

function renderCompareBar() {
  const compareBar = document.getElementById("compare-bar");
  if (!compareBar) return;

  if (state.compare.length === 0) {
    compareBar.classList.remove("active");
    return;
  }

  const listContainer = compareBar.querySelector(".compare-bar-items");
  listContainer.innerHTML = state.compare.map(id => {
    const product = state.products.find(p => p.id === id);
    if (!product) return "";
    return `
      <div class="compare-bar-thumb">
        <img src="${product.image}" alt="${product.name}">
        <span class="compare-bar-remove" onclick="toggleCompare(${product.id})">&times;</span>
      </div>
    `;
  }).join("");

  const compareBtn = compareBar.querySelector(".compare-btn");
  if (compareBtn) {
    compareBtn.textContent = `Compare Now (${state.compare.length})`;
  }

  compareBar.classList.add("active");
}

window.clearCompare = function() {
  state.compare = [];
  saveCompareToStorage();
  renderProducts();
  renderNikeSpecial();
  showToast("Comparison Cleared", "All products removed from comparison list.", "info");
};

window.openCompareModal = function() {
  if (state.compare.length === 0) return;

  const content = document.getElementById("compare-modal-content");
  if (!content) return;

  const comparedProducts = state.compare.map(id => state.products.find(p => p.id === id)).filter(Boolean);

  let priceRows = "";
  let brandRows = "";
  let categoryRows = "";
  let sizeRows = "";
  let colorRows = "";
  let ratingRows = "";
  let actionRows = "";

  comparedProducts.forEach(p => {
    brandRows += `<td>${p.brand}</td>`;
    categoryRows += `<td>${p.category.join(", ")}</td>`;
    priceRows += `<td class="compare-price">$${p.price.toFixed(2)}</td>`;
    ratingRows += `<td>${p.rating} / 5.0 <span style="color:#f59e0b">★</span></td>`;
    
    // sizes
    const sizePills = p.sizes.map(s => `<span class="compare-size-pill">${s}</span>`).join("");
    sizeRows += `<td><div class="compare-size-pills">${sizePills}</div></td>`;
    
    // colors
    const colorPills = p.colorNames.map((c, i) => `<span class="compare-color-pill" style="border-left: 3px solid ${p.colors[i]}">${c}</span>`).join("");
    colorRows += `<td><div class="compare-color-pills">${colorPills}</div></td>`;

    // Action button
    actionRows += `
      <td>
        <button class="btn btn-primary" onclick="closeModal('compare-modal'); addToCart(${p.id}, 1)" style="margin: 0 auto; padding: 8px 15px; font-size: 1.2rem;">Add to Cart</button>
        <button class="compare-remove-cell-btn" onclick="toggleCompare(${p.id}); openCompareModal();">Remove</button>
      </td>
    `;
  });

  content.innerHTML = `
    <h3 class="compare-modal-title">Product Comparison</h3>
    <div style="overflow-x: auto;">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Product</th>
            ${comparedProducts.map(p => `
              <td class="compare-header-cell">
                <div class="compare-table-img">
                  <img src="${p.image}" alt="${p.name}">
                </div>
                <div class="compare-table-name">${p.name}</div>
              </td>
            `).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Brand</th>
            ${brandRows}
          </tr>
          <tr>
            <th>Category</th>
            ${categoryRows}
          </tr>
          <tr>
            <th>Price</th>
            ${priceRows}
          </tr>
          <tr>
            <th>Rating</th>
            ${ratingRows}
          </tr>
          <tr>
            <th>Sizes Available</th>
            ${sizeRows}
          </tr>
          <tr>
            <th>Colors Available</th>
            ${colorRows}
          </tr>
          <tr>
            <th>Actions</th>
            ${actionRows}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  openModal("compare-modal");
};

window.toggleCompare = toggleCompare;

// --------------------------------------------------------------------------
// 9. QUICK VIEW SYSTEM
// --------------------------------------------------------------------------
let selectedQuickViewSize = null;
let selectedQuickViewColor = null;

function openQuickView(id) {
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  const wrapper = document.querySelector("#quickview-modal .modal-wrapper");
  if (!wrapper) return;

  selectedQuickViewSize = product.sizes[0];
  selectedQuickViewColor = product.colorNames[0];

  const isWishlisted = state.wishlist.includes(product.id);
  const priceDisplay = product.originalPrice 
    ? `<span class="quickview-price">$${product.price.toFixed(2)}</span><span class="quickview-old-price">$${product.originalPrice.toFixed(2)}</span>`
    : `<span class="quickview-price">$${product.price.toFixed(2)}</span>`;

  // rating stars
  let starsHtml = "";
  const fullStars = Math.floor(product.rating);
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      starsHtml += `<ion-icon name="star"></ion-icon>`;
    } else if (i === fullStars && product.rating % 1 !== 0) {
      starsHtml += `<ion-icon name="star-half"></ion-icon>`;
    } else {
      starsHtml += `<ion-icon name="star-outline"></ion-icon>`;
    }
  }

  // sizes
  const sizesHtml = product.sizes.map((s, idx) => `
    <span class="size-pill ${idx === 0 ? 'active' : ''}" onclick="selectQuickViewSize(this, ${s})">${s}</span>
  `).join("");

  // colors
  const colorsHtml = product.colors.map((c, idx) => `
    <div class="color-dot ${idx === 0 ? 'active' : ''}" onclick="selectQuickViewColor(this, '${product.colorNames[idx]}')" title="${product.colorNames[idx]}">
      <div class="color-dot-inner" style="background-color: ${c}"></div>
    </div>
  `).join("");

  wrapper.innerHTML = `
    <div class="modal-close" onclick="closeModal('quickview-modal')">&times;</div>
    <div class="quickview-container">
      <div class="quickview-media">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="quickview-details">
        <div>
          <span class="quickview-brand">${product.brand}</span>
          <h2 class="quickview-title">${product.name}</h2>
        </div>
        <div class="quickview-price-row">
          ${priceDisplay}
        </div>
        <div class="quickview-rating">
          ${starsHtml}
          <span class="quickview-rating-text">${product.rating} / 5.0 (42 Customer Reviews)</span>
        </div>
        <p class="quickview-desc">${product.description}</p>
        
        <div class="quickview-selectors">
          <div class="selector-group">
            <span class="selector-label">Select Size</span>
            <div class="size-options">${sizesHtml}</div>
          </div>
          <div class="selector-group">
            <span class="selector-label">Select Color</span>
            <div class="color-options">${colorsHtml}</div>
          </div>
        </div>

        <div class="quickview-actions">
          <button class="btn btn-primary quickview-add-cart" onclick="addQuickViewToCart(${product.id})">
            <ion-icon name="cart-outline"></ion-icon>
            <span>Add to Cart</span>
          </button>
          <button class="quickview-wishlist-toggle ${isWishlisted ? 'active' : ''}" data-product-id="${product.id}" onclick="toggleWishlist(${product.id})" aria-label="Toggle Wishlist">
            <ion-icon name="${isWishlisted ? 'heart' : 'heart-outline'}"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `;

  openModal("quickview-modal");
}

window.selectQuickViewSize = function(el, size) {
  document.querySelectorAll(".size-options .size-pill").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
  selectedQuickViewSize = size;
};

window.selectQuickViewColor = function(el, colorName) {
  document.querySelectorAll(".color-options .color-dot").forEach(d => d.classList.remove("active"));
  el.classList.add("active");
  selectedQuickViewColor = colorName;
};

window.addQuickViewToCart = function(id) {
  addToCart(id, 1, selectedQuickViewSize, selectedQuickViewColor);
  closeModal("quickview-modal");
};

// --------------------------------------------------------------------------
// 10. LIVE SEARCH BAR OVERLAY
// --------------------------------------------------------------------------
function setupSearchBar() {
  const searchInput = document.getElementById("search-input");
  const resultsContainer = document.getElementById("search-results");
  if (!searchInput || !resultsContainer) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query.length === 0) {
      resultsContainer.innerHTML = "";
      return;
    }

    const matches = state.products.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.brand.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      resultsContainer.innerHTML = `<div style="text-align: center; padding: 20px; color: var(--onyx);">No products found matching "${query}"</div>`;
      return;
    }

    resultsContainer.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="selectSearchResult(${p.id})">
        <div class="search-result-img">
          <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="search-result-info">
          <div class="search-result-title">${p.name}</div>
          <div class="search-result-brand">${p.brand}</div>
        </div>
        <div class="search-result-price">$${p.price.toFixed(2)}</div>
      </div>
    `).join("");
  });
}

window.selectSearchResult = function(id) {
  closeSearch();
  // Clean input
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  const resultsContainer = document.getElementById("search-results");
  if (resultsContainer) resultsContainer.innerHTML = "";
  
  openQuickView(id);
};

window.openSearch = function() {
  const overlay = document.getElementById("search-overlay");
  if (overlay) {
    overlay.classList.add("active");
    const input = document.getElementById("search-input");
    if (input) input.focus();
  }
};

window.closeSearch = function() {
  const overlay = document.getElementById("search-overlay");
  if (overlay) overlay.classList.remove("active");
};

// --------------------------------------------------------------------------
// 11. CHECKOUT WIZARD (Wizard Modals)
// --------------------------------------------------------------------------
let checkoutCurrentStep = 1;

function openCheckout() {
  closeDrawer("cart-drawer");
  checkoutCurrentStep = 1;
  renderCheckoutStep();
  openModal("checkout-modal");
}

function renderCheckoutStep() {
  // Update step status indicators
  const stepsDots = document.querySelectorAll(".checkout-step-dot");
  stepsDots.forEach((dot, idx) => {
    const stepNum = idx + 1;
    dot.classList.remove("active", "done");
    if (stepNum === checkoutCurrentStep) {
      dot.classList.add("active");
    } else if (stepNum < checkoutCurrentStep) {
      dot.classList.add("done");
    }
  });

  const progressBar = document.querySelector(".checkout-step-progress");
  if (progressBar) {
    // 0%, 50%, 100%
    const progressWidth = ((checkoutCurrentStep - 1) / 2) * 100;
    progressBar.style.width = `${progressWidth}%`;
  }

  // Toggle active views
  document.querySelectorAll(".checkout-panel").forEach((panel, idx) => {
    panel.classList.toggle("active", (idx + 1) === checkoutCurrentStep);
  });

  // If rendering shipping step (Step 1)
  if (checkoutCurrentStep === 1) {
    const summaryList = document.getElementById("checkout-summary-items");
    if (summaryList) {
      summaryList.innerHTML = state.cart.map(item => {
        const product = state.products.find(p => p.id === item.id);
        if (!product) return "";
        return `
          <div class="checkout-summary-item">
            <div>
              <strong>${product.name}</strong> x ${item.quantity}<br>
              <span style="font-size:1.1rem; color:var(--onyx);">Size: ${item.size} | Color: ${item.color}</span>
            </div>
            <strong>$${(product.price * item.quantity).toFixed(2)}</strong>
          </div>
        `;
      }).join("");
    }

    const calc = calculateCartSummary();
    const summaryCosts = document.getElementById("checkout-summary-costs");
    if (summaryCosts) {
      summaryCosts.innerHTML = `
        <div class="cart-summary-line">
          <span>Subtotal</span>
          <span>$${calc.subtotal.toFixed(2)}</span>
        </div>
        ${activeCoupon ? `
        <div class="cart-summary-line" style="color: #10b981;">
          <span>Discount</span>
          <span>-$${calc.discount.toFixed(2)}</span>
        </div>` : ''}
        <div class="cart-summary-line">
          <span>Shipping</span>
          <span>$${calc.shipping.toFixed(2)}</span>
        </div>
        <div class="cart-summary-line">
          <span>Tax</span>
          <span>$${calc.tax.toFixed(2)}</span>
        </div>
        <div class="cart-summary-line total">
          <span>Total Amount</span>
          <span>$${calc.total.toFixed(2)}</span>
        </div>
      `;
    }
  }
}

window.checkoutNextStep = function() {
  if (checkoutCurrentStep === 1) {
    // Validate Step 1 Shipping
    const fields = ["co-name", "co-address", "co-city", "co-zip", "co-phone"];
    let isValid = true;
    fields.forEach(f => {
      const input = document.getElementById(f);
      if (input && input.value.trim() === "") {
        input.style.borderColor = "red";
        isValid = false;
      } else if (input) {
        input.style.borderColor = "";
      }
    });

    if (!isValid) {
      showToast("Missing Fields", "Please complete all shipping address fields.", "warning");
      return;
    }

    checkoutCurrentStep = 2;
    renderCheckoutStep();
  } else if (checkoutCurrentStep === 2) {
    // Validate Step 2 Payment
    const fields = ["co-card", "co-expiry", "co-cvv"];
    let isValid = true;
    fields.forEach(f => {
      const input = document.getElementById(f);
      if (input && input.value.trim() === "") {
        input.style.borderColor = "red";
        isValid = false;
      } else if (input) {
        input.style.borderColor = "";
      }
    });

    if (!isValid) {
      showToast("Missing Fields", "Please complete all credit card fields.", "warning");
      return;
    }

    // Go to loading animation step
    checkoutCurrentStep = 3;
    renderCheckoutStep();

    // Simulate payment processing loader
    setTimeout(() => {
      placeSimulatedOrder();
    }, 1800);
  }
};

window.checkoutPrevStep = function() {
  if (checkoutCurrentStep > 1 && checkoutCurrentStep < 3) {
    checkoutCurrentStep--;
    renderCheckoutStep();
  }
};

function placeSimulatedOrder() {
  const calc = calculateCartSummary();
  const orderId = "FC-" + Math.floor(100000 + Math.random() * 900000);
  const name = document.getElementById("co-name").value;
  const address = document.getElementById("co-address").value;
  const city = document.getElementById("co-city").value;
  const zip = document.getElementById("co-zip").value;

  const newOrder = {
    id: orderId,
    date: new Date().toLocaleDateString(),
    customer: name,
    address: `${address}, ${city}, ${zip}`,
    items: state.cart.map(item => {
      const product = state.products.find(p => p.id === item.id);
      return {
        name: product ? product.name : "Footwear product",
        brand: product ? product.brand : "Unknown",
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: product ? product.price : 0
      };
    }),
    subtotal: calc.subtotal,
    discount: calc.discount,
    shipping: calc.shipping,
    tax: calc.tax,
    total: calc.total,
    status: "Pending" // Pending, Processing, Completed
  };

  state.orders.unshift(newOrder);
  saveOrdersToStorage();

  // Clear Cart
  state.cart = [];
  activeCoupon = null;
  saveCartToStorage();
  renderCart();

  // Load order ID on UI success card
  const successOrderIdEl = document.getElementById("success-order-id-label");
  if (successOrderIdEl) {
    successOrderIdEl.textContent = orderId;
  }

  checkoutCurrentStep = 4;
  renderCheckoutStep();

  // Show Toast
  showToast("Order Placed!", `Your order ${orderId} has been successfully simulated.`, "success");
}

window.openCheckout = openCheckout;

// --------------------------------------------------------------------------
// 12. ADMIN / USER ACCOUNT DASHBOARD PANEL
// --------------------------------------------------------------------------
window.openDashboard = function() {
  openModal("dashboard-modal");
  switchDashboardTab("orders");
};

window.switchDashboardTab = function(tabName) {
  // Toggle Active Buttons
  document.querySelectorAll(".dashboard-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  // Toggle Active Panels
  document.querySelectorAll(".dashboard-section").forEach(sec => {
    sec.classList.toggle("active", sec.id === `dash-sec-${tabName}`);
  });

  if (tabName === "orders") {
    renderDashboardOrders();
  } else if (tabName === "analytics") {
    renderDashboardAnalytics();
  } else if (tabName === "inventory") {
    renderDashboardInventory();
  }
};

function renderDashboardOrders() {
  const container = document.getElementById("dash-orders-container");
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; color: var(--onyx);">
        <ion-icon name="clipboard-outline" style="font-size: 48px; margin: 0 auto 10px; color: var(--gray-x-11-gray);"></ion-icon>
        <p>No orders placed yet. Place some mock orders through checkout to populate!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.orders.map(order => {
    const itemsHtml = order.items.map(item => `
      <div style="display: flex; justify-content: space-between; font-size: 1.3rem; margin-bottom: 5px;">
        <span><strong>${item.name}</strong> (${item.size} / ${item.color}) x ${item.quantity}</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join("");

    const statusClass = order.status.toLowerCase();

    return `
      <div class="order-card">
        <div class="order-card-header">
          <div class="order-meta">
            <span><strong>Order ID:</strong> ${order.id}</span>
            <span><strong>Date:</strong> ${order.date}</span>
          </div>
          <span class="order-status-badge ${statusClass}">${order.status}</span>
        </div>
        <div class="order-card-body">
          <div style="margin-bottom: 12px;">
            ${itemsHtml}
          </div>
          <div class="order-summary-details">
            <div><strong>Shipping Address:</strong> ${order.address}</div>
            <div style="display: flex; justify-content: space-between; margin-top: 5px; font-weight: bold;">
              <span>Total Simulated Payment:</span>
              <span style="color: var(--bittersweet); font-family: var(--ff-roboto);">$${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderDashboardAnalytics() {
  const statsOrders = document.getElementById("analytics-orders-count");
  const statsRevenue = document.getElementById("analytics-revenue-total");
  const statsAOV = document.getElementById("analytics-aov-val");
  
  // Calculate analytics
  const count = state.orders.length;
  const revenue = state.orders.reduce((sum, o) => sum + o.total, 0);
  const aov = count > 0 ? (revenue / count) : 0;

  if (statsOrders) statsOrders.textContent = count;
  if (statsRevenue) statsRevenue.textContent = `$${revenue.toFixed(2)}`;
  if (statsAOV) statsAOV.textContent = `$${aov.toFixed(2)}`;

  // SVG Line Chart Drawer
  const chartWrapper = document.getElementById("svg-chart-container");
  if (!chartWrapper) return;

  // Let's draw a nice SVG line chart based on the last 7 orders or simulated weeks
  let dataPoints = [200, 450, 300, 600, 500, 800, 750]; // default layout
  if (state.orders.length > 0) {
    // Reverse orders to make chronological order
    const chronOrders = [...state.orders].reverse();
    // Group orders to make 7 points if possible, or build cumulative chart
    let cumulative = 0;
    dataPoints = chronOrders.map(o => {
      cumulative += o.total;
      return cumulative;
    });
    // Pad array with zeros at beginning if less than 5 points
    while (dataPoints.length < 5) {
      dataPoints.unshift(0);
    }
  }

  // Draw chart path
  const svgWidth = 500;
  const svgHeight = 150;
  const padding = 20;

  const minVal = 0;
  const maxVal = Math.max(...dataPoints, 1000) * 1.15; // padding top

  const stepX = (svgWidth - padding * 2) / (dataPoints.length - 1);
  
  let pointsStr = "";
  let barsHtml = "";

  dataPoints.forEach((val, idx) => {
    const x = padding + idx * stepX;
    const y = svgHeight - padding - ((val - minVal) / (maxVal - minVal)) * (svgHeight - padding * 2);
    pointsStr += `${x},${y} `;
    
    // Draw columns underneath points
    barsHtml += `
      <circle cx="${x}" cy="${y}" r="4" fill="var(--bittersweet)"/>
      <text x="${x}" y="${svgHeight - 4}" font-size="9" fill="var(--onyx)" text-anchor="middle">Pt ${idx + 1}</text>
      <text x="${x}" y="${y - 8}" font-size="9" font-family="var(--ff-roboto)" font-weight="bold" fill="var(--rich-black-fogra-29)" text-anchor="middle">$${Math.round(val)}</text>
    `;
  });

  chartWrapper.innerHTML = `
    <svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="svg-chart">
      <!-- Gridlines -->
      <line x1="${padding}" y1="${padding}" x2="${svgWidth - padding}" y2="${padding}" stroke="var(--gainsboro)" stroke-dasharray="3,3"/>
      <line x1="${padding}" y1="${svgHeight/2}" x2="${svgWidth - padding}" y2="${svgHeight/2}" stroke="var(--gainsboro)" stroke-dasharray="3,3"/>
      <line x1="${padding}" y1="${svgHeight - padding}" x2="${svgWidth - padding}" y2="${svgHeight - padding}" stroke="var(--rich-black-fogra-29)"/>

      <!-- Fill under line -->
      <polygon points="${padding},${svgHeight - padding} ${pointsStr} ${svgWidth - padding},${svgHeight - padding}" fill="rgba(255, 107, 107, 0.1)"/>
      
      <!-- Trendline -->
      <polyline points="${pointsStr}" fill="none" stroke="var(--bittersweet)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      
      <!-- Interactive Nodes -->
      ${barsHtml}
    </svg>
  `;
}

function renderDashboardInventory() {
  const container = document.getElementById("dash-inventory-list");
  if (!container) return;

  container.innerHTML = state.products.map(p => `
    <div class="catalog-manage-item">
      <div class="catalog-manage-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="catalog-manage-info">
        <div class="catalog-manage-name">${p.name}</div>
        <div class="catalog-manage-price">${p.brand} | $${p.price.toFixed(2)}</div>
      </div>
      <span class="catalog-delete-btn" onclick="deleteCatalogProduct(${p.id})">
        <ion-icon name="trash-outline"></ion-icon>
      </span>
    </div>
  `).join("");
}

window.deleteCatalogProduct = function(id) {
  // Can only delete products that are custom created (not default catalog)
  const isDefault = DEFAULT_PRODUCTS.some(p => p.id === id);
  
  if (isDefault) {
    showToast("Action Forbidden", "Default catalog products cannot be deleted to preserve demo integrity.", "warning");
    return;
  }

  // Get custom products
  try {
    const savedCustomProducts = localStorage.getItem("fc_custom_products");
    let customList = savedCustomProducts ? JSON.parse(savedCustomProducts) : [];
    customList = customList.filter(p => p.id !== id);
    saveCustomProductsToStorage(customList);

    // Reload products array
    state.products = [...DEFAULT_PRODUCTS, ...customList];
    
    // Check if in cart/wishlist/compare and clean
    state.cart = state.cart.filter(item => item.id !== id);
    state.wishlist = state.wishlist.filter(wId => wId !== id);
    state.compare = state.compare.filter(cId => cId !== id);
    saveCartToStorage();
    saveWishlistToStorage();
    saveCompareToStorage();

    renderProducts();
    renderNikeSpecial();
    renderDashboardInventory();
    showToast("Product Deleted", "The product was deleted from catalog database.", "info");
  } catch (e) {
    console.error(e);
  }
};

window.addNewProductSubmit = function(e) {
  e.preventDefault();
  
  const title = document.getElementById("add-prod-name").value;
  const brand = document.getElementById("add-prod-brand").value;
  const category = document.getElementById("add-prod-category").value;
  const price = parseFloat(document.getElementById("add-prod-price").value);
  const badge = document.getElementById("add-prod-badge").value;
  let image = document.getElementById("add-prod-image").value;

  if (!title || !price || isNaN(price)) {
    showToast("Invalid Input", "Please check title and price fields.", "warning");
    return;
  }

  // fallback image
  if (!image) {
    image = "./assets/images/product-1.jpg";
  }

  // Create unique ID
  const newId = Date.now();

  const newProd = {
    id: newId,
    name: title,
    brand: brand,
    category: [category],
    price: price,
    originalPrice: null,
    badge: badge,
    image: image,
    rating: 4.0 + Math.random(), // rand rating
    description: `A brand new addition to the ${brand} lineup. Features premium cushioning and athletic design elements suitable for all-day comfort.`,
    sizes: [7, 8, 9, 10, 11],
    colors: ["#000000", "#ffffff"],
    colorNames: ["Black", "White"]
  };

  try {
    const savedCustomProducts = localStorage.getItem("fc_custom_products");
    const customList = savedCustomProducts ? JSON.parse(savedCustomProducts) : [];
    customList.push(newProd);
    saveCustomProductsToStorage(customList);

    state.products.push(newProd);
    
    // Reset Form
    document.getElementById("add-product-form").reset();

    // Render systems
    renderProducts();
    renderNikeSpecial();
    renderDashboardInventory();
    showToast("Product Added!", `"${title}" has been successfully added to catalog database.`, "success");
  } catch (err) {
    console.error(err);
  }
};

// --------------------------------------------------------------------------
// 13. DRAWER & MODAL TOGGLERS
// --------------------------------------------------------------------------
window.openDrawer = function(id) {
  const overlay = document.getElementById("drawer-overlay");
  const panel = document.getElementById(id);
  if (overlay && panel) {
    overlay.classList.add("active");
    panel.classList.add("active");
    // Ensure scrolling body is locked
    document.body.style.overflow = "hidden";
  }
};

window.closeDrawer = function(id) {
  const overlay = document.getElementById("drawer-overlay");
  const panel = document.getElementById(id);
  if (overlay && panel) {
    overlay.classList.remove("active");
    panel.classList.remove("active");
    document.body.style.overflow = "";
  }
};

window.openModal = function(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

window.closeModal = function(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("active");
    // only release overflow if no other modal/drawer is active
    const activeModals = document.querySelectorAll(".modal-overlay.active, .drawer-panel.active");
    if (activeModals.length <= 1) {
      document.body.style.overflow = "";
    }
  }
};

// Close drawer if clicking overlay
document.addEventListener("DOMContentLoaded", () => {
  const drawerOverlay = document.getElementById("drawer-overlay");
  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", () => {
      document.querySelectorAll(".drawer-panel").forEach(panel => {
        panel.classList.remove("active");
      });
      drawerOverlay.classList.remove("active");
      document.body.style.overflow = "";
    });
  }

  // Close modals if clicking overlay wrapper (not content box)
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });

  // Setup sorting selector
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sortOption = sortSelect.value;
      renderProducts();
    });
  }

  // Initialize
  loadStateFromStorage();
  updateHeaderBadges();
  setupFilters();
  renderProducts();
  renderNikeSpecial();
  setupSearchBar();

  // Smooth scroll links & buttons
  const heroBtn = document.querySelector(".hero .btn");
  if (heroBtn) {
    heroBtn.style.cursor = "pointer";
    heroBtn.addEventListener("click", () => {
      const target = document.querySelector(".product");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.querySelectorAll(".navbar-link").forEach(link => {
    const text = link.textContent.trim().toLowerCase();
    if (text === "products" || text === "shop") {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(".product");
        if (target) target.scrollIntoView({ behavior: "smooth" });
        // Close nav on mobile if open
        const navbar = document.querySelector("[data-navbar]");
        const overlay = document.querySelector("[data-overlay]");
        if (navbar && navbar.classList.contains("active")) {
          navbar.classList.remove("active");
          overlay.classList.remove("active");
        }
      });
    } else if (text === "about") {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(".collection");
        if (target) target.scrollIntoView({ behavior: "smooth" });
        const navbar = document.querySelector("[data-navbar]");
        const overlay = document.querySelector("[data-overlay]");
        if (navbar && navbar.classList.contains("active")) {
          navbar.classList.remove("active");
          overlay.classList.remove("active");
        }
      });
    } else if (text === "contact") {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(".footer");
        if (target) target.scrollIntoView({ behavior: "smooth" });
        const navbar = document.querySelector("[data-navbar]");
        const overlay = document.querySelector("[data-overlay]");
        if (navbar && navbar.classList.contains("active")) {
          navbar.classList.remove("active");
          overlay.classList.remove("active");
        }
      });
    }
  });

  // Account button logic
  const accountBtn = document.querySelector(".nav-action-list li:nth-child(2) a");
  if (accountBtn) {
    // Disable normal navigation and toggle Dashboard Modal
    accountBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openDashboard();
    });
  }

  // Search button logic
  const searchBtn = document.querySelector(".nav-action-list li:first-child button");
  if (searchBtn) {
    searchBtn.parentElement.style.display = "block"; // Show search button
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openSearch();
    });
  }

  // Wishlist button logic
  const wishlistBtn = document.querySelector(".nav-action-list li:nth-child(3) button");
  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", (e) => {
      e.preventDefault();
      renderWishlist();
      openDrawer("wishlist-drawer");
    });
  }

  // Cart button logic
  const cartBtn = document.querySelector(".nav-action-list li:last-child button");
  if (cartBtn) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      renderCart();
      openDrawer("cart-drawer");
    });
  }
});
