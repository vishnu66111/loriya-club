const FALLBACK_PRODUCTS = [
  { id:1, name:'Racing Nylon Jacket', collection:'Loriya x Belstaff', price:485, category:'jackets', group:'outerwear', emoji:'🧥', isNew:true,
    colours:[{name:'Jet Black',hex:'#1a1a1a'},{name:'Cobalt Blue',hex:'#1a4fa8'}],
    sizes:['XS','S','M','L','XL','XXL'], unavailable:['XS'],
    desc:'Crafted in durable nylon with a vibrant colourblock design, this racing jacket is a collision of high-speed aesthetics and streetwear proportion. Oversized fit with embroidered branding.',
    materials:'100% Recycled Nylon shell. Polyester lining. Dry clean only.',
    fit:'Model is 6\'1" wearing size L. Oversized fit — size down if preferred.' },
  { id:2, name:'Racing Hoodie', collection:'Loriya x Belstaff', price:300, category:'hoodies', group:'tops', emoji:'👕', isNew:true,
    colours:[{name:'Dark Grey',hex:'#3a3a3a'},{name:'Off White',hex:'#e8e0cc'}],
    sizes:['S','M','L','XL','XXL'], unavailable:[],
    desc:'Heavyweight fleece hoodie featuring a bold graphic racing motif across the chest. Drop-shoulder fit with ribbed cuffs and hem.',
    materials:'380gsm 100% Cotton fleece. Garment washed for a vintage feel.',
    fit:'Model is 6\'1" wearing size L. Relaxed oversized fit — true to size.' },
  { id:3, name:'Born To Bike Hoodie', collection:'Loriya x Belstaff', price:275, category:'hoodies', group:'tops', emoji:'🏍️',
    colours:[{name:'Aged Black',hex:'#2a2a2a'},{name:'Mid Blue',hex:'#7aaed4'}],
    sizes:['XS','S','M','L','XL','XXL'], unavailable:['XXL'],
    desc:'Embroidered angel-wing crest on the chest. Aged wash finish gives an authentic worn-in feel.',
    materials:'380gsm 100% Cotton. Enzyme washed. Machine wash cold.',
    fit:'True to size. Model wears L at 6\'1".' },
  { id:4, name:'Born To Bike Hoodie — Blue', collection:'Loriya x Belstaff', price:275, category:'hoodies', group:'tops', emoji:'🏍️',
    colours:[{name:'Mid Blue',hex:'#7aaed4'},{name:'Aged Black',hex:'#2a2a2a'}],
    sizes:['XS','S','M','L','XL'], unavailable:['XS'],
    desc:'Mid Blue colourway of the iconic Born To Bike Hoodie. Limited availability.',
    materials:'380gsm 100% Cotton. Enzyme washed. Machine wash cold.',
    fit:'True to size. Model wears L at 6\'1".' },
  { id:5, name:'Owners Club Tee', collection:'SS26', price:95, category:'tshirts', group:'tops', emoji:'👕', isNew:true,
    colours:[{name:'Off White',hex:'#e8e0cc'},{name:'Washed Black',hex:'#2a2a2a'},{name:'Stone',hex:'#9a8e7a'}],
    sizes:['XS','S','M','L','XL','XXL'], unavailable:[],
    desc:'Heavyweight single jersey tee with Owners Club chest print. Garment washed for a lived-in finish.',
    materials:'250gsm 100% Cotton. Garment washed. Machine wash cold.',
    fit:'Oversized boxy fit. Model wears L at 6\'1".' },
  { id:6, name:'Initial Logo Oxford Shirt', collection:'SS26', price:165, category:'shirts', group:'tops', emoji:'👔',
    colours:[{name:'Sage Green',hex:'#6a8060'},{name:'Stone',hex:'#bfb49a'}],
    sizes:['S','M','L','XL','XXL'], unavailable:['XXL'],
    desc:'Relaxed Oxford shirt in cotton-linen blend with tonal Loriya Club embroidery.',
    materials:'60% Cotton 40% Linen. Machine wash cold.',
    fit:'Regular fit. Size up for a relaxed wear.' },
  { id:7, name:'Distressed Slim Jeans', collection:'Denim', price:220, category:'jeans', group:'bottoms', emoji:'👖',
    colours:[{name:'Light Wash',hex:'#8ab0d4'},{name:'Dark Wash',hex:'#2a3848'}],
    sizes:['28','30','32','34','36'], unavailable:['28'],
    desc:'Hand-distressed slim-fit denim with chain hardware detail. Japanese selvage construction.',
    materials:'98% Cotton 2% Elastane. Machine wash cold inside out.',
    fit:'Slim tapered fit. Size up for a relaxed jean.' },
  { id:8, name:'Cargo Trouser', collection:'SS26', price:185, category:'trousers', group:'bottoms', emoji:'🩳',
    colours:[{name:'Black',hex:'#1a1a1a'},{name:'Khaki',hex:'#7a7048'}],
    sizes:['S','M','L','XL'], unavailable:[],
    desc:'Technical cargo trousers with utility pockets and adjustable ankle cuffs.',
    materials:'100% Recycled Polyester ripstop. Machine wash cold.',
    fit:'Relaxed fit. True to size.' },
  { id:9, name:'Racing Logo Sweatshirt', collection:'SS26', price:185, category:'sweatshirts', group:'tops', emoji:'🏁', isNew:true,
    colours:[{name:'Aged Cream',hex:'#e0d8c0'},{name:'Washed Charcoal',hex:'#4a4a4a'}],
    sizes:['S','M','L','XL','XXL'], unavailable:[],
    desc:'Premium heavyweight sweatshirt with tonal racing graphic embroidery.',
    materials:'400gsm 100% Cotton. Garment washed. Machine wash cold.',
    fit:'Oversized. Model wears L at 6\'1".' },
  { id:10, name:'Mesh Knit Polo', collection:'SS26', price:145, category:'knitwear', group:'tops', emoji:'🧶',
    colours:[{name:'Navy',hex:'#1a2848'},{name:'Ecru',hex:'#e8e0cc'}],
    sizes:['S','M','L','XL'], unavailable:['S'],
    desc:'Breathable open-knit polo in textured mesh construction.',
    materials:'100% Cotton mesh knit. Hand wash cold. Lay flat to dry.',
    fit:'Regular fit. Model wears M at 6\'1".' },
  { id:11, name:'Racing Logo Cap', collection:'SS26', price:65, category:'caps', group:'accessories', emoji:'🧢',
    colours:[{name:'Black',hex:'#1a1a1a'},{name:'Dark Brown',hex:'#3a2818'}],
    sizes:['One Size'], unavailable:[],
    desc:'6-panel structured cap with embroidered Loriya Club racing logo.',
    materials:'100% Cotton twill. Spot clean only.',
    fit:'One size fits all. Adjustable strap.' },
  { id:12, name:'Pintuck Shorts', collection:'SS26', price:145, category:'shorts', group:'bottoms', emoji:'🩳',
    colours:[{name:'Off White',hex:'#e8e0cc'},{name:'Black',hex:'#1a1a1a'},{name:'Stone',hex:'#9a8970'}],
    sizes:['S','M','L','XL'], unavailable:[],
    desc:'Premium tailored shorts with pintuck detailing and refined silhouette.',
    materials:'100% Cotton gabardine. Machine wash cold.',
    fit:'Slim tailored fit. True to size.' },
  { id:13, name:'Striped Oxford Shirt', collection:'SS26', price:175, category:'shirts', group:'tops', emoji:'👔', isNew:true,
    colours:[{name:'Sky Blue Stripe',hex:'#a8c8e8'},{name:'White',hex:'#f5f5f5'}],
    sizes:['S','M','L','XL','XXL'], unavailable:[],
    desc:'Light blue vertical stripe Oxford shirt. Wide-leg styling as seen in our SS26 campaign.',
    materials:'100% Cotton Oxford. Machine wash cold.',
    fit:'Relaxed fit. Model wears L.' },
  { id:14, name:'Classic White Oxford', collection:'SS26', price:165, category:'shirts', group:'tops', emoji:'👔', isNew:true,
    colours:[{name:'White',hex:'#ffffff'}],
    sizes:['S','M','L','XL','XXL'], unavailable:[],
    desc:'Crisp white Oxford button-down. Essential wardrobe staple from the Owners Collection.',
    materials:'100% Cotton. Machine wash cold.',
    fit:'Regular fit. True to size.' },
  { id:15, name:'Marble Print Shirt', collection:'SS26', price:195, category:'shirts', group:'tops', emoji:'👔', isNew:true,
    colours:[{name:'Brown Marble',hex:'#8a7060'}],
    sizes:['S','M','L','XL'], unavailable:[],
    desc:'Statement marble-print shirt in earthy tones. Long sleeve with button-down collar.',
    materials:'100% Viscose. Dry clean recommended.',
    fit:'Relaxed fit. Size down for slimmer look.' },
  { id:16, name:'Wide Leg Cream Trouser', collection:'SS26', price:210, category:'trousers', group:'bottoms', emoji:'👖', isNew:true,
    colours:[{name:'Cream',hex:'#e8e0cc'}],
    sizes:['S','M','L','XL'], unavailable:[],
    desc:'Off-white wide-leg trouser with clean drape. Pairs with our striped and white shirts.',
    materials:'100% Cotton twill. Machine wash cold.',
    fit:'Wide leg. True to size.' },
  { id:17, name:'Wide Leg Black Trouser', collection:'SS26', price:210, category:'trousers', group:'bottoms', emoji:'👖',
    colours:[{name:'Black',hex:'#1a1a1a'}],
    sizes:['S','M','L','XL','XXL'], unavailable:[],
    desc:'Black wide-leg trouser with sharp crease. Campaign favourite silhouette.',
    materials:'97% Cotton 3% Elastane. Machine wash cold.',
    fit:'Wide leg. True to size.' }
];

