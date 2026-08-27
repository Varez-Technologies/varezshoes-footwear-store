// VarezShoes — Interactive Shopping Cart & Contact Logic
let cart = [];

function showToast(msg) {
  let toast = document.getElementById('cartToast');
  if (!toast) return;
  toast.innerHTML = `<i class="fas fa-check-circle me-2"></i>${msg}`;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}

function addToCart(title, price) {
  let item = cart.find(i => i.title === title);
  if (item) {
    item.qty++;
  } else {
    cart.push({ title, price, qty: 1 });
  }
  showToast(`${title} added to your cart!`);
  renderCart();
}

function renderCart() {
  let box = document.getElementById('cartBox');
  let list = document.getElementById('cartList');
  let totalEl = document.getElementById('cartTotal');

  if (!box || !list || !totalEl) return;

  if (cart.length === 0) {
    box.style.display = 'none';
    return;
  }

  box.style.display = 'block';
  list.innerHTML = cart.map(i => `
    <li class="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-25">
      <div>
        <strong style="color:#d4af37;">${i.title}</strong>
        <span class="text-secondary ms-2">x${i.qty}</span>
      </div>
      <span class="fw-bold">$${(i.price * i.qty).toFixed(2)}</span>
    </li>
  `).join('');

  let total = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
  totalEl.textContent = `$${total.toFixed(2)}`;
}

function clearCart() {
  cart = [];
  renderCart();
  showToast('Cart cleared!');
}

function checkout() {
  if (cart.length === 0) return;
  alert(`🛒 Thank you for ordering from VarezShoes!\n\nYour total: ${document.getElementById('cartTotal').textContent}\n\nOur team will contact you shortly.`);
  clearCart();
}

function handleContact(e) {
  e.preventDefault();
  showToast('Message sent! We will contact you soon.');
  e.target.reset();
}

function goToPage() {
  window.location.href = 'shop.html';
}
