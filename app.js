/**
 * OKUS MARKET — Official Digital Market KBM OKUS Lampung
 * Core JavaScript Application
 */

(() => {
  "use strict";

  // Storage Keys & Constants
  const STORAGE_CART_KEY = "okus_market_cart_v2";
  const STORAGE_CUSTOM_PRODUCTS_KEY = "okus_market_custom_products_v2";
  const ADMIN_WA_NUMBER = "6281270008899";

  // Verified Sellers / Mitra UMKM OKU Selatan
  const VERIFIED_SELLERS = [
    {
      id: "seller-kopi-ranau",
      name: "Kopi Ranau Lestari",
      owner: "Kang Ridwan & Kelompok Tani Ranau",
      region: "Banding Agung",
      location: "Desa Kota Batu, Kec. Banding Agung (Kawasan Danau Ranau)",
      phone: "6281273441201",
      avatar: "☕",
      rating: 4.9,
      productsCount: 4,
      specialty: "Kopi Robusta & Arabika Ranau Petik Merah",
      bio: "Kelompok tani kopi lereng Danau Ranau dan kaki Gunung Seminung pada ketinggian 900–1.400 mdpl. Menghasilkan biji kopi petik merah segar dengan proses natural, honey, dan full wash beraroma cokelat karamel khas.",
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
      productsCount: 3,
      specialty: "Lemang Bambu Bakar & Sambal Tempoyak",
      bio: "Usaha kuliner pusaka keluarga sejak tahun 1998 di Muaradua. Terkenal dengan lemang ketan pulen yang dibakar dalam bilah bambu dengan aroma asap daun pisang, serta sambal tempoyak durian Ranau asli yang pedas gurih.",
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
      productsCount: 3,
      specialty: "Kemplang Bakar & Kerupuk Ikan Belida",
      bio: "Pusat oleh-oleh kemplang panggang arang tradisional khas OKU Selatan. Dibuat dari olahan daging ikan sungai segar tanpa bahan pengawet kimia, disajikan lengkap dengan saus cuka terasi pedas manis asam yang bikin nagih.",
      verified: true
    },
    {
      id: "seller-gulo-puan",
      name: "Rumah Manisan Gulo Puan Ranau",
      owner: "Pak Syamsudin",
      region: "Banding Agung",
      location: "Dermaga Wisata Banding Agung, OKU Selatan",
      phone: "6285269004512",
      avatar: "🍯",
      rating: 5.0,
      productsCount: 2,
      specialty: "Gulo Puan Pusaka & Dodol Durian Ranau",
      bio: "Pelestari kuliner langka bangsawan Sumatera Selatan. Mengolah susu murni segar menjadi gulo puan bertekstur lembut karamel legit, serta dodol durian asli dari kebun durian lereng Seminung.",
      verified: true
    },
    {
      id: "seller-madu-hutan",
      name: "Madu Hutan Sialang Bukit Barisan",
      owner: "Bang Hasanudin",
      region: "Muaradua Kisam",
      location: "Desa Gunung Raya, Kec. Muaradua Kisam, OKU Selatan",
      phone: "6281377443321",
      avatar: "🐝",
      rating: 4.9,
      productsCount: 2,
      specialty: "Madu Murni Sialang & Lada Hitam Kisam",
      bio: "Komunitas pemanen madu lebah hutan liar pohon sialang (Apis Dorsata) di belantara Bukit Barisan OKUS. Menjamin kemurnian madu mentah tanpa campuran air, pemanis buatan, atau pemanasan tinggi.",
      verified: true
    },
    {
      id: "seller-tani-aren",
      name: "Tani Aren Alami Mekakau",
      owner: "Pak Darwin",
      region: "Mekakau Ilir",
      location: "Kec. Mekakau Ilir, OKU Selatan",
      phone: "6282289456710",
      avatar: "🌴",
      rating: 4.9,
      productsCount: 2,
      specialty: "Gula Semut Aren Organik & Nira Murni",
      bio: "Kelompok penyadap nira pohon aren liar pegunungan Mekakau. Mengeringkan dan mengkristalkan nira aren alami secara higienis menjadi gula semut organik yang wangi, gurih, dan berindeks glikemik rendah.",
      verified: true
    },
    {
      id: "seller-kriya-tapis",
      name: "Sentra Kriya Tapis & Anyaman Danau",
      owner: "Mbak Citra Permata",
      region: "Buay Sandang Aji",
      location: "Kec. Buay Sandang Aji, OKU Selatan",
      phone: "6281278119023",
      avatar: "🧵",
      rating: 4.9,
      productsCount: 2,
      specialty: "Sulam Benang Emas Motif Ranau & Anyaman Bambu",
      bio: "Pemberdayaan kaum perempuan dan ibu rumah tangga pengrajin sulam benang emas khas Lamban OKUS dan kerajinan anyaman bambu halus serbaguna untuk kebutuhan cinderamata serta dekorasi interior.",
      verified: true
    },
    {
      id: "seller-kbm-digital",
      name: "KBM OKUS Digital Creative",
      owner: "Tim Divisi Ekonomi Kreatif Mahasiswa KBM OKUS Lampung",
      region: "Lampung",
      location: "Rajabasa, Kota Bandar Lampung (Sekretariat KBM OKUS)",
      phone: "6281270008899",
      avatar: "⚡",
      rating: 5.0,
      productsCount: 2,
      specialty: "Desain Kemasan UMKM, Website & Pulsa KBM",
      bio: "Sayap ekonomi digital mahasiswa perantauan KBM OKUS di Lampung. Membantu digitalisasi kemasan produk UMKM, desain feed promosi, pembuatan website katalog daring, dan loket PPOB pulsa/token.",
      verified: true
    }
  ];

  // Default Initial Authentic Products from OKU Selatan
  const DEFAULT_PRODUCTS = [
    {
      id: "prod-kopi-ranau",
      title: "Kopi Robusta Ranau Sangrai Medium (Petik Merah 250g)",
      category: "Kopi Ranau & Minuman",
      region: "Banding Agung",
      price: 45000,
      unit: "250 gram / pouch ziplock",
      rating: 4.9,
      reviewsCount: 142,
      sold: 210,
      seller: "Kopi Ranau Lestari",
      sellerPhone: "6281273441201",
      location: "Banding Agung (Danau Ranau)",
      tag: "Unggulan Ranau",
      isGoldTag: true,
      image: "assets/kopi-ranau.jpg",
      desc: "Biji kopi robusta pilihan dari perkebunan vulkanik Danau Ranau di ketinggian 1.000 mdpl. Dipanen dengan metode petik merah sempurna, di-roasting dengan tingkat medium dark yang menghasilkan aroma cokelat karamel khas, acidity lembut, dan body yang tebal memikat lidah.",
      specs: {
        "Komposisi": "100% Robusta Fine Ranau Petik Merah",
        "Tingkat Sangrai": "Medium Dark Roast",
        "Bentuk": "Tersedia Biji / Bubuk Halus / Kasar",
        "Daya Tahan": "12 Bulan dalam kemasan kedap udara"
      }
    },
    {
      id: "prod-lemang-bambu",
      title: "Lemang Ketan Bambu Bakar Khas Ranau (Isi 3 Ruas)",
      category: "Makanan Khas OKUS",
      region: "Banding Agung",
      price: 35000,
      unit: "1 ikat (3 ruas bilah bambu)",
      rating: 4.9,
      reviewsCount: 98,
      sold: 240,
      seller: "Dapur Lemang Selabung",
      sellerPhone: "6281368925430",
      location: "Banding Agung, OKU Selatan",
      tag: "Resep Warisan",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
      desc: "Lemang tradisional khas Danau Ranau dibuat dari beras ketan pulen pilihan yang dimasak bersama santan kelapa kental gurih di dalam bilah bambu beralaskan daun pisang muda. Dibakar perlahan di atas bara api kayu keras menghasilkan aroma harum menggoda dan tekstur lembut legit.",
      specs: {
        "Bahan Baku": "Beras Ketan Putih, Santan Kental, Daun Pisang, Garam",
        "Penyajian": "Hangat / siap santap dengan cocolan kuah atau sambal tempoyak",
        "Kemasan": "Bilah bambu utuh dibungkus daun & plastik food-grade",
        "Daya Tahan": "3 hari suhu ruang, 7 hari di kulkas"
      }
    },
    {
      id: "prod-sambal-tempoyak",
      title: "Sambal Tempoyak Durian Asli OKUS (Jar 250g)",
      category: "Makanan Khas OKUS",
      region: "Muaradua",
      price: 40000,
      unit: "Jar kaca 250 gram",
      rating: 4.9,
      reviewsCount: 168,
      sold: 310,
      seller: "Dapur Lemang Selabung",
      sellerPhone: "6281368925430",
      location: "Muaradua, OKU Selatan",
      tag: "Best Seller",
      isGoldTag: true,
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80",
      desc: "Sambal tempoyak legendaris khas Sumatera Selatan dan OKU Selatan. Dibuat dari fermentasi daging durian Ranau kualitas super yang dimasak dengan racikan cabai merah segar, bawang, dan rempah rahasia. Rasanya pedas, gurih, sedikit asam segar durian yang sangat nikmat disajikan bersama nasi putih hangat dan ikan bakar.",
      specs: {
        "Komposisi": "Daging Durian Ranau Fermentasi, Cabai Merah, Bawang Merah, Minyak Nabati",
        "Tingkat Pedas": "Level Sedang - Pedas Gurih",
        "Kemasan": "Jar kedap udara bersegel higienis",
        "Daya Tahan": "1 bulan suhu ruang, 3 bulan di kulkas"
      }
    },
    {
      id: "prod-kemplang-tunu",
      title: "Kemplang Tunu Panggang Ikan Sungai Muaradua (Isi 20 + Sambal)",
      category: "Jajanan & Camilan",
      region: "Muaradua",
      price: 38000,
      unit: "1 bungkus isi 20 keping + cuka",
      rating: 4.8,
      reviewsCount: 185,
      sold: 420,
      seller: "Kemplang Tunu Mak Etek",
      sellerPhone: "6282181237890",
      location: "Muaradua, OKU Selatan",
      tag: "Khas Muaradua",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=700&q=80",
      desc: "Kerupuk kemplang tunu (panggang tanpa minyak) terbuat dari campuran daging ikan sungai segar Sungai Selabung dan tepung tapioka bermutu tinggi. Dipanggang di atas bara arang batok kelapa hingga mekar renyah sempurna, ditemani saus cuka terasi pedas manis asam yang kental dan aromatik.",
      specs: {
        "Komposisi": "Daging Ikan Sungai Segar, Tapioka, Bawang Putih, Garam, Bumbu Alami",
        "Kelengkapan": "Kemplang panggang 20 pcs + Sambal Cuka Terasi 1 botol",
        "Proses": "Dipanggang arang (Bebas Minyak Goreng)",
        "Daya Tahan": "2 Bulan jika disimpan rapat"
      }
    },
    {
      id: "prod-gulo-puan",
      title: "Gulo Puan Manisan Susu Kerbau Pusaka Ranau (200g)",
      category: "Makanan Khas OKUS",
      region: "Banding Agung",
      price: 55000,
      unit: "Toples higienis 200 gram",
      rating: 5.0,
      reviewsCount: 64,
      sold: 88,
      seller: "Rumah Manisan Gulo Puan Ranau",
      sellerPhone: "6285269004512",
      location: "Banding Agung, OKU Selatan",
      tag: "Kuliner Langka",
      isGoldTag: true,
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80",
      desc: "Gulo Puan merupakan makanan pusaka raja-raja dan bangsawan Sumatera Selatan masa lampau yang masih dilestarikan oleh masyarakat sekitar Danau Ranau. Diolah dari susu segar murni yang diaduk berjam-jam bersama gula aren dan gula tebu di kuali tembaga hingga membentuk karamel pasir lembut yang manis gurih lumer di mulut.",
      specs: {
        "Bahan": "100% Susu Segar Murni, Gula Aren Ranau, Gula Tebu",
        "Tekstur": "Pasir lembut berkaramel, lumer di lidah",
        "Rasa": "Manis legit gurih alami",
        "Daya Tahan": "3 Minggu suhu ruang, 2 bulan di lemari es"
      }
    },
    {
      id: "prod-mujair-asap",
      title: "Ikan Mujair Kumbang Asap Khas Danau Ranau (Isi 3 Ekor Vakum)",
      category: "Makanan Khas OKUS",
      region: "Banding Agung",
      price: 65000,
      unit: "Kemasan vakum 3 ekor",
      rating: 4.8,
      reviewsCount: 78,
      sold: 115,
      seller: "Kopi Ranau Lestari",
      sellerPhone: "6281273441201",
      location: "Banding Agung, OKU Selatan",
      tag: "Asli Danau Ranau",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
      desc: "Ikan Mujair Kumbang air tawar asli perairan jernih Danau Ranau yang terkenal dengan daging tebal, manis, dan tidak berbau lumpur. Diasap secara perlahan menggunakan kayu bakar pohon buah-buahan sehingga menghasilkan warna keemasan menggugah selera dan aroma asap yang memikat.",
      specs: {
        "Komposisi": "Ikan Mujair Kumbang Danau Ranau, Garam, Kunyit Alami",
        "Pengolahan": "Pengasapan tradisional higienis",
        "Kemasan": "Plastik vakum hampa udara (Siap Kirim Luar Kota)",
        "Daya Tahan": "7 hari suhu ruang, 3 bulan di freezer"
      }
    },
    {
      id: "prod-keripik-pisang",
      title: "Keripik Pisang Kepok Karamel Madu OKUS (Pouch 200g)",
      category: "Jajanan & Camilan",
      region: "Buay Rawan",
      price: 22000,
      unit: "Pouch 200 gram",
      rating: 4.8,
      reviewsCount: 140,
      sold: 380,
      seller: "Kemplang Tunu Mak Etek",
      sellerPhone: "6282181237890",
      location: "Buay Rawan, OKU Selatan",
      tag: "Camilan Favorit",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281699?auto=format&fit=crop&w=700&q=80",
      desc: "Keripik pisang kepok kuning renyah gurih hasil kebun warga OKU Selatan. Diiris tipis, digoreng dengan minyak kelapa berkualitas, lalu dibalut karamel gula aren cair dan madu hutan lokal. Sangat cocok untuk teman ngopi robusta Ranau di sore hari.",
      specs: {
        "Komposisi": "Pisang Kepok Kuning Pilihan, Gula Aren, Madu Hutan, Minyak Nabati",
        "Varian Rasa": "Karamel Madu Gurih Manis",
        "Kemasan": "Aluminium Foil Pouch dengan Zipper Rapat",
        "Daya Tahan": "4 Bulan"
      }
    },
    {
      id: "prod-dodol-durian",
      title: "Dodol Durian Ranau Asli Legit (Kemasan 300g)",
      category: "Jajanan & Camilan",
      region: "Banding Agung",
      price: 38000,
      unit: "Pack 300 gram",
      rating: 4.9,
      reviewsCount: 112,
      sold: 160,
      seller: "Rumah Manisan Gulo Puan Ranau",
      sellerPhone: "6285269004512",
      location: "Banding Agung, OKU Selatan",
      tag: "Oleh-oleh Khas",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80",
      desc: "Dodol durian khas Ranau dibuat dari paduan daging durian asli lereng Gunung Seminung yang manis legit berpadu tepung ketan dan santan kelapa kental. Diproses pengadukan tradisional selama 6 jam tanpa bahan pengawet atau pemanis sintetis.",
      specs: {
        "Komposisi": "Daging Durian Ranau Asli, Tepung Ketan, Santan, Gula Pasir, Gula Aren",
        "Tekstur": "Kenyal, lembut, tidak menempel di gigi",
        "Kemasan": "Kemasan kotak higienis bersekat",
        "Daya Tahan": "2 Bulan"
      }
    },
    {
      id: "prod-madu-hutan",
      title: "Madu Hutan Sialang Liar Suku Daya OKUS (Botol 500ml)",
      category: "Rempah & Hasil Alam",
      region: "Muaradua Kisam",
      price: 115000,
      unit: "Botol kaca 500 ml",
      rating: 4.9,
      reviewsCount: 94,
      sold: 135,
      seller: "Madu Hutan Sialang Bukit Barisan",
      sellerPhone: "6281377443321",
      location: "Muaradua Kisam, OKU Selatan",
      tag: "100% Organik Murni",
      isGoldTag: true,
      image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80",
      desc: "Madu mentah (raw honey) murni hasil panen lestari dari sarang lebah hutan liar raksasa (Apis Dorsata) di pohon sialang kawasan hutan perbukitan Muaradua Kisam. Mengandung bee pollen, propolis alami, dan antioksidan tinggi untuk menjaga daya tahan tubuh keluarga.",
      specs: {
        "Sumber Nektar": "Multiflora Hutan Tropis Bukit Barisan Selatan",
        "Kadar Air": "Alami tanpa proses pemasakan/pengurangan kadar air paksa",
        "Kemasan": "Botol kaca tebal dengan seal pengaman tutup",
        "Daya Tahan": "Tidak terbatas (simpan di suhu ruang kering)"
      }
    },
    {
      id: "prod-lada-hitam",
      title: "Lada Hitam Butir Pilihan Muaradua Kisam (Vakum 250g)",
      category: "Rempah & Hasil Alam",
      region: "Muaradua Kisam",
      price: 38000,
      unit: "Pack vakum 250 gram",
      rating: 4.8,
      reviewsCount: 120,
      sold: 190,
      seller: "Madu Hutan Sialang Bukit Barisan",
      sellerPhone: "6281377443321",
      location: "Muaradua Kisam, OKU Selatan",
      tag: "Kualitas Ekspor",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
      desc: "Lada hitam kualitas super asal perbukitan Muaradua Kisam. Butirannya padat, berisi, dan dikeringkan secara alami di bawah sinar matahari tropis. Memiliki aroma pedas yang sangat kuat dan wangi, cocok sebagai bumbu dapur nusantara maupun hidangan daging.",
      specs: {
        "Komposisi": "100% Lada Hitam Butir (Piper nigrum) Grade A",
        "Karakteristik": "Kadar air rendah, aroma tajam, butir bulat utuh",
        "Kemasan": "Plastik vakum menjaga kesegaran minyak atsiri",
        "Daya Tahan": "18 Bulan"
      }
    },
    {
      id: "prod-gula-aren",
      title: "Gula Semut Aren Organik Mekakau Ilir (Pouch 250g)",
      category: "Rempah & Hasil Alam",
      region: "Mekakau Ilir",
      price: 29000,
      unit: "Pouch 250 gram",
      rating: 4.9,
      reviewsCount: 88,
      sold: 145,
      seller: "Tani Aren Alami Mekakau",
      sellerPhone: "6282289456710",
      location: "Mekakau Ilir, OKU Selatan",
      tag: "Pemanis Sehat",
      isGoldTag: false,
      image: "https://images.unsplash.com/photo-1607672632458-9eb56696200b?auto=format&fit=crop&w=700&q=80",
      desc: "Gula aren kristal (gula semut) organik diolah dari nira segar pohon aren liar hutan perbukitan Mekakau Ilir. Diproduksi secara higienis oleh para petani lokal. Memiliki rasa manis legit beraroma karamel alami dengan indeks glikemik yang lebih bersahabat.",
      specs: {
        "Bahan": "100% Nira Pohon Enau / Aren Murni",
        "Bentuk": "Butiran kristal halus mudah larut",
        "Penggunaan": "Pemanis kopi, teh, bumbu masak, dan adonan kue",
        "Daya Tahan": "12 Bulan"
      }
    },
    {
      id: "prod-kain-tapis",
      title: "Kain Selendang Sulam Benang Emas Motif Ranau (Sulam Lamban)",
      category: "Kriya & Souvenir",
      region: "Buay Sandang Aji",
      price: 145000,
      unit: "1 set selendang + box kado",
      rating: 4.9,
      reviewsCount: 52,
      sold: 72,
      seller: "Sentra Kriya Tapis & Anyaman Danau",
      sellerPhone: "6281278119023",
      location: "Buay Sandang Aji, OKU Selatan",
      tag: "Karya Pengrajin",
      isGoldTag: true,
      image: "assets/umkm-kriya.jpg",
      desc: "Karya seni kriya tenun dan sulam benang emas khas OKU Selatan dan Lampung. Menampilkan ornamen motif perahu Danau Ranau dan pucuk rebung tradisional. Dikerjakan dengan ketelitian tinggi oleh pengrajin perempuan Buay Sandang Aji, cocok untuk busana adat, pesta, maupun cenderamata bernilai seni tinggi.",
      specs: {
        "Bahan": "Kain Tenun Lembut dipadu Benang Emas Metalik Premium",
        "Ukuran": "Panjang 180 cm, Lebar 35 cm",
        "Kelengkapan": "Dus kemasan eksklusif bertema budaya OKU Selatan",
        "Perawatan": "Cuci kering / cuci tangan tanpa pemeras mesin"
      }
    },
    {
      id: "prod-anyaman-bambu",
      title: "Bakul & Keranjang Anyaman Bambu Halus Buay Sandang Aji (Set isi 2)",
      category: "Kriya & Souvenir",
      region: "Buay Sandang Aji",
      price: 68000,
      unit: "1 set isi 2 ukuran (Sedang & Besar)",
      rating: 4.8,
      reviewsCount: 41,
      sold: 56,
      seller: "Sentra Kriya Tapis & Anyaman Danau",
      sellerPhone: "6281278119023",
      location: "Buay Sandang Aji, OKU Selatan",
      tag: "Ramah Lingkungan",
      isGoldTag: false,
      image: "assets/umkm-kriya.jpg",
      desc: "Keranjang dan bakul serbaguna dianyam rapat dari bilah bambu tali pilihan yang telah diawetkan secara alami ضد rayap dan jamur. Sangat cantik difungsikan sebagai wadah buah, hampers hari raya, tempat kue jajanan pasar, maupun hiasan meja bernuansa etnik.",
      specs: {
        "Bahan": "Bambu Tali Pilihan OKU Selatan",
        "Ukuran": "Diameter 22 cm dan Diameter 26 cm",
        "Finishing": "Pernis bening food-safe ramah lingkungan",
        "Daya Tahan": "Awet bertahun-tahun jika disimpan di tempat kering"
      }
    },
    {
      id: "prod-arabika-seminung",
      title: "Kopi Arabika Gunung Seminung Ranau (Specialty 200g)",
      category: "Kopi Ranau & Minuman",
      region: "Banding Agung",
      price: 62000,
      unit: "Pouch 200 gram",
      rating: 4.9,
      reviewsCount: 68,
      sold: 110,
      seller: "Kopi Ranau Lestari",
      sellerPhone: "6281273441201",
      location: "Banding Agung, OKU Selatan",
      tag: "Single Origin",
      isGoldTag: true,
      image: "assets/kopi-ranau.jpg",
      desc: "Biji kopi arabika langka yang dipanen dari lereng atas Gunung Seminung berketinggian 1.350 meter di atas permukaan laut. Menghadirkan profil rasa unik dengan sentuhan aroma bunga kopi, manis gula tebu alami, serta keasaman sitrus segar yang elegan saat diseduh V60 atau Japanese Iced Coffee.",
      specs: {
        "Varietas": "Kartika & Sigarar Utang Gunung Seminung",
        "Proses": "Full Wash Process",
        "Roast Level": "Light to Medium Roast",
        "Daya Tahan": "12 Bulan"
      }
    },
    {
      id: "prod-jasa-desain-kemasan",
      title: "Jasa Desain Label Kemasan & Logo UMKM OKUS",
      category: "Produk Digital KBM",
      region: "Lampung",
      price: 95000,
      unit: "Paket Desain Siap Cetak (3 File Master)",
      rating: 4.9,
      reviewsCount: 38,
      sold: 64,
      seller: "KBM OKUS Digital Creative",
      sellerPhone: "6281270008899",
      location: "Bandar Lampung (KBM OKUS)",
      tag: "Bina UMKM",
      isGoldTag: false,
      image: "assets/digital-produk.jpg",
      desc: "Layanan kreatif mahasiswa KBM OKUS untuk membantu para pelaku UMKM daerah memiliki identitas kemasan yang menarik, modern, dan bernilai jual tinggi. Termasuk desain logo usaha, stiker label kemasan toples/pouch, dan panduan cetak ekonomis.",
      specs: {
        "Hasil": "File Master CDR/AI, PDF Siap Cetak, PNG Transparan HD",
        "Waktu Pengerjaan": "2 - 3 Hari Kerja",
        "Revisi": "Gratis 3 kali revisi minor",
        "Konsultasi": "Diskusi langsung via WhatsApp dengan tim desainer KBM"
      }
    },
    {
      id: "prod-jasa-website-katalog",
      title: "Pembuatan Website Katalog UMKM Terintegrasi WhatsApp",
      category: "Produk Digital KBM",
      region: "Lampung",
      price: 350000,
      unit: "Website Responsif Siap Pakai",
      rating: 5.0,
      reviewsCount: 29,
      sold: 48,
      seller: "KBM OKUS Digital Creative",
      sellerPhone: "6281270008899",
      location: "Bandar Lampung & Muaradua",
      tag: "Go Digital",
      isGoldTag: true,
      image: "assets/digital-produk.jpg",
      desc: "Pembuatan halaman web profil usaha dan etalase digital profesional bagi produk lokal OKU Selatan. Dilengkapi tombol order otomatis ke WhatsApp, integrasi Google Maps lokasi toko, galeri produk berkecepatan tinggi, dan tampilan responsif di HP.",
      specs: {
        "Fitur": "Domain nama usaha, Hosting Cepat, Tombol Chat WA, Katalog Produk",
        "Waktu Selesai": "3 Hari Kerja",
        "Pendampingan": "Gratis panduan input produk & update konten",
        "Garansi": "Garansi sistem aktif 1 tahun penuh"
      }
    }
  ];

  // Application State
  const state = {
    search: "",
    category: "all",
    region: "all",
    sort: "featured",
    selectedSeller: null,
    customProducts: loadStorage(STORAGE_CUSTOM_PRODUCTS_KEY, []),
    cart: loadStorage(STORAGE_CART_KEY, []),
    modalDetailQty: 1
  };

  // Cached DOM Elements
  const els = {
    siteHeader: document.getElementById("siteHeader"),
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    mobileToggleBtn: document.getElementById("mobileToggleBtn"),
    mobileNav: document.getElementById("mobileNav"),
    mobileSearchForm: document.getElementById("mobileSearchForm"),
    mobileSearchInput: document.getElementById("mobileSearchInput"),
    mobileOpenSellBtn: document.getElementById("mobileOpenSellBtn"),
    openSellModalBtn: document.getElementById("openSellModalBtn"),
    bottomSellBtn: document.getElementById("bottomSellBtn"),
    heroQuickOrderBtn: document.getElementById("heroQuickOrderBtn"),
    spotlightOrderBtn: document.getElementById("spotlightOrderBtn"),
    openAboutModalBtn: document.getElementById("openAboutModalBtn"),
    categoryCardsGrid: document.getElementById("categoryCardsGrid"),
    sortSelect: document.getElementById("sortSelect"),
    categoryBar: document.getElementById("categoryBar"),
    regionPills: document.getElementById("regionPills"),
    resultsCount: document.getElementById("resultsCount"),
    searchIndicator: document.getElementById("searchIndicator"),
    searchQueryText: document.getElementById("searchQueryText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    productGrid: document.getElementById("productGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    sellersGrid: document.getElementById("sellersGrid"),
    metricProductsCount: document.getElementById("metricProductsCount"),
    metricSellersCount: document.getElementById("metricSellersCount"),
    chipCountAll: document.getElementById("chipCountAll"),
    faqAccordion: document.getElementById("faqAccordion"),

    // Cart Elements
    cartCountBadge: document.getElementById("cartCountBadge"),
    bottomCartBadge: document.getElementById("bottomCartBadge"),
    openCartBtn: document.getElementById("openCartBtn"),
    bottomBarCartBtn: document.getElementById("bottomBarCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    drawerSubtitle: document.getElementById("drawerSubtitle"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    checkoutForm: document.getElementById("checkoutForm"),
    buyerName: document.getElementById("buyerName"),
    buyerPhone: document.getElementById("buyerPhone"),
    buyerAddress: document.getElementById("buyerAddress"),
    paymentMethod: document.getElementById("paymentMethod"),
    orderNotes: document.getElementById("orderNotes"),

    // Modals
    detailModal: document.getElementById("detailModal"),
    detailContent: document.getElementById("detailContent"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    sellerModal: document.getElementById("sellerModal"),
    sellerModalContent: document.getElementById("sellerModalContent"),
    closeSellerModalBtn: document.getElementById("closeSellerModalBtn"),
    sellModal: document.getElementById("sellModal"),
    sellForm: document.getElementById("sellForm"),
    closeSellBtn: document.getElementById("closeSellBtn"),
    aboutModal: document.getElementById("aboutModal"),
    closeAboutModalBtn: document.getElementById("closeAboutModalBtn"),
    orderModal: document.getElementById("orderModal"),
    closeOrderBtn: document.getElementById("closeOrderBtn"),
    orderSummaryText: document.getElementById("orderSummaryText"),
    waOrderLink: document.getElementById("waOrderLink"),
    copyOrderBtn: document.getElementById("copyOrderBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  // Utilities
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
      // Ignore quota exceptions
    }
  }

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2800);
  }

  function getAllProducts() {
    return [...state.customProducts, ...DEFAULT_PRODUCTS];
  }

  function getProductById(id) {
    return getAllProducts().find((p) => p.id === id) || null;
  }

  function getSellerByName(name) {
    return VERIFIED_SELLERS.find((s) => s.name.toLowerCase() === (name || "").toLowerCase()) || null;
  }

  // Update Header Metric Counters
  function updateMetrics() {
    const total = getAllProducts().length;
    if (els.metricProductsCount) els.metricProductsCount.textContent = `${total}+`;
    if (els.chipCountAll) els.chipCountAll.textContent = total;
    if (els.metricSellersCount) els.metricSellersCount.textContent = VERIFIED_SELLERS.length;
  }

  // Cart Badge Counter
  function updateCartBadges() {
    const count = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    if (els.cartCountBadge) els.cartCountBadge.textContent = count;
    if (els.bottomCartBadge) els.bottomCartBadge.textContent = count;
  }

  // ==========================================================================
  // Render Product Catalog
  // ==========================================================================
  function renderCatalog() {
    let prods = getAllProducts();

    // Filter: Search Query
    const query = state.search.trim().toLowerCase();
    if (query) {
      prods = prods.filter((p) => {
        return (
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.seller.toLowerCase().includes(query) ||
          p.region.toLowerCase().includes(query) ||
          (p.desc && p.desc.toLowerCase().includes(query))
        );
      });
      if (els.searchIndicator && els.searchQueryText) {
        els.searchIndicator.classList.remove("hidden");
        els.searchQueryText.textContent = state.search;
      }
    } else {
      if (els.searchIndicator) els.searchIndicator.classList.add("hidden");
    }

    // Filter: Category
    if (state.category !== "all") {
      prods = prods.filter((p) => p.category === state.category);
    }

    // Filter: Region
    if (state.region !== "all") {
      prods = prods.filter((p) => p.region.toLowerCase() === state.region.toLowerCase());
    }

    // Filter: Specific Seller (if clicked from seller profile)
    if (state.selectedSeller) {
      prods = prods.filter((p) => p.seller.toLowerCase() === state.selectedSeller.toLowerCase());
    }

    // Sort
    if (state.sort === "price-asc") {
      prods.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      prods.sort((a, b) => b.price - a.price);
    } else if (state.sort === "popular") {
      prods.sort((a, b) => (b.sold || 0) - (a.sold || 0));
    } else if (state.sort === "rating") {
      prods.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else {
      // Default / Featured
      prods.sort((a, b) => (b.sold || 0) + (b.rating || 0) * 10 - ((a.sold || 0) + (a.rating || 0) * 10));
    }

    // Results Count & Reset Button State
    if (els.resultsCount) {
      els.resultsCount.textContent = `Menampilkan ${prods.length} produk pilihan`;
    }

    const isFiltered = state.search || state.category !== "all" || state.region !== "all" || state.selectedSeller;
    if (els.resetFiltersBtn) {
      if (isFiltered) {
        els.resetFiltersBtn.classList.remove("hidden");
      } else {
        els.resetFiltersBtn.classList.add("hidden");
      }
    }

    // Render Grid or Empty State
    if (prods.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    els.productGrid.innerHTML = prods
      .map((item) => {
        const tagHtml = item.tag
          ? `<span class="badge-tag-top ${item.isGoldTag ? "gold" : ""}">${escapeHtml(item.tag)}</span>`
          : "";

        return `
          <article class="product-card" data-id="${item.id}">
            <div class="product-img-box" onclick="window.okusApp.openDetail('${item.id}')">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.title)}"
                class="product-img"
                loading="lazy"
                onerror="this.onerror=null;this.src='assets/hero-market.jpg';"
              />
              ${tagHtml}
              <button
                type="button"
                class="btn-card-cart-quick"
                onclick="event.stopPropagation(); window.okusApp.addToCart('${item.id}', 1)"
                title="Tambah ke keranjang"
                aria-label="Tambah ${escapeHtml(item.title)} ke keranjang"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </button>
            </div>

            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-region">📍 ${escapeHtml(item.region)}</span>
                <span class="product-rating">★ ${Number(item.rating || 5.0).toFixed(1)} <small style="color:#64748b;font-weight:600">(${item.sold || 0} terjual)</small></span>
              </div>

              <h3 class="product-title" onclick="window.okusApp.openDetail('${item.id}')">
                ${escapeHtml(item.title)}
              </h3>

              <div class="product-seller-link" onclick="window.okusApp.openSellerProfile('${escapeHtml(item.seller)}')">
                <span>🏪 ${escapeHtml(item.seller)}</span>
                <span class="seller-badge-mini">Binaan KBM</span>
              </div>

              <p class="product-desc-snippet">${escapeHtml(item.desc || "")}</p>

              <div class="product-footer">
                <div class="price-row">
                  <span class="product-price">${formatRupiah(item.price)}</span>
                  <span class="product-unit">${escapeHtml(item.unit || "")}</span>
                </div>

                <div class="product-actions">
                  <button
                    type="button"
                    class="btn-detail"
                    onclick="window.okusApp.openDetail('${item.id}')"
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    class="btn-wa-card"
                    onclick="window.okusApp.quickOrderWA('${item.id}')"
                    title="Pesan langsung ke WhatsApp penjual"
                  >
                    <span>Pesan via WA</span>
                    <span aria-hidden="true">💬</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // Render Verified Sellers / Mitra UMKM
  // ==========================================================================
  function renderSellers() {
    if (!els.sellersGrid) return;

    els.sellersGrid.innerHTML = VERIFIED_SELLERS.map((seller) => {
      return `
        <div class="seller-card">
          <div class="seller-header-row">
            <div class="seller-avatar" aria-hidden="true">${seller.avatar}</div>
            <div class="seller-title-block">
              <h3>${escapeHtml(seller.name)}</h3>
              <span class="seller-owner">${escapeHtml(seller.owner)}</span>
              <div class="seller-badge-verified">
                <span aria-hidden="true">✓</span> Mitra Resmi KBM
              </div>
            </div>
          </div>

          <div class="seller-location-pill">
            <span>📍 ${escapeHtml(seller.region)}, OKU Selatan</span>
          </div>

          <p class="seller-bio">${escapeHtml(seller.bio)}</p>

          <div class="seller-stats-strip">
            <span>Rating: <strong>★ ${seller.rating.toFixed(1)}</strong></span>
            <span>Spesialisasi: <strong>${escapeHtml(seller.specialty.split("&")[0].trim())}</strong></span>
          </div>

          <div class="seller-actions">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              onclick="window.okusApp.openSellerProfile('${escapeHtml(seller.name)}')"
            >
              Lihat Profil
            </button>
            <a
              href="https://wa.me/${seller.phone}?text=Halo%20Kak%20${encodeURIComponent(seller.name)},%20saya%20melihat%20toko%20Anda%20di%20OKUS%20MARKET%20KBM%20OKUS.%20Boleh%20tanya%20produk%20khas%20Anda?"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-wa btn-sm"
            >
              Chat WA
            </a>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==========================================================================
  // Product Detail Modal
  // ==========================================================================
  function openProductDetail(id) {
    const item = getProductById(id);
    if (!item) return;

    state.modalDetailQty = 1;
    const sellerObj = getSellerByName(item.seller);
    const sellerPhone = item.sellerPhone || (sellerObj ? sellerObj.phone : ADMIN_WA_NUMBER);

    let specsHtml = "";
    if (item.specs && typeof item.specs === "object") {
      specsHtml = Object.entries(item.specs)
        .map(([k, v]) => `<div><strong>${escapeHtml(k)}:</strong> <span>${escapeHtml(v)}</span></div>`)
        .join("");
    }

    els.detailContent.innerHTML = `
      <div class="detail-img-box">
        <img
          src="${escapeHtml(item.image)}"
          alt="${escapeHtml(item.title)}"
          class="detail-main-img"
          onerror="this.onerror=null;this.src='assets/hero-market.jpg';"
        />
        <div class="detail-badge-verif">
          ✓ Produk Terverifikasi KBM OKUS Lampung
        </div>
      </div>

      <div class="detail-info-box">
        <span class="detail-kicker">${escapeHtml(item.category)} • 📍 ${escapeHtml(item.region)}</span>
        <h2 class="detail-title" id="detailTitle">${escapeHtml(item.title)}</h2>
        <div class="detail-price" id="modalDetailPrice">${formatRupiah(item.price)}</div>

        <div class="detail-seller-box">
          <div class="detail-seller-info">
            <strong>🏪 ${escapeHtml(item.seller)}</strong>
            <small>📍 ${escapeHtml(item.location || item.region + ", OKU Selatan")}</small>
          </div>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            onclick="window.okusApp.openSellerProfile('${escapeHtml(item.seller)}')"
          >
            Profil Toko
          </button>
        </div>

        <div class="detail-desc-block">
          <p>${escapeHtml(item.desc || "")}</p>
        </div>

        ${specsHtml ? `<div class="detail-specs">${specsHtml}</div>` : ""}

        <div class="detail-qty-row">
          <span>Jumlah Pesanan:</span>
          <div class="cart-qty-ctrl">
            <button type="button" class="btn-qty" id="modalQtyMinus" aria-label="Kurangi jumlah">−</button>
            <span class="qty-val" id="modalQtyVal">1</span>
            <button type="button" class="btn-qty" id="modalQtyPlus" aria-label="Tambah jumlah">＋</button>
          </div>
          <span id="modalSubtotalLive" style="font-size:0.95rem; font-weight:800; color:#064e3b; margin-left:auto;">
            ${formatRupiah(item.price)}
          </span>
        </div>

        <div class="detail-actions">
          <button
            type="button"
            class="btn btn-wa btn-lg"
            id="modalOrderWaBtn"
          >
            <span>Pesan Langsung via WhatsApp Penjual</span>
            <span aria-hidden="true">💬</span>
          </button>

          <button
            type="button"
            class="btn btn-secondary btn-lg"
            id="modalAddToCartBtn"
          >
            <span>＋ Tambah ke Keranjang Belanja</span>
          </button>
        </div>
      </div>
    `;

    // Modal Qty Listeners
    const minusBtn = document.getElementById("modalQtyMinus");
    const plusBtn = document.getElementById("modalQtyPlus");
    const qtyValEl = document.getElementById("modalQtyVal");
    const subtotalLiveEl = document.getElementById("modalSubtotalLive");
    const orderWaBtn = document.getElementById("modalOrderWaBtn");
    const addToCartBtn = document.getElementById("modalAddToCartBtn");

    function updateModalCalc() {
      if (qtyValEl) qtyValEl.textContent = state.modalDetailQty;
      const sub = item.price * state.modalDetailQty;
      if (subtotalLiveEl) subtotalLiveEl.textContent = formatRupiah(sub);
    }

    if (minusBtn) {
      minusBtn.onclick = () => {
        if (state.modalDetailQty > 1) {
          state.modalDetailQty--;
          updateModalCalc();
        }
      };
    }

    if (plusBtn) {
      plusBtn.onclick = () => {
        state.modalDetailQty++;
        updateModalCalc();
      };
    }

    if (orderWaBtn) {
      orderWaBtn.onclick = () => {
        const qty = state.modalDetailQty;
        const total = item.price * qty;
        const msg =
          `Halo Kak *${item.seller}*,\n` +
          `Saya ingin memesan produk dari *OKUS MARKET* (KBM OKUS Lampung):\n\n` +
          `• Produk: *${item.title}*\n` +
          `• Jumlah: ${qty} (${item.unit || "item"})\n` +
          `• Total Harga: ${formatRupiah(total)}\n\n` +
          `Mohon informasi ketersediaan stok dan biaya ongkir ke alamat saya. Terima kasih! 🙏`;

        const waUrl = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, "_blank");
        showToast("Membuka obrolan WhatsApp dengan penjual...");
      };
    }

    if (addToCartBtn) {
      addToCartBtn.onclick = () => {
        addToCart(item.id, state.modalDetailQty);
        els.detailModal.classList.add("hidden");
        showToast(`Ditambahkan ${state.modalDetailQty}x ${item.title} ke keranjang!`);
      };
    }

    els.detailModal.classList.remove("hidden");
  }

  // Quick Order WA directly from Product Card
  function quickOrderWA(id) {
    const item = getProductById(id);
    if (!item) return;

    const sellerObj = getSellerByName(item.seller);
    const sellerPhone = item.sellerPhone || (sellerObj ? sellerObj.phone : ADMIN_WA_NUMBER);

    const msg =
      `Halo Kak *${item.seller}*,\n` +
      `Saya ingin memesan dari *OKUS MARKET* (KBM OKUS Lampung):\n` +
      `• Produk: *${item.title}*\n` +
      `• Harga: ${formatRupiah(item.price)} (${item.unit || "item"})\n` +
      `• Jumlah: 1\n\n` +
      `Bisa dibantu proses pesanan dan info ongkos kirimnya? Terima kasih! 🙏`;

    const waUrl = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");
    showToast(`Membuka WhatsApp ${item.seller}...`);
  }

  // ==========================================================================
  // Seller Profile Modal & Store Filtering
  // ==========================================================================
  function openSellerProfile(sellerName) {
    const seller = getSellerByName(sellerName);
    const prods = getAllProducts().filter((p) => p.seller.toLowerCase() === sellerName.toLowerCase());

    const phone = seller ? seller.phone : ADMIN_WA_NUMBER;
    const location = seller ? seller.location : "OKU Selatan";
    const bio = seller ? seller.bio : `Pelaku UMKM terdaftar di OKUS MARKET binaan KBM OKUS Lampung.`;
    const avatar = seller ? seller.avatar : "🏪";
    const rating = seller ? seller.rating.toFixed(1) : "4.9";

    const prodsListHtml = prods.length
      ? prods
          .map(
            (p) => `
          <div class="product-card" style="margin-bottom:0">
            <div class="product-img-box" onclick="window.okusApp.openDetail('${p.id}')">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="product-img" onerror="this.onerror=null;this.src='assets/hero-market.jpg';" />
            </div>
            <div class="product-body">
              <h4 class="product-title" onclick="window.okusApp.openDetail('${p.id}')">${escapeHtml(p.title)}</h4>
              <div class="product-price" style="margin-bottom:0.6rem">${formatRupiah(p.price)}</div>
              <button type="button" class="btn btn-wa btn-sm btn-full" onclick="window.okusApp.quickOrderWA('${p.id}')">Pesan via WA</button>
            </div>
          </div>
        `
          )
          .join("")
      : `<p style="color:#64748b;grid-column:1/-1;">Belum ada produk tambahan dari toko ini.</p>`;

    els.sellerModalContent.innerHTML = `
      <div class="seller-modal-head">
        <div class="seller-modal-avatar" aria-hidden="true">${avatar}</div>
        <div class="seller-modal-details">
          <h3 id="sellerModalTitle">${escapeHtml(sellerName)}</h3>
          <p>📍 ${escapeHtml(location)}</p>
          <div style="display:flex;gap:0.75rem;align-items:center;margin-top:0.35rem">
            <span class="badge-gold">★ ${rating} Rating Toko</span>
            <span style="font-size:0.78rem;font-weight:700;color:#047857;">✓ Mitra Terverifikasi KBM OKUS</span>
          </div>
        </div>
        <div style="margin-left:auto;">
          <a
            href="https://wa.me/${phone}?text=Halo%20${encodeURIComponent(sellerName)},%20saya%20melihat%20profil%20toko%20Anda%20di%20OKUS%20MARKET."
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-wa btn-sm"
          >
            Chat WhatsApp Toko
          </a>
        </div>
      </div>

      <div class="seller-modal-bio">
        <strong>Cerita &amp; Profil UMKM:</strong>
        <p style="margin-top:0.35rem">${escapeHtml(bio)}</p>
      </div>

      <div class="seller-modal-prods-title">
        Koleksi Produk dari ${escapeHtml(sellerName)} (${prods.length})
      </div>

      <div class="seller-prods-grid">
        ${prodsListHtml}
      </div>

      <div style="margin-top:1.5rem;text-align:center;">
        <button
          type="button"
          class="btn btn-secondary btn-full"
          id="btnFilterOnlyThisSeller"
        >
          Tampilkan Seluruh Produk Toko Ini di Katalog Utama
        </button>
      </div>
    `;

    document.getElementById("btnFilterOnlyThisSeller").onclick = () => {
      state.selectedSeller = sellerName;
      els.sellerModal.classList.add("hidden");
      renderCatalog();
      const catEl = document.getElementById("katalog");
      if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
      showToast(`Menampilkan produk dari ${sellerName}`);
    };

    els.sellerModal.classList.remove("hidden");
  }

  // ==========================================================================
  // Shopping Cart Management
  // ==========================================================================
  function addToCart(productId, qty = 1) {
    const item = getProductById(productId);
    if (!item) return;

    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        seller: item.seller,
        sellerPhone: item.sellerPhone,
        unit: item.unit,
        qty: qty
      });
    }

    saveStorage(STORAGE_CART_KEY, state.cart);
    updateCartBadges();
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveStorage(STORAGE_CART_KEY, state.cart);
    updateCartBadges();
    renderCart();
    showToast("Produk dihapus dari keranjang");
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId);
      return;
    }

    saveStorage(STORAGE_CART_KEY, state.cart);
    updateCartBadges();
    renderCart();
  }

  function renderCart() {
    const totalItems = state.cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

    if (els.drawerSubtitle) {
      els.drawerSubtitle.textContent = `${totalItems} item dipilih`;
    }
    if (els.cartSubtotal) {
      els.cartSubtotal.textContent = formatRupiah(subtotal);
    }

    if (state.cart.length === 0) {
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty-text">
          <div style="font-size:3rem;margin-bottom:0.75rem">🛒</div>
          <p><strong>Keranjang Masih Kosong</strong></p>
          <small>Jelajahi jajanan dan kopi khas OKUS lalu klik tombol tambah ke keranjang.</small>
        </div>
      `;
      return;
    }

    els.cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        return `
          <div class="cart-item-card">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="cart-item-img" onerror="this.onerror=null;this.src='assets/hero-market.jpg';" />
            <div class="cart-item-info">
              <h4 class="cart-item-title">${escapeHtml(item.title)}</h4>
              <div class="cart-item-seller">🏪 ${escapeHtml(item.seller)}</div>
              <div class="cart-item-price">${formatRupiah(item.price * item.qty)}</div>
              <div class="cart-qty-ctrl">
                <button type="button" class="btn-qty" onclick="window.okusApp.updateCartQty('${item.id}', -1)" aria-label="Kurangi jumlah">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="btn-qty" onclick="window.okusApp.updateCartQty('${item.id}', 1)" aria-label="Tambah jumlah">＋</button>
                <button type="button" class="btn-cart-remove" onclick="window.okusApp.removeFromCart('${item.id}')">Hapus</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function toggleCart(show) {
    if (show) {
      renderCart();
      els.cartBackdrop.classList.remove("hidden");
      els.cartDrawer.classList.remove("hidden");
    } else {
      els.cartBackdrop.classList.add("hidden");
      els.cartDrawer.classList.add("hidden");
    }
  }

  // Handle WhatsApp Checkout from Cart
  function handleCheckoutSubmit(e) {
    e.preventDefault();

    if (state.cart.length === 0) {
      alert("Keranjang belanja masih kosong!");
      return;
    }

    const name = els.buyerName.value.trim();
    const phone = els.buyerPhone.value.trim();
    const address = els.buyerAddress.value.trim();
    const payment = els.paymentMethod.value;
    const notes = els.orderNotes.value.trim();

    if (!name || !phone || !address) {
      alert("Silakan lengkapi data pemesan terlebih dahulu.");
      return;
    }

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
    const invoiceNo = "OKUS-" + Math.floor(100000 + Math.random() * 900000);
    const now = new Date().toLocaleString("id-ID");

    const itemsSummary = state.cart
      .map((it, idx) => `${idx + 1}. ${it.title} (${it.qty}x) = ${formatRupiah(it.price * it.qty)} [Mitra: ${it.seller}]`)
      .join("\n");

    const waMessage =
      `*PESANAN BARU — OKUS MARKET (KBM OKUS LAMPUNG)*\n` +
      `No. Pesanan: *#${invoiceNo}*\n` +
      `Waktu: ${now}\n` +
      `----------------------------------------\n` +
      `*DATA PEMESAN:*\n` +
      `• Nama: ${name}\n` +
      `• No. WA: ${phone}\n` +
      `• Alamat Kirim: ${address}\n` +
      `• Metode Bayar: ${payment}\n` +
      (notes ? `• Catatan: ${notes}\n` : "") +
      `----------------------------------------\n` +
      `*DAFTAR PRODUK:*\n` +
      `${itemsSummary}\n` +
      `----------------------------------------\n` +
      `*TOTAL TAGIHAN: ${formatRupiah(subtotal)}*\n\n` +
      `Mohon dibantu konfirmasi pesanan dan instruksi pengiriman. Terima kasih! 🙏`;

    // Show Order Confirmation Modal
    els.orderSummaryText.textContent = waMessage;
    els.waOrderLink.href = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

    toggleCart(false);
    els.orderModal.classList.remove("hidden");

    // Clear cart on checkout
    state.cart = [];
    saveStorage(STORAGE_CART_KEY, state.cart);
    updateCartBadges();
  }

  // Handle Sell Product Form Submission
  function handleSellSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("newProdName").value.trim();
    const cat = document.getElementById("newProdCat").value;
    const region = document.getElementById("newProdRegion").value;
    const price = parseInt(document.getElementById("newProdPrice").value, 10);
    const unit = document.getElementById("newProdUnit").value.trim();
    const seller = document.getElementById("newProdSeller").value.trim();
    const phone = document.getElementById("newProdPhone").value.trim();
    const imageInput = document.getElementById("newProdImage").value.trim();
    const desc = document.getElementById("newProdDesc").value.trim();

    if (!name || !price || !seller || !desc) {
      alert("Silakan lengkapi formulir pendaftaran produk!");
      return;
    }

    const newProd = {
      id: "prod-custom-" + Date.now(),
      title: name,
      category: cat,
      region: region,
      price: price,
      unit: unit || "1 item",
      rating: 5.0,
      reviewsCount: 1,
      sold: 0,
      seller: seller,
      sellerPhone: phone || ADMIN_WA_NUMBER,
      location: `${region}, OKU Selatan`,
      tag: "UMKM Baru",
      isGoldTag: true,
      image: imageInput || "assets/hero-market.jpg",
      desc: desc,
      specs: {
        "Kategori": cat,
        "Asal Daerah": `${region}, OKU Selatan`,
        "Pemberdayaan": "Mitra UMKM Terdaftar OKUS MARKET"
      }
    };

    state.customProducts.unshift(newProd);
    saveStorage(STORAGE_CUSTOM_PRODUCTS_KEY, state.customProducts);

    els.sellForm.reset();
    els.sellModal.classList.add("hidden");
    updateMetrics();
    renderCatalog();

    showToast(`Produk "${name}" berhasil diterbitkan ke katalog!`);

    const catEl = document.getElementById("katalog");
    if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
  }

  // ==========================================================================
  // Event Listeners & Setup
  // ==========================================================================
  function setupEventListeners() {
    // Header Search Form
    if (els.searchForm) {
      els.searchForm.onsubmit = (e) => {
        e.preventDefault();
        state.search = els.searchInput.value.trim();
        renderCatalog();
        const catEl = document.getElementById("katalog");
        if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
      };
    }

    if (els.searchInput) {
      els.searchInput.oninput = (e) => {
        state.search = e.target.value;
        if (els.clearSearchBtn) {
          if (state.search) {
            els.clearSearchBtn.classList.remove("hidden");
          } else {
            els.clearSearchBtn.classList.add("hidden");
          }
        }
        renderCatalog();
      };
    }

    if (els.clearSearchBtn) {
      els.clearSearchBtn.onclick = () => {
        state.search = "";
        els.searchInput.value = "";
        els.clearSearchBtn.classList.add("hidden");
        renderCatalog();
      };
    }

    // Mobile Search Form
    if (els.mobileSearchForm) {
      els.mobileSearchForm.onsubmit = (e) => {
        e.preventDefault();
        state.search = els.mobileSearchInput.value.trim();
        if (els.searchInput) els.searchInput.value = state.search;
        els.mobileNav.classList.add("hidden");
        renderCatalog();
        const catEl = document.getElementById("katalog");
        if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
      };
    }

    // Mobile Toggle
    if (els.mobileToggleBtn && els.mobileNav) {
      els.mobileToggleBtn.onclick = () => {
        const isOpen = !els.mobileNav.classList.contains("hidden");
        if (isOpen) {
          els.mobileNav.classList.add("hidden");
          els.mobileToggleBtn.setAttribute("aria-expanded", "false");
        } else {
          els.mobileNav.classList.remove("hidden");
          els.mobileToggleBtn.setAttribute("aria-expanded", "true");
        }
      };
    }

    // Category Bar Tab Chips
    if (els.categoryBar) {
      els.categoryBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".cat-chip");
        if (!btn) return;
        const cat = btn.dataset.category;
        state.category = cat;

        els.categoryBar.querySelectorAll(".cat-chip").forEach((c) => {
          c.classList.remove("active");
          c.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        renderCatalog();
      });
    }

    // Region Pills
    if (els.regionPills) {
      els.regionPills.addEventListener("click", (e) => {
        const btn = e.target.closest(".pill-btn");
        if (!btn) return;
        const reg = btn.dataset.region;
        state.region = reg;

        els.regionPills.querySelectorAll(".pill-btn").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");

        renderCatalog();
      });
    }

    // Sort Dropdown
    if (els.sortSelect) {
      els.sortSelect.onchange = (e) => {
        state.sort = e.target.value;
        renderCatalog();
      };
    }

    // Reset Filters Button
    if (els.resetFiltersBtn) {
      els.resetFiltersBtn.onclick = () => {
        state.search = "";
        state.category = "all";
        state.region = "all";
        state.selectedSeller = null;
        if (els.searchInput) els.searchInput.value = "";
        if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");

        // Reset UI active states
        if (els.categoryBar) {
          els.categoryBar.querySelectorAll(".cat-chip").forEach((c, idx) => {
            if (idx === 0) c.classList.add("active");
            else c.classList.remove("active");
          });
        }
        if (els.regionPills) {
          els.regionPills.querySelectorAll(".pill-btn").forEach((p, idx) => {
            if (idx === 0) p.classList.add("active");
            else p.classList.remove("active");
          });
        }
        renderCatalog();
        showToast("Filter katalog telah direset.");
      };
    }

    if (els.emptyResetBtn) {
      els.emptyResetBtn.onclick = () => {
        if (els.resetFiltersBtn) els.resetFiltersBtn.click();
      };
    }

    // Category Cards Clicks in Showcase
    if (els.categoryCardsGrid) {
      els.categoryCardsGrid.addEventListener("click", (e) => {
        const card = e.target.closest(".category-card");
        if (!card) return;
        const cat = card.dataset.catFilter;
        if (!cat) return;

        state.category = cat;
        if (els.categoryBar) {
          els.categoryBar.querySelectorAll(".cat-chip").forEach((btn) => {
            if (btn.dataset.category === cat) {
              btn.classList.add("active");
            } else {
              btn.classList.remove("active");
            }
          });
        }
        renderCatalog();
        const catEl = document.getElementById("katalog");
        if (catEl) catEl.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Quick Category Links in Footer
    document.querySelectorAll("[data-quick-cat]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const cat = link.dataset.quickCat;
        if (cat) {
          state.category = cat;
          if (els.categoryBar) {
            els.categoryBar.querySelectorAll(".cat-chip").forEach((btn) => {
              if (btn.dataset.category === cat) {
                btn.classList.add("active");
              } else {
                btn.classList.remove("active");
              }
            });
          }
          renderCatalog();
        }
      });
    });

    // Hero Quick Button
    if (els.heroQuickOrderBtn) {
      els.heroQuickOrderBtn.onclick = () => {
        openProductDetail("prod-kopi-ranau");
      };
    }

    // Spotlight Order Button
    if (els.spotlightOrderBtn) {
      els.spotlightOrderBtn.onclick = () => {
        const targetId = els.spotlightOrderBtn.dataset.targetId || "prod-kopi-ranau";
        quickOrderWA(targetId);
      };
    }

    // Cart Drawer Open/Close
    if (els.openCartBtn) els.openCartBtn.onclick = () => toggleCart(true);
    if (els.bottomBarCartBtn) els.bottomBarCartBtn.onclick = () => toggleCart(true);
    if (els.closeCartBtn) els.closeCartBtn.onclick = () => toggleCart(false);
    if (els.cartBackdrop) els.cartBackdrop.onclick = () => toggleCart(false);

    // Checkout Form
    if (els.checkoutForm) {
      els.checkoutForm.onsubmit = handleCheckoutSubmit;
    }

    // Sell Product Modal
    const openSellModal = () => els.sellModal.classList.remove("hidden");
    const closeSellModal = () => els.sellModal.classList.add("hidden");

    if (els.openSellModalBtn) els.openSellModalBtn.onclick = openSellModal;
    if (els.mobileOpenSellBtn) {
      els.mobileOpenSellBtn.onclick = () => {
        els.mobileNav.classList.add("hidden");
        openSellModal();
      };
    }
    if (els.bottomSellBtn) els.bottomSellBtn.onclick = openSellModal;
    if (els.closeSellBtn) els.closeSellBtn.onclick = closeSellModal;
    if (els.sellModal) {
      els.sellModal.onclick = (e) => {
        if (e.target === els.sellModal) closeSellModal();
      };
    }
    if (els.sellForm) els.sellForm.onsubmit = handleSellSubmit;

    // Modals Close on backdrop click
    if (els.detailModal) {
      els.detailModal.onclick = (e) => {
        if (e.target === els.detailModal) els.detailModal.classList.add("hidden");
      };
      if (els.closeDetailBtn) {
        els.closeDetailBtn.onclick = () => els.detailModal.classList.add("hidden");
      }
    }

    if (els.sellerModal) {
      els.sellerModal.onclick = (e) => {
        if (e.target === els.sellerModal) els.sellerModal.classList.add("hidden");
      };
      if (els.closeSellerModalBtn) {
        els.closeSellerModalBtn.onclick = () => els.sellerModal.classList.add("hidden");
      }
    }

    if (els.aboutModal) {
      els.aboutModal.onclick = (e) => {
        if (e.target === els.aboutModal) els.aboutModal.classList.add("hidden");
      };
      if (els.closeAboutModalBtn) {
        els.closeAboutModalBtn.onclick = () => els.aboutModal.classList.add("hidden");
      }
      if (els.openAboutModalBtn) {
        els.openAboutModalBtn.onclick = () => els.aboutModal.classList.remove("hidden");
      }
    }

    if (els.orderModal) {
      els.orderModal.onclick = (e) => {
        if (e.target === els.orderModal) els.orderModal.classList.add("hidden");
      };
      if (els.closeOrderBtn) {
        els.closeOrderBtn.onclick = () => els.orderModal.classList.add("hidden");
      }
      if (els.copyOrderBtn) {
        els.copyOrderBtn.onclick = () => {
          const txt = els.orderSummaryText.textContent;
          navigator.clipboard
            .writeText(txt)
            .then(() => showToast("Ringkasan pesanan berhasil disalin ke clipboard!"))
            .catch(() => alert("Silakan salin teks di kotak ringkasan"));
        };
      }
    }

    // FAQ Accordion
    if (els.faqAccordion) {
      els.faqAccordion.addEventListener("click", (e) => {
        const toggle = e.target.closest(".faq-toggle");
        if (!toggle) return;
        const item = toggle.closest(".faq-item");
        if (!item) return;

        const wasActive = item.classList.contains("active");
        els.faqAccordion.querySelectorAll(".faq-item").forEach((it) => {
          it.classList.remove("active");
          const btn = it.querySelector(".faq-toggle");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });

        if (!wasActive) {
          item.classList.add("active");
          toggle.setAttribute("aria-expanded", "true");
        }
      });
    }

    // Sticky Header Effect on Scroll
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        els.siteHeader.classList.add("scrolled");
      } else {
        els.siteHeader.classList.remove("scrolled");
      }
    });

    // Close mobile nav on link click
    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (els.mobileNav) els.mobileNav.classList.add("hidden");
      });
    });
  }

  // Expose Global API for Inline Click Handlers
  window.okusApp = {
    openDetail: openProductDetail,
    quickOrderWA: quickOrderWA,
    openSellerProfile: openSellerProfile,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    updateCartQty: updateCartQty
  };

  // Initialization
  function init() {
    updateMetrics();
    updateCartBadges();
    renderCatalog();
    renderSellers();
    setupEventListeners();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
