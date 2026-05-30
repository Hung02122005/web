const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
document.addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX - 6}px,${e.clientY - 6}px)`;
  setTimeout(() => {
    ring.style.transform = `translate(${e.clientX - 17}px,${e.clientY - 17}px)`;
  }, 55);
});
const data = {
  football: [
    {
      id: 101, brand: 'Nike', name: 'Tiempo Legend 10 Academy Max Voltage TF',
      price: 1850000, oldPrice: 2400000, rating: 4.8, reviews: 320,
      subcat: 'nike', badge: 'sale', emoji: '🟡',
      colors: ['#ccff00','#000','#ff4500'],
      desc: 'Giày sân cỏ nhân tạo TF dòng Max Voltage, đế cao su bền bỉ, ôm chân hoàn hảo.'
    },
    {
      id: 102, brand: 'Mizuno', name: 'Morelia Sala Club TF – Black/White',
      price: 1650000, oldPrice: null, rating: 4.7, reviews: 210,
      subcat: 'mizuno', badge: '', emoji: '⚫',
      colors: ['#000','#fff','#ff0000'],
      desc: 'Đế TF đa đinh nhỏ tăng độ bám tối ưu trên sân cỏ nhân tạo ngắn.'
    },
    {
      id: 103, brand: 'Mizuno', name: 'Morelia Sala Club TF – White/Estate Blue',
      price: 1650000, oldPrice: null, rating: 4.7, reviews: 198,
      subcat: 'mizuno', badge: '', emoji: '⚪',
      colors: ['#fff','#1a237e','#ccff00'],
      desc: 'Phiên bản trắng xanh nổi bật, chất liệu upper mềm mại cho cảm giác tự nhiên.'
    },
    {
      id: 104, brand: 'Mizuno', name: 'Morelia Sala Elite AS TF – White/Gold',
      price: 2750000, oldPrice: null, rating: 4.9, reviews: 145,
      subcat: 'mizuno', badge: 'hot', emoji: '🥇',
      colors: ['#fff','#ffd700','#000'],
      desc: 'Dòng Elite cao cấp nhất của Mizuno, da K-leather siêu mềm, phản hồi cực nhạy.'
    },
    {
      id: 105, brand: 'Nike', name: 'Tiempo Legend 10 Club TF – DV4345-800',
      price: 1290000, oldPrice: 1750000, rating: 4.6, reviews: 412,
      subcat: 'nike', badge: 'sale', emoji: '🩷',
      colors: ['#ff7eb3','#fff','#000'],
      desc: 'Phiên bản Club giá tốt, giữ nguyên form Tiempo huyền thoại, đế TF chuẩn.'
    },
    {
      id: 106, brand: 'Nike', name: 'Phantom 6 High Academy TF – HQ2277-800',
      price: 2150000, oldPrice: 2779000, rating: 4.8, reviews: 267,
      subcat: 'nike', badge: 'sale', emoji: '🟢',
      colors: ['#ccff00','#fff','#ff3b00'],
      desc: 'Cổ cao ôm cổ chân, Ghost Lace tích hợp không dây vướng, kiểm soát bóng tốt.'
    },
    {
      id: 107, brand: 'Nike', name: 'Phantom 6 Low "Erling Haaland" HQ2326',
      price: 2350000, oldPrice: 2999000, rating: 4.9, reviews: 531,
      subcat: 'nike', badge: 'sale', emoji: '🔴',
      colors: ['#ff2200','#00cc44','#fff'],
      desc: 'Phiên bản đặc biệt mang tên Erling Haaland – colorway độc quyền giới hạn.'
    },
    {
      id: 108, brand: 'Nike', name: 'Phantom 6 Low Academy TF – HQ2325-003',
      price: 1950000, oldPrice: 2630000, rating: 4.7, reviews: 389,
      subcat: 'nike', badge: 'sale', emoji: '🖤',
      colors: ['#111','#777','#00cfff'],
      desc: 'Colorway đen xám thanh lịch, phù hợp mọi trang phục, đế TF bám chắc.'
    },
  ],

  // 🏐 BÓNG CHUYỀN (từ ảnh 2)
  volleyball: [
    {
      id: 201, brand: 'ASICS', name: 'Sky Elite FF 3 – Trắng Xanh Đỏ',
      price: 2625000, oldPrice: 3499000, rating: 4.9, reviews: 480,
      subcat: 'skyElite', badge: 'sale', emoji: '🏐',
      colors: ['#fff','#00bcd4','#f44336'],
      desc: 'Dòng cao cấp nhất ASICS, đệm Gel hấp thu va đập hiệu quả, FLYTEFOAM siêu nhẹ.'
    },
    {
      id: 202, brand: 'ASICS', name: 'Gel Tactic 13 – Trắng Viền Cam',
      price: 2625000, oldPrice: 3649000, rating: 4.7, reviews: 312,
      subcat: 'other', badge: 'sale', emoji: '🟠',
      colors: ['#fff','#ff7043','#ddd'],
      desc: 'Gel Tactic bền bỉ, phù hợp cả thi đấu lẫn tập luyện hàng ngày.'
    },
    {
      id: 203, brand: 'ASICS', name: 'Sky Elite FF 3 – Trắng Cam',
      price: 2625000, oldPrice: 3499000, rating: 4.8, reviews: 275,
      subcat: 'skyElite', badge: 'sale', emoji: '🧡',
      colors: ['#fff','#ff6d00','#ddd'],
      desc: 'Màu trắng cam rực rỡ, công nghệ FLYTEFOAM nhẹ nhất trong dòng Sky Elite.'
    },
    {
      id: 204, brand: 'ASICS', name: 'Netburner Ballistic FF MT 4',
      price: 2659000, oldPrice: 3799000, rating: 4.8, reviews: 210,
      subcat: 'netburner', badge: 'sale', emoji: '🔶',
      colors: ['#fff','#ff9800','#f44336'],
      desc: 'MT4 tăng cường độ bám sàn trong nhà, đế non-marking tiêu chuẩn thi đấu.'
    },
    {
      id: 205, brand: 'ASICS', name: 'Netburner Ballistic FF 4 – Trắng',
      price: 2559000, oldPrice: 3649000, rating: 4.7, reviews: 187,
      subcat: 'netburner', badge: 'sale', emoji: '🤍',
      colors: ['#fff','#eee','#ff7043'],
      desc: 'Phiên bản trắng tinh khôi, Netburner FF 4 nhẹ, ôm chân, phản hồi tốt.'
    },
    {
      id: 206, brand: 'ASICS', name: 'Blade FF 2 – Tím Nhạt',
      price: 2219000, oldPrice: 2949000, rating: 4.6, reviews: 156,
      subcat: 'other', badge: 'sale', emoji: '💜',
      colors: ['#ce93d8','#fff','#bdbdbd'],
      desc: 'Blade FF 2 tím pastel nhẹ nhàng, êm chân, bền bỉ cho tập luyện cường độ cao.'
    },
    {
      id: 207, brand: 'ASICS', name: 'Sky Elite FF MT 3 – Trắng Bạc',
      price: 3199000, oldPrice: null, rating: 4.9, reviews: 92,
      subcat: 'skyElite', badge: 'new', emoji: '⚪',
      colors: ['#fff','#c0c0c0','#e0e0e0'],
      desc: 'MT3 phiên bản trắng bạc sang trọng, công nghệ sàn trong nhà mới nhất 2025.'
    },
    {
      id: 208, brand: 'ASICS', name: 'Sky Elite FF 3 – Trắng Bạc',
      price: 3149000, oldPrice: null, rating: 4.8, reviews: 103,
      subcat: 'skyElite', badge: 'new', emoji: '🩶',
      colors: ['#fff','#9e9e9e','#e0e0e0'],
      desc: 'Sky Elite FF3 trắng bạc – top tier sân trong nhà, chuyên biệt cho VĐV.'
    },
  ],

  // 🏀 BÓNG RỔ (từ ảnh 3)
  basketball: [
    {
      id: 301, brand: 'PEAK', name: 'Basketball Taichi Wiggins Edition',
      price: 2590000, oldPrice: null, rating: 4.9, reviews: 340,
      subcat: 'taichi', badge: 'hot', emoji: '🟣',
      colors: ['#5e35b1','#111','#9575cd'],
      desc: 'Phiên bản đặc biệt Andrew Wiggins, công nghệ Taichi hồi năng lượng vượt trội.'
    },
    {
      id: 302, brand: 'PEAK', name: 'Basketball Taichi Phantom Edition',
      price: 2090000, oldPrice: null, rating: 4.8, reviews: 278,
      subcat: 'taichi', badge: '', emoji: '🔮',
      colors: ['#7c4dff','#ff5722','#fff'],
      desc: 'Colorway Phantom nổi bật, đế Taichi phản hồi cực nhanh trên sân court.'
    },
    {
      id: 303, brand: 'PEAK', name: 'Basketball Taichi Flash of Light',
      price: 1690000, oldPrice: null, rating: 4.7, reviews: 215,
      subcat: 'taichi', badge: '', emoji: '🌊',
      colors: ['#fff','#00bcd4','#ff80ab'],
      desc: 'Flash of Light nhẹ nhàng, thiết kế thoáng khí, phù hợp sân outdoor.'
    },
    {
      id: 304, brand: 'PEAK', name: 'Basketball Taichi ELF Tinh Linh (Nam)',
      price: 2590000, oldPrice: null, rating: 4.8, reviews: 198,
      subcat: 'taichi', badge: 'hot', emoji: '🧝',
      colors: ['#fff','#111','#76ff03'],
      desc: 'ELF Tinh Linh – colorway trắng tinh tế, Taichi midsole đỉnh cao công nghệ.'
    },
    {
      id: 305, brand: 'PEAK', name: 'Taichi Vô Song DA521001',
      price: 1912000, oldPrice: 2390000, rating: 4.7, reviews: 167,
      subcat: 'voSong', badge: 'sale', emoji: '🤍',
      colors: ['#fff','#eee'],
      desc: 'Vô Song series trắng tinh – hiệu suất tối ưu trong phân khúc tầm trung.'
    },
    {
      id: 306, brand: 'PEAK', name: 'Taichi Vô Song DA510561',
      price: 1912000, oldPrice: 2390000, rating: 4.7, reviews: 154,
      subcat: 'voSong', badge: 'sale', emoji: '🔵',
      colors: ['#7b1fa2','#00bcd4'],
      desc: 'Colorway tím xanh cá tính, đế Taichi siêu bền cho thi đấu cường độ cao.'
    },
    {
      id: 307, brand: 'PEAK', name: 'Taichi Vô Song DA510461',
      price: 1912000, oldPrice: 2390000, rating: 4.7, reviews: 143,
      subcat: 'voSong', badge: 'sale', emoji: '🌸',
      colors: ['#880e4f','#e91e63','#ff80ab'],
      desc: 'Phiên bản hồng tím nổi bật trong dòng Vô Song 2025, bắt mắt và cá tính.'
    },
    {
      id: 308, brand: 'PEAK', name: 'Basketball EXT52111A',
      price: 895000, oldPrice: 1790000, rating: 4.5, reviews: 289,
      subcat: 'taichi', badge: 'sale', emoji: '💚',
      colors: ['#fff','#00e676','#111'],
      desc: 'Giảm đến 50% – entry-level giá tốt nhất, lựa chọn hoàn hảo cho người mới chơi.'
    },
  ],
};

// ── TRẠNG THÁI ──────────────────────────
let cart     = [];
let selSize  = '';
let curProd  = null;
const sorts  = { football: '', volleyball: '', basketball: '' };
const filters= { football: 'all', volleyball: 'all', basketball: 'all' };

// ── FORMAT GIÁ ──────────────────────────
function fmt(n) { return n.toLocaleString('vi-VN') + ' ₫'; }

// ── RENDER GRID ──────────────────────────
function renderGrid(sport) {
  const gridId = { football:'gridFootball', volleyball:'gridVolleyball', basketball:'gridBasketball' }[sport];
  const grid = document.getElementById(gridId);
  const cardClass = sport + '-card';

  let list = [...data[sport]];
  const f = filters[sport];
  if (f !== 'all') {
    if (f === 'sale') list = list.filter(p => p.badge === 'sale' || p.oldPrice);
    else list = list.filter(p => p.subcat === f);
  }
  const s = sorts[sport];
  if (s === 'asc')  list.sort((a,b) => a.price - b.price);
  if (s === 'desc') list.sort((a,b) => b.price - a.price);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--muted)">
      <div style="font-size:2.5rem;margin-bottom:12px">🔍</div>Không tìm thấy sản phẩm</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const badgeHtml = p.badge
      ? `<div class="p-badge badge-${p.badge}">${p.badge==='sale'?'SALE':p.badge==='new'?'NEW':'🔥 HOT'}</div>`
      : '';
    const oldHtml = p.oldPrice
      ? `<span class="old">${fmt(p.oldPrice)}</span>`
      : '';
    const stars = '★'.repeat(Math.floor(p.rating));
    const dots = p.colors.map(c => `<div class="color-dot" style="background:${c}" onclick="event.stopPropagation()"></div>`).join('');

    return `
    <div class="product-card ${cardClass}" onclick="openModal(${p.id})">
      ${badgeHtml}
      <button class="p-wish" onclick="event.stopPropagation();wishlist(this)">♡</button>
      <div class="p-img">
        <div class="p-emoji">${p.emoji}</div>
        <button class="quick-add" onclick="event.stopPropagation();quickAdd(${p.id})">+ THÊM VÀO GIỎ</button>
      </div>
      <div class="p-info">
        <div class="p-brand">${p.brand}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-meta">
          <div class="p-price">${oldHtml}${fmt(p.price)}</div>
          <div>
            <div class="p-stars">${stars}</div>
            <div class="p-rev">(${p.reviews.toLocaleString('vi-VN')})</div>
          </div>
        </div>
        <div class="p-colors">${dots}</div>
      </div>
    </div>`;
  }).join('');
}

function renderAll() {
  renderGrid('football');
  renderGrid('volleyball');
  renderGrid('basketball');
}

// ── FILTER / SORT ────────────────────────
function filterSport(sport, val, btn) {
  filters[sport] = val;
  btn.closest('.filter-bar').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderGrid(sport);
}

function sortSport(sport, val) {
  sorts[sport] = val;
  renderGrid(sport);
}

// ── GLOBAL SEARCH ────────────────────────
function globalSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) { renderAll(); return; }

  ['football','volleyball','basketball'].forEach(sport => {
    const gridId = { football:'gridFootball', volleyball:'gridVolleyball', basketball:'gridBasketball' }[sport];
    const grid = document.getElementById(gridId);
    const cardClass = sport + '-card';
    const list = data[sport].filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted)">
        <div style="font-size:2rem;margin-bottom:10px">🔍</div>Không có kết quả cho "<b>${q}</b>"</div>`;
      return;
    }
    grid.innerHTML = list.map(p => {
      const badgeHtml = p.badge ? `<div class="p-badge badge-${p.badge}">${p.badge==='sale'?'SALE':p.badge==='new'?'NEW':'🔥 HOT'}</div>` : '';
      const oldHtml = p.oldPrice ? `<span class="old">${fmt(p.oldPrice)}</span>` : '';
      const stars = '★'.repeat(Math.floor(p.rating));
      const dots = p.colors.map(c => `<div class="color-dot" style="background:${c}" onclick="event.stopPropagation()"></div>`).join('');
      return `<div class="product-card ${cardClass}" onclick="openModal(${p.id})">
        ${badgeHtml}
        <button class="p-wish" onclick="event.stopPropagation();wishlist(this)">♡</button>
        <div class="p-img"><div class="p-emoji">${p.emoji}</div>
          <button class="quick-add" onclick="event.stopPropagation();quickAdd(${p.id})">+ THÊM VÀO GIỎ</button>
        </div>
        <div class="p-info">
          <div class="p-brand">${p.brand}</div>
          <div class="p-name">${p.name}</div>
          <div class="p-meta">
            <div class="p-price">${oldHtml}${fmt(p.price)}</div>
            <div><div class="p-stars">${stars}</div><div class="p-rev">(${p.reviews.toLocaleString('vi-VN')})</div></div>
          </div>
          <div class="p-colors">${dots}</div>
        </div>
      </div>`;
    }).join('');
  });
}

