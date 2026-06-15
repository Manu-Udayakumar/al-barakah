/* ════════════════════════════════════════════════════════════════
   AL BARAKAH FOODS — Main JavaScript
   Product Data · Cart · WhatsApp · Filters · Search · Animations
   ════════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────────── */
/*  PRODUCT DATA                                                    */
/* ─────────────────────────────────────────────────────────────── */
const PRODUCTS = [
  // ── TALBINA ──────────────────────────────────────────────────
  {
    id: 'talbina-nuts',
    name: 'Talbina Nuts',
    category: 'talbina',
    categoryLabel: 'Talbina',
    icon: '🌾',
    image: 'images/talbina_nuts.jpg',
    description: 'A wholesome blend of Talbina, premium nuts, seeds, and grains designed to provide complete nutrition for daily wellness.',
    benefits: [
      'Supports overall health and wellness',
      'Provides sustained energy and strength',
      'Supports brain function and concentration',
      'Promotes heart health',
      'Helps strengthen bones and muscles',
      'Supports digestive health',
      'Rich in fiber, protein, vitamins, and minerals',
      'Suitable for daily breakfast'
    ],
    sizes: [
      { label: '500g', price: 390 }
    ]
  },
  {
    id: 'talbina-diabetes',
    name: 'Talbina Diabetes',
    category: 'talbina',
    categoryLabel: 'Talbina',
    icon: '🌾',
    image: 'images/talbina_diabetes.jpg',
    description: 'A specially formulated Talbina blend containing ingredients traditionally known to support healthy blood sugar management.',
    benefits: [
      'Helps support healthy blood sugar levels',
      'Supports healthy weight management',
      'Fenugreek may support insulin function',
      'Rich in antioxidants',
      'Supports digestive health',
      'Provides sustained energy',
      'Helps reduce fatigue',
      'Suitable for daily consumption'
    ],
    sizes: [
      { label: '500g', price: 350 }
    ]
  },
  {
    id: 'talbina-ramadan',
    name: 'Ramadan Special Talbina',
    category: 'talbina',
    categoryLabel: 'Talbina',
    icon: '✨',
    image: 'images/talbina_ramadan.jpg',
    description: 'A nourishing Talbina blend specially crafted for Suhoor and Iftar to support energy and hydration during fasting.',
    benefits: [
      'Supports energy during fasting',
      'Helps reduce fatigue',
      'Supports digestive health',
      'Rich in fiber and nutrients',
      'Helps maintain strength and stamina',
      'Contains natural antioxidants',
      'Suitable for Suhoor and Iftar'
    ],
    sizes: [
      { label: '500g', price: 400 }
    ]
  },

  // ── HEALTH MIXES ──────────────────────────────────────────────
  {
    id: 'baby-health-mix',
    name: 'Baby Health Mix',
    category: 'health-mixes',
    categoryLabel: 'Health Mix',
    icon: '👶',
    image: 'images/baby_health_mix.jpg',
    description: 'A carefully prepared blend of grains and nutrients designed to support healthy growth and development in children.',
    benefits: [
      'Supports healthy growth',
      'Provides essential nutrients',
      'Supports brain development',
      'Helps strengthen immunity',
      'Easy to digest',
      'Suitable for growing children'
    ],
    sizes: [
      { label: '400g', price: 590 }
    ]
  },
  {
    id: 'nutribone-mix',
    name: 'Nutribone Bone Health Mix',
    category: 'health-mixes',
    categoryLabel: 'Health Mix',
    icon: '💪',
    image: 'images/nutribone_mix.jpg',
    description: 'A nutritional supplement formulated to support bone strength and overall wellness.',
    benefits: [
      'Supports bone health',
      'Rich in calcium and nutrients',
      'Supports muscle strength',
      'Helps maintain an active lifestyle',
      'Supports overall wellness'
    ],
    sizes: [
      { label: '500g', price: 590 }
    ]
  },

  // ── SYRUPS ───────────────────────────────────────────────────
  {
    id: 'fig-syrup',
    name: 'Fig Syrup',
    category: 'syrups',
    categoryLabel: 'Syrup',
    icon: '🍯',
    image: 'images/fig_syrup.jpg',
    description: 'A delicious syrup made from quality figs, offering natural nutrition and digestive support.',
    benefits: [
      'Supports digestive health',
      'Rich in dietary fiber',
      'Helps relieve constipation naturally',
      'Provides natural energy',
      'Contains beneficial antioxidants',
      'Supports overall wellness',
      'Rich in essential minerals'
    ],
    sizes: [
      { label: '300g', price: 330 },
      { label: '750g', price: 850 }
    ]
  },
  {
    id: 'ajwa-syrup',
    name: 'Ajwa Syrup',
    category: 'syrups',
    categoryLabel: 'Syrup',
    icon: '🍇',
    image: 'images/ajwa_syrup.jpg',
    description: 'A premium syrup made from Ajwa dates, known for their nutritional value and natural goodness.',
    benefits: [
      'Provides natural energy',
      'Rich in antioxidants',
      'Supports heart health',
      'Supports digestion',
      'Helps strengthen immunity',
      'Rich source of minerals',
      'Helps reduce fatigue'
    ],
    sizes: [
      { label: '300g', price: 510 },
      { label: '750g', price: 1300 }
    ]
  },

  // ── VINEGARS ─────────────────────────────────────────────────
  {
    id: 'apple-vinegar',
    name: 'Apple Vinegar',
    category: 'vinegars',
    categoryLabel: 'Vinegar',
    icon: '🍎',
    image: 'images/apple_vinegar.jpg',
    description: 'Naturally fermented apple vinegar crafted to support digestive and metabolic wellness.',
    benefits: [
      'Supports digestion',
      'Helps maintain healthy metabolism',
      'Supports weight management',
      'Rich in natural enzymes',
      'Supports gut health',
      'May help maintain healthy blood sugar levels'
    ],
    sizes: [
      { label: '600ml', price: 350 }
    ]
  },
  {
    id: 'pineapple-vinegar',
    name: 'Pineapple Vinegar',
    category: 'vinegars',
    categoryLabel: 'Vinegar',
    icon: '🍍',
    image: 'images/pineapple_vinegar.jpg',
    description: 'A refreshing fruit vinegar made from pineapple, rich in natural enzymes and nutrients.',
    benefits: [
      'Supports digestive health',
      'Contains natural antioxidants',
      'Supports metabolism',
      'Helps improve appetite control',
      'Supports immune health',
      'Refreshing and nutritious'
    ],
    sizes: [
      { label: '600ml', price: 390 }
    ]
  },
  {
    id: 'grapes-vinegar',
    name: 'Grapes Vinegar',
    category: 'vinegars',
    categoryLabel: 'Vinegar',
    icon: '🍇',
    image: 'images/grapes_vinegar.jpg',
    description: 'A naturally fermented grape vinegar rich in beneficial antioxidants and nutrients.',
    benefits: [
      'Rich in polyphenols and antioxidants',
      'Supports heart health',
      'Supports digestion',
      'Helps reduce fatigue',
      'Supports healthy skin',
      'Supports overall wellness'
    ],
    sizes: [
      { label: '600ml', price: 300 }
    ]
  },
  {
    id: 'dates-vinegar',
    name: 'Dates Vinegar',
    category: 'vinegars',
    categoryLabel: 'Vinegar',
    icon: '🌴',
    image: 'images/dates_vinegar.jpg',
    description: 'A traditional vinegar made from quality dates, known for its nutritional value and wellness benefits.',
    benefits: [
      'Supports digestive health',
      'Natural source of antioxidants',
      'Supports metabolism',
      'Contains trace minerals',
      'Helps reduce tiredness',
      'Supports overall wellness'
    ],
    sizes: [
      { label: '600ml', price: 390 }
    ]
  },
  {
    id: 'ajwa-dates-vinegar',
    name: 'Ajwa Dates Vinegar',
    category: 'vinegars',
    categoryLabel: 'Vinegar',
    icon: '✨',
    image: 'images/ajwa_dates_vinegar.jpg',
    description: 'Premium vinegar prepared from Ajwa dates, combining traditional wellness with modern nutrition.',
    benefits: [
      'Rich in antioxidants',
      'Supports digestive health',
      'Supports immunity',
      'Provides essential minerals',
      'Supports energy levels',
      'Promotes overall wellness'
    ],
    sizes: [
      { label: '600ml', price: 590 }
    ]
  },

  // ── DRINKS ───────────────────────────────────────────────────
  {
    id: 'grape-elaichi-syrup',
    name: 'Grape & Elaichi Syrup',
    category: 'drinks',
    categoryLabel: 'Drink',
    icon: '🥤',
    image: 'images/grape_elaichi_syrup.jpg',
    description: 'A refreshing blend of grapes and cardamom offering taste, nutrition, and natural goodness.',
    benefits: [
      'Provides refreshing natural energy',
      'Rich in antioxidants',
      'Supports digestion',
      'Helps maintain hydration',
      'Supports overall wellness',
      'Pleasant natural flavor'
    ],
    sizes: [
      { label: '600ml', price: 290 }
    ]
  },
  {
    id: 'noor-boost',
    name: 'Noor Boost Drink',
    category: 'drinks',
    categoryLabel: 'Drink',
    icon: '⚡',
    image: 'images/noor_boost.jpg',
    description: 'A nutritious health syrup formulated to support daily energy, vitality, and overall wellness.',
    benefits: [
      'Supports energy and stamina',
      'Helps reduce tiredness',
      'Supports immunity',
      'Rich in nutrients',
      'Promotes general wellness',
      'Suitable for daily use'
    ],
    sizes: [
      { label: '600ml', price: 390 }
    ]
  },

  // ── NATURAL ──────────────────────────────────────────────────
  {
    id: 'honey',
    name: 'Honey',
    category: 'natural',
    categoryLabel: 'Natural',
    icon: '🍯',
    image: 'images/honey.jpg',
    description: 'Pure natural honey sourced for taste, nutrition, and daily wellness.',
    benefits: [
      'Natural source of energy',
      'Rich in antioxidants',
      'Supports immunity',
      'Supports throat health',
      'Natural sweetener alternative',
      'Suitable for daily use'
    ],
    sizes: [
      { label: '500g', price: 280 }
    ]
  },
  {
    id: 'protinx-protein',
    name: 'Protinx Protein Powder',
    category: 'natural',
    categoryLabel: 'Natural',
    icon: '💚',
    image: 'images/protinx_protein.jpg',
    description: 'A nutrient-dense protein mix made from grains, nuts, and seeds to support strength and daily nutrition.',
    benefits: [
      'Supports muscle development',
      'Rich in protein and fiber',
      'Provides sustained energy',
      'Supports immunity',
      'Helps reduce fatigue',
      'Supports healthy growth',
      'Suitable for all age groups'
    ],
    sizes: [
      { label: '250g', price: 480 }
    ]
  },
  {
    id: 'herbal-detox-tea',
    name: 'Herbal Detox Tea Powder',
    category: 'natural',
    categoryLabel: 'Natural',
    icon: '🍵',
    image: 'images/herbal_detox_tea.jpg',
    description: 'A carefully selected blend of herbs designed to support daily detoxification and wellness.',
    benefits: [
      'Supports digestion',
      'Helps refresh the body',
      'Supports metabolism',
      'Rich in natural antioxidants',
      'Promotes overall wellness',
      'Suitable for daily consumption'
    ],
    sizes: [
      { label: '100g', price: 290 }
    ]
  }
];

