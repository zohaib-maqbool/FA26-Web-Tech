// Recover the saved shopping cart or start with an empty cart.
function readCart() {
  try { return JSON.parse(localStorage.getItem('savyCart') || '[]'); }
  catch (error) { return []; }
}
let cart = readCart();
let products = [];

// Escape database text before inserting it into the page as HTML.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

// Format a product price in Pakistani rupees.
function money(value) { return 'Rs. ' + Number(value).toLocaleString('en-PK'); }

// Save cart changes and refresh the shared navigation count.
function saveCart() {
  localStorage.setItem('savyCart', JSON.stringify(cart));
  updateCount();
}

// Display the total quantity currently in the cart.
function updateCount() {
  const element = document.getElementById('cart-count');
  if (element) element.textContent = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
}

// Build product cards from the JSON response returned by GET /api/products.
function renderProducts() {
  const list = document.getElementById('product-list');
  if (!list) return;
  list.innerHTML = products.map(product => {
    const id = escapeHtml(product._id);
    const name = escapeHtml(product.name);
    const image = escapeHtml(product.image);
    const description = escapeHtml(product.description || '');
    return `<article class="card"><a href="/product/${id}"><img src="${image}" alt="${name}"><h3>${name}</h3></a><p>${money(product.price)}</p><p>${description}</p><button class="add-to-cart-button" type="button" data-id="${id}">ADD TO CART</button></article>`;
  }).join('');
}

// Fetch products from the Express REST API instead of a local JSON file.
async function loadProducts() {
  const message = document.getElementById('product-message');
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('Products API returned ' + response.status);
    products = await response.json();
    renderProducts();
    renderCart();
    if (message) message.textContent = products.length + ' products loaded from MongoDB.';
  } catch (error) {
    if (message) message.textContent = 'Unable to load products. Check the server and MongoDB.';
    console.error('Product API error:', error);
  }
}

// Render cart items using current product names and prices from the API.
function renderCart() {
  const target = document.getElementById('cart-items');
  if (!target) return;
  const rows = cart.map(item => {
    const product = products.find(value => String(value._id) === String(item.productId));
    return product ? { product, item } : null;
  }).filter(Boolean);
  if (!rows.length) target.innerHTML = '<p>Your cart is empty.</p>';
  else target.innerHTML = rows.map(({ product, item }) => {
    const id = escapeHtml(product._id);
    const name = escapeHtml(product.name);
    const image = escapeHtml(product.image);
    return `<article class="cart-row"><img src="${image}" alt="${name}"><div><h3>${name}</h3><p>${money(product.price)}</p><label>Quantity <input class="cart-quantity" data-id="${id}" type="number" min="1" max="20" value="${item.quantity}"></label><button class="remove" type="button" data-id="${id}">Remove</button></div><strong>${money(product.price * item.quantity)}</strong></article>`;
  }).join('');
  const total = rows.reduce((sum, row) => sum + row.product.price * row.item.quantity, 0);
  const totalElement = document.getElementById('cart-total');
  if (totalElement) totalElement.textContent = 'Total: ' + money(total);
}

// Handle add-to-cart and remove-from-cart button clicks.
document.addEventListener('click', event => {
  const addButton = event.target.closest('.add-to-cart-button');
  if (addButton) {
    const quantityInput = document.getElementById('quantity');
    const quantity = Number(quantityInput ? quantityInput.value : 1);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      alert('Quantity must be between 1 and 20.');
      return;
    }
    const productId = addButton.dataset.id;
    const existing = cart.find(item => String(item.productId) === String(productId));
    if (existing) existing.quantity = Math.min(20, existing.quantity + quantity);
    else cart.push({ productId, quantity });
    saveCart();
    alert('Product added to cart.');
    return;
  }
  const removeButton = event.target.closest('.remove');
  if (removeButton) {
    cart = cart.filter(item => String(item.productId) !== String(removeButton.dataset.id));
    saveCart();
    renderCart();
  }
});

// Validate quantity updates on the shopping cart page.
document.addEventListener('change', event => {
  if (!event.target.matches('.cart-quantity')) return;
  const item = cart.find(value => String(value.productId) === String(event.target.dataset.id));
  const quantity = Number(event.target.value);
  if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    alert('Quantity must be between 1 and 20.');
    renderCart();
    return;
  }
  item.quantity = quantity;
  saveCart();
  renderCart();
});

// Load the API data and attach the authenticated checkout handler.
document.addEventListener('DOMContentLoaded', () => {
  updateCount();
  loadProducts();
  const form = document.getElementById('checkout-form');
  if (form) form.addEventListener('submit', async event => {
    event.preventDefault();
    const token = localStorage.getItem('savyToken');
    if (!token) { window.location.href = '/login'; return; }
    const items = cart.map(item => ({ productId: item.productId, quantity: item.quantity }));
    const shippingAddress = {
      name: document.getElementById('customer-name').value.trim(),
      email: document.getElementById('customer-email').value.trim(),
      phone: document.getElementById('customer-phone').value.trim(),
      address: document.getElementById('customer-address').value.trim()
    };
    const message = document.getElementById('cart-message');
    message.textContent = 'Submitting order...';
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ items, shippingAddress })
      });
      const result = await response.json();
      message.textContent = result.message + (result.order ? ' Order ID: ' + result.order.id : '');
      if (response.ok) { cart = []; saveCart(); renderCart(); form.reset(); }
    } catch (error) {
      message.textContent = 'Could not contact the server. Please try again.';
      console.error('Order API error:', error);
    }
  });
});
