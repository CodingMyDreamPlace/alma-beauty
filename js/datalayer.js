// ============================================
// ALMA BEAUTY — DataLayer & GTM Events
// ============================================
// Reemplaza GTM-XXXXXXX con tu ID de GTM
// Reemplaza G-XXXXXXXXXX con tu Measurement ID de GA4
// ============================================

window.dataLayer = window.dataLayer || [];

// --- ESTADO DEL CARRITO ---
let cart = JSON.parse(localStorage.getItem('almaCart') || '[]');

function saveCart() {
  localStorage.setItem('almaCart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function getCartValue() {
  return cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
}

// --- TOAST NOTIFICATION ---
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================
// EVENTO 1: view_item — Vista de producto
// ============================================
function pushViewItem(product) {
  dataLayer.push({ ecommerce: null }); // clear previous
  dataLayer.push({
    event: 'view_item',
    ecommerce: {
      currency: 'PEN',
      value: product.price,
      items: [{
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: 1
      }]
    },
    product_name: product.name,
    product_category: product.category
  });
  console.log('%c[GTM] view_item', 'color:#c97b63;font-weight:bold', product.name);
}

// ============================================
// EVENTO 2: add_to_cart — Agregar al carrito
// ============================================
function pushAddToCart(product, quantity = 1) {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'add_to_cart',
    ecommerce: {
      currency: 'PEN',
      value: product.price * quantity,
      items: [{
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: quantity
      }]
    }
  });
  console.log('%c[GTM] add_to_cart', 'color:#c97b63;font-weight:bold', product.name, 'x' + quantity);
}

// ============================================
// EVENTO 3: begin_checkout — Inicio de checkout
// ============================================
function pushBeginCheckout() {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'begin_checkout',
    ecommerce: {
      currency: 'PEN',
      value: getCartValue(),
      items: cart.map(i => ({
        item_id: i.sku,
        item_name: i.name,
        item_category: i.category,
        price: i.price,
        quantity: i.quantity
      }))
    },
    cart_value: getCartValue()
  });
  console.log('%c[GTM] begin_checkout', 'color:#c97b63;font-weight:bold', 'S/ ' + getCartValue().toFixed(2));
}

// ============================================
// EVENTO 4: add_payment_info — Método de pago
// ============================================
function pushAddPaymentInfo(paymentMethod) {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'add_payment_info',
    ecommerce: {
      currency: 'PEN',
      value: getCartValue(),
      payment_type: paymentMethod,
      items: cart.map(i => ({
        item_id: i.sku,
        item_name: i.name,
        item_category: i.category,
        price: i.price,
        quantity: i.quantity
      }))
    }
  });
  console.log('%c[GTM] add_payment_info', 'color:#c97b63;font-weight:bold', paymentMethod);
}

// ============================================
// EVENTO 5: purchase — Compra completada
// ============================================
function pushPurchase(orderId, items) {
  const revenue = items.reduce((s, i) => s + (i.price * i.quantity), 0);
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'purchase',
    ecommerce: {
      transaction_id: orderId,
      value: revenue,
      currency: 'PEN',
      tax: revenue * 0.18,
      shipping: revenue > 100 ? 0 : 10,
      items: items.map(i => ({
        item_id: i.sku,
        item_name: i.name,
        item_category: i.category,
        price: i.price,
        quantity: i.quantity
      }))
    },
    transaction_id: orderId,
    revenue: revenue,
    items: items
  });
  console.log('%c[GTM] purchase', 'color:#4a7c59;font-weight:bold', 'Order:', orderId, '| S/', revenue.toFixed(2));
}

// ============================================
// EVENTO 6: remove_from_cart — Eliminar producto
// ============================================
function pushRemoveFromCart(product, quantity = 1) {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'remove_from_cart',
    ecommerce: {
      currency: 'PEN',
      value: product.price * quantity,
      items: [{
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: quantity
      }]
    }
  });
  console.log('%c[GTM] remove_from_cart', 'color:#c97b63;font-weight:bold', product.name);
}

// ============================================
// EVENTO 7: search — Búsqueda interna
// ============================================
function pushSearch(searchTerm) {
  dataLayer.push({
    event: 'search',
    search_term: searchTerm
  });
  console.log('%c[GTM] search', 'color:#c97b63;font-weight:bold', '"' + searchTerm + '"');
}