/* ─────────────────────────────────────────────────────────────── */
/*  CART STATE                                                      */
/* ─────────────────────────────────────────────────────────────── */
let cart = [];
try {
  const savedCart = localStorage.getItem('albarakah_cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
} catch (e) {
  console.error('Error loading cart from storage', e);
}

function saveCartToStorage() {
  try {
    localStorage.setItem('albarakah_cart', JSON.stringify(cart));
  } catch (e) {
    console.error('Error saving cart to storage', e);
  }
}

/* ─────────────────────────────────────────────────────────────── */
/*  UTILITY                                                         */
/* ─────────────────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const WA_NUMBER = '918157861359';

function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function encodeWAText(text) {
  return encodeURIComponent(text);
}

/* ─────────────────────────────────────────────────────────────── */
/*  NAVBAR — Scroll & Mobile Toggle                                 */
/* ─────────────────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = $('navbar');
  const hamburger = $('hamburger');
  const navLinks = $('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();

/* ─────────────────────────────────────────────────────────────── */
/*  PRODUCT RENDERING                                               */
/* ─────────────────────────────────────────────────────────────── */
function buildProductCard(product) {
  const hasMultipleSizes = product.sizes.length > 1;

  const sizePills = product.sizes.map((s, i) => `
    <button 
      class="size-pill ${i === 0 ? 'selected' : ''}"
      data-price="${s.price}"
      data-label="${s.label}"
      data-product-id="${product.id}"
      aria-label="Select size ${s.label}"
    >${s.label}</button>
  `).join('');

  const card = document.createElement('article');
  card.className = 'product-card';
  card.id = `card-${product.id}`;
  card.setAttribute('data-category', product.category);
  card.setAttribute('data-name', product.name.toLowerCase());

  const imgContent = product.image 
    ? `<img src="${product.image}" alt="${product.name}" class="product-img" id="img-${product.id}" />`
    : `<div class="product-img-placeholder" id="img-${product.id}">
        <span class="placeholder-icon">${product.icon}</span>
        <span class="placeholder-label">Image Coming Soon</span>
      </div>`;

  const benefitsHtml = product.benefits && product.benefits.length > 0
    ? `<h4 class="product-benefits-title">Key Benefits:</h4>
       <ul class="product-benefits-list">
         ${product.benefits.map(b => `<li>${b}</li>`).join('')}
       </ul>`
    : '';

  card.innerHTML = `
    <div class="product-img-wrap">
      ${imgContent}
      <span class="product-category-tag">${product.categoryLabel}</span>
      <button class="info-btn" aria-label="Show description">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
      </button>
      <div class="product-desc-overlay">
        <p class="product-desc-text">${product.description}</p>
        ${benefitsHtml}
      </div>
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      
      <div class="size-block">
        <div class="size-selector-label">${hasMultipleSizes ? 'Select Size' : 'Size'}</div>
        <div class="size-pills" id="sizes-${product.id}">
          ${sizePills}
        </div>
      </div>

      <div class="product-price" id="price-${product.id}">
        <span class="currency">₹</span>${product.sizes[0].price.toLocaleString('en-IN')}
      </div>

      <div class="product-qty-row">
        <span class="qty-label">Qty</span>
        <div class="qty-control">
          <button class="qty-btn qty-minus" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
          <span class="qty-val" id="qty-${product.id}">1</span>
          <button class="qty-btn qty-plus" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <div class="product-actions">
        <button class="btn-wa-order" id="wa-${product.id}" data-product-id="${product.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span class="btn-wa-text">Order on WhatsApp</span>
        </button>
        <button class="btn-add-cart" id="addcart-${product.id}" data-product-id="${product.id}" aria-label="Add to cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </button>
      </div>
    </div>
  `;

  return card;
}

function getCardState(productId) {
  const selectedPill = document.querySelector(`#sizes-${productId} .size-pill.selected`);
  const qty = parseInt($(`qty-${productId}`).textContent, 10);
  const price = selectedPill ? parseInt(selectedPill.dataset.price, 10) : PRODUCTS.find(p => p.id === productId).sizes[0].price;
  const sizeLabel = selectedPill ? selectedPill.dataset.label : PRODUCTS.find(p => p.id === productId).sizes[0].label;
  return { qty, price, sizeLabel };
}

function renderProducts(list) {
  const grid = $('product-grid');
  grid.innerHTML = '';

  if (list.length === 0) {
    $('no-results').style.display = 'block';
    return;
  }
  $('no-results').style.display = 'none';

  list.forEach((product, i) => {
    const card = buildProductCard(product);
    card.style.animationDelay = `${i * 60}ms`;
    grid.appendChild(card);
  });

  attachCardListeners();
}

function attachCardListeners() {
  // Size pill selection
  document.querySelectorAll('.size-pill').forEach(pill => {
    pill.addEventListener('click', function () {
      const productId = this.dataset.productId;
      document.querySelectorAll(`#sizes-${productId} .size-pill`).forEach(p => p.classList.remove('selected'));
      this.classList.add('selected');

      // Update displayed price
      const priceEl = $(`price-${productId}`);
      if (priceEl) {
        priceEl.innerHTML = `<span class="currency">₹</span>${parseInt(this.dataset.price, 10).toLocaleString('en-IN')}`;
      }
    });
  });

  // Quantity buttons
  document.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', function () {
      const productId = this.dataset.productId;
      const qtyEl = $(`qty-${productId}`);
      let val = parseInt(qtyEl.textContent, 10);
      if (val > 1) qtyEl.textContent = val - 1;
    });
  });

  document.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', function () {
      const productId = this.dataset.productId;
      const qtyEl = $(`qty-${productId}`);
      let val = parseInt(qtyEl.textContent, 10);
      if (val < 99) qtyEl.textContent = val + 1;
    });
  });

  // WhatsApp order button (single product)
  document.querySelectorAll('.btn-wa-order').forEach(btn => {
    btn.addEventListener('click', function () {
      const productId = this.dataset.productId;
      const product = PRODUCTS.find(p => p.id === productId);
      const { qty, price, sizeLabel } = getCardState(productId);
      const total = price * qty;

      const msg = `Hello Al Barakah Foods,\n\nI'd like to order:\n\nProduct: ${product.name}\nSize: ${sizeLabel}\nQuantity: ${qty}\nPrice: ${formatPrice(price)} × ${qty} = ${formatPrice(total)}\n\nPlease confirm availability and total amount.\n\nThank you!`;

      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeWAText(msg)}`, '_blank');
    });
  });

  // Add to cart button
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      const productId = this.dataset.productId;
      const product = PRODUCTS.find(p => p.id === productId);
      const { qty, price, sizeLabel } = getCardState(productId);

      addToCart(product, sizeLabel, price, qty);

      // Animate button
      this.style.transform = 'scale(0.85)';
      this.style.background = 'var(--green-pale)';
      setTimeout(() => {
        this.style.transform = '';
        this.style.background = '';
      }, 200);
    });
  });

  // Toggle description on card image wrap click (for mobile tap)
  document.querySelectorAll('.product-img-wrap').forEach(wrap => {
    wrap.addEventListener('click', function (e) {
      const overlay = this.querySelector('.product-desc-overlay');
      if (overlay) {
        const isOpen = overlay.classList.contains('show-desc');
        // Close all other description overlays first
        document.querySelectorAll('.product-desc-overlay').forEach(o => o.classList.remove('show-desc'));
        
        if (!isOpen) {
          overlay.classList.add('show-desc');
        }
      }
      e.stopPropagation();
    });
  });

  // Prevent closing when tapping description overlays
  document.querySelectorAll('.product-desc-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
      this.classList.remove('show-desc');
      e.stopPropagation();
    });
  });
}

/* ─────────────────────────────────────────────────────────────── */
/*  CART LOGIC                                                      */
/* ─────────────────────────────────────────────────────────────── */
function addToCart(product, sizeLabel, price, qty) {
  const key = `${product.id}-${sizeLabel}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 99);
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      icon: product.icon,
      sizeLabel,
      price,
      qty
    });
  }

  saveCartToStorage();
  updateCartUI();
  openCart();
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCartToStorage();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCartToStorage();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const countEl = $('cart-count');
  countEl.textContent = count;

  if (count > 0) {
    countEl.classList.add('bump');
    setTimeout(() => countEl.classList.remove('bump'), 300);
  }

  const cartItemsEl = $('cart-items');
  const cartFooter = $('cart-footer');
  const cartTotalEl = $('cart-total-price');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty" id="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <p class="cart-empty-sub">Browse our products and add items to order</p>
      </div>
    `;
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartTotalEl.textContent = formatPrice(getCartTotal());

  // Build cart item rows
  const rows = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-img">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">${item.sizeLabel} · Qty: ${item.qty}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <button class="cart-item-remove" data-key="${item.key}" aria-label="Remove ${item.name} from cart">✕</button>
    </div>
  `).join('');

  cartItemsEl.innerHTML = rows;

  // Attach remove listeners
  cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', function () {
      removeFromCart(this.dataset.key);
    });
  });
}

