/**
 * KOL STORE — Admin Dashboard JavaScript Controller
 * Version: 3.0.0
 * 
 * Manages Admin Views, Products CRUD, Real-time Validation,
 * Deletion Confirmation Dialogs, Category & UMKM Management.
 */

(() => {
  "use strict";

  // State Management
  let currentSession = null;
  let allProducts = [];
  let allCategories = [];
  let allSellers = [];
  let currentEditingId = null;

  // DOM Elements
  const els = {
    sidebar: document.getElementById("adminSidebar"),
    openSidebarBtn: document.getElementById("openSidebarBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    sidebarAdminName: document.getElementById("sidebarAdminName"),
    sidebarAdminEmail: document.getElementById("sidebarAdminEmail"),
    sidebarProdCount: document.getElementById("sidebarProdCount"),
    sidebarRegCount: document.getElementById("sidebarRegCount"),
    pageTitle: document.getElementById("pageTitle"),
    toast: document.getElementById("adminToast"),

    // Views
    views: {
      dashboard: document.getElementById("view-dashboard"),
      "manage-products": document.getElementById("view-manage-products"),
      "add-product": document.getElementById("view-add-product"),
      categories: document.getElementById("view-categories"),
      sellers: document.getElementById("view-sellers"),
      registrations: document.getElementById("view-registrations"),
      "supabase-settings": document.getElementById("view-supabase-settings")
    },

    // Dashboard Metrics
    statTotalProducts: document.getElementById("statTotalProducts"),
    statActiveProducts: document.getElementById("statActiveProducts"),
    statFeaturedProducts: document.getElementById("statFeaturedProducts"),
    statTotalCategories: document.getElementById("statTotalCategories"),
    statTotalSellers: document.getElementById("statTotalSellers"),
    statPendingRegistrations: document.getElementById("statPendingRegistrations"),
    recentProductsTableBody: document.getElementById("recentProductsTableBody"),
    umkmSummaryList: document.getElementById("umkmSummaryList"),

    // Manage Products
    productSearchInput: document.getElementById("productSearchInput"),
    productCategoryFilter: document.getElementById("productCategoryFilter"),
    productStatusFilter: document.getElementById("productStatusFilter"),
    productsTableBody: document.getElementById("productsTableBody"),
    tableFooterInfo: document.getElementById("tableFooterInfo"),

    // Add / Edit Product Form
    productFormTitle: document.getElementById("productFormTitle"),
    productFormAlert: document.getElementById("productFormAlert"),
    productAdminForm: document.getElementById("productAdminForm"),
    editProductId: document.getElementById("editProductId"),
    formProdName: document.getElementById("formProdName"),
    formProdCategory: document.getElementById("formProdCategory"),
    formProdPrice: document.getElementById("formProdPrice"),
    formProdStock: document.getElementById("formProdStock"),
    formProdStatus: document.getElementById("formProdStatus"),
    formProdSeller: document.getElementById("formProdSeller"),
    formProdLocation: document.getElementById("formProdLocation"),
    formProdPhone: document.getElementById("formProdPhone"),
    formProdImageUrl: document.getElementById("formProdImageUrl"),
    photoFileInput: document.getElementById("photoFileInput"),
    photoPreviewImg: document.getElementById("photoPreviewImg"),
    formProdDesc: document.getElementById("formProdDesc"),
    formProdFeatured: document.getElementById("formProdFeatured"),
    saveProductBtn: document.getElementById("saveProductBtn"),
    saveBtnText: document.getElementById("saveBtnText"),
    saveSpinner: document.getElementById("saveSpinner"),

    // Delete Modal
    deleteModal: document.getElementById("deleteConfirmModal"),
    deleteTargetId: document.getElementById("deleteTargetId"),
    deleteTargetName: document.getElementById("deleteTargetName"),
    deleteTargetCategory: document.getElementById("deleteTargetCategory"),
    deleteTargetPrice: document.getElementById("deleteTargetPrice"),
    deleteTargetImg: document.getElementById("deleteTargetImg"),
    cancelDeleteBtn: document.getElementById("cancelDeleteBtn"),
    confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),

    // Categories & Sellers
    categoryAdminGrid: document.getElementById("categoryAdminGrid"),
    sellerAdminGrid: document.getElementById("sellerAdminGrid"),
    registrationsTableBody: document.getElementById("registrationsTableBody"),

    // Supabase Form
    supabaseConfigForm: document.getElementById("supabaseConfigForm"),
    sbUrl: document.getElementById("sbUrl"),
    sbAnonKey: document.getElementById("sbAnonKey"),
    sbEnabled: document.getElementById("sbEnabled")
  };

  // Helper: Toast Notifications
  function showToast(message, type = "success") {
    els.toast.textContent = message;
    els.toast.className = "admin-toast " + (type === "error" ? "toast-error" : "toast-success");
    els.toast.classList.remove("hidden");
    setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 3500);
  }

  // ==========================================
  // Authentication & Session Guard
  // ==========================================
  function checkAuth() {
    currentSession = window.KOL_DB.auth.getSession();
    if (!currentSession || currentSession.role !== "admin") {
      window.location.replace("login.html");
      return false;
    }
    if (els.sidebarAdminName) els.sidebarAdminName.textContent = currentSession.fullName || "Administrator";
    if (els.sidebarAdminEmail) els.sidebarAdminEmail.textContent = currentSession.email;
    return true;
  }

  // ==========================================
  // View Switcher
  // ==========================================
  function switchView(viewName) {
    // Hide all views
    Object.keys(els.views).forEach((k) => {
      if (els.views[k]) els.views[k].classList.add("hidden");
    });

    // Update sidebar navigation active state
    document.querySelectorAll(".sidebar-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });

    // Show target view
    if (els.views[viewName]) {
      els.views[viewName].classList.remove("hidden");
    }

    // Update page title
    const titles = {
      dashboard: "Dashboard Ringkasan",
      "manage-products": "Kelola Produk",
      "add-product": currentEditingId ? "Edit Produk" : "Tambah Produk Baru",
      categories: "Kelola Kategori",
      sellers: "Data Mitra UMKM",
      registrations: "Pendaftaran UMKM",
      "supabase-settings": "Koneksi Supabase"
    };
    if (els.pageTitle) els.pageTitle.textContent = titles[viewName] || "Dashboard";

    // Close mobile sidebar on navigation
    if (els.sidebar) els.sidebar.classList.remove("open");

    // Refresh view data
    if (viewName === "dashboard") renderDashboard();
    else if (viewName === "manage-products") renderProductsTable();
    else if (viewName === "categories") renderCategories();
    else if (viewName === "sellers") renderSellers();
    else if (viewName === "registrations") renderRegistrations();
    else if (viewName === "supabase-settings") renderSupabaseConfig();
  }

  window.switchAdminView = switchView;

  // ==========================================
  // Data Loading & Syncing
  // ==========================================
  function refreshData() {
    allProducts = window.KOL_DB.products.getAll({ includeInactive: true, token: currentSession.token });
    allCategories = window.KOL_DB.categories.getAll();
    allSellers = window.KOL_DB.sellers.getAll();

    // Populate category dropdowns
    populateCategorySelects();

    // Update sidebar counters
    if (els.sidebarProdCount) els.sidebarProdCount.textContent = allProducts.length;

    try {
      const regs = window.KOL_DB.umkm.getRegistrations(currentSession.token);
      const pendingCount = regs.filter((r) => r.status === "pending").length;
      if (els.sidebarRegCount) {
        els.sidebarRegCount.textContent = pendingCount;
        els.sidebarRegCount.classList.toggle("hidden", pendingCount === 0);
      }
    } catch (e) {}
  }

  function populateCategorySelects() {
    // Form Category Select
    if (els.formProdCategory) {
      const currentVal = els.formProdCategory.value;
      els.formProdCategory.innerHTML = '<option value="">-- Pilih Kategori --</option>' +
        allCategories.map((c) => `<option value="${escapeHtml(c.name)}">${c.icon || "🏷️"} ${escapeHtml(c.name)}</option>`).join("");
      if (currentVal) els.formProdCategory.value = currentVal;
    }

    // Filter Category Select
    if (els.productCategoryFilter) {
      const currentFilter = els.productCategoryFilter.value;
      els.productCategoryFilter.innerHTML = '<option value="all">Semua Kategori</option>' +
        allCategories.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join("");
      if (currentFilter) els.productCategoryFilter.value = currentFilter;
    }
  }

  // ==========================================
  // 1. Dashboard View
  // ==========================================
  function renderDashboard() {
    refreshData();
    const metrics = window.KOL_DB.analytics.getDashboardMetrics(currentSession.token);

    els.statTotalProducts.textContent = metrics.totalProducts;
    els.statActiveProducts.textContent = metrics.activeProducts;
    els.statFeaturedProducts.textContent = metrics.featuredProducts;
    els.statTotalCategories.textContent = metrics.totalCategories;
    els.statTotalSellers.textContent = metrics.totalSellers;
    els.statPendingRegistrations.textContent = metrics.pendingRegistrations;

    // Render Recent Products Table
    if (metrics.recentProducts.length === 0) {
      els.recentProductsTableBody.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-muted">Belum ada produk yang ditambahkan.</td></tr>';
    } else {
      els.recentProductsTableBody.innerHTML = metrics.recentProducts.map((p) => `
        <tr>
          <td>
            <div class="product-cell-compact">
              <img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" class="table-thumb" onerror="this.src='assets/hero-market.jpg'" />
              <div>
                <strong>${escapeHtml(p.name)}</strong>
                <small class="text-muted d-block">${escapeHtml(p.seller)}</small>
              </div>
            </div>
          </td>
          <td><span class="badge-cat">${escapeHtml(p.category)}</span></td>
          <td><strong>${window.KOL_DB.utils.formatRupiah(p.price)}</strong></td>
          <td>${p.stock} unit</td>
          <td>
            <span class="status-pill ${p.status === 'active' ? 'status-active' : 'status-inactive'}">
              ${p.status === 'active' ? '● Aktif' : '○ Nonaktif'}
            </span>
          </td>
        </tr>
      `).join("");
    }

    // Render UMKM Summary List
    els.umkmSummaryList.innerHTML = allSellers.map((s) => {
      const count = allProducts.filter((p) => p.seller.toLowerCase() === s.name.toLowerCase()).length;
      return `
        <div class="umkm-summary-item">
          <div class="umkm-avatar-chip">${s.avatar || "🏪"}</div>
          <div class="umkm-info-wrap">
            <strong>${escapeHtml(s.name)}</strong>
            <small class="text-muted">📍 ${escapeHtml(s.region || "OKU Selatan")} • ${escapeHtml(s.owner)}</small>
          </div>
          <span class="badge-count">${count} produk</span>
        </div>
      `;
    }).join("");
  }

  // ==========================================
  // 2. Kelola Produk View
  // ==========================================
  function renderProductsTable() {
    refreshData();

    const searchKeyword = (els.productSearchInput.value || "").toLowerCase().trim();
    const catFilter = els.productCategoryFilter.value;
    const statusFilter = els.productStatusFilter.value;

    const filtered = allProducts.filter((p) => {
      const matchSearch = !searchKeyword ||
        p.name.toLowerCase().includes(searchKeyword) ||
        p.seller.toLowerCase().includes(searchKeyword) ||
        p.category.toLowerCase().includes(searchKeyword);

      const matchCat = catFilter === "all" || p.category === catFilter;
      const matchStatus = statusFilter === "all" || p.status === statusFilter;

      return matchSearch && matchCat && matchStatus;
    });

    if (filtered.length === 0) {
      els.productsTableBody.innerHTML = `
        <tr>
          <td colspan="9" class="text-center py-6 text-muted">
            Tidak ditemukan produk yang cocok dengan kriteria filter.
          </td>
        </tr>
      `;
      els.tableFooterInfo.textContent = "Menampilkan 0 produk";
      return;
    }

    els.productsTableBody.innerHTML = filtered.map((p) => `
      <tr data-id="${p.id}">
        <td>
          <img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" class="table-thumb" onerror="this.src='assets/hero-market.jpg'" />
        </td>
        <td>
          <strong>${escapeHtml(p.name)}</strong>
          <small class="text-muted d-block">ID: ${p.id} • ${window.KOL_DB.utils.formatDate(p.createdAt)}</small>
        </td>
        <td><span class="badge-cat">${escapeHtml(p.category)}</span></td>
        <td><strong>${window.KOL_DB.utils.formatRupiah(p.price)}</strong></td>
        <td>
          <span class="${p.stock <= 5 ? 'text-danger fw-bold' : ''}">${p.stock}</span>
        </td>
        <td>
          <div>${escapeHtml(p.seller)}</div>
          <small class="text-muted">${escapeHtml(p.sellerLocation || "OKU Selatan")}</small>
        </td>
        <td>
          <span class="status-pill ${p.status === 'active' ? 'status-active' : 'status-inactive'}">
            ${p.status === 'active' ? '● Aktif' : '○ Nonaktif'}
          </span>
        </td>
        <td>
          ${p.isFeatured ? '<span class="badge-featured">⭐ Unggulan</span>' : '<span class="text-muted">-</span>'}
        </td>
        <td style="text-align: right;">
          <div class="action-btn-group">
            <button type="button" class="btn-action btn-edit" title="Edit Produk" onclick="editProduct('${p.id}')">
              ✏️ Edit
            </button>
            <button type="button" class="btn-action btn-delete" title="Hapus Produk" onclick="openDeleteModal('${p.id}')">
              🗑️ Hapus
            </button>
          </div>
        </td>
      </tr>
    `).join("");

    els.tableFooterInfo.textContent = `Menampilkan ${filtered.length} dari ${allProducts.length} produk`;
  }

  // ==========================================
  // 3. Tambah & Edit Produk
  // ==========================================
  function resetProductForm() {
    currentEditingId = null;
    els.editProductId.value = "";
    els.productFormTitle.textContent = "Tambah Produk Baru";
    els.saveBtnText.textContent = "Simpan Produk ke Database";
    els.productFormAlert.classList.add("hidden");
    els.productAdminForm.reset();

    // Default values
    els.formProdStock.value = "10";
    els.formProdStatus.value = "active";
    els.formProdLocation.value = "Kabupaten OKU Selatan";
    els.formProdImageUrl.value = "assets/kopi-roasted-bean.jpg";
    els.photoPreviewImg.src = "assets/kopi-roasted-bean.jpg";
    els.formProdFeatured.checked = false;
  }

  window.cancelProductEdit = function() {
    resetProductForm();
    switchView("manage-products");
  };

  window.editProduct = function(id) {
    const product = window.KOL_DB.products.getById(id);
    if (!product) {
      showToast("Produk tidak ditemukan.", "error");
      return;
    }

    currentEditingId = id;
    els.editProductId.value = id;
    els.productFormTitle.textContent = `Edit Produk: ${product.name}`;
    els.saveBtnText.textContent = "Perbarui Produk";
    els.productFormAlert.classList.add("hidden");

    // Populate Fields
    els.formProdName.value = product.name;
    els.formProdCategory.value = product.category;
    els.formProdPrice.value = product.price;
    els.formProdStock.value = product.stock;
    els.formProdStatus.value = product.status;
    els.formProdSeller.value = product.seller;
    els.formProdLocation.value = product.sellerLocation || "";
    els.formProdPhone.value = product.sellerPhone || "";
    els.formProdDesc.value = product.description;
    els.formProdFeatured.checked = Boolean(product.isFeatured);
    els.formProdImageUrl.value = product.imageUrl;
    els.photoPreviewImg.src = product.imageUrl;

    switchView("add-product");
  };

  // Image Presets
  window.setPresetPhoto = function(url) {
    els.formProdImageUrl.value = url;
    els.photoPreviewImg.src = url;
  };

  // Live URL Preview
  els.formProdImageUrl.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val) {
      els.photoPreviewImg.src = val;
    }
  });

  // Local File Upload -> Base64 Data URL
  els.photoFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showFormAlert("File harus berupa format gambar (JPG, PNG, atau WEBP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showFormAlert("Ukuran file gambar maksimal 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      els.formProdImageUrl.value = dataUrl;
      els.photoPreviewImg.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });

  function showFormAlert(msg) {
    els.productFormAlert.textContent = msg;
    els.productFormAlert.className = "form-alert alert-error";
    els.productFormAlert.classList.remove("hidden");
    els.productFormAlert.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // Handle Save / Update Product Form Submission
  els.productAdminForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.productFormAlert.classList.add("hidden");

    // Extract & Validate Inputs
    const name = els.formProdName.value.trim();
    const category = els.formProdCategory.value;
    const price = Number(els.formProdPrice.value);
    const stock = parseInt(els.formProdStock.value, 10);
    const status = els.formProdStatus.value;
    const seller = els.formProdSeller.value.trim();
    const location = els.formProdLocation.value.trim();
    const phone = els.formProdPhone.value.trim();
    const imageUrl = els.formProdImageUrl.value.trim();
    const description = els.formProdDesc.value.trim();
    const isFeatured = els.formProdFeatured.checked;

    if (!name || name.length < 3) {
      showFormAlert("Nama produk wajib diisi (minimal 3 karakter).");
      els.formProdName.focus();
      return;
    }

    if (!category) {
      showFormAlert("Kategori produk wajib dipilih.");
      els.formProdCategory.focus();
      return;
    }

    if (isNaN(price) || price <= 0) {
      showFormAlert("Harga produk harus berupa angka positif.");
      els.formProdPrice.focus();
      return;
    }

    if (isNaN(stock) || stock < 0) {
      showFormAlert("Stok produk tidak boleh bernilai negatif.");
      els.formProdStock.focus();
      return;
    }

    if (!seller || seller.length < 2) {
      showFormAlert("Nama UMKM / Penjual wajib diisi.");
      els.formProdSeller.focus();
      return;
    }

    if (!phone || !/^[0-9+]{8,16}$/.test(phone.replace(/[\s-]/g, ""))) {
      showFormAlert("Nomor WhatsApp wajib valid (contoh: 081273441201).");
      els.formProdPhone.focus();
      return;
    }

    if (!imageUrl) {
      showFormAlert("Foto produk wajib diisi (unggah file atau masukkan URL gambar).");
      return;
    }

    if (!description || description.length < 10) {
      showFormAlert("Deskripsi produk wajib diisi (minimal 10 karakter).");
      els.formProdDesc.focus();
      return;
    }

    // Save Execution
    els.saveProductBtn.disabled = true;
    els.saveSpinner.classList.remove("hidden");
    els.saveBtnText.textContent = currentEditingId ? "Memperbarui..." : "Menyimpan...";

    try {
      if (currentEditingId) {
        // UPDATE
        await window.KOL_DB.products.update(currentEditingId, {
          name,
          category,
          price,
          stock,
          status,
          seller,
          sellerLocation: location,
          sellerPhone: phone,
          imageUrl,
          description,
          isFeatured
        }, currentSession.token);

        showToast(`Produk "${name}" berhasil diperbarui!`, "success");
      } else {
        // CREATE NEW
        const created = await window.KOL_DB.products.create({
          name,
          category,
          price,
          stock,
          status,
          seller,
          sellerLocation: location,
          sellerPhone: phone,
          imageUrl,
          description,
          isFeatured
        }, currentSession.token);

        showToast(`Produk "${created.name}" berhasil ditambahkan ke katalog website!`, "success");
      }

      resetProductForm();
      switchView("manage-products");
    } catch (err) {
      showFormAlert("Gagal menyimpan produk: " + err.message);
    } finally {
      els.saveProductBtn.disabled = false;
      els.saveSpinner.classList.add("hidden");
      els.saveBtnText.textContent = currentEditingId ? "Perbarui Produk" : "Simpan Produk ke Database";
    }
  });

  // ==========================================
  // 4. Hapus Produk with Confirmation Modal
  // ==========================================
  window.openDeleteModal = function(id) {
    const product = window.KOL_DB.products.getById(id);
    if (!product) return;

    els.deleteTargetId.value = id;
    els.deleteTargetName.textContent = product.name;
    els.deleteTargetCategory.textContent = product.category;
    els.deleteTargetPrice.textContent = window.KOL_DB.utils.formatRupiah(product.price);
    els.deleteTargetImg.src = product.imageUrl;

    els.deleteModal.classList.remove("hidden");
  };

  els.cancelDeleteBtn.addEventListener("click", () => {
    els.deleteModal.classList.add("hidden");
  });

  els.confirmDeleteBtn.addEventListener("click", async () => {
    const id = els.deleteTargetId.value;
    if (!id) return;

    els.confirmDeleteBtn.disabled = true;
    els.confirmDeleteBtn.textContent = "Menghapus...";

    try {
      const res = await window.KOL_DB.products.delete(id, currentSession.token);
      els.deleteModal.classList.add("hidden");
      showToast(`Produk "${res.name}" berhasil dihapus dari database dan katalog publik.`, "success");
      renderProductsTable();
    } catch (err) {
      showToast("Gagal menghapus produk: " + err.message, "error");
    } finally {
      els.confirmDeleteBtn.disabled = false;
      els.confirmDeleteBtn.textContent = "Ya, Hapus";
    }
  });

  // Close modal on backdrop click
  els.deleteModal.addEventListener("click", (e) => {
    if (e.target === els.deleteModal) {
      els.deleteModal.classList.add("hidden");
    }
  });

  // ==========================================
  // 5. Kategori View
  // ==========================================
  function renderCategories() {
    refreshData();
    els.categoryAdminGrid.innerHTML = allCategories.map((c) => {
      const count = allProducts.filter((p) => p.category === c.name).length;
      return `
        <div class="category-admin-card">
          <div class="cat-card-icon">${c.icon || "🏷️"}</div>
          <div class="cat-card-body">
            <h3>${escapeHtml(c.name)}</h3>
            <p>${escapeHtml(c.desc || "")}</p>
            <div class="cat-card-meta">
              <span>Slug: <code>${c.slug}</code></span>
              <span class="badge-count">${count} produk terdaftar</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==========================================
  // 6. Data UMKM View
  // ==========================================
  function renderSellers() {
    refreshData();
    els.sellerAdminGrid.innerHTML = allSellers.map((s) => {
      const prods = allProducts.filter((p) => p.seller.toLowerCase() === s.name.toLowerCase());
      return `
        <div class="seller-admin-card">
          <div class="seller-card-head">
            <span class="seller-avatar-big">${s.avatar || "🏪"}</span>
            <div>
              <h3>${escapeHtml(s.name)}</h3>
              <small class="text-gold">★ ${s.rating ? s.rating.toFixed(1) : "5.0"} • Pemilik: ${escapeHtml(s.owner)}</small>
            </div>
          </div>
          <p class="seller-specialty"><strong>Spesialis:</strong> ${escapeHtml(s.specialty || "-")}</p>
          <p class="seller-bio-text">${escapeHtml(s.bio || "")}</p>
          <div class="seller-card-meta">
            <span>📍 ${escapeHtml(s.location || s.region)}</span>
            <span class="badge-count">${prods.length} Produk</span>
          </div>
          <div class="seller-card-footer mt-3">
            <a href="https://wa.me/${s.phone}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm btn-full">
              💬 WhatsApp: ${s.phone}
            </a>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==========================================
  // 7. Pendaftaran UMKM View
  // ==========================================
  function renderRegistrations() {
    const list = window.KOL_DB.umkm.getRegistrations(currentSession.token);

    if (list.length === 0) {
      els.registrationsTableBody.innerHTML = '<tr><td colspan="8" class="text-center py-6 text-muted">Belum ada pengajuan pendaftaran UMKM.</td></tr>';
      return;
    }

    els.registrationsTableBody.innerHTML = list.map((r) => `
      <tr>
        <td><small>${window.KOL_DB.utils.formatDate(r.createdAt)}</small></td>
        <td><strong>${escapeHtml(r.businessName)}</strong></td>
        <td>${escapeHtml(r.ownerName)}</td>
        <td>
          <a href="https://wa.me/${r.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" rel="noopener noreferrer" class="text-gold text-decoration-none">
            💬 ${r.whatsapp}
          </a>
        </td>
        <td><span class="badge-cat">${escapeHtml(r.category)}</span></td>
        <td><small>${escapeHtml(r.location)}</small></td>
        <td>
          <span class="status-pill ${r.status === 'approved' ? 'status-active' : r.status === 'rejected' ? 'status-inactive' : 'badge-warning'}">
            ${r.status === 'approved' ? 'Disetujui' : r.status === 'rejected' ? 'Ditolak' : 'Menunggu Review'}
          </span>
        </td>
        <td>
          <div class="action-btn-group">
            ${r.status === 'pending' ? `
              <button type="button" class="btn-action btn-edit" title="Setujui Pengajuan" onclick="handleRegStatus('${r.id}', 'approved')">
                ✓ Terima
              </button>
              <button type="button" class="btn-action btn-delete" title="Tolak Pengajuan" onclick="handleRegStatus('${r.id}', 'rejected')">
                ✕ Tolak
              </button>
            ` : `
              <button type="button" class="btn-action btn-edit" title="Ubah status" onclick="handleRegStatus('${r.id}', 'pending')">
                ↺ Reset
              </button>
            `}
          </div>
        </td>
      </tr>
    `).join("");
  }

  window.handleRegStatus = function(id, status) {
    try {
      window.KOL_DB.umkm.updateStatus(id, status, currentSession.token);
      showToast(`Status pendaftaran berhasil diubah menjadi: ${status}`);
      renderRegistrations();
      refreshData();
    } catch (e) {
      showToast("Gagal memproses pendaftaran: " + e.message, "error");
    }
  };

  // ==========================================
  // 8. Supabase Config View
  // ==========================================
  function renderSupabaseConfig() {
    const conf = window.KOL_DB.supabase.getConfig();
    els.sbUrl.value = conf.url || "";
    els.sbAnonKey.value = conf.anonKey || "";
    els.sbEnabled.checked = Boolean(conf.enabled);
  }

  els.supabaseConfigForm.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      window.KOL_DB.supabase.saveConfig(
        els.sbUrl.value,
        els.sbAnonKey.value,
        els.sbEnabled.checked,
        currentSession.token
      );
      showToast("Pengaturan Supabase berhasil disimpan!", "success");
    } catch (err) {
      showToast("Gagal menyimpan konfigurasi: " + err.message, "error");
    }
  });

  // ==========================================
  // Logout Handler
  // ==========================================
  function handleLogout() {
    if (confirm("Apakah Anda yakin ingin keluar dari Admin Dashboard?")) {
      window.KOL_DB.auth.logout();
      window.location.replace("login.html");
    }
  }

  document.getElementById("logoutSidebarBtn").addEventListener("click", handleLogout);
  document.getElementById("topbarLogoutBtn").addEventListener("click", handleLogout);

  // Mobile Sidebar Toggle
  els.openSidebarBtn.addEventListener("click", () => els.sidebar.classList.add("open"));
  els.closeSidebarBtn.addEventListener("click", () => els.sidebar.classList.remove("open"));

  // Sidebar navigation click delegates
  document.querySelectorAll(".sidebar-item[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-view");
      if (target === "add-product") resetProductForm();
      switchView(target);
    });
  });

  // Search and Filter Listeners
  els.productSearchInput.addEventListener("input", debounce(renderProductsTable, 250));
  els.productCategoryFilter.addEventListener("change", renderProductsTable);
  els.productStatusFilter.addEventListener("change", renderProductsTable);

  // Utility helpers
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function debounce(func, wait) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // ==========================================
  // Initialization
  // ==========================================
  function init() {
    if (!checkAuth()) return;
    refreshData();
    switchView("dashboard");
    console.log("Admin Dashboard initialized successfully.");
  }

  init();
})();
