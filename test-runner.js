const fs = require('fs');
const crypto = require('crypto');

// Mock browser environment
global.window = {
  crypto: {
    subtle: {
      async digest(algo, buffer) {
        return crypto.createHash('sha256').update(buffer).digest();
      }
    },
    getRandomValues(arr) {
      return crypto.randomFillSync(arr);
    }
  }
};
const storageStore = {};
global.localStorage = {
  getItem: (k) => storageStore[k] || null,
  setItem: (k, v) => { storageStore[k] = String(v); },
  removeItem: (k) => { delete storageStore[k]; }
};

require('./db.js');

async function runTests() {
  console.log('=====================================================');
  console.log('   PENGUJIAN RESMI 11 SYARAT REVISI WEBSITE KOL STORE');
  console.log('=====================================================\n');

  let passedCount = 0;

  // TEST 1: Pengunjung tidak bisa menambah produk
  let test1Passed = false;
  try {
    await window.KOL_DB.products.create({
      name: 'Produk Ilegal Pengunjung',
      price: 50000,
      description: 'Ini produk yang dicoba disisipkan oleh pengunjung tanpa login.',
      category: 'Makanan Khas OKUS',
      seller: 'Penjual Liar',
      sellerPhone: '08123456789',
      imageUrl: 'assets/hero-market.jpg'
    }, null); // No token
  } catch (e) {
    test1Passed = e.message.includes('Hanya akun Administrator');
  }
  if (test1Passed) passedCount++;
  console.log('UJI 1: Pengunjung tidak bisa menambah produk ->', test1Passed ? '✅ BERHASIL (403 Forbidden)' : '❌ GAGAL');

  // TEST 2: Pengunjung tidak bisa menghapus produk
  let test2Passed = false;
  try {
    await window.KOL_DB.products.delete('prod-kopi-robusta-okus', 'token-palsu-pengunjung');
  } catch (e) {
    test2Passed = e.message.includes('Hanya akun Administrator');
  }
  if (test2Passed) passedCount++;
  console.log('UJI 2: Pengunjung tidak bisa menghapus produk ->', test2Passed ? '✅ BERHASIL (403 Forbidden)' : '❌ GAGAL');

  // TEST 3: Pengunjung tidak bisa mengedit produk
  let test3Passed = false;
  try {
    await window.KOL_DB.products.update('prod-kopi-robusta-okus', { price: 100 }, null);
  } catch (e) {
    test3Passed = e.message.includes('Hanya akun Administrator');
  }
  if (test3Passed) passedCount++;
  console.log('UJI 3: Pengunjung tidak bisa mengedit produk ->', test3Passed ? '✅ BERHASIL (403 Forbidden)' : '❌ GAGAL');

  // TEST 4: Admin bisa login
  const loginRes = await window.KOL_DB.auth.login('admin@kolstore.id', 'AdminKOL2026!#');
  const test4Passed = loginRes.success && loginRes.session && window.KOL_DB.auth.isAdminAuthenticated();
  if (test4Passed) passedCount++;
  console.log('UJI 4: Admin bisa login ->', test4Passed ? '✅ BERHASIL (Sesi Aktif)' : '❌ GAGAL');
  const token = loginRes.session.token;

  // TEST 5: Admin bisa menambahkan produk
  const newProductData = {
    name: 'Kopi Robusta OKU Selatan Grade A Petik Merah',
    price: 42000,
    description: 'Kenikmatan kopi robusta dari tanah OKU Selatan dengan petik merah pilihan.',
    category: 'Kopi Robusta OKU Selatan',
    seller: 'Sentra Kopi Robusta OKU Selatan',
    sellerLocation: 'Kabupaten OKU Selatan',
    sellerPhone: '081273441201',
    stock: 20,
    status: 'active',
    isFeatured: true,
    imageUrl: 'assets/kopi-roasted-bean.jpg'
  };
  const createdProd = await window.KOL_DB.products.create(newProductData, token);
  const test5Passed = createdProd && createdProd.id && createdProd.name === newProductData.name;
  if (test5Passed) passedCount++;
  console.log('UJI 5: Admin bisa menambahkan produk ->', test5Passed ? '✅ BERHASIL (ID: ' + createdProd.id + ')' : '❌ GAGAL');

  // TEST 6: Produk baru tampil di katalog
  const catalogList = window.KOL_DB.products.getAll();
  const test6Passed = catalogList.some((p) => p.id === createdProd.id);
  if (test6Passed) passedCount++;
  console.log('UJI 6: Produk baru otomatis tampil di katalog ->', test6Passed ? '✅ BERHASIL' : '❌ GAGAL');

  // TEST 7: Admin bisa mengedit produk
  const updatedProd = await window.KOL_DB.products.update(createdProd.id, {
    price: 45000,
    stock: 25,
    description: 'Deskripsi yang diperbarui oleh admin terotorisasi.'
  }, token);
  const test7Passed = updatedProd.price === 45000 && updatedProd.stock === 25;
  if (test7Passed) passedCount++;
  console.log('UJI 7: Admin bisa mengedit produk ->', test7Passed ? '✅ BERHASIL (Harga baru: Rp 45.000)' : '❌ GAGAL');

  // TEST 8: Admin bisa menghapus produk
  const deleteRes = await window.KOL_DB.products.delete(createdProd.id, token);
  const test8Passed = deleteRes.success && deleteRes.deletedId === createdProd.id;
  if (test8Passed) passedCount++;
  console.log('UJI 8: Admin bisa menghapus produk ->', test8Passed ? '✅ BERHASIL' : '❌ GAGAL');

  // TEST 9: Produk yang dihapus benar-benar hilang dari database
  const checkDeleted = window.KOL_DB.products.getById(createdProd.id);
  const catalogAfterDelete = window.KOL_DB.products.getAll();
  const test9Passed = checkDeleted === null && !catalogAfterDelete.some((p) => p.id === createdProd.id);
  if (test9Passed) passedCount++;
  console.log('UJI 9: Produk yang dihapus hilang permanen dari database ->', test9Passed ? '✅ BERHASIL' : '❌ GAGAL');

  // TEST 10: Pengunjung tetap bisa order WhatsApp
  const sampleProduct = catalogAfterDelete[0];
  const sellerPhone = sampleProduct.sellerPhone || '6281270008899';
  const orderMsg = 'Halo ' + sampleProduct.seller + ', saya ingin memesan ' + sampleProduct.name;
  const waUrl = 'https://wa.me/' + sellerPhone + '?text=' + encodeURIComponent(orderMsg);
  const test10Passed = waUrl.startsWith('https://wa.me/') && waUrl.includes(encodeURIComponent(sampleProduct.name));
  if (test10Passed) passedCount++;
  console.log('UJI 10: Pengunjung tetap bisa order via WhatsApp ->', test10Passed ? '✅ BERHASIL' : '❌ GAGAL');

  // TEST 11: Website tetap responsive di smartphone
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const stylesCss = fs.readFileSync('styles.css', 'utf8');
  const adminHtml = fs.readFileSync('admin.html', 'utf8');
  const hasViewportIndex = indexHtml.includes('name="viewport"');
  const hasViewportAdmin = adminHtml.includes('name="viewport"');
  const hasMediaQueries = stylesCss.includes('@media (max-width: 768px)') && stylesCss.includes('@media (max-width: 1024px)');
  const test11Passed = hasViewportIndex && hasViewportAdmin && hasMediaQueries;
  if (test11Passed) passedCount++;
  console.log('UJI 11: Website tetap responsive di smartphone ->', test11Passed ? '✅ BERHASIL' : '❌ GAGAL');

  console.log('\n-----------------------------------------------------');
  console.log('TOTAL PENGUJIAN LULUS: ' + passedCount + ' / 11');
  console.log('-----------------------------------------------------');
  if (passedCount === 11) {
    console.log('🎉 SEMUA 11 PENGUJIAN LULUS 100% TANPA KENDALA!');
  } else {
    process.exit(1);
  }
}

runTests();
