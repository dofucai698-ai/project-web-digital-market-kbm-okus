/**
 * KOL STORE — Official Visitor Storefront Controller
 * Version: 3.0.0
 * 
 * Manages public catalog rendering, search, category filtering,
 * WhatsApp direct ordering, cart management, share links,
 * and public UMKM partnership applications.
 */

(() => {
  "use strict";

  const STORAGE_CART_KEY = "kol_store_cart_v3";
  const ADMIN_WA_NUMBER = "6281270008899";

  // App State
  const state = {
    cart: loadCart(),
    category: "all",
    search: "",
    sort: "featured",
    modalDetailQty: 1,
    activeDetailProductId: null
  };

  // DOM Elements
  const els = {
    adminActiveBar: document.getElementById("adminActiveBar"),
    productsGrid: document.getElementById("productsGrid"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchForm: document.getElementById("searchForm"),
    mobileSearchInput: document.getElementById("mobileSearchInput"),
    mobileSearchForm: document.getElementById("mobileSearchForm"),
    sortSelect: document.getElementById("sortSelect"),
    catTabs: document.getElementById("catTabs"),
    filterStatusBar: document.getElementById("filterStatusBar"),
    filterStatusText: document.getElementById("filterStatusText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    heroCoffeeCount: document.getElementById("heroCoffeeCount"),
    filterCoffeeBtn: document.getElementById("filterCoffeeBtn"),
    sellersGrid: document.getElementById("sellersGrid"),
    toast: document.getElementById("toast"),

    // Cart Elements
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartCount: document.getElementById("cartCount"),
    cartItemsList: document.getElementById("cartItemsList"),
    cartSubtotalVal: document.getElementById("cartSubtotalVal"),
    cartDrawerItemsCount: document.getElementById("cartDrawerItemsCount"),
    checkoutCartBtn: document.getElementById("checkoutCartBtn"),

    // Mobile Menu
    menuToggleBtn: document.getElementById("menuToggleBtn"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobileOpenUmkmBtn: document.getElementById("mobileOpenUmkmBtn"),

    // UMKM Registration Modal
    openUmkmModalBtn: document.getElementById("openUmkmModalBtn"),
    bottomUmkmBtn: document.getElementById("bottomUmkmBtn"),
    umkmModal: document.getElementById("umkmModal"),
    closeUmkmModalBtn: document.getElementById("closeUmkmModalBtn"),
    umkmRegisterForm: document.getElementById("umkmRegisterForm"),
    umkmFormAlert: document.getElementById("umkmFormAlert"),

    // Product Detail Modal
    productModal: document.getElementById("productModal"),
    closeProductModalBtn: document.getElementById("closeProductModalBtn"),
    modalDetailImage: document.getElementById("modalDetailImage"),
    modalDetailCategory: document.getElementById("modalDetailCategory"),
    modalDetailTitle: document.getElementById("modalDetailTitle"),
    modalDetailPrice: document.getElementById("modalDetailPrice"),
    modalDetailStock: document.getElementById("modalDetailStock"),
    modalDetailDesc: document.getElementById("modalDetailDesc"),
    modalDetailSellerName: document.getElementById("modalDetailSellerName"),
    modalDetailSellerLoc: document.getElementById("modalDetailSellerLoc"),
    modalDetailSellerBio: document.getElementById("modalDetailSellerBio"),
    modalQtyMinus: document.getElementById("modalQtyMinus"),
    modalQtyPlus: document.getElementById("modalQtyPlus"),
    modalQtyVal: document.getElementById("modalQtyVal"),
    modalSubtotalLive: document.getElementById("modalSubtotalLive"),
    modalOrderWaBtn: document.getElementById("modalOrderWaBtn"),
    modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
    modalShareBtn: document.getElementById("modalShareBtn"),

    // Seller Modal
    sellerModal: document.getElementById("sellerModal"),
    closeSellerModalBtn: document.getElementById("closeSellerModalBtn"),
    sellerModalTitle: document.getElementById("sellerModalTitle"),
    modalSellerAvatar: document.getElementById("modalSellerAvatar"),
    modalSellerLocation: document.getElementById("modalSellerLocation"),
    modalSellerBio: document.getElementById("modalSellerBio"),
    modalSellerOwner: document.getElementById("modalSellerOwner"),
    modalSellerSpecialty: document.getElementById("modalSellerSpecialty"),
    modalSellerRating: document.getElementById("modalSellerRating"),
    modalSellerWaLink: document.getElementById("modalSellerWaLink"),

    // About Modal
    openAboutModalBtn: document.getElementById("openAboutModalBtn"),
    aboutModal: document.getElementById("aboutModal"),
    closeAboutModalBtn: document.getElementById("closeAboutModalBtn"),

    // Order Confirmation Modal
    orderModal: document.getElementById("orderModal"),
    closeOrderBtn: document.getElementById("closeOrderBtn"),
    orderSummaryText: document.getElementById("orderSummaryText"),
    waOrderLink: document.getElementById("waOrderLink"),
    copyOrderBtn: document.getElementById("copyOrderBtn")
  };

  // ==========================================
  // Storage Helpers
  // ==========================================
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  // Toast Notification
  function showToast(message, duration = 3000) {
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    setTimeout(() => {
      els.toast.classList.add("hidden");
    }, duration);
  }

  // Helper: Format Rupiah
  function formatRupiah(num) {
    return window.KOL_DB ? window.KOL_DB.utils.formatRupiah(num) : "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  // Helper: Escape HTML
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==========================================
  // Catalog Rendering (Public Visitor View)
  // ==========================================
  function getAllPublicProducts() {
    if (!window.KOL_DB) return [];
    // Only ACTIVE products are returned to public visitors
    return window.KOL_DB.products.getAll();
  }

  function renderCatalog() {
    const all = getAllPublicProducts();

    // Update Category Counters
    updateCategoryCounts(all);

    // Apply Filter & Search
    let filtered = all.filter((p) => {
      const matchCat = state.category === "all" || p.category === state.category;
      const matchSearch = !state.search ||
        p.name.toLowerCase().includes(state.search) ||
        p.category.toLowerCase().includes(state.search) ||
        p.seller.toLowerCase().includes(state.search) ||
        p.description.toLowerCase().includes(state.search);

      return matchCat && matchSearch;
    });

    // Apply Sorting
    filtered.sort((a, b) => {
      if (state.sort === "price-asc") return a.price - b.price;
      if (state.sort === "price-desc") return b.price - a.price;
      if (state.sort === "name-asc") return a.name.localeCompare(b.name, "id");
      if (state.sort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      // Default: featured first
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });

    // Render Filter Status Bar
    if (state.search || state.category !== "all") {
      let label = `Menampilkan ${filtered.length} produk`;
      if (state.category !== "all") label += ` dalam kategori "${state.category}"`;
      if (state.search) label += ` dengan kata kunci "${state.search}"`;
      els.filterStatusText.textContent = label;
      els.filterStatusBar.classList.remove("hidden");
    } else {
      els.filterStatusBar.classList.add("hidden");
    }

    // Render Grid
    if (filtered.length === 0) {
      els.productsGrid.innerHTML = `
        <div class="empty-state-card col-span-full">
          <div class="empty-icon">🔍</div>
          <h3>Produk Tidak Ditemukan</h3>
          <p>Tidak ada produk yang cocok dengan pencarian atau filter yang Anda pilih.</p>
          <button type="button" class="btn btn-secondary mt-3" onclick="resetAllFilters()">
            Tampilkan Semua Produk
          </button>
        </div>
      `;
      return;
    }

    // Visitor Cards: strictly NO edit and NO delete buttons!
    els.productsGrid.innerHTML = filtered.map((p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="card-image-wrap">
          <img
            src="${escapeHtml(p.imageUrl)}"
            alt="${escapeHtml(p.name)}"
            class="product-thumb"
            loading="lazy"
            onerror="this.src='assets/hero-market.jpg'"
          />
          <span class="badge-cat-overlay">${escapeHtml(p.category)}</span>
          ${p.isFeatured ? '<span class="badge-featured-overlay">★ Unggulan</span>' : ""}
        </div>

        <div class="card-body">
          <div class="card-seller-row" onclick="openSellerProfile('${escapeHtml(p.seller)}')">
            <span class="seller-store-icon">🏪</span>
            <span class="seller-name-link">${escapeHtml(p.seller)}</span>
            <span class="seller-loc-pill">📍 ${escapeHtml(p.sellerLocation || "OKUS")}</span>
          </div>

          <h3 class="card-title">
            <a href="javascript:void(0)" onclick="openProductDetail('${p.id}')">${escapeHtml(p.name)}</a>
          </h3>

          <p class="card-desc">${escapeHtml(p.description)}</p>

          <div class="card-price-row">
            <strong class="product-price">${formatRupiah(p.price)}</strong>
            <span class="stock-info ${p.stock <= 5 ? 'text-amber' : ''}">
              ${p.stock > 0 ? `Stok: ${p.stock}` : '<span class="text-danger">Habis</span>'}
            </span>
          </div>

          <div class="card-actions-grid">
            <button
              type="button"
              class="btn btn-primary btn-sm btn-order-wa"
              onclick="quickOrderWa('${p.id}')"
              title="Pesan langsung melalui WhatsApp"
            >
              <span aria-hidden="true">💬</span>
              <span>Pesan WA</span>
            </button>
            <button
              type="button"
              class="btn btn-outline-gold btn-sm"
              onclick="openProductDetail('${p.id}')"
              title="Lihat rincian lengkap produk"
            >
              <span>Detail</span>
            </button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function updateCategoryCounts(all) {
    const countAllEl = document.getElementById("countAll");
    const countKopiEl = document.getElementById("countKopi");
    const countMakananEl = document.getElementById("countMakanan");
    const countJajananEl = document.getElementById("countJajanan");
    const countRempahEl = document.getElementById("countRempah");
    const countKriyaEl = document.getElementById("countKriya");

    if (countAllEl) countAllEl.textContent = all.length;
    if (countKopiEl) countKopiEl.textContent = all.filter((p) => p.category === "Kopi Robusta OKU Selatan").length;
    if (countMakananEl) countMakananEl.textContent = all.filter((p) => p.category === "Makanan Khas OKUS").length;
    if (countJajananEl) countJajananEl.textContent = all.filter((p) => p.category === "Jajanan & Camilan").length;
    if (countRempahEl) countRempahEl.textContent = all.filter((p) => p.category === "Rempah & Hasil Alam").length;
    if (countKriyaEl) countKriyaEl.textContent = all.filter((p) => p.category === "Kriya & Souvenir").length;

    if (els.heroCoffeeCount) {
      const cCount = all.filter((p) => p.category === "Kopi Robusta OKU Selatan").length;
      els.heroCoffeeCount.textContent = `${cCount} Produk Kopi Robusta`;
    }
  }

  // ==========================================
  // Product Detail Modal
  // ==========================================
  window.openProductDetail = function(id) {
    const product = window.KOL_DB.products.getById(id);
    if (!product) return;

    state.activeDetailProductId = id;
    state.modalDetailQty = 1;

    els.modalDetailImage.src = product.imageUrl;
    els.modalDetailCategory.textContent = product.category;
    els.modalDetailTitle.textContent = product.name;
    els.modalDetailPrice.textContent = formatRupiah(product.price);
    els.modalDetailStock.textContent = product.stock > 0 ? `Tersedia (${product.stock} unit)` : "Stok Habis";
    els.modalDetailDesc.textContent = product.description;

    // Seller Info
    const seller = window.KOL_DB.sellers.getByName(product.seller);
    els.modalDetailSellerName.textContent = product.seller;
    els.modalDetailSellerLoc.textContent = `📍 ${product.sellerLocation || "OKU Selatan"}`;
    els.modalDetailSellerBio.textContent = seller ? seller.bio : "Pelaku UMKM terdaftar di KOL STORE Kabupaten OKU Selatan.";

    updateModalCalc(product);
    els.productModal.classList.remove("hidden");
  };

  function updateModalCalc(product) {
    if (!product) {
      product = window.KOL_DB.products.getById(state.activeDetailProductId);
    }
    if (!product) return;

    els.modalQtyVal.textContent = state.modalDetailQty;
    const subtotal = product.price * state.modalDetailQty;
    els.modalSubtotalLive.textContent = formatRupiah(subtotal);
  }

  els.modalQtyMinus.addEventListener("click", () => {
    if (state.modalDetailQty > 1) {
      state.modalDetailQty--;
      updateModalCalc();
    }
  });

  els.modalQtyPlus.addEventListener("click", () => {
    state.modalDetailQty++;
    updateModalCalc();
  });

  // Order via WA from modal
  els.modalOrderWaBtn.addEventListener("click", () => {
    const product = window.KOL_DB.products.getById(state.activeDetailProductId);
    if (!product) return;

    const phone = product.sellerPhone || ADMIN_WA_NUMBER;
    const subtotal = product.price * state.modalDetailQty;
    const msg = `Halo ${product.seller}, saya ingin memesan melalui *KOL STORE*:\n\n` +
      `📦 *Produk:* ${product.name}\n` +
      `🔢 *Jumlah:* ${state.modalDetailQty} unit\n` +
      `💰 *Harga Satuan:* ${formatRupiah(product.price)}\n` +
      `💵 *Estimasi Total:* ${formatRupiah(subtotal)}\n\n` +
      `Mohon informasi ketersediaan stok dan biaya ongkos kirim ke alamat saya. Terima kasih!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Add to cart from modal
  els.modalAddToCartBtn.addEventListener("click", () => {
    addToCart(state.activeDetailProductId, state.modalDetailQty);
    els.productModal.classList.add("hidden");
  });

  // Share link
  els.modalShareBtn.addEventListener("click", () => {
    const url = window.location.origin + window.location.pathname + `?prod=${state.activeDetailProductId}`;
    navigator.clipboard.writeText(url).then(() => {
      showToast("Link produk berhasil disalin ke clipboard!");
    }).catch(() => {
      showToast("Tautan: " + url);
    });
  });

  els.closeProductModalBtn.addEventListener("click", () => {
    els.productModal.classList.add("hidden");
  });

  // Quick Order WA directly from Product Card
  window.quickOrderWa = function(id) {
    const product = window.KOL_DB.products.getById(id);
    if (!product) return;

    const phone = product.sellerPhone || ADMIN_WA_NUMBER;
    const msg = `Halo ${product.seller}, saya tertarik membeli produk di *KOL STORE*:\n\n` +
      `📦 *Produk:* ${product.name}\n` +
      `💰 *Harga:* ${formatRupiah(product.price)}\n` +
      `📍 *Asal:* ${product.sellerLocation || "OKU Selatan"}\n\n` +
      `Apakah produk ini masih tersedia untuk pengiriman? Terima kasih!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Seller Profile Modal
  window.openSellerProfile = function(sellerName) {
    const seller = window.KOL_DB.sellers.getByName(sellerName);
    const prods = getAllPublicProducts().filter((p) => p.seller.toLowerCase() === (sellerName || "").toLowerCase());

    els.sellerModalTitle.textContent = sellerName;
    els.modalSellerAvatar.textContent = seller ? (seller.avatar || "🏪") : "🏪";
    els.modalSellerLocation.textContent = `📍 ${seller ? seller.location : "OKU Selatan"}`;
    els.modalSellerBio.textContent = seller ? seller.bio : `Pelaku UMKM terdaftar di KOL STORE dengan ${prods.length} produk katalog.`;
    els.modalSellerOwner.textContent = seller ? seller.owner : "-";
    els.modalSellerSpecialty.textContent = seller ? seller.specialty : "-";
    els.modalSellerRating.textContent = `★ ${seller ? seller.rating.toFixed(1) : "4.9"}`;

    const phone = seller ? seller.phone : ADMIN_WA_NUMBER;
    els.modalSellerWaLink.href = `https://wa.me/${phone}?text=Halo%20${encodeURIComponent(sellerName)},%20saya%20melihat%20produk%20Anda%20di%20KOL%20STORE`;

    els.sellerModal.classList.remove("hidden");
  };

  els.closeSellerModalBtn.addEventListener("click", () => {
    els.sellerModal.classList.add("hidden");
  });

  // ==========================================
  // Shopping Cart Management
  // ==========================================
  function updateCartBadges() {
    const totalCount = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    els.cartCount.textContent = totalCount;
    els.cartCount.classList.toggle("hidden", totalCount === 0);
    if (els.cartDrawerItemsCount) els.cartDrawerItemsCount.textContent = totalCount;
  }

  function addToCart(productId, qty = 1) {
    const product = window.KOL_DB.products.getById(productId);
    if (!product) return;

    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        seller: product.seller,
        sellerPhone: product.sellerPhone,
        qty: qty
      });
    }

    saveCart(state.cart);
    updateCartBadges();
    renderCart();
    showToast(`"${product.name}" berhasil ditambahkan ke keranjang!`);
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveCart(state.cart);
    updateCartBadges();
    renderCart();
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId);
    } else {
      saveCart(state.cart);
      updateCartBadges();
      renderCart();
    }
  }

  window.removeCartItem = removeFromCart;
  window.changeCartQty = updateCartQty;

  function renderCart() {
    if (state.cart.length === 0) {
      els.cartItemsList.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🛒</div>
          <h4>Keranjang Anda Masih Kosong</h4>
          <p>Jelajahi produk khas OKU Selatan dan tambahkan ke keranjang belanja Anda.</p>
          <a href="#katalog" class="btn btn-gold btn-sm mt-3" onclick="toggleCart(false)">
            Mulai Belanja Sekarang
          </a>
        </div>
      `;
      els.cartSubtotalVal.textContent = "Rp 0";
      els.checkoutCartBtn.disabled = true;
      return;
    }

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
    els.cartSubtotalVal.textContent = formatRupiah(subtotal);
    els.checkoutCartBtn.disabled = false;

    els.cartItemsList.innerHTML = state.cart.map((item) => `
      <div class="cart-item-card">
        <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" class="cart-item-thumb" onerror="this.src='assets/hero-market.jpg'" />
        <div class="cart-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <small class="text-muted d-block">${escapeHtml(item.seller)}</small>
          <span class="cart-item-price">${formatRupiah(item.price)}</span>
          <div class="cart-qty-row">
            <button type="button" class="btn-qty-sm" onclick="changeCartQty('${item.id}', -1)">-</button>
            <span class="cart-qty-num">${item.qty}</span>
            <button type="button" class="btn-qty-sm" onclick="changeCartQty('${item.id}', 1)">+</button>
            <button type="button" class="btn-remove-item" onclick="removeCartItem('${item.id}')">Hapus</button>
          </div>
        </div>
      </div>
    `).join("");
  }

  function toggleCart(show) {
    els.cartDrawer.classList.toggle("open", show);
    els.cartBackdrop.classList.toggle("hidden", !show);
  }

  els.openCartBtn.addEventListener("click", () => {
    renderCart();
    toggleCart(true);
  });
  els.closeCartBtn.addEventListener("click", () => toggleCart(false));
  els.cartBackdrop.addEventListener("click", () => toggleCart(false));

  // Cart Checkout via WhatsApp
  els.checkoutCartBtn.addEventListener("click", () => {
    if (state.cart.length === 0) return;

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
    const totalQty = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);

    const itemsSummary = state.cart.map((item, idx) => {
      return `${idx + 1}. *${item.name}*\n   - Jumlah: ${item.qty} unit\n   - Toko/UMKM: ${item.seller}\n   - Subtotal: ${formatRupiah(item.price * item.qty)}`;
    }).join("\n\n");

    const message = `Halo Admin *KOL STORE*, saya ingin memesan barang belanjaan berikut:\n\n` +
      `📋 *Rincian Pesanan:* (${totalQty} barang)\n${itemsSummary}\n\n` +
      `💰 *Total Estimasi Belanja:* ${formatRupiah(subtotal)}\n\n` +
      `Mohon bantuan verifikasi ketersediaan dan koordinasi pengiriman. Terima kasih!`;

    // Show Confirmation Modal
    els.orderSummaryText.textContent = message;
    els.waOrderLink.href = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    els.orderModal.classList.remove("hidden");

    // Clear cart after checkout
    state.cart = [];
    saveCart(state.cart);
    updateCartBadges();
    renderCart();
    toggleCart(false);
  });

  els.closeOrderBtn.addEventListener("click", () => els.orderModal.classList.add("hidden"));
  els.copyOrderBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(els.orderSummaryText.textContent).then(() => {
      showToast("Rincian pesanan berhasil disalin ke clipboard!");
    });
  });

  // ==========================================
  // UMKM Public Registration Proposal Modal
  // ==========================================
  function openUmkmModal() {
    els.umkmFormAlert.classList.add("hidden");
    els.umkmRegisterForm.reset();
    els.umkmModal.classList.remove("hidden");
  }

  els.openUmkmModalBtn.addEventListener("click", openUmkmModal);
  if (els.bottomUmkmBtn) els.bottomUmkmBtn.addEventListener("click", openUmkmModal);
  if (els.mobileOpenUmkmBtn) {
    els.mobileOpenUmkmBtn.addEventListener("click", () => {
      els.mobileDrawer.classList.add("hidden");
      openUmkmModal();
    });
  }
  els.closeUmkmModalBtn.addEventListener("click", () => els.umkmModal.classList.add("hidden"));

  els.umkmRegisterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const bizName = document.getElementById("umkmBizName").value.trim();
    const ownerName = document.getElementById("umkmOwnerName").value.trim();
    const whatsapp = document.getElementById("umkmPhone").value.trim();
    const category = document.getElementById("umkmCategory").value;
    const region = document.getElementById("umkmRegion").value;
    const desc = document.getElementById("umkmDesc").value.trim();

    if (!bizName || !ownerName || !whatsapp || !desc) {
      els.umkmFormAlert.textContent = "Harap isi semua kolom formulir dengan lengkap.";
      els.umkmFormAlert.className = "form-alert alert-error";
      els.umkmFormAlert.classList.remove("hidden");
      return;
    }

    try {
      window.KOL_DB.umkm.submitRegistration({
        businessName: bizName,
        ownerName: ownerName,
        whatsapp: whatsapp,
        category: category,
        location: region,
        description: desc
      });

      els.umkmModal.classList.add("hidden");
      showToast("Pengajuan UMKM berhasil dikirimkan! Tim Admin KOL STORE akan meninjau dan menghubungi Anda.");
    } catch (err) {
      els.umkmFormAlert.textContent = "Gagal mengirim formulir: " + err.message;
      els.umkmFormAlert.className = "form-alert alert-error";
      els.umkmFormAlert.classList.remove("hidden");
    }
  });

  // ==========================================
  // Dedicated Kopi Robusta Button
  // ==========================================
  if (els.filterCoffeeBtn) {
    els.filterCoffeeBtn.addEventListener("click", () => {
      state.category = "Kopi Robusta OKU Selatan";
      state.search = "";
      els.searchInput.value = "";

      // Update cat tabs UI
      document.querySelectorAll(".cat-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.getAttribute("data-category") === "Kopi Robusta OKU Selatan");
      });

      renderCatalog();

      // Smooth scroll to catalog
      const catalogEl = document.getElementById("katalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // ==========================================
  // Render Verified Sellers List
  // ==========================================
  function renderSellers() {
    if (!window.KOL_DB) return;
    const sellers = window.KOL_DB.sellers.getAll();
    const all = getAllPublicProducts();

    els.sellersGrid.innerHTML = sellers.map((s) => {
      const prods = all.filter((p) => p.seller.toLowerCase() === s.name.toLowerCase());
      return `
        <div class="seller-card">
          <div class="seller-avatar">${s.avatar || "🏪"}</div>
          <div class="seller-header-text">
            <h3>${escapeHtml(s.name)}</h3>
            <span class="seller-specialty">${escapeHtml(s.specialty || "-")}</span>
          </div>
          <p class="seller-bio">${escapeHtml(s.bio || "")}</p>
          <div class="seller-meta">
            <span>📍 ${escapeHtml(s.location || s.region)}</span>
            <span class="badge-count">${prods.length} Produk</span>
          </div>
          <div class="seller-actions-row">
            <button type="button" class="btn btn-secondary btn-sm" onclick="filterBySeller('${escapeHtml(s.name)}')">
              Lihat Produk Toko
            </button>
            <a href="https://wa.me/${s.phone}?text=Halo%20${encodeURIComponent(s.name)},%20saya%20melihat%20toko%20Anda%20di%20KOL%20STORE" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white btn-sm">
              💬 WhatsApp
            </a>
          </div>
        </div>
      `;
    }).join("");
  }

  window.filterBySeller = function(sellerName) {
    state.category = "all";
    state.search = sellerName.toLowerCase();
    els.searchInput.value = sellerName;
    document.querySelectorAll(".cat-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-category") === "all");
    });
    renderCatalog();
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  };

  // Reset Filters
  window.resetAllFilters = function() {
    state.category = "all";
    state.search = "";
    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    document.querySelectorAll(".cat-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-category") === "all");
    });
    renderCatalog();
  };
  if (els.resetFiltersBtn) els.resetFiltersBtn.addEventListener("click", window.resetAllFilters);

  // Category Tab Click Delegate
  if (els.catTabs) {
    els.catTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-tab");
      if (!btn) return;

      document.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      state.category = btn.getAttribute("data-category");
      renderCatalog();
    });
  }

  // Quick category links in footer & cards
  document.querySelectorAll("[data-cat-filter], [data-quick-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const target = el.getAttribute("data-cat-filter") || el.getAttribute("data-quick-cat");
      if (!target) return;
      state.category = target;
      state.search = "";
      els.searchInput.value = "";
      document.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-category") === target);
      });
      renderCatalog();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search input listeners
  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.toLowerCase().trim();
    els.clearSearchBtn.classList.toggle("hidden", !state.search);
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    renderCatalog();
  });

  els.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderCatalog();
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });

  if (els.mobileSearchForm) {
    els.mobileSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.search = els.mobileSearchInput.value.toLowerCase().trim();
      els.mobileDrawer.classList.add("hidden");
      renderCatalog();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });
  }

  // Sort dropdown
  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Mobile drawer toggle
  els.menuToggleBtn.addEventListener("click", () => {
    els.mobileDrawer.classList.toggle("hidden");
  });

  // About Modal
  if (els.openAboutModalBtn) {
    els.openAboutModalBtn.addEventListener("click", () => els.aboutModal.classList.remove("hidden"));
  }
  if (els.closeAboutModalBtn) {
    els.closeAboutModalBtn.addEventListener("click", () => els.aboutModal.classList.add("hidden"));
  }

  // Close modals on backdrop click
  [els.productModal, els.sellerModal, els.aboutModal, els.umkmModal, els.orderModal].forEach((m) => {
    if (m) {
      m.addEventListener("click", (e) => {
        if (e.target === m) m.classList.add("hidden");
      });
    }
  });

  // Check if Admin is logged in on this browser (discreet indicator)
  function checkAdminSessionBar() {
    if (window.KOL_DB && window.KOL_DB.auth.isAdminAuthenticated()) {
      if (els.adminActiveBar) els.adminActiveBar.classList.remove("hidden");
    }
  }

  // Initialize
  function init() {
    updateCartBadges();
    checkAdminSessionBar();
    renderCatalog();
    renderSellers();

    // Check URL parameters for direct product deep-link (?prod=xxx)
    const urlParams = new URLSearchParams(window.location.search);
    const prodParam = urlParams.get("prod");
    if (prodParam) {
      setTimeout(() => openProductDetail(prodParam), 300);
    }

    console.log("KOL STORE Visitor Storefront initialized successfully.");
  }

  init();
})();