const CATEGORY_LABELS = {
  all:'All Products', tops:'Tops', bottoms:'Bottoms', outerwear:'Outerwear', accessories:'Accessories',
  jackets:'Jackets', hoodies:'Hoodies', sweatshirts:'Sweatshirts', tshirts:'T-Shirts', shirts:'Shirts',
  jeans:'Jeans', trousers:'Trousers', shorts:'Shorts', knitwear:'Knitwear', caps:'Caps & Hats',
  coats:'Coats', gilets:'Gilets', bags:'Bags', socks:'Socks', joggers:'Joggers', sale:'Sale'
};

const GROUP_CATEGORIES = {
  tops:['tshirts','shirts','hoodies','sweatshirts','knitwear'],
  bottoms:['jeans','trousers','shorts','joggers'],
  outerwear:['jackets','coats','gilets'],
  accessories:['caps','bags','socks']
};

function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function getProductsByCategory(cat) {
  if (cat === 'all') return PRODUCTS;
  if (GROUP_CATEGORIES[cat]) {
    const cats = GROUP_CATEGORIES[cat];
    return PRODUCTS.filter(p => cats.includes(p.category) || p.group === cat);
  }
  return PRODUCTS.filter(p => p.category === cat);
}

function getRelatedProducts(product, limit = 4) {
  return PRODUCTS.filter(p =>
    p.id !== product.id && (p.category === product.category || p.group === product.group)
  ).slice(0, limit);
}