// ── MODAL ────────────────────────────────
function allProducts() {
  return [...data.football, ...data.volleyball, ...data.basketball];
}

function openModal(id) {
  const p = allProducts().find(x => x.id === id);
  curProd = p; selSize = '';
  document.getElementById('modalImg').textContent   = p.emoji;
  document.getElementById('modalBrand').textContent = p.brand;
  document.getElementById('modalName').textContent  = p.name;
  document.getElementById('modalDesc').textContent  = p.desc;
  document.getElementById('modalPrice').innerHTML   =
    (p.oldPrice ? `<span style="font-size:1rem;color:var(--muted);text-decoration:line-through;margin-right:8px">${fmt(p.oldPrice)}</span>` : '') + fmt(p.price);
  document.getElementById('modalSizes').innerHTML =
    [38,39,40,41,42,43,44,45].map(s =>
      `<button class="size-btn" onclick="pickSize(this,'${s}')">${s}</button>`
    ).join('');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function pickSize(btn, sz) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selSize = sz;
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function addFromModal() {
  if (!selSize) { toast('⚠️ Vui lòng chọn size trước!'); return; }
  addToCart(curProd, selSize);
  closeModalDirect();
}

// ── CART ─────────────────────────────────
function quickAdd(id) {
  addToCart(allProducts().find(x => x.id === id), '42');
}

function addToCart(p, size) {
  const key = `${p.id}-${size}`;
  const ex  = cart.find(i => i.key === key);
  if (ex) { ex.qty++; }
  else { cart.push({ key, id: p.id, name: p.name, price: p.price, emoji: p.emoji || '👟', size, qty: 1 }); }
  syncCart();
  toast(`✓ Đã thêm ${p.name} (Size ${size})`);
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  syncCart();
}

function changeQty(key, d) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) { removeFromCart(key); return; }
  syncCart();
}

