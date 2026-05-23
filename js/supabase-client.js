const SupabaseAPI = (() => {
  let client = null;

  function isConfigured() {
    return Boolean(
      typeof SUPABASE_CONFIG !== 'undefined' &&
      SUPABASE_CONFIG.url &&
      SUPABASE_CONFIG.anonKey &&
      typeof supabase !== 'undefined'
    );
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) client = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    return client;
  }

  function mapProduct(row) {
    return {
      id: row.id,
      name: row.name,
      collection: row.collection || '',
      price: Number(row.price),
      category: row.category || '',
      group: row.group_name || '',
      emoji: row.emoji || '👕',
      isNew: Boolean(row.is_new),
      colours: row.colours || [],
      sizes: row.sizes || [],
      unavailable: row.unavailable || [],
      desc: row.description || '',
      materials: row.materials || '',
      fit: row.fit || '',
      imageUrl: row.image_url || null
    };
  }

  async function fetchProducts() {
    const sb = getClient();
    if (!sb) return null;
    const { data, error } = await sb
      .from('products')
      .select('*')
      .order('id', { ascending: true });
    if (error) {
      console.warn('Supabase products fetch failed:', error.message);
      return null;
    }
    return (data || []).map(mapProduct);
  }

  async function insertOrder(order) {
    const sb = getClient();
    if (!sb) return { data: null, error: { message: 'Supabase not configured' } };
    const user = Store.getUser();
    const payload = {
      customer_name: order.name,
      customer_email: order.email,
      phone: order.phone || null,
      address: order.address || null,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      payment: order.payment || null,
      status: 'pending',
      user_id: user?.supabaseId || null
    };
    const { data, error } = await sb.from('orders').insert(payload).select().single();
    return { data, error };
  }

  async function fetchOrdersByEmail(email) {
    const sb = getClient();
    if (!sb || !email) return [];
    const { data, error } = await sb
      .from('orders')
      .select('*')
      .eq('customer_email', email)
      .order('created_at', { ascending: false });
    if (error) {
      console.warn('Supabase orders fetch failed:', error.message);
      return [];
    }
    return data || [];
  }

  return { isConfigured, getClient, fetchProducts, insertOrder, fetchOrdersByEmail, mapProduct };
})();
