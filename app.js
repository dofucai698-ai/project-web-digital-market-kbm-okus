(() => {
  "use strict";

  const STORAGE_CART_KEY = "kbm_okus_lampung_cart_v1";
  const STORAGE_CUSTOM_PRODUCTS_KEY = "kbm_okus_lampung_custom_products_v1";
  const ADMIN_WA_NUMBER = "6281270000000";

  const DIGITAL_SERVICES = {
    pulsa: [
      {
        id: "dig-pulsa-25",
        title: "Pulsa All Operator 25.000",
        desc: "Telkomsel, Indosat, XL, Tri, Smartfren — proses instan.",
        price: 26500,
        category: "Produk Digital",
        region: "OKUS",
        seller: "KBM Digital Counter",
        location: "Muaradua, OKU Selatan",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-data-15gb",
        title: "Paket Data Harian 15 GB / 30 Hari",
        desc: "Kuota utama full 24 jam jaringan 4G/5G.",
        price: 54000,
        category: "Produk Digital",
        region: "Lampung",
        seller: "KBM Digital Counter",
        location: "Bandar Lampung",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-pulsa-100",
        title: "Pulsa All Operator 100.000",
        desc: "Cocok untuk isi ulang bulanan & transaksi bisnis.",
        price: 100500,
        category: "Produk Digital",
        region: "OKUS",
        seller: "KBM Digital Counter",
        location: "Banding Agung, OKUS",
        image: "assets/digital-produk.jpg"
      }
    ],
    listrik: [
      {
        id: "dig-pln-50",
        title: "Token Listrik PLN 50.000",
        desc: "Kode token dikirim langsung via WhatsApp setelah konfirmasi.",
        price: 52000,
        category: "Produk Digital",
        region: "OKUS",
        seller: "KBM PPOB Resmi",
        location: "Muaradua, OKU Selatan",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-pln-100",
        title: "Token Listrik PLN 100.000",
        desc: "Tanpa antre, layanan cepat 06.00 – 22.00 WIB.",
        price: 102000,
        category: "Produk Digital",
        region: "Lampung",
        seller: "KBM PPOB Resmi",
        location: "Pringsewu, Lampung",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-pln-200",
        title: "Token Listrik PLN 200.000",
        desc: "Hemat untuk kebutuhan rumah tangga & warung UMKM.",
        price: 202000,
        category: "Produk Digital",
        region: "OKUS",
        seller: "KBM PPOB Resmi",
        location: "Buay Pemaca, OKUS",
        image: "assets/digital-produk.jpg"
      }
    ],
    desain: [
      {
        id: "dig-desain-kemasan",
        title: "Desain Kemasan & Stiker Label UMKM",
        desc: "Revisi 3x, file siap cetak PDF/PNG resolusi tinggi.",
        price: 95000,
        category: "Jasa Kreatif",
        region: "Lampung",
        seller: "Studio Kreatif KBM",
        location: "Bandar Lampung",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-desain-feed",
        title: "Paket 6 Konten Promo Instagram/WA",
        desc: "Copywriting + desain poster produk siap unggah.",
        price: 120000,
        category: "Jasa Kreatif",
        region: "OKUS",
        seller: "Studio Kreatif KBM",
        location: "Muaradua, OKU Selatan",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-desain-logo",
        title: "Pembuatan Logo Usaha + Kartu Nama",
        desc: "Identitas visual modern untuk toko & komunitas.",
        price: 150000,
        category: "Jasa Kreatif",
        region: "Lampung",
        seller: "Studio Kreatif KBM",
        location: "Metro, Lampung",
        image: "assets/digital-produk.jpg"
      }
    ],
    web: [
      {
        id: "dig-web-katalog",
        title: "Landing Page Katalog UMKM + Tombol WA",
        desc: "Web responsif siap pakai, gratis setup domain/hosting awal.",
        price: 350000,
        category: "Jasa Kreatif",
        region: "Lampung",
        seller: "KBM Web Lab",
        location: "Bandar Lampung",
        image: "assets/digital-produk.jpg"
      },
      {
        id: "dig-web-bio",
        title: "Kartu Usaha Digital & Bio Link Bisnis",
        desc: "Satu tautan untuk semua katalog, lokasi Maps, dan WA.",
        price: 75000,
        category: "Jasa Kreatif",
        region: "OKUS",
        seller: "KBM Web Lab",
        location: "Banding Agung, OKUS",
        image: "assets/digital-produk.jpg"
      }
    ]
  };

  function makeCategorySvg(label, bgHex, accentHex) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgHex}"/>
          <stop offset="100%" stop-color="#0f4c3a"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#g)"/>
      <circle cx="520" cy="110" r="95" fill="${accentHex}" opacity="0.22"/>
      <circle cx="120" cy="390" r="120" fill="#ffffff" opacity="0.08"/>
      <rect x="64" y="150" width="512" height="180" rx="24" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <text x="320" y="228" text-anchor="middle" fill="#f7c96e" font-family="sans-serif" font-size="22" font-weight="700">KBM OKUS LAMPUNG</text>
      <text x="320" y="274" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="800">${label}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const DEFAULT_PRODUCTS = [
    {
      id: "prod-1",
      title: "Kopi Robusta Ranau Sangrai Medium 250g",
      category: "Kopi & Rempah",
      region: "OKUS",
      price: 45000,
      rating: 4.9,
      sold: 184,
      unit: "250g / kemasan",
      seller: "Kelompok Tani Kopi Ranau",
      location: "Banding Agung, OKU Selatan",
      image: "assets/kopi-ranau.jpg",
      featured: 1,
      desc: "Biji kopi robusta petik merah dari lereng Danau Ranau, di-roasting fresh dengan aroma cokelat karamel yang khas dan body tebal."
    },
    {
      id: "prod-2",
      title: "Madu Hutan Asli Suku Daya 500ml",
      category: "Kuliner UMKM",
      region: "OKUS",
      price: 115000,
      rating: 4.9,
      sold: 96,
      unit: "Botol kaca 500ml",
      seller: "Koperasi Hutan Lestari OKUS",
      location: "Muaradua Kisam, OKU Selatan",
      image: "assets/umkm-kriya.jpg",
      featured: 2,
      desc: "Madu multiflora murni hasil panen lestari hutan OKU Selatan tanpa campuran pemanis atau pengawet."
    },
    {
      id: "prod-3",
      title: "Pouch & Dompet Sulam Tapis Lampung",
      category: "Kriya & Tapis",
      region: "Lampung",
      price: 135000,
      rating: 4.8,
      sold: 72,
      unit: "1 pcs + box",
      seller: "Sanggar Tapis Sai Bumi",
      location: "Bandar Lampung",
      image: "assets/umkm-kriya.jpg",
      featured: 3,
      desc: "Kerajinan tangan sulam benang emas motif kapal tradisional Lampung yang dipadukan dengan kanvas premium."
    },
    {
      id: "prod-4",
      title: "Paket Template Promosi UMKM & Kasir Excel",
      category: "Produk Digital",
      region: "Lampung",
      price: 49000,
      rating: 4.9,
      sold: 215,
      unit: "Akses link instan",
      seller: "KBM Digital Hub",
      location: "Bandar Lampung",
      image: "assets/digital-produk.jpg",
      featured: 4,
      desc: "Kumpulan 35+ template promosi Canva siap edit plus file pencatatan stok & laba rugi UMKM otomatis."
    },
    {
      id: "prod-5",
      title: "Lada Hitam Bulat Lampung Grade A 250g",
      category: "Kopi & Rempah",
      region: "Lampung",
      price: 38000,
      rating: 4.8,
      sold: 141,
      unit: "250g vakum",
      seller: "Rempah Nusantara Liwa",
      location: "Liwa, Lampung Barat",
      image: "assets/kopi-ranau.jpg",
      featured: 5,
      desc: "Lada hitam pilihan khas Lampung yang wangi, pedas alami, dan dikeringkan higienis untuk bumbu maupun ekspor rumahan."
    },
    {
      id: "prod-6",
      title: "Keripik Pisang Kepok Cokelat Lumer Lampung",
      category: "Kuliner UMKM",
      region: "Lampung",
      price: 25000,
      rating: 4.9,
      sold: 310,
      unit: "Pouch 200g",
      seller: "Dapur Oleh-Oleh Pringsewu",
      location: "Pringsewu, Lampung",
      image: makeCategorySvg("Keripik Pisang Lampung", "#1d5e48", "#f4b942"),
      featured: 6,
      desc: "Irisan pisang kepok renyah berbalut cokelat premium tebal. Camilan favorit oleh-oleh khas Lampung."
    },
    {
      id: "prod-7",
      title: "Kemplang Panggang Ikan Belida Muaradua",
      category: "Kuliner UMKM",
      region: "OKUS",
      price: 32000,
      rating: 4.7,
      sold: 128,
      unit: "Isi 15 keping + sambal",
      seller: "UMKM Selabung Jaya",
      location: "Muaradua, OKU Selatan",
      image: makeCategorySvg("Kemplang Panggang OKUS", "#174b3a", "#e09f2d"),
      featured: 7,
      desc: "Kemplang panggang renyah beraroma ikan segar lengkap dengan sambal terasi pedas manis racikan rumahan."
    },
    {
      id: "prod-8",
      title: "Jasa Pembuatan Website Toko Online UMKM",
      category: "Jasa Kreatif",
      region: "OKUS",
      price: 350000,
      rating: 5.0,
      sold: 44,
      unit: "Selesai 2-3 hari",
      seller: "KBM Web & Digital",
      location: "Muaradua – Bandar Lampung",
      image: "assets/digital-produk.jpg",
      featured: 8,
      desc: "Pembuatan halaman katalog digital terintegrasi keranjang belanja dan tombol order WhatsApp untuk usaha lokal."
    },
    {
      id: "prod-9",
      title: "Bakul Anyaman Bambu Motif Tradisional",
      category: "Kriya & Tapis",
      region: "OKUS",
      price: 68000,
      rating: 4.8,
      sold: 53,
      unit: "Set isi 2 ukuran",
      seller: "Perajin Bambu Buay Pemaca",
      location: "Buay Pemaca, OKU Selatan",
      image: "assets/umkm-kriya.jpg",
      featured: 9,
      desc: "Anyaman bambu halus ramah lingkungan untuk wadah saji, hampers lebaran, atau dekorasi ruang tamu."
    },
    {
      id: "prod-10",
      title: "Gula Aren Semut Organik Pegunungan Ranau",
      category: "Kopi & Rempah",
      region: "OKUS",
      price: 29000,
      rating: 4.8,
      sold: 112,
      unit: "250g jar/pouch",
      seller: "Tani Aren Mekakau",
      location: "Mekakau Ilir, OKU Selatan",
      image: makeCategorySvg("Gula Aren Organik", "#255743", "#f4b942"),
      featured: 10,
      desc: "Gula semut aren murni mudah larut, cocok untuk campuran kopi susu kekinian maupun pemanis sehat keluarga."
    },
    {
      id: "prod-11",
      title: "Paket Foto & Video Reels Produk UMKM",
      category: "Jasa Kreatif",
      region: "Lampung",
      price: 185000,
      rating: 4.9,
      sold: 38,
      unit: "10 foto + 2 reels",
      seller: "Lensa KBM Lampung",
      location: "Metro & Bandar Lampung",
      image: "assets/hero-market.jpg",
      featured: 11,
      desc: "Sesi foto produk dengan properti tematik plus video pendek siap unggah untuk TikTok, Reels, dan marketplace."
    },
    {
      id: "prod-12",
      title: "Voucher Saldo PPOB Mitra KBM 100rb",
      category: "Produk Digital",
      region: "OKUS",
      price: 99000,
      rating: 4.9,
      sold: 167,
      unit: "Saldo agen aktif",
      seller: "KBM Digital Counter",
      location: "Muaradua, OKU Selatan",
      image: "assets/digital-produk.jpg",
      featured: 12,
      desc: "Top-up saldo loket PPOB untuk penjualan pulsa, paket data, token PLN, dan tagihan bulanan anggota KBM."
    }
  ];

  // State
  const state = {
    search: "",
    category: "all",
    region: "all",
    sort: "featured",
    activeService: "pulsa",
    customProducts: loadStorage(STORAGE_CUSTOM_PRODUCTS_KEY, []),
    cart: loadStorage(STORAGE_CART_KEY, [])
  };

  // Elements
  const els = {
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    categoryBar: document.getElementById("categoryBar"),
    sortSelect: document.getElementById("sortSelect"),
    productGrid: document.getElementById("productGrid"),
    resultsCount: document.getElementById("resultsCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyState: document.getElementById("emptyState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    statProducts: document.getElementById("statProducts"),
    digitalServiceOptions: document.getElementById("digitalServiceOptions"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    drawerSubtitle: document.getElementById("drawerSubtitle"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    checkoutForm: document.getElementById("checkoutForm"),
    detailModal: document.getElementById("detailModal"),
    detailContent: document.getElementById("detailContent"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    sellModal: document.getElementById("sellModal"),
    sellForm: document.getElementById("sellForm"),
    openSellModalBtn: document.getElementById("openSellModalBtn"),
    heroSellBtn: document.getElementById("heroSellBtn"),
    closeSellBtn: document.getElementById("closeSellBtn"),
    orderModal: document.getElementById("orderModal"),
    closeOrderBtn: document.getElementById("closeOrderBtn"),
    orderSummaryText: document.getElementById("orderSummaryText"),
    waOrderLink: document.getElementById("waOrderLink"),
    copyOrderBtn: document.getElementById("copyOrderBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getAllProducts() {
    return [...state.customProducts, ...DEFAULT_PRODUCTS];
  }

  function findProductById(id) {
    const fromCatalog = getAllProducts().find((p) => p.id === id);
    if (fromCatalog) return fromCatalog;
    for (const list of Object.values(DIGITAL_SERVICES)) {
      const match = list.find((p) => p.id === id);
      if (match) return match;
    }
    return null;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2600);
  }

  // Digital Services Render
  function renderDigitalServices() {
    const items = DIGITAL_SERVICES[state.activeService] || [];
    els.digitalServiceOptions.innerHTML = items
      .map(
        (item) => `
      <article class="digital-option-card">
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>
        <div class="digital-option-foot">
          <strong>${formatRupiah(item.price)}</strong>
          <button type="button" class="btn-add" data-add-digital="${escapeHtml(item.id)}">+ Tambah</button>
        </div>
      </article>
    `
      )
      .join("");
  }

  // Catalog Filter & Render
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = getAllProducts().filter((p) => {
      const matchCat = state.category === "all" || p.category === state.category;
      const matchRegion = state.region === "all" || p.region === state.region;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.seller.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return matchCat && matchRegion && matchSearch;
    });

    if (state.sort === "price-asc") {
      list = list.slice().sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = list.slice().sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      list = list.slice().sort((a, b) => b.rating - a.rating || b.sold - a.sold);
    } else {
      list = list.slice().sort((a, b) => (a.featured || 0) - (b.featured || 0));
    }

    return list;
  }

  function renderCatalog() {
    const all = getAllProducts();
    els.statProducts.textContent = `${all.length}+`;

    const filtered = getFilteredProducts();
    const hasActiveFilter =
      state.search.trim() !== "" || state.category !== "all" || state.region !== "all";

    els.resultsCount.textContent = `Menampilkan ${filtered.length} dari ${all.length} produk`;
    els.resetFiltersBtn.classList.toggle("hidden", !hasActiveFilter);

    if (filtered.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.productGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="region-badge">${escapeHtml(p.region === "OKUS" ? "OKU Selatan" : "Lampung")}</span>
          <span class="cat-badge">${escapeHtml(p.category)}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title" data-open-detail="${escapeHtml(p.id)}">${escapeHtml(p.title)}</h3>
          <div class="product-seller">${escapeHtml(p.seller)} • ${escapeHtml(p.location)}</div>
          <div class="product-meta">
            <span class="rating-star">★ ${Number(p.rating).toFixed(1)}</span>
            <span>•</span>
            <span>${p.sold} terjual</span>
          </div>
          <div class="product-footer">
            <div class="price-block">
              <strong>${formatRupiah(p.price)}</strong>
              <small>${escapeHtml(p.unit || "per item")}</small>
            </div>
            <div class="card-btns">
              <button type="button" class="btn-icon-soft" data-open-detail="${escapeHtml(p.id)}">Detail</button>
              <button type="button" class="btn-add" data-add-cart="${escapeHtml(p.id)}">+ Keranjang</button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  // Cart Operations
  function addToCart(productId, qty = 1) {
    const product = findProductById(productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        seller: product.seller,
        image: product.image,
        qty
      });
    }
    saveStorage(STORAGE_CART_KEY, state.cart);
    renderCart();
    showToast(`"${product.title}" ditambahkan ke keranjang`);
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== productId);
    }
    saveStorage(STORAGE_CART_KEY, state.cart);
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveStorage(STORAGE_CART_KEY, state.cart);
    renderCart();
  }

  function renderCart() {
    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    els.cartCountBadge.textContent = String(totalItems);
    els.drawerSubtitle.textContent = `${totalItems} item dipilih`;
    els.cartSubtotal.textContent = formatRupiah(subtotal);

    if (state.cart.length === 0) {
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p><strong>Keranjang masih kosong</strong></p>
          <p>Pilih produk UMKM atau layanan digital KBM OKUS LAMPUNG untuk mulai memesan.</p>
        </div>
      `;
      els.cartFooter.classList.add("hidden");
      return;
    }

    els.cartFooter.classList.remove("hidden");
    els.cartItemsContainer.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
        <div class="cart-item-info">
          <h4>${escapeHtml(item.title)}</h4>
          <div class="cart-item-price">${formatRupiah(item.price)} × ${item.qty} = ${formatRupiah(item.price * item.qty)}</div>
          <div class="qty-controls">
            <div class="qty-box">
              <button type="button" data-qty-dec="${escapeHtml(item.id)}" aria-label="Kurangi jumlah">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-inc="${escapeHtml(item.id)}" aria-label="Tambah jumlah">+</button>
            </div>
            <button type="button" class="btn-remove" data-remove-item="${escapeHtml(item.id)}">Hapus</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  // Drawers & Modals
  function openCart() {
    els.cartBackdrop.classList.remove("hidden");
    els.cartDrawer.classList.remove("hidden");
    els.cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    els.cartBackdrop.classList.add("hidden");
    els.cartDrawer.classList.add("hidden");
    els.cartDrawer.setAttribute("aria-hidden", "true");
  }

  function openDetailModal(productId) {
    const p = findProductById(productId);
    if (!p) return;

    els.detailContent.innerHTML = `
      <div>
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="detail-img" />
      </div>
      <div class="detail-info">
        <div class="detail-meta-tags">
          <span class="tag-soft">${escapeHtml(p.category)}</span>
          <span class="tag-soft">${escapeHtml(p.region === "OKUS" ? "OKU Selatan" : "Lampung")}</span>
        </div>
        <h3 id="detailTitle">${escapeHtml(p.title)}</h3>
        <div class="detail-price">${formatRupiah(p.price)}</div>
        <p class="detail-desc">${escapeHtml(p.desc)}</p>
        <div class="detail-seller-box">
          <div><strong>Mitra Penjual:</strong> ${escapeHtml(p.seller)}</div>
          <div><strong>Lokasi:</strong> ${escapeHtml(p.location)}</div>
          <div><strong>Satuan:</strong> ${escapeHtml(p.unit || "Per item")} • Rating ★ ${Number(p.rating).toFixed(1)} (${p.sold} terjual)</div>
        </div>
        <div class="detail-actions">
          <button type="button" class="btn btn-primary" id="detailAddBtn">+ Tambah ke Keranjang</button>
          <button type="button" class="btn btn-secondary" id="detailBuyNowBtn">Beli Sekarang</button>
        </div>
      </div>
    `;

    document.getElementById("detailAddBtn").addEventListener("click", () => {
      addToCart(p.id, 1);
      closeModal(els.detailModal);
    });

    document.getElementById("detailBuyNowBtn").addEventListener("click", () => {
      addToCart(p.id, 1);
      closeModal(els.detailModal);
      openCart();
    });

    els.detailModal.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function resetAllFilters() {
    state.search = "";
    state.category = "all";
    state.region = "all";
    state.sort = "featured";
    els.searchInput.value = "";
    els.sortSelect.value = "featured";

    document.querySelectorAll(".cat-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    document.querySelectorAll(".pill-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.region === "all");
    });
    renderCatalog();
  }

  // Event Listeners
  function bindEvents() {
    els.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.search = els.searchInput.value;
      renderCatalog();
    });

    els.searchInput.addEventListener("input", () => {
      state.search = els.searchInput.value;
      renderCatalog();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      renderCatalog();
    });

    els.categoryBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-chip");
      if (!btn) return;
      state.category = btn.dataset.category;
      document.querySelectorAll(".cat-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog();
    });

    document.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.region = btn.dataset.region;
        document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCatalog();
      });
    });

    document.querySelectorAll(".d-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeService = tab.dataset.service;
        document.querySelectorAll(".d-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderDigitalServices();
      });
    });

    els.digitalServiceOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-digital]");
      if (!btn) return;
      addToCart(btn.dataset.addDigital, 1);
    });

    els.productGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        addToCart(addBtn.dataset.addCart, 1);
        return;
      }
      const detailTrigger = e.target.closest("[data-open-detail]");
      if (detailTrigger) {
        openDetailModal(detailTrigger.dataset.openDetail);
      }
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

    document.querySelectorAll("[data-quick-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        const cat = link.dataset.quickCat;
        state.category = cat;
        document.querySelectorAll(".cat-chip").forEach((b) => {
          b.classList.toggle("active", b.dataset.category === cat);
        });
        renderCatalog();
      });
    });

    // Cart Drawer
    els.openCartBtn.addEventListener("click", openCart);
    els.closeCartBtn.addEventListener("click", closeCart);
    els.cartBackdrop.addEventListener("click", closeCart);

    els.cartItemsContainer.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-qty-inc]");
      if (inc) return updateCartQty(inc.dataset.qtyInc, 1);
      const dec = e.target.closest("[data-qty-dec]");
      if (dec) return updateCartQty(dec.dataset.qtyDec, -1);
      const rem = e.target.closest("[data-remove-item]");
      if (rem) return removeFromCart(rem.dataset.removeItem);
    });

    // Checkout
    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.cart.length === 0) return;

      const name = document.getElementById("buyerName").value.trim();
      const phone = document.getElementById("buyerPhone").value.trim();
      const address = document.getElementById("buyerAddress").value.trim();
      const payment = document.getElementById("paymentMethod").value;

      const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const lines = state.cart.map(
        (i, idx) => `${idx + 1}. ${i.title} (${i.qty}x) — ${formatRupiah(i.price * i.qty)}`
      );

      const message = [
        "*PESANAN BARU — DIGITAL MARKET KBM OKUS LAMPUNG*",
        "",
        "*Daftar Produk:*",
        ...lines,
        "",
        `*Total Estimasi:* ${formatRupiah(subtotal)}`,
        `*Metode Bayar:* ${payment}`,
        "",
        "*Data Pemesan:*",
        `Nama: ${name}`,
        `No. WA: ${phone}`,
        `Alamat/Wilayah: ${address}`
      ].join("\n");

      els.orderSummaryText.textContent = message;
      els.waOrderLink.href = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(message)}`;

      state.cart = [];
      saveStorage(STORAGE_CART_KEY, state.cart);
      renderCart();
      closeCart();
      els.checkoutForm.reset();
      els.orderModal.classList.remove("hidden");
    });

    els.copyOrderBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(els.orderSummaryText.textContent);
        showToast("Ringkasan pesanan berhasil disalin");
      } catch {
        showToast("Silakan salin manual dari kotak ringkasan");
      }
    });

    // Detail, Sell, and Order Modals
    els.closeDetailBtn.addEventListener("click", () => closeModal(els.detailModal));
    els.detailModal.addEventListener("click", (e) => {
      if (e.target === els.detailModal) closeModal(els.detailModal);
    });

    const openSell = () => els.sellModal.classList.remove("hidden");
    els.openSellModalBtn.addEventListener("click", openSell);
    els.heroSellBtn.addEventListener("click", openSell);
    els.closeSellBtn.addEventListener("click", () => closeModal(els.sellModal));
    els.sellModal.addEventListener("click", (e) => {
      if (e.target === els.sellModal) closeModal(els.sellModal);
    });

    els.closeOrderBtn.addEventListener("click", () => closeModal(els.orderModal));
    els.orderModal.addEventListener("click", (e) => {
      if (e.target === els.orderModal) closeModal(els.orderModal);
    });

    els.sellForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("newProdName").value.trim();
      const category = document.getElementById("newProdCat").value;
      const region = document.getElementById("newProdRegion").value;
      const price = Number(document.getElementById("newProdPrice").value);
      const seller = document.getElementById("newProdSeller").value.trim();
      const location = document.getElementById("newProdLocation").value.trim();
      const desc = document.getElementById("newProdDesc").value.trim();

      if (!title || !price || !seller || !location) return;

      const newProduct = {
        id: "custom-" + Date.now(),
        title,
        category,
        region,
        price,
        rating: 5.0,
        sold: 1,
        unit: "Mitra Baru",
        seller,
        location,
        image: makeCategorySvg(title.slice(0, 22), "#0f4c3a", "#f4b942"),
        featured: 0,
        desc
      };

      state.customProducts.unshift(newProduct);
      saveStorage(STORAGE_CUSTOM_PRODUCTS_KEY, state.customProducts);

      els.sellForm.reset();
      closeModal(els.sellModal);
      resetAllFilters();
      showToast(`"${title}" berhasil diterbitkan ke katalog!`);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeCart();
      closeModal(els.detailModal);
      closeModal(els.sellModal);
      closeModal(els.orderModal);
    });
  }

  // Init
  renderDigitalServices();
  renderCatalog();
  renderCart();
  bindEvents();
})();
