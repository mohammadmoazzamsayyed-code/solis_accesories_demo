let cart = JSON.parse(localStorage.getItem('solis_cart')) || [];

function saveCart() {
  localStorage.setItem('solis_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart();
  const drawer = document.getElementById('cart-drawer');
  if (drawer && !drawer.classList.contains('open')) {
    toggleCart();
  }
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  saveCart();
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = totalItems;
  if (totalEl) totalEl.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;

  if (itemsEl) {
    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    } else {
      itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div>
            <h4>${item.name}</h4>
            <p>₹${item.price} x ${item.qty}</p>
          </div>
          <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
        </div>
      `).join('');
    }
  }
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
}

function checkoutWhatsApp() {
  if (cart.length === 0) return;

  const name = document.getElementById('cust-name').value.trim();
  const phoneNum = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const errorEl = document.getElementById('form-error');

  if (!name || !phoneNum || !address) {
    if (errorEl) errorEl.style.display = 'block';
    return;
  }
  if (errorEl) errorEl.style.display = 'none';

  let message = "Hi! I want to place an order from SOLIS:\n\n";
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `- ${item.name} (x${item.qty}) — ₹${subtotal}\n`;
  });

  message += `\nTotal: ₹${total}\n\n`;
  message += `Customer Details:\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phoneNum}\n`;
  message += `Address: ${address}`;

  const businessPhone = "919999999999"; // Client ka WhatsApp number yaha daalo
  window.open(`https://wa.me/${businessPhone}?text=${encodeURIComponent(message)}`, '_blank');
}

function filterProducts() {
  const input = document.getElementById('product-search');
  if (!input) return;

  const query = input.value.toLowerCase().trim();
  const cards = document.querySelectorAll('.grid .card');
  let visibleCount = 0;

  cards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    if (title.includes(query)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const noResults = document.getElementById('no-results');
  if (noResults) {
    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

updateCartUI();