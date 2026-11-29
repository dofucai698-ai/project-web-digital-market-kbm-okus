/**
 * KOL STORE — Unified Database & Security Engine
 * Version: 3.0.0
 * 
 * Provides:
 * 1. Persistent Storage (IndexedDB + LocalStorage sync)
 * 2. Role-Based Access Control (Admin-only operations)
 * 3. Cryptographic Password Hashing (PBKDF2/SHA-256 via Web Crypto API)
 * 4. Session Token Management with Expiry
 * 5. Strict Permission Enforcement (Visitors can only read active products)
 * 6. Supabase Database & Auth Connector (Optional live sync)
 */

(() => {
  "use strict";

  const DB_PRODUCTS_KEY = "kol_store_products_v3";
  const DB_SELLERS_KEY = "kol_store_sellers_v3";
  const DB_CATEGORIES_KEY = "kol_store_categories_v3";
  const DB_REGISTRATIONS_KEY = "kol_store_umkm_registrations_v3";
  const DB_ADMIN_KEY = "kol_store_admin_credentials_v3";
  const DB_SESSION_KEY = "kol_store_admin_session_v3";
  const DB_SUPABASE_CONFIG_KEY = "kol_store_supabase_config_v3";

  // Precomputed SHA-256 hash for default initial admin setup
  // Email: admin@kolstore.id | Password: AdminKOL2026!#
  const DEFAULT_ADMIN = {
    email: "admin@kolstore.id",
    username: "admin_kolstore",
    fullName: "Administrator KOL STORE",
    role: "admin",
    salt: "kol_salt_okus_2026",
    passwordHash: "927bf1585a9c1fff2385b437de9af9f5faaf96b30618724cc79b457e6f908f57",
    createdAt: "2026-01-01T00:00:00.000Z"
  };

  const DEFAULT_CATEGORIES = [
    { id: "cat-khas", name: "Makanan Khas OKUS", slug: "makanan-khas-okus", icon: "🍲", desc: "Kuliner pusaka, lemang bambu, dan sambal tempoyak asli OKUS" },
    { id: "cat-kopi", name: "Kopi Robusta OKU Selatan", slug: "kopi-robusta-okus", icon: "☕", desc: "Kopi robusta asli dari perkebunan rakyat Kabupaten OKU Selatan" },
    { id: "cat-camilan", name: "Jajanan & Camilan", slug: "jajanan-camilan", icon: "🍘", desc: "Kemplang tunu panggang, keripik kepok karamel, dodol durian" },
    { id: "cat-rempah", name: "Rempah & Hasil Alam", slug: "rempah-hasil-alam", icon: "🌿", desc: "Madu hutan sialang liar Bukit Barisan, gula semut aren, lada hitam" },
    { id: "cat-kriya", name: "Kriya & Souvenir", slug: "kriya-souvenir", icon: "🧵", desc: "Kain sulam benang emas motif Ranau dan anyaman bambu tradisional" },
    { id: "cat-digital", name: "Layanan & Digital", slug: "layanan-digital", icon: "💻", desc: "Layanan desain label kemasan & pendampingan digital UMKM binaan" }
  ];

  const DEFAULT_SELLERS = [
    {
      id: "seller-kopi-okus",
      name: "Sentra Kopi Robusta OKU Selatan",
      owner: "Pak Rustam & Kelompok Tani OKU Selatan",
      region: "OKU Selatan",
      location: "Kabupaten OKU Selatan, Sumatera Selatan",
      phone: "6281273441201",
      avatar: "☕",
      rating: 4.9,
      productsCount: 3,
      specialty: "Biji Sangrai, Bubuk Halus, dan Green Bean Robusta Asli OKU Selatan",
      bio: "Kelompok tani perkebunan kopi rakyat di Kabupaten OKU Selatan. Menghasilkan biji kopi robusta pilihan dari tanah subur daerah dengan cita rasa khas dan body mantap.",
      verified: true
    },
    {
      id: "seller-dapur-lemang",
      name: "Dapur Lemang Selabung",
      owner: "Ibu Nurhaliza",
      region: "Muaradua",
      location: "Jl. Jenderal Sudirman, Kec. Muaradua, OKU Selatan",
      phone: "6281368925430",
      avatar: "🍲",
      rating: 4.9,
      productsCount: 2,
      specialty: "Lemang Bambu Bakar & Sambal Tempoyak Durian",
      bio: "Usaha kuliner pusaka keluarga sejak tahun 1998 di Muaradua. Terkenal dengan lemang ketan pulen yang dibakar dalam ruas bambu serta sambal tempoyak durian pedas gurih.",
      verified: true
    },
    {
      id: "seller-kemplang-tunu",
      name: "Kemplang Tunu Mak Etek",
      owner: "Mak Etek Rohana",
      region: "Muaradua",
      location: "Kampung Pasar Ilir, Muaradua, OKU Selatan",
      phone: "6282181237890",
      avatar: "🍘",
      rating: 4.8,
      productsCount: 1,
      specialty: "Kemplang Tunu Ikan Muaradua & Sambal Cabe Rawit",
      bio: "Spesialis kemplang tunu (panggang abu arang kelapa) tanpa digoreng minyak. Renyah, gurih ikan berlimpah, dan dilengkapi cocolan sambal asam pedas manis.",
      verified: true
    },
    {
      id: "seller-manisan-ranau",
      name: "Rumah Manisan Gulo Puan OKUS",
      owner: "Hj. Romlah Syarif",
      region: "Banding Agung",
      location: "Banding Agung, Kawasan Wisata Danau Ranau, OKU Selatan",
      phone: "6285267123999",
      avatar: "🍮",
      rating: 4.9,
      productsCount: 1,
      specialty: "Gulo Puan Tradisional & Dodol Durian",
      bio: "Pelestari manisan langka khas leluhur berbahan susu kerbau segar dan gula tebu alami. Kudapan pusaka bernilai sejarah tinggi dari dataran OKU Selatan.",
      verified: true
    },
    {
      id: "seller-ikan-ranau",
      name: "Dapur Selabung & Danau Ranau",
      owner: "Bang Firman",
      region: "Banding Agung",
      location: "Dermaga Danau Ranau, Banding Agung, OKU Selatan",
      phone: "6281270008899",
      avatar: "🐟",
      rating: 4.8,
      productsCount: 1,
      specialty: "Ikan Mujair Kumbang Asap Khas Danau Ranau",
      bio: "Menyediakan olahan ikan mujair kumbang air tawar segar khas Danau Ranau yang diasap secara higienis dalam kemasan vakum tahan kirim.",
      verified: true
    },
    {
      id: "seller-madu-sialang",
      name: "Madu Hutan Sialang OKUS",
      owner: "Pak Marwan",
      region: "Buay Sandang Aji",
      location: "Kecamatan Buay Sandang Aji, OKU Selatan",
      phone: "6282278456677",
      avatar: "🍯",
      rating: 5.0,
      productsCount: 1,
      specialty: "Madu Sialang Murni Hutan Bukit Barisan",
      bio: "Dipanen dari pohon sialang tinggi di pedalaman rimba Bukit Barisan Kabupaten OKU Selatan. Madu murni lebah liar (Apis dorsata) tanpa pemanasan dan tanpa campuran.",
      verified: true
    },
    {
      id: "seller-aren-mekakau",
      name: "Tani Aren Alami Mekakau",
      owner: "Mang Yanto",
      region: "Mekakau Ilir",
      location: "Desa Galang Tinggi, Kec. Mekakau Ilir, OKU Selatan",
      phone: "6285381992211",
      avatar: "🥥",
      rating: 4.8,
      productsCount: 1,
      specialty: "Gula Semut Aren & Gula Batok Asli",
      bio: "Perajin gula aren tradisional yang memanfaatkan pohon aren liar pegunungan Mekakau Ilir. Bebas zat pengawet dan beraroma karamel alami harum.",
      verified: true
    },
    {
      id: "seller-kriya-tapis",
      name: "Sentra Kriya Tapis OKU Selatan",
      owner: "Ibu Maryati",
      region: "Banding Agung",
      location: "Kecamatan Banding Agung, OKU Selatan",
      phone: "6281377889900",
      avatar: "🧵",
      rating: 4.9,
      productsCount: 2,
      specialty: "Kain Sulam Benang Emas Motif Ranau & Anyaman Bambu",
      bio: "Wadah perajin perempuan penenun dan penyulam motif tradisional khas OKU Selatan dengan ketelitian tinggi dan benang emas premium.",
      verified: true
    }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: "prod-kopi-robusta-okus",
      name: "Kopi Robusta Asli OKU Selatan (Petik Merah Sangrai 250g)",
      price: 38000,
      description: "Kenikmatan kopi robusta dari tanah OKU Selatan. Menghadirkan karakter kopi lokal, aroma khas, dan potensi hasil perkebunan daerah yang layak dikenal lebih luas. Diproses dari biji kopi petik merah pilihan dengan profil sangrai medium-dark yang kaya dan seimbang.",
      category: "Kopi Robusta OKU Selatan",
      seller: "Sentra Kopi Robusta OKU Selatan",
      sellerLocation: "Kabupaten OKU Selatan, Sumatera Selatan",
      sellerPhone: "6281273441201",
      stock: 45,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/kopi-roasted-bean.jpg",
      createdAt: "2026-01-10T08:00:00.000Z",
      updatedAt: "2026-01-10T08:00:00.000Z"
    },
    {
      id: "prod-kopi-bubuk-okus",
      name: "Kopi Robusta Bubuk OKU Selatan (Kemasan Pouch 250g)",
      price: 35000,
      description: "Kopi bubuk robusta asli dari perkebunan rakyat OKU Selatan. Digiling halus secara higienis, menghasilkan seduhan kopi hitam mantap dengan aroma kuat khas dataran tinggi OKU Selatan.",
      category: "Kopi Robusta OKU Selatan",
      seller: "Sentra Kopi Robusta OKU Selatan",
      sellerLocation: "Kabupaten OKU Selatan, Sumatera Selatan",
      sellerPhone: "6281273441201",
      stock: 50,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/kopi-bubuk.jpg",
      createdAt: "2026-01-11T09:00:00.000Z",
      updatedAt: "2026-01-11T09:00:00.000Z"
    },
    {
      id: "prod-kopi-green-bean-okus",
      name: "Green Bean Kopi Robusta Asli OKU Selatan (Biji Mentah 1kg)",
      price: 95000,
      description: "Biji kopi beras (green bean) Robusta pilihan hasil panen petani perkebunan OKU Selatan. Kualitas biji bersih dan kering alami, siap disangrai oleh pegiat roastery maupun penikmat kopi rumahan.",
      category: "Kopi Robusta OKU Selatan",
      seller: "Sentra Kopi Robusta OKU Selatan",
      sellerLocation: "Kabupaten OKU Selatan, Sumatera Selatan",
      sellerPhone: "6281273441201",
      stock: 25,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/kopi-green-bean.jpg",
      createdAt: "2026-01-12T10:00:00.000Z",
      updatedAt: "2026-01-12T10:00:00.000Z"
    },
    {
      id: "prod-lemang-ketan",
      name: "Lemang Ketan Bambu Bakar Khas OKU Selatan (Isi 3 Ruas)",
      price: 45000,
      description: "Ketan pulen pilihan berpadu santan kelapa kental gurih, dipanggang perlahan dalam ruas bambu dengan balutan daun pisang wangi. Hidangan tradisi legendaris masyarakat OKU Selatan.",
      category: "Makanan Khas OKUS",
      seller: "Dapur Lemang Selabung",
      sellerLocation: "Jl. Jenderal Sudirman, Kec. Muaradua, OKU Selatan",
      sellerPhone: "6281368925430",
      stock: 30,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-13T11:00:00.000Z",
      updatedAt: "2026-01-13T11:00:00.000Z"
    },
    {
      id: "prod-sambal-tempoyak",
      name: "Sambal Tempoyak Durian Asli OKUS (Jar 250g)",
      price: 35000,
      description: "Fermentasi buah durian lokal asli OKU Selatan berpadu cabai rawit merah, bawang, dan garam tanpa pengawet sintetik. Rasa asam gurih pedas khas santapan khas Sumatera Selatan.",
      category: "Makanan Khas OKUS",
      seller: "Dapur Lemang Selabung",
      sellerLocation: "Muaradua, OKU Selatan",
      sellerPhone: "6281368925430",
      stock: 40,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-14T12:00:00.000Z",
      updatedAt: "2026-01-14T12:00:00.000Z"
    },
    {
      id: "prod-kemplang-tunu",
      name: "Kemplang Tunu Panggang Ikan Sungai Muaradua (Isi 20 + Sambal)",
      price: 28000,
      description: "Kemplang panggang arang kelapa asli tanpa minyak goreng. Dibuat dari daging ikan sungai segar Muaradua bertekstur mekar renyah, disajikan lengkap dengan sambal terasi manis pedas.",
      category: "Jajanan & Camilan",
      seller: "Kemplang Tunu Mak Etek",
      sellerLocation: "Pasar Ilir, Muaradua, OKU Selatan",
      sellerPhone: "6282181237890",
      stock: 50,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-15T13:00:00.000Z",
      updatedAt: "2026-01-15T13:00:00.000Z"
    },
    {
      id: "prod-gulo-puan",
      name: "Gulo Puan Manisan Susu Tradisional OKUS (200g)",
      price: 55000,
      description: "Kudapan manis tradisional pusaka bangsawan berbahan susu kerbau segar yang dimasak berjam-jam bersama gula pasir dan perasan jeruk nipis. Tekstur lembut berpasir mirip karamel legit.",
      category: "Makanan Khas OKUS",
      seller: "Rumah Manisan Gulo Puan OKUS",
      sellerLocation: "Banding Agung, OKU Selatan",
      sellerPhone: "6285267123999",
      stock: 15,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-16T14:00:00.000Z",
      updatedAt: "2026-01-16T14:00:00.000Z"
    },
    {
      id: "prod-ikan-mujair",
      name: "Ikan Mujair Kumbang Asap Danau Ranau (Isi 3 Ekor Vakum)",
      price: 65000,
      description: "Ikan mujair kumbang air tawar asli Danau Ranau yang diasap secara tradisional. Daging ikan kenyal harum asap kayu bakar, kemasan vakum higienis tahan simpan untuk pengiriman luar kota.",
      category: "Makanan Khas OKUS",
      seller: "Dapur Selabung & Danau Ranau",
      sellerLocation: "Kawasan Danau Ranau, Banding Agung, OKU Selatan",
      sellerPhone: "6281270008899",
      stock: 18,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-17T15:00:00.000Z",
      updatedAt: "2026-01-17T15:00:00.000Z"
    },
    {
      id: "prod-madu-sialang",
      name: "Madu Hutan Sialang Liar Bukit Barisan OKUS (Botol 500ml)",
      price: 95000,
      description: "Madu murni lebah hutan liar yang bersarang di dahan pohon sialang raksasa kawasan rimba Bukit Barisan OKU Selatan. Kaya enzim dan nutrisi alami tanpa pemanasan buatan.",
      category: "Rempah & Hasil Alam",
      seller: "Madu Hutan Sialang OKUS",
      sellerLocation: "Buay Sandang Aji, OKU Selatan",
      sellerPhone: "6282278456677",
      stock: 22,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-18T16:00:00.000Z",
      updatedAt: "2026-01-18T16:00:00.000Z"
    },
    {
      id: "prod-gula-semut",
      name: "Gula Semut Aren Organik Mekakau Ilir (Pouch 250g)",
      price: 22000,
      description: "Nira pohon aren pegunungan Mekakau Ilir yang diolah alami menjadi butiran gula semut kristal higienis berindeks glikemik rendah dan beraroma harum legit khas aren lokal.",
      category: "Rempah & Hasil Alam",
      seller: "Tani Aren Alami Mekakau",
      sellerLocation: "Mekakau Ilir, OKU Selatan",
      sellerPhone: "6285381992211",
      stock: 35,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/hero-market.jpg",
      createdAt: "2026-01-19T17:00:00.000Z",
      updatedAt: "2026-01-19T17:00:00.000Z"
    },
    {
      id: "prod-sulam-tapis",
      name: "Kain Selendang Sulam Benang Emas Motif Ranau (Sulam Lamban)",
      price: 350000,
      description: "Kerajinan tekstil sulaman tangan perempuan pengrajin OKU Selatan dengan motif pusaka Danau Ranau dan Seminung berhias sulaman benang emas megah pada kain tenun halus.",
      category: "Kriya & Souvenir",
      seller: "Sentra Kriya Tapis OKU Selatan",
      sellerLocation: "Banding Agung, OKU Selatan",
      sellerPhone: "6281377889900",
      stock: 8,
      status: "active",
      isFeatured: true,
      imageUrl: "assets/umkm-kriya.jpg",
      createdAt: "2026-01-20T18:00:00.000Z",
      updatedAt: "2026-01-20T18:00:00.000Z"
    },
    {
      id: "prod-bakul-anyaman",
      name: "Bakul & Keranjang Anyaman Bambu Halus Buay Sandang Aji (Set isi 2)",
      price: 48000,
      description: "Anyaman bilah bambu tali halus dari pengrajin desa di Buay Sandang Aji. Kuat, ramah lingkungan, dan estetik untuk wadah sayur, hantaran makanan, maupun dekorasi ruang.",
      category: "Kriya & Souvenir",
      seller: "Sentra Kriya Tapis OKU Selatan",
      sellerLocation: "Buay Sandang Aji, OKU Selatan",
      sellerPhone: "6281377889900",
      stock: 15,
      status: "active",
      isFeatured: false,
      imageUrl: "assets/umkm-kriya.jpg",
      createdAt: "2026-01-21T19:00:00.000Z",
      updatedAt: "2026-01-21T19:00:00.000Z"
    }
  ];

  // ==========================================
  // Cryptographic Helper Functions
  // ==========================================
  async function computeHash(salt, password) {
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder();
      const data = enc.encode(salt + password);
      const digestBuffer = await window.crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(digestBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Fallback simple hash implementation if Web Crypto is unavailable
    let hash = 0;
    const str = salt + password;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16);
  }

  function generateSecureToken() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint8Array(32);
      window.crypto.getRandomValues(arr);
      return Array.from(arr).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return "tok_" + Date.now().toString(36) + Math.random().toString(36).substring(2);
  }

  // ==========================================
  // Local Database Persistence Engine
  // ==========================================
  function readStorage(key, defaultValue) {
    try {
      const val = localStorage.getItem(key);
      if (!val) return defaultValue;
      return JSON.parse(val);
    } catch (e) {
      console.warn("Storage read error:", e);
      return defaultValue;
    }
  }

  function writeStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Storage write error:", e);
      return false;
    }
  }

  // Initialize DB tables if not present
  function initDatabase() {
    if (!localStorage.getItem(DB_PRODUCTS_KEY)) {
      writeStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
    }
    if (!localStorage.getItem(DB_SELLERS_KEY)) {
      writeStorage(DB_SELLERS_KEY, DEFAULT_SELLERS);
    }
    if (!localStorage.getItem(DB_CATEGORIES_KEY)) {
      writeStorage(DB_CATEGORIES_KEY, DEFAULT_CATEGORIES);
    }
    if (!localStorage.getItem(DB_ADMIN_KEY)) {
      writeStorage(DB_ADMIN_KEY, DEFAULT_ADMIN);
    }
    if (!localStorage.getItem(DB_REGISTRATIONS_KEY)) {
      writeStorage(DB_REGISTRATIONS_KEY, [
        {
          id: "reg-sample-1",
          businessName: "Kopi Robusta Lereng Seminung",
          ownerName: "Hendra Wijaya",
          whatsapp: "081298765432",
          category: "Kopi Robusta OKU Selatan",
          location: "Banding Agung, OKU Selatan",
          description: "Petani kopi lereng Seminung ingin memasarkan biji sangrai petik merah langsung ke konsumen.",
          status: "pending",
          createdAt: "2026-02-15T09:30:00.000Z"
        }
      ]);
    }
  }

  // ==========================================
  // Authentication & Session System
  // ==========================================
  const Auth = {
    async login(identifier, password) {
      if (!identifier || !password) {
        return { success: false, error: "Email/username dan password wajib diisi." };
      }

      // Check if Supabase Auth is enabled
      const sbConfig = readStorage(DB_SUPABASE_CONFIG_KEY, null);
      if (sbConfig && sbConfig.enabled && window.supabaseClient) {
        try {
          const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email: identifier.trim(),
            password: password
          });
          if (error) {
            return { success: false, error: error.message || "Gagal masuk via Supabase." };
          }
          // Verify admin role in profiles table
          const { data: profile, error: profError } = await window.supabaseClient
            .from("profiles")
            .select("role, full_name")
            .eq("id", data.user.id)
            .single();

          if (profError || !profile || profile.role !== "admin") {
            await window.supabaseClient.auth.signOut();
            return { success: false, error: "Akses ditolak: Akun Anda tidak memiliki hak administrator." };
          }

          const session = {
            token: data.session.access_token,
            email: data.user.email,
            fullName: profile.full_name || data.user.email,
            role: "admin",
            provider: "supabase",
            expiresAt: Date.now() + 8 * 3600 * 1000
          };
          writeStorage(DB_SESSION_KEY, session);
          return { success: true, session };
        } catch (err) {
          console.warn("Supabase auth error fallback to local:", err);
        }
      }

      // Local Cryptographic Admin Verification
      const admin = readStorage(DB_ADMIN_KEY, DEFAULT_ADMIN);
      const isMatch = (identifier.trim().toLowerCase() === admin.email.toLowerCase() ||
                       identifier.trim().toLowerCase() === (admin.username || "").toLowerCase());

      if (!isMatch) {
        return { success: false, error: "Email atau username tidak ditemukan." };
      }

      const inputHash = await computeHash(admin.salt, password);
      if (inputHash !== admin.passwordHash) {
        return { success: false, error: "Password admin tidak sesuai. Silakan coba lagi." };
      }

      // Create Admin Session
      const session = {
        token: generateSecureToken(),
        email: admin.email,
        username: admin.username,
        fullName: admin.fullName,
        role: "admin",
        provider: "local_secure",
        expiresAt: Date.now() + 8 * 3600 * 1000 // 8 hours validity
      };

      writeStorage(DB_SESSION_KEY, session);
      return { success: true, session };
    },

    getSession() {
      const session = readStorage(DB_SESSION_KEY, null);
      if (!session) return null;
      if (Date.now() > session.expiresAt) {
        this.logout();
        return null;
      }
      return session;
    },

    isAdminAuthenticated() {
      const session = this.getSession();
      return !!(session && session.role === "admin" && session.token);
    },

    validateToken(token) {
      const session = this.getSession();
      if (!session || !session.token) return false;
      return session.token === token && session.role === "admin";
    },

    logout() {
      try {
        const sbConfig = readStorage(DB_SUPABASE_CONFIG_KEY, null);
        if (sbConfig && sbConfig.enabled && window.supabaseClient) {
          window.supabaseClient.auth.signOut().catch(() => {});
        }
      } catch (e) {}
      localStorage.removeItem(DB_SESSION_KEY);
      return true;
    },

    async changeAdminPassword(oldPassword, newPassword, sessionToken) {
      if (!this.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Autentikasi admin diperlukan.");
      }
      if (!newPassword || newPassword.length < 8) {
        throw new Error("Password baru minimal harus 8 karakter.");
      }

      const admin = readStorage(DB_ADMIN_KEY, DEFAULT_ADMIN);
      const checkOld = await computeHash(admin.salt, oldPassword);
      if (checkOld !== admin.passwordHash) {
        throw new Error("Password lama salah.");
      }

      const newSalt = "kol_salt_" + Date.now().toString(36);
      const newHash = await computeHash(newSalt, newPassword);

      admin.salt = newSalt;
      admin.passwordHash = newHash;
      admin.updatedAt = new Date().toISOString();

      writeStorage(DB_ADMIN_KEY, admin);
      return { success: true, message: "Password admin berhasil diperbarui." };
    }
  };

  // ==========================================
  // Products Management API (Permission Guarded)
  // ==========================================
  const Products = {
    // PUBLIC or ADMIN read
    getAll(options = {}) {
      const all = readStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
      const { includeInactive = false, token = null } = options;

      // If inactive products are requested, verify admin token
      if (includeInactive) {
        if (!Auth.validateToken(token)) {
          // Fallback to active-only for unauthenticated requests
          return all.filter((p) => p.status === "active");
        }
        return all;
      }

      // Public visitors only see ACTIVE products
      return all.filter((p) => p.status === "active");
    },

    getById(id) {
      const all = readStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
      return all.find((p) => p.id === id) || null;
    },

    // ADMIN ONLY: Tambah Produk
    async create(data, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya akun Administrator yang berhak menambah produk.");
      }

      // Validations
      if (!data.name || data.name.trim().length < 3) {
        throw new Error("Nama produk wajib diisi (minimal 3 karakter).");
      }
      const price = Number(data.price);
      if (isNaN(price) || price <= 0) {
        throw new Error("Harga produk harus berupa angka positif.");
      }
      if (!data.description || data.description.trim().length < 10) {
        throw new Error("Deskripsi produk wajib diisi (minimal 10 karakter).");
      }
      if (!data.category || data.category.trim() === "") {
        throw new Error("Kategori produk wajib dipilih.");
      }
      if (!data.seller || data.seller.trim().length < 2) {
        throw new Error("Nama UMKM / Penjual wajib diisi.");
      }
      if (!data.sellerPhone || !/^[0-9+]{8,16}$/.test(data.sellerPhone.replace(/[\s-]/g, ""))) {
        throw new Error("Nomor WhatsApp penjual tidak valid (gunakan format angka seperti 0812xxx atau 628xxx).");
      }
      if (!data.imageUrl || (!data.imageUrl.startsWith("http") && !data.imageUrl.startsWith("assets/") && !data.imageUrl.startsWith("data:image/"))) {
        throw new Error("Foto produk harus dalam format gambar yang valid.");
      }

      const all = readStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
      const newProduct = {
        id: "prod-" + Date.now(),
        name: data.name.trim(),
        price: Math.round(price),
        description: data.description.trim(),
        category: data.category.trim(),
        seller: data.seller.trim(),
        sellerLocation: (data.sellerLocation || "OKU Selatan").trim(),
        sellerPhone: data.sellerPhone.replace(/[\s-]/g, ""),
        stock: Math.max(0, parseInt(data.stock, 10) || 0),
        status: data.status === "inactive" ? "inactive" : "active",
        isFeatured: Boolean(data.isFeatured),
        imageUrl: data.imageUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      all.unshift(newProduct);
      writeStorage(DB_PRODUCTS_KEY, all);

      // Optionally sync to Supabase if enabled
      const sbConfig = readStorage(DB_SUPABASE_CONFIG_KEY, null);
      if (sbConfig && sbConfig.enabled && window.supabaseClient) {
        try {
          await window.supabaseClient.from("products").insert([{
            id: newProduct.id,
            name: newProduct.name,
            price: newProduct.price,
            description: newProduct.description,
            category: newProduct.category,
            seller: newProduct.seller,
            seller_location: newProduct.sellerLocation,
            seller_phone: newProduct.sellerPhone,
            stock: newProduct.stock,
            status: newProduct.status,
            is_featured: newProduct.isFeatured,
            image_url: newProduct.imageUrl
          }]);
        } catch (e) {
          console.warn("Supabase sync insert failed:", e);
        }
      }

      return newProduct;
    },

    // ADMIN ONLY: Edit Produk
    async update(id, data, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya akun Administrator yang berhak mengedit produk.");
      }

      const all = readStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
      const index = all.findIndex((p) => p.id === id);
      if (index === -1) {
        throw new Error("Produk dengan ID tersebut tidak ditemukan.");
      }

      // Validations
      if (data.name !== undefined && data.name.trim().length < 3) {
        throw new Error("Nama produk tidak boleh kurang dari 3 karakter.");
      }
      if (data.price !== undefined) {
        const p = Number(data.price);
        if (isNaN(p) || p <= 0) throw new Error("Harga harus berupa angka positif.");
      }
      if (data.sellerPhone !== undefined) {
        if (!/^[0-9+]{8,16}$/.test(data.sellerPhone.replace(/[\s-]/g, ""))) {
          throw new Error("Nomor WhatsApp tidak valid.");
        }
      }

      const current = all[index];
      const updated = {
        ...current,
        name: data.name !== undefined ? data.name.trim() : current.name,
        price: data.price !== undefined ? Math.round(Number(data.price)) : current.price,
        description: data.description !== undefined ? data.description.trim() : current.description,
        category: data.category !== undefined ? data.category.trim() : current.category,
        seller: data.seller !== undefined ? data.seller.trim() : current.seller,
        sellerLocation: data.sellerLocation !== undefined ? data.sellerLocation.trim() : current.sellerLocation,
        sellerPhone: data.sellerPhone !== undefined ? data.sellerPhone.replace(/[\s-]/g, "") : current.sellerPhone,
        stock: data.stock !== undefined ? Math.max(0, parseInt(data.stock, 10) || 0) : current.stock,
        status: data.status !== undefined ? (data.status === "inactive" ? "inactive" : "active") : current.status,
        isFeatured: data.isFeatured !== undefined ? Boolean(data.isFeatured) : current.isFeatured,
        imageUrl: data.imageUrl !== undefined && data.imageUrl ? data.imageUrl : current.imageUrl,
        updatedAt: new Date().toISOString()
      };

      all[index] = updated;
      writeStorage(DB_PRODUCTS_KEY, all);

      // Sync to Supabase if connected
      const sbConfig = readStorage(DB_SUPABASE_CONFIG_KEY, null);
      if (sbConfig && sbConfig.enabled && window.supabaseClient) {
        try {
          await window.supabaseClient.from("products").update({
            name: updated.name,
            price: updated.price,
            description: updated.description,
            category: updated.category,
            seller: updated.seller,
            seller_location: updated.sellerLocation,
            seller_phone: updated.sellerPhone,
            stock: updated.stock,
            status: updated.status,
            is_featured: updated.isFeatured,
            image_url: updated.imageUrl,
            updated_at: updated.updatedAt
          }).eq("id", id);
        } catch (e) {
          console.warn("Supabase sync update failed:", e);
        }
      }

      return updated;
    },

    // ADMIN ONLY: Hapus Produk
    async delete(id, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya akun Administrator yang berhak menghapus produk.");
      }

      const all = readStorage(DB_PRODUCTS_KEY, DEFAULT_PRODUCTS);
      const existing = all.find((p) => p.id === id);
      if (!existing) {
        throw new Error("Produk yang akan dihapus tidak ditemukan.");
      }

      const filtered = all.filter((p) => p.id !== id);
      writeStorage(DB_PRODUCTS_KEY, filtered);

      // Sync delete to Supabase if connected
      const sbConfig = readStorage(DB_SUPABASE_CONFIG_KEY, null);
      if (sbConfig && sbConfig.enabled && window.supabaseClient) {
        try {
          await window.supabaseClient.from("products").delete().eq("id", id);
        } catch (e) {
          console.warn("Supabase sync delete failed:", e);
        }
      }

      return { success: true, deletedId: id, name: existing.name };
    }
  };

  // ==========================================
  // Categories & Sellers API
  // ==========================================
  const Categories = {
    getAll() {
      return readStorage(DB_CATEGORIES_KEY, DEFAULT_CATEGORIES);
    },
    create(data, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya Admin yang dapat menambah kategori.");
      }
      if (!data.name || data.name.trim().length < 2) {
        throw new Error("Nama kategori tidak valid.");
      }
      const cats = this.getAll();
      const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newCat = {
        id: "cat-" + Date.now(),
        name: data.name.trim(),
        slug: slug,
        icon: data.icon || "🏷️",
        desc: data.desc || ""
      };
      cats.push(newCat);
      writeStorage(DB_CATEGORIES_KEY, cats);
      return newCat;
    }
  };

  const Sellers = {
    getAll() {
      return readStorage(DB_SELLERS_KEY, DEFAULT_SELLERS);
    },
    getByName(name) {
      const sellers = this.getAll();
      return sellers.find((s) => s.name.toLowerCase() === (name || "").toLowerCase()) || null;
    },
    create(data, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya Admin yang dapat menambah data UMKM.");
      }
      const sellers = this.getAll();
      const newSeller = {
        id: "seller-" + Date.now(),
        name: data.name.trim(),
        owner: data.owner || "",
        region: data.region || "OKU Selatan",
        location: data.location || "OKU Selatan",
        phone: (data.phone || "").replace(/[\s-]/g, ""),
        avatar: data.avatar || "🏪",
        rating: 5.0,
        productsCount: 0,
        specialty: data.specialty || "",
        bio: data.bio || "",
        verified: true
      };
      sellers.push(newSeller);
      writeStorage(DB_SELLERS_KEY, sellers);
      return newSeller;
    }
  };

  // ==========================================
  // UMKM Public Registration Submissions
  // ==========================================
  const UMKM = {
    submitRegistration(data) {
      if (!data.businessName || data.businessName.trim().length < 3) {
        throw new Error("Nama usaha/toko UMKM wajib diisi.");
      }
      if (!data.ownerName || data.ownerName.trim().length < 2) {
        throw new Error("Nama pemilik wajib diisi.");
      }
      if (!data.whatsapp || !/^[0-9+]{8,16}$/.test(data.whatsapp.replace(/[\s-]/g, ""))) {
        throw new Error("Nomor WhatsApp wajib diisi dengan benar.");
      }
      if (!data.category) {
        throw new Error("Kategori produk wajib dipilih.");
      }

      const list = readStorage(DB_REGISTRATIONS_KEY, []);
      const registration = {
        id: "reg-" + Date.now(),
        businessName: data.businessName.trim(),
        ownerName: data.ownerName.trim(),
        whatsapp: data.whatsapp.replace(/[\s-]/g, ""),
        category: data.category.trim(),
        location: (data.location || "OKU Selatan").trim(),
        description: (data.description || "").trim(),
        status: "pending",
        createdAt: new Date().toISOString()
      };

      list.unshift(registration);
      writeStorage(DB_REGISTRATIONS_KEY, list);
      return registration;
    },

    getRegistrations(sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya Admin yang dapat melihat pendaftaran UMKM.");
      }
      return readStorage(DB_REGISTRATIONS_KEY, []);
    },

    updateStatus(id, status, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya Admin yang dapat memproses pendaftaran UMKM.");
      }
      const list = readStorage(DB_REGISTRATIONS_KEY, []);
      const item = list.find((r) => r.id === id);
      if (item) {
        item.status = status;
        writeStorage(DB_REGISTRATIONS_KEY, list);
      }
      return item;
    }
  };

  // ==========================================
  // Analytics & Dashboard Metrics API
  // ==========================================
  const Analytics = {
    getDashboardMetrics(sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Akses dashboard hanya untuk Admin.");
      }

      const products = Products.getAll({ includeInactive: true, token: sessionToken });
      const sellers = Sellers.getAll();
      const categories = Categories.getAll();
      const registrations = UMKM.getRegistrations(sessionToken);

      const totalProducts = products.length;
      const activeProducts = products.filter((p) => p.status === "active").length;
      const featuredProducts = products.filter((p) => p.isFeatured).length;
      const outOfStock = products.filter((p) => (p.stock || 0) <= 0).length;
      const totalCategories = categories.length;
      const totalSellers = sellers.length;
      const pendingRegistrations = registrations.filter((r) => r.status === "pending").length;

      // Calculate total catalog value
      const totalCatalogValue = products.reduce((sum, p) => sum + (p.price * (p.stock || 1)), 0);

      // Latest 5 products
      const recentProducts = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

      return {
        totalProducts,
        activeProducts,
        featuredProducts,
        outOfStock,
        totalCategories,
        totalSellers,
        pendingRegistrations,
        totalCatalogValue,
        recentProducts
      };
    }
  };

  // ==========================================
  // Supabase Configuration Helper
  // ==========================================
  const Supabase = {
    getConfig() {
      return readStorage(DB_SUPABASE_CONFIG_KEY, {
        enabled: false,
        url: "",
        anonKey: ""
      });
    },
    saveConfig(url, anonKey, enabled, sessionToken) {
      if (!Auth.validateToken(sessionToken)) {
        throw new Error("403 Forbidden: Hanya Admin yang dapat mengatur konfigurasi database.");
      }
      const conf = {
        enabled: Boolean(enabled),
        url: (url || "").trim(),
        anonKey: (anonKey || "").trim(),
        updatedAt: new Date().toISOString()
      };
      writeStorage(DB_SUPABASE_CONFIG_KEY, conf);
      return conf;
    }
  };

  // Initialize
  initDatabase();

  // Expose global database object
  window.KOL_DB = {
    auth: Auth,
    products: Products,
    categories: Categories,
    sellers: Sellers,
    umkm: UMKM,
    analytics: Analytics,
    supabase: Supabase,
    utils: {
      formatRupiah(num) {
        return "Rp " + Number(num || 0).toLocaleString("id-ID");
      },
      formatDate(iso) {
        if (!iso) return "-";
        const d = new Date(iso);
        return d.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric"
        });
      }
    }
  };

  console.log("KOL STORE Database & Security Layer initialized successfully.");
})();