function buildCartWhatsAppMessage() {
  const lines = cart.map(item =>
    `• ${item.name}\n  Size: ${item.sizeLabel} | Qty: ${item.qty} | Price: ${formatPrice(item.price * item.qty)}`
  ).join('\n\n');

  return `Hello Al Barakah Foods,\n\nI'd like to order:\n\n${lines}\n\n──────────────\nTotal: ${formatPrice(getCartTotal())}\n\nPlease confirm availability and delivery details.\n\nThank you!`;
}

/* ─────────────────────────────────────────────────────────────── */
/*  CART DRAWER OPEN / CLOSE                                        */
/* ─────────────────────────────────────────────────────────────── */
function openCart() {
  $('cart-drawer').classList.add('open');
  $('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('cart-drawer').classList.remove('open');
  $('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

(function initCartDrawer() {
  $('cart-btn').addEventListener('click', openCart);
  $('cart-close').addEventListener('click', closeCart);
  $('cart-overlay').addEventListener('click', closeCart);

  $('cart-whatsapp-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const msg = buildCartWhatsAppMessage();
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeWAText(msg)}`, '_blank');
  });

  $('clear-cart-btn').addEventListener('click', () => {
    if (confirm('Clear all items from cart?')) {
      clearCart();
    }
  });
})();

/* ─────────────────────────────────────────────────────────────── */
/*  FILTER & SEARCH                                                 */
/* ─────────────────────────────────────────────────────────────── */
let activeCategory = 'all';
let searchQuery = '';

function applyFilters() {
  let results = PRODUCTS;

  if (activeCategory !== 'all') {
    results = results.filter(p => p.category === activeCategory);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }

  renderProducts(results);
}

// Global helper for footer links
window.filterCategory = function (cat) {
  activeCategory = cat;
  searchQuery = '';
  $('product-search').value = '';
  document.querySelectorAll('.pill').forEach(p => {
    p.classList.toggle('active', p.dataset.category === cat);
  });
  applyFilters();
};

(function initFilters() {
  $('filter-pills').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;

    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.category;
    applyFilters();
  });

  let searchTimeout;
  $('product-search').addEventListener('input', e => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value;
      applyFilters();
    }, 250);
  });
})();

/* ─────────────────────────────────────────────────────────────── */
/*  FAQ ACCORDION                                                   */
/* ─────────────────────────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ─────────────────────────────────────────────────────────────── */
/*  SCROLL REVEAL ANIMATIONS                                        */
/* ─────────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const targets = [
    '.why-card',
    '.section-header',
    '.testimonial-card',
    '.faq-item',
    '.contact-card',
    '.search-bar-wrap',
    '.filter-pills'
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal', 'visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 80}ms`;
      observer.observe(el);
    });
  });
})();

/* ─────────────────────────────────────────────────────────────── */
/*  SMOOTH SCROLL FOR NAV LINKS                                     */
/* ─────────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = document.querySelector('.navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─────────────────────────────────────────────────────────────── */
/*  INIT — RENDER ALL PRODUCTS ON LOAD                              */
/* ─────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  updateCartUI();

  // Close all description overlays when clicking anywhere outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.product-desc-overlay').forEach(o => o.classList.remove('show-desc'));
  });
});