// ============================================
// FUNCIONES DE CARRITO (UI)
// ============================================
function addToCart(product, quantity = 1) {
  const existing = cart.find(i => i.sku === product.sku);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  saveCart();
  pushAddToCart(product, quantity);
  showToast(`<span>✓</span> ${product.name} agregado al carrito`);
}

function removeFromCart(sku) {
  const item = cart.find(i => i.sku === sku);
  if (item) {
    pushRemoveFromCart(item, item.quantity);
    cart = cart.filter(i => i.sku !== sku);
    saveCart();
    renderCart();
  }
}

// ============================================
// RENDER DEL CARRITO
// ============================================
function renderCart() {
  const container = document.getElementById('cart-items');
  if (!container) return;

  const totalEl = document.getElementById('cart-total');
  const subtotalEl = document.getElementById('cart-subtotal');

  if (cart.length === 0) {
    container.innerHTML = `
      <tr><td colspan="4" style="text-align:center;padding:3rem;color:var(--muted);">
        Tu carrito está vacío. <a href="index.html" style="color:var(--rose)">Seguir comprando →</a>
      </td></tr>`;
    if (totalEl) totalEl.textContent = 'S/ 0.00';
    if (subtotalEl) subtotalEl.textContent = 'S/ 0.00';
    return;
  }

  container.innerHTML = cart.map(item => `
    <tr>
      <td>
        <div class="cart-item-info">
          <div class="cart-item-thumb">🧴</div>
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-cat">${item.category}</div>
          </div>
        </div>
      </td>
      <td>S/ ${item.price.toFixed(2)}</td>
      <td>${item.quantity}</td>
      <td>S/ ${(item.price * item.quantity).toFixed(2)}</td>
      <td><button class="cart-remove" onclick="removeFromCart('${item.sku}')">Eliminar</button></td>
    </tr>
  `).join('');

  const total = getCartValue();
  if (totalEl) totalEl.textContent = 'S/ ' + total.toFixed(2);
  if (subtotalEl) subtotalEl.textContent = 'S/ ' + total.toFixed(2);
}

// ============================================
// RENDER DEL ORDER SUMMARY EN CHECKOUT
// ============================================
function renderCheckoutSummary() {
  const container = document.getElementById('checkout-order-items');
  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="order-item">
      <span class="order-item-name">${item.name} ×${item.quantity}</span>
      <span>S/ ${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');

  const total = getCartValue();
  const shipping = total > 100 ? 0 : 10;
  const el = id => document.getElementById(id);
  if (el('checkout-subtotal')) el('checkout-subtotal').textContent = 'S/ ' + total.toFixed(2);
  if (el('checkout-shipping')) el('checkout-shipping').textContent = shipping === 0 ? 'Gratis' : 'S/ ' + shipping.toFixed(2);
  if (el('checkout-total')) el('checkout-total').textContent = 'S/ ' + (total + shipping).toFixed(2);
}

// ============================================
// RENDER DE CONFIRMACIÓN
// ============================================
function renderConfirmation() {
  const orderId = 'AB-' + Date.now();
  const confirmedItems = [...cart];
  const total = getCartValue();
  const shipping = total > 100 ? 0 : 10;

  const el = id => document.getElementById(id);
  if (el('conf-order-id')) el('conf-order-id').textContent = orderId;
  if (el('conf-total')) el('conf-total').textContent = 'S/ ' + (total + shipping).toFixed(2);
  if (el('conf-items')) el('conf-items').textContent = confirmedItems.map(i => `${i.name} ×${i.quantity}`).join(', ');

  // Disparar purchase
  pushPurchase(orderId, confirmedItems);

  // Limpiar carrito
  cart = [];
  saveCart();
}

// ============================================
// BÚSQUEDA
// ============================================
function initSearch() {
  const form = document.getElementById('search-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = document.getElementById('search-input').value.trim();
    if (term) {
      pushSearch(term);
      showToast(`Buscando: <span>"${term}"</span>`);
    }
  });
}

// GTM DEBUG BADGE
function addGtmBadge() {
  const badge = document.createElement('div');
  badge.className = 'gtm-badge';
  badge.innerHTML = '🏷 GTM Debug — ver consola';
  badge.title = 'Abre DevTools → Console para ver los eventos del dataLayer';
  badge.onclick = () => {
    console.log('%c=== dataLayer actual ===', 'color:#4285F4;font-size:14px;font-weight:bold');
    console.table(dataLayer);
  };
  document.body.appendChild(badge);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initSearch();
  addGtmBadge();
});