function filterAndSortProducts(products, opts = {}) {
  let list = [...products];
  if (opts.newOnly) list = list.filter(p => p.isNew);
  if (opts.priceRange === 'under100') list = list.filter(p => p.price < 100);
  else if (opts.priceRange === '100-200') list = list.filter(p => p.price >= 100 && p.price <= 200);
  else if (opts.priceRange === '200-300') list = list.filter(p => p.price >= 200 && p.price <= 300);
  else if (opts.priceRange === 'over300') list = list.filter(p => p.price > 300);
  switch (opts.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'name-desc': list.sort((a, b) => b.name.localeCompare(a.name)); break;
    default: list.sort((a, b) => b.id - a.id);
  }
  return list;
}

let PRODUCTS = [...FALLBACK_PRODUCTS];

const ProductsReady = (async () => {
  if (typeof SupabaseAPI === 'undefined' || !SupabaseAPI.isConfigured()) return;
  const remote = await SupabaseAPI.fetchProducts();
  if (remote && remote.length) PRODUCTS = remote;
})();

function productCardHTML(p) {
  const img = p.imageUrl
    ? `<img src="${p.imageUrl}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover"/>`
    : `<div class="product-img-placeholder">${p.emoji}</div>`;
  return `
    <a class="product-card" href="product.html?id=${p.id}">
      ${p.isNew ? '<div class="new-badge">New</div>' : ''}
      <div class="product-img-wrap">
        ${img}
      </div>
      <div class="product-quick">View Product</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <div>
            <div class="product-color">${p.colours[0].name}</div>
            ${p.colours.length > 1 ? `<div class="product-colours">${p.colours.length} Colours</div>` : ''}
          </div>
          <div class="product-price">$${p.price}</div>
        </div>
      </div>
    </a>`;
}