function syncCart() {
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = fmt(total);

  const el = document.getElementById('cartItems');
  if (!cart.length) {
    el.innerHTML = '<div class="cart-empty">🛒<br>Giỏ hàng trống</div>';
    return;
  }
  el.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="ci-img">${i.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${i.name}</div>
        <div class="ci-size">Size: ${i.size}</div>
        <div class="ci-controls">
          <button class="qty-btn" onclick="changeQty('${i.key}',-1)">−</button>
          <span class="qty-num">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty('${i.key}',1)">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <div class="ci-price">${fmt(i.price * i.qty)}</div>
        <button class="ci-del" onclick="removeFromCart('${i.key}')">🗑</button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
  const isOpen = document.getElementById('cartSidebar').classList.contains('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function checkout() {
  if (!cart.length) { toast('⚠️ Giỏ hàng đang trống!'); return; }
  cart = []; syncCart();
  toggleCart();
  toast('🎉 Đặt hàng thành công! Cảm ơn bạn.');
}

// ── WISHLIST ─────────────────────────────
function wishlist(btn) {
  btn.classList.toggle('liked');
  btn.textContent = btn.classList.contains('liked') ? '♥' : '♡';
  toast(btn.classList.contains('liked') ? '♥ Đã thêm vào yêu thích' : '♡ Đã xoá khỏi yêu thích');
}

// ── NEWSLETTER ───────────────────────────
function subscribe() {
  const v = document.getElementById('nlEmail').value;
  if (!v || !v.includes('@')) { toast('⚠️ Vui lòng nhập email hợp lệ!'); return; }
  document.getElementById('nlEmail').value = '';
  toast('🎉 Đăng ký thành công! Giảm 20% đơn đầu tiên.');
}

// ── TOAST ────────────────────────────────
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2700);
}

// ── KHỞI TẠO ────────────────────────────
renderAll();