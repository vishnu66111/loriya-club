const Store = {
  keys: { cart:'loriya_cart', wishlist:'loriya_wishlist', user:'loriya_user', orders:'loriya_orders' },

  _read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  _write(key, val) { localStorage.setItem(key, JSON.stringify(val)); },

  getCart() { return this._read(this.keys.cart, []); },
  setCart(cart) { this._write(this.keys.cart, cart); },

  addToCart(item) {
    const cart = this.getCart();
    const key = `${item.productId}-${item.size}-${item.colour}`;
    const existing = cart.find(i => i.key === key);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, key, qty: 1 });
    this.setCart(cart);
    return cart;
  },

  removeFromCart(index) {
    const cart = this.getCart();
    cart.splice(index, 1);
    this.setCart(cart);
    return cart;
  },

  clearCart() { this.setCart([]); },

  cartCount() { return this.getCart().reduce((a, i) => a + i.qty, 0); },
  cartTotal() { return this.getCart().reduce((a, i) => a + i.price * i.qty, 0); },

  getWishlist() { return this._read(this.keys.wishlist, []); },
  isWishlisted(id) { return this.getWishlist().includes(Number(id)); },

  toggleWishlist(id) {
    const pid = Number(id);
    let list = this.getWishlist();
    if (list.includes(pid)) list = list.filter(x => x !== pid);
    else list.push(pid);
    this._write(this.keys.wishlist, list);
    return list.includes(pid);
  },

  getUser() { return this._read(this.keys.user, null); },

  login(email, password, name) {
    const user = { email, name: name || email.split('@')[0], loggedIn: true };
    this._write(this.keys.user, user);
    return user;
  },

  register(name, email, password) {
    const user = { name, email, loggedIn: true };
    this._write(this.keys.user, user);
    return user;
  },

  logout() { localStorage.removeItem(this.keys.user); },

  getOrders() { return this._read(this.keys.orders, []); },

  async placeOrder(orderInfo) {
    const cart = this.getCart();
    if (!cart.length) return null;
    const subtotal = this.cartTotal();
    const shipping = orderInfo.shipping ?? (subtotal >= 250 ? 0 : 15);
    const total = orderInfo.total ?? subtotal + shipping;
    const base = {
      date: new Date().toISOString(),
      items: [...cart],
      subtotal,
      shipping,
      total,
      ...orderInfo
    };

    let remoteId = null;
    if (typeof SupabaseAPI !== 'undefined' && SupabaseAPI.isConfigured()) {
      const { data, error } = await SupabaseAPI.insertOrder({
        name: orderInfo.name,
        email: orderInfo.email,
        phone: orderInfo.phone,
        address: orderInfo.address,
        items: base.items,
        subtotal,
        shipping,
        total,
        payment: orderInfo.payment
      });
      if (!error && data) remoteId = data.order_number ?? data.id;
      else if (error) console.warn('Order sync failed:', error.message);
    }

    const order = { id: remoteId ?? Date.now(), ...base };
    const orders = this.getOrders();
    orders.unshift(order);
    this._write(this.keys.orders, orders);
    this.clearCart();
    return order;
  }
};
