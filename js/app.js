function closeMenu() {
  const m = document.getElementById('mega-menu');
  if (m) m.classList.remove('open');
  window._menuOpen = false;
}

function initMegaMenu() {
  const trigger = document.getElementById('shop-trigger');
  const menu = document.getElementById('mega-menu');
  if (!trigger || !menu) return;
  window._menuOpen = false;
  trigger.addEventListener('click', e => {
    e.stopPropagation();
    window._menuOpen = !window._menuOpen;
    menu.classList.toggle('open', window._menuOpen);
  });
  document.addEventListener('click', e => {
    if (!window._menuOpen) return;
    if (!menu.contains(e.target) && e.target !== trigger) closeMenu();
  });
}

function openCart() {
  document.getElementById('cart-overlay')?.classList.add('open');
  updateCartUI();
}

function closeCart() {
  document.getElementById('cart-overlay')?.classList.remove('open');
}

function overlayClick(e) {
  if (e.target === document.getElementById('cart-overlay')) closeCart();
}

function updateCartUI() {
  const cart = Store.getCart();
  const count = Store.cartCount();
  const total = Store.cartTotal();
  document.querySelectorAll('.cart-count').forEach(el => { el.textContent = count; });
  const c2 = document.getElementById('cart-count-2');
  if (c2) c2.textContent = count;
  const tot = document.getElementById('cart-total');
  if (tot) tot.textContent = '$' + total;
  const empty = document.getElementById('cart-empty');
  if (empty) empty.style.display = cart.length ? 'none' : 'block';
  const list = document.getElementById('cart-items');
  if (!list) return;
  list.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <a class="cart-item-img" href="product.html?id=${item.productId}">${item.emoji}</a>
      <div class="cart-item-info">
        <a class="cart-item-name" href="product.html?id=${item.productId}">${item.name}</a>
        <div class="cart-item-meta">${item.colour} · Size ${item.size} · Qty ${item.qty}</div>
        <div class="cart-item-bottom">
          <div class="cart-item-price">$${item.price * item.qty}</div>
          <button class="cart-item-remove" onclick="Store.removeFromCart(${i});updateCartUI();">×</button>
        </div>
      </div>
    </div>
  `).join('');
  const wl = document.getElementById('wishlist-count');
  if (wl) wl.textContent = Store.getWishlist().length;
}

function goCheckout() {
  if (!Store.getCart().length) {
    alert('Your bag is empty. Add items before checkout.');
    return;
  }
  window.location.href = 'checkout.html';
}

function initAnnounce() {
  const btn = document.getElementById('announce-close');
  if (btn) btn.addEventListener('click', () => {
    document.getElementById('announce').style.display = 'none';
  });
}

function initApp() {
  initMegaMenu();
  initAnnounce();
  updateCartUI();
  const user = Store.getUser();
  const accLabel = document.getElementById('account-label');
  if (accLabel && user) accLabel.textContent = user.name.split(' ')[0];
}

function initHorizontalScroll(trackId, prevId, nextId) {
  const track = document.getElementById(trackId);
  const prev = document.getElementById(prevId);
  const next = document.getElementById(nextId);
  if (!track) return;
  const step = () => Math.min(track.clientWidth * 0.85, 480);
  const updateBtns = () => {
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
  };
  if (prev) prev.addEventListener('click', () => { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  if (next) next.addEventListener('click', () => { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  track.addEventListener('scroll', updateBtns);
  updateBtns();
}

document.addEventListener('DOMContentLoaded', initApp);
