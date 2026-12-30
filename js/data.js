/* ══════════════════════════════════════════════════════════
   Case study content.
   Semua isi di bawah bersumber dari CV, portofolio PDF,
   repository GitHub, dan screenshot project yang nyata.
   ══════════════════════════════════════════════════════════ */

window.CASES = {

  /* ───────────────────────── 01 · Qursiku ───────────────────────── */
  qursiku: {
    title: 'Qursiku',
    sub: 'Aplikasi Pemesanan Tiket Bioskop',
    meta: ['Kotlin', 'Android Studio', 'Laravel 13', 'MySQL', 'REST API', 'Midtrans', 'Figma', 'Adobe Illustrator'],
    links: [
      { label: 'GitHub · Android', href: 'https://github.com/AUDRA1212/booking-bioskop-fe', solid: true },
      { label: 'GitHub · Backend API', href: 'https://github.com/AUDRA1212/booking-bioskop-be' },
      { label: 'Figma', href: 'https://www.figma.com/design/7g86BTNZCf5io0eNnS8djk/Untitled?node-id=0-1' }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Qursiku saya kerjakan sebagai Proyek MK4 ketika kelas XI. Project ini dimulai dari file Figma — user flow, wireframe, prototipe — lalu saya lanjutkan sampai menjadi aplikasi Android versi 1.0 yang benar-benar berjalan, dengan backend dan database yang saya bangun sendiri.'
      ]},
      { h: 'Masalah', p: [
        'Memesan tiket bioskop lewat aplikasi sering terasa panjang: terlalu banyak layar, pemilihan kursi yang membingungkan karena tidak menyerupai denah studio, dan status pembayaran yang tidak jelas sampai transaksi selesai.'
      ]},
      { h: 'Solusi', p: [
        'Alur saya pangkas menjadi empat langkah — pilih film, pilih kursi, bayar, terima tiket. Peta kursi dibuat menyerupai denah studio asli agar posisi mudah dibayangkan. Pembayaran diserahkan ke Midtrans supaya mendukung QRIS, virtual account, dan e-wallet tanpa aplikasi saya perlu menyentuh data kartu. Tiket keluar sebagai QR code yang bisa dipindai langsung dari layar.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Registrasi dan login pengguna',
        'Katalog film: Tayang Sekarang dan Segera Hadir',
        'Detail film dengan sinopsis, jadwal tayang, rating, dan ulasan pengguna',
        'Watchlist untuk film yang ingin ditonton',
        'Peta kursi interaktif dengan status tersedia / terisi / dipilih',
        'Ringkasan pesanan lengkap dengan kode promo dan biaya layanan',
        'Pembayaran melalui Midtrans — QRIS, virtual account, e-wallet, dan kartu',
        'E-tiket berupa QR code yang dapat dipindai di lokasi',
        'Riwayat tiket beserta status pemesanan',
        'Profil pengguna, pengaturan notifikasi, dan hapus cache'
      ]},
      { h: 'Peran Saya', p: [
        'Saya mengerjakan project ini dari ujung ke ujung: riset alur dan desain UI/UX di Figma, implementasi antarmuka Android dengan Kotlin di Android Studio, sampai backend Laravel yang menyediakan REST API.'
      ]},
      { h: 'Hasil', p: [
        'Aplikasi versi 1.0 berjalan penuh dari registrasi sampai e-tiket terbit. Backend mengelola empat entitas utama — Film, Booking, Review, dan User — di atas Laravel 13 dan MySQL.'
      ]},
      { h: 'Yang Saya Pelajari', wide: true, list: [
        'Menghubungkan aplikasi Android ke REST API dan menangani state loading, kosong, serta error dengan benar',
        'Merancang skema database relasional untuk jadwal tayang, kursi, dan transaksi',
        'Mengintegrasikan payment gateway pihak ketiga, termasuk menangani callback status pembayaran',
        'Menjaga desain Figma tetap konsisten ketika diterjemahkan menjadi komponen Android'
      ]}
    ],
    galleries: [
      { title: 'Aplikasi Android', layout: 'phone', shots: [
        { src: 'assets/img/qursiku/splash.jpg', cap: 'splash', alt: 'Qursiku — layar pembuka aplikasi' },
        { src: 'assets/img/qursiku/home.jpg', cap: 'beranda', alt: 'Qursiku — beranda daftar film' },
        { src: 'assets/img/qursiku/detail.jpg', cap: 'detail & ulasan', alt: 'Qursiku — detail film dengan rating dan ulasan' },
        { src: 'assets/img/qursiku/kursi.jpg', cap: 'peta kursi', alt: 'Qursiku — pemilihan kursi studio' },
        { src: 'assets/img/qursiku/bayar.jpg', cap: 'pembayaran midtrans', alt: 'Qursiku — halaman pembayaran Midtrans' },
        { src: 'assets/img/qursiku/tiket.jpg', cap: 'e-tiket qr', alt: 'Qursiku — e-tiket dengan QR code' },
        { src: 'assets/img/qursiku/riwayat.jpg', cap: 'riwayat tiket', alt: 'Qursiku — riwayat pemesanan tiket' },
        { src: 'assets/img/qursiku/profil.jpg', cap: 'profil', alt: 'Qursiku — halaman profil pengguna' }
      ]},
      { title: 'Desain awal di Figma', layout: 'phone', shots: [
        { src: 'assets/img/kursiku-figma/home.jpg', cap: 'figma · beranda', alt: 'Desain Figma beranda Kursiku' },
        { src: 'assets/img/kursiku-figma/film.jpg', cap: 'figma · daftar film', alt: 'Desain Figma daftar film Kursiku' },
        { src: 'assets/img/kursiku-figma/kursi.jpg', cap: 'figma · pilih kursi', alt: 'Desain Figma pemilihan kursi Kursiku' }
      ]}
    ]
  },

  /* ──────────────────── 02 · Profil SMK Telkom (ADKETIN) ──────────────────── */
  telkom: {
    title: 'Profil SMK Telkom Purwokerto (ADKETIN)',
    sub: 'Website Sekolah Bilingual &amp; Sistem PPDB · JHIC 2026',
    meta: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS v4', 'Framer Motion', 'QR Code', 'Gemini AI'],
    links: [
      { label: 'GitHub · ADKETIN', href: 'https://github.com/Vauzi-17/adketin', solid: true },
      { label: 'Pitch Deck JHIC 2026', href: 'assets/docs/Pitch-Deck-ADKETIN-JHIC-2026.pdf' }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Pengembangan penuh website resmi SMK Telkom Purwokerto oleh tim ADKETIN untuk Jagoan Hosting Innovation Competition (JHIC) 2026. Dari prototipe awal satu halaman, situs ini berkembang menjadi aplikasi multi-halaman bilingual (ID/EN) dengan mode terang/gelap, backend Supabase, dan dashboard admin lengkap.'
      ]},
      { h: 'Masalah', p: [
        'Website sekolah umumnya berhenti sebagai profil statis. Calon siswa datang dengan pertanyaan spesifik: kecocokan jurusan, karya siswa nyata, serapan lulusan, dan alur pendaftaran PPDB — sementara tim sekolah membutuhkan panel pengelolaan konten dan verifikasi peserta yang cepat.'
      ]},
      { h: 'Solusi', p: [
        'Setiap kebutuhan dijawab dengan modul khusus yang terhubung ke database Supabase: 4 simulasi interaktif per jurusan agar calon siswa mencoba langsung sebelum memilih, halaman PPDB dengan kartu peserta &amp; tiket QR yang dapat dipindai panitia, tracer study alumni, BKK, asisten AI sekolah, serta CMS admin.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Situs bilingual (Indonesia / Inggris) dengan mode gelap &amp; terang serta asisten tanya-jawab AI (/api/chat)',
        '4 simulasi jurusan interaktif: Code Rush (RPL), Game Tuner (PG), Network Fix (TKJ), dan Fiber Splice (TJAT)',
        'PPDB lengkap: formulir pendaftaran, cek status, pembayaran, serta kartu &amp; tiket QR yang bisa dipindai di /admin/ppdb/pindai',
        'Galeri Karya Siswa (dengan form pengajuan karya), Berita, Fasilitas, BKK lowongan kerja, serta Tracer Study &amp; cerita alumni',
        'Panel Admin (/admin) berbasis Supabase Auth untuk kelola berita, fasilitas, karya siswa, lowongan, cerita alumni, gelombang PPDB, dan ekspor data'
      ]},
      { h: 'Peran Saya', p: [
        'Frontend &amp; full-stack developer dalam tim ADKETIN — menyusun arsitektur App Router Next.js 15, komponen UI responsif, modul simulasi dan halaman publik, hingga integrasi alur data dengan Supabase.'
      ]},
      { h: 'Yang Saya Pelajari', wide: true, list: [
        'Mengelola aplikasi Next.js 15 App Router skala besar dengan pemisahan Server Component, Client Component, dan Server Actions',
        'Membangun autentikasi, storage gambar, dan guard panel admin menggunakan Supabase SSR + middleware',
        'Merancang alur PPDB end-to-end dengan verifikasi kartu QR serta ekspor data panitia',
        'Menjaga struktur i18n bertipe ketat (strict TypeScript) untuk kamus konten Indonesia dan Inggris'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Website Terbaru (ADKETIN)', layout: 'wide', shots: [
        { src: 'assets/img/telkom/beranda.png', cap: 'beranda · generasi digital', alt: 'ADKETIN — Beranda website SMK Telkom Purwokerto' },
        { src: 'assets/img/telkom/simulasi.png', cap: 'simulasi 4 jurusan interaktif', alt: 'ADKETIN — Simulasi interaktif RPL, PG, TKJ, dan TJAT' },
        { src: 'assets/img/telkom/tracer.png', cap: 'dashboard tracer study alumni', alt: 'ADKETIN — Dashboard tracer study lulusan' },
        { src: 'assets/img/telkom/ppdb.png', cap: 'halaman ppdb & cek status qr', alt: 'ADKETIN — Halaman pendaftaran PPDB' }
      ]}
    ]
  },

  /* ───────────────────── 03 · Kedai Djayakarta ───────────────────── */
  djayakarta: {
    title: 'Kedai Djayakarta',
    sub: 'Sistem Operasional F&B Terpadu: QR Pager, Kasir, Gudang HPP & Laporan Keuangan',
    meta: ['Node.js', 'React 18', 'JavaScript', 'Vercel Serverless', 'QR Code', 'jsQR', 'RBAC (scrypt + HMAC)', 'CSV Export'],
    links: [],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Sistem operasional lengkap untuk Kedai Djayakarta (proyek client, Agustus–September 2026) yang menghubungkan pemesanan tamu lewat QR pager langsung ke panel kasir, pemotongan stok gudang otomatis per resep, hingga laporan laba kotor harian.'
      ]},
      { h: 'Masalah', p: [
        'Meja kecil di kedai sering digabung sehingga nomor meja tidak akurat, antrean kasir menumpuk saat tamu memesan manual, dan pemilik tidak tahu pasti modal bahan maupun margin tiap menu tanpa menghitung ulang secara manual.'
      ]},
      { h: 'Solusi', p: [
        'Satu ekosistem terintegrasi dari depan ke belakang: tamu memindai QR di alat pager (?p=07) untuk memesan tanpa login, kasir memproses pesanan dan memindai QR tunai lewat kamera (jsQR), stok 81 bahan baku otomatis terpotong berdasarkan 74 resep menu, dan laporan keuangan menghitung omzet, modal bahan, serta laba kotor detik itu juga.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Tampilan Pelanggan (/client/?p=NN): pemesanan mandiri yang terkunci ke nomor alat pager + QR bayar tunai dari server',
        'Panel Kasir (/kasirdjaya/): antrean Perlu Dibayar / Sedang Dibuat / Selesai, hitung kembalian, omzet shift, dan Scan QR kamera (jsQR)',
        'Gudang & Resep (/gudang/ & /gudang/hp/): 74 resep menu terhubung ke 81 bahan baku (gram/ml), hitung HPP & margin per menu, plus mode mobile untuk stok opname',
        'Laporan Keuangan (/laporan/): omzet harian, pecahan Tunai vs QRIS, modal bahan otomatis dari resep, laba kotor, menu terlaris, riwayat harian, dan unduh CSV',
        'Portal Staf, Lembar QR & RBAC (/pengguna/, /qr/, /masuk/): kontrol akses 3 peran (manajemen, kasir, gudang) dengan hashing scrypt, sesi HMAC, dan jejak aktivitas'
      ]},
      { h: 'Peran Saya', p: [
        'Full-stack developer — membangun build pipeline (scripts/build.js), server Node.js lokal & serverless API (/api/*), sistem resep & mutasi stok gudang, laporan keuangan, autentikasi scrypt/HMAC, pemindai kamera jsQR, serta generator kartu QR SVG.'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Merancang alur data operasional nyata di mana satu pesanan pelanggan menggerakkan antrean kasir, memotong stok bahan baku sesuai takaran resep, mengunci HPP saat transaksi terjadi, dan langsung memperbarui laporan laba kotor.'
      ]}
    ],
    galleries: [
      { title: 'Sistem Admin, Gudang & Laporan', layout: 'wide', shots: [
        { src: 'assets/img/djayakarta/gudang.png', cap: 'gudang & resep · 74 resep & 81 bahan', alt: 'Kedai Djayakarta — halaman Gudang & Resep dengan perhitungan modal bahan dan margin' },
        { src: 'assets/img/djayakarta/laporan.png', cap: 'laporan keuangan & ekspor csv', alt: 'Kedai Djayakarta — halaman Laporan Keuangan harian dan riwayat omzet' },
        { src: 'assets/img/djayakarta/portal.png', cap: 'portal staf & alur pesanan end-to-end', alt: 'Kedai Djayakarta — halaman portal sistem pemesanan dan alur kerja' },
        { src: 'assets/img/djayakarta/kasir.png', cap: 'panel kasir & tombol scan qr', alt: 'Kedai Djayakarta — panel kasir dan ringkasan shift' },
        { src: 'assets/img/djayakarta/qr.png', cap: 'lembar kartu qr pager siap cetak', alt: 'Kedai Djayakarta — lembar kartu QR untuk alat pager' }
      ]},
      { title: 'Tampilan HP Pelanggan & Gudang Mobile', layout: 'phone', shots: [
        { src: 'assets/img/djayakarta/client.png', cap: 'pemesanan pager 07 (hp)', alt: 'Kedai Djayakarta — tampilan pemesanan pelanggan untuk Pager 07' },
        { src: 'assets/img/djayakarta/gudang-hp.png', cap: 'gudang versi hp (stok opname)', alt: 'Kedai Djayakarta — halaman Gudang versi HP untuk cek stok di lapangan' }
      ]}
    ]
  },

  /* ──────────────── 04 · School Task Manager (UKK RPL) ──────────────── */
  ukk: {
    title: 'School Task Manager',
    sub: 'Aplikasi Manajemen Tugas Sekolah · Proyek UKK RPL',
    meta: ['Laravel 13', 'PHP 8.3', 'Tailwind CSS', 'MySQL', 'Vite', 'MVC'],
    links: [],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Aplikasi web manajemen tugas sekolah (To-Do List) yang saya bangun untuk Uji Kompetensi Keahlian (UKK) RPL di SMK Telkom Purwokerto (September–November 2026) menggunakan Laravel 13.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Dashboard 5 metrik statistik: total tugas, selesai, sedang dikerjakan, belum selesai, dan tugas lewat deadline',
        'Perhitungan persentase progres penyelesaian tugas secara otomatis',
        'Deteksi peringatan deadline otomatis untuk tugas jatuh tempo pada H-2 hingga terlambat',
        'Pencarian kata kunci dan filter dinamis berdasarkan status serta mata pelajaran',
        'Operasi CRUD lengkap: tambah tugas, ubah status cepat (PATCH), edit rincian lewat modal (PUT), dan hapus (DELETE)'
      ]},
      { h: 'Peran Saya', p: [
        'Full-stack Laravel developer — merancang struktur database, logika query filter dan statistik di TaskController, serta antarmuka Blade dengan Tailwind CSS.'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Menyusun pola MVC yang bersih dan mudah dipelihara, menulis query agregasi statistik yang efisien di Eloquent, dan merancang alur CRUD yang jelas untuk pengujian UKK.'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Aplikasi', layout: 'wide', shots: [
        { src: 'assets/img/ukk/dashboard.png', cap: 'dashboard 5 metrik, peringatan h-2 & tabel tugas', alt: 'School Task Manager — tampilan dashboard dan tabel tugas' }
      ]}
    ]
  },

  /* ───────────────────────── 06 · Ubi Mozza ───────────────────────── */
  ubimozza: {
    title: 'Ubi Mozza',
    sub: 'Website Pemesanan Kuliner & Kemitraan Franchise',
    meta: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Tailwind CSS v4', 'Vite', 'JavaScript'],
    links: [],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Website e-commerce dan informasi kemitraan franchise untuk brand camilan Ubi Mozza (April–Mei 2026), dibangun di atas Laravel 12 dengan database MySQL.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Landing page katalog menu, profil produk, ulasan, dan kontak',
        'Keranjang belanja interaktif serta form checkout dengan pilihan metode pickup dan pengiriman',
        'Halaman khusus informasi kemitraan dan paket franchise (/franchise)',
        'Panel admin (/admin/orders) untuk memantau daftar pesanan dan memperbarui status transaksi'
      ]},
      { h: 'Peran Saya', p: [
        'Full-stack developer — membangun skema database (ubi_mozza_db.sql), controller pemesanan dan transaksi di Laravel, serta tampilan Blade responsif.'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Website', layout: 'wide', shots: [
        { src: 'assets/img/ubimozza/home.png', cap: 'beranda & katalog menu', alt: 'Ubi Mozza — halaman beranda' },
        { src: 'assets/img/ubimozza/franchise.png', cap: 'halaman kemitraan franchise', alt: 'Ubi Mozza — halaman franchise' }
      ]}
    ]
  },

  /* ────────────────────────── 07 · TokoKu ────────────────────────── */
  tokoku: {
    title: 'TokoKu',
    sub: 'Aplikasi E-Commerce & Manajemen Stok PHP Native',
    meta: ['PHP 8', 'MySQL 8', 'HTML5', 'CSS3', 'Vanilla JavaScript', 'SQL Triggers'],
    links: [],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Aplikasi web e-commerce lengkap yang dibangun dengan PHP 8 dan MySQL 8 tanpa framework (September 2026), dilengkapi halaman pelanggan, dashboard admin, serta otomatisasi di level database.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Panel admin: dashboard statistik, CRUD kategori, CRUD barang lengkap dengan upload foto, dan laporan penjualan per rentang tanggal',
        'Sisi pelanggan: pencarian barang, checkout transaksi, riwayat pesanan, dan edit profil',
        'Empat trigger MySQL otomatis: pengurangan stok saat transaksi, pengembalian stok saat dibatalkan, serta audit log perubahan harga dan status transaksi'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Mengelola autentikasi sesi, upload berkas aman di PHP native, serta memindahkan aturan integritas stok dan audit log langsung ke trigger MySQL.'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Aplikasi', layout: 'wide', shots: [
        { src: 'assets/img/tokoku/barang.png', cap: 'katalog & manajemen barang', alt: 'TokoKu — halaman daftar barang dan foto produk' },
        { src: 'assets/img/tokoku/dashboard.png', cap: 'dashboard statistik admin', alt: 'TokoKu — dashboard statistik admin' }
      ]}
    ]
  },

  /* ──────────────── 08 · PKL Web Demo & DevSecOps ──────────────── */
  pkl: {
    title: 'PKL Web Demo & Pipeline DevSecOps',
    sub: 'Simulasi CI/CD Docker & Pemindaian Keamanan ke DefectDojo',
    meta: ['Python', 'Flask', 'Docker', 'GitHub Actions', 'OpenVAS', 'OWASP ZAP', 'Trivy', 'DefectDojo'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AUDRA1212/pkl-web-demo', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Proyek praktik selama PKL di PT Ide Solusi Integrasi (Desember 2026): membangun aplikasi web demo Flask dalam container Docker yang terhubung ke pipeline DevSecOps otomatis.'
      ]},
      { h: 'Alur Pipeline', wide: true, list: [
        'Push ke branch main memicu workflow GitHub Actions pada self-hosted runner',
        'Runner otomatis membangun ulang image Docker dan menjalankan container pkl-web-demo di port 3000',
        'Verifikasi layanan aktif via curl, lalu memicu pemindaian kerentanan otomatis (OpenVAS, OWASP ZAP, Trivy, Nmap)',
        'Laporan temuan keamanan (termasuk endpoint uji login & pencarian) dikumpulkan ke dashboard DefectDojo'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Memahami alur kerja DevSecOps end-to-end — bagaimana perubahan kode di GitHub otomatis ter-deploy via Docker dan langsung diuji oleh scanner keamanan sebelum dilaporkan secara terpusat.'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Web Demo', layout: 'wide', shots: [
        { src: 'assets/img/pkl/demo.png', cap: 'portal web demo pkl (flask / port 3000)', alt: 'PKL Web Demo — halaman utama aplikasi Flask' }
      ]}
    ]
  },

  /* ──────────── 09 · Portal Prediksi Kesehatan & CNN ──────────── */
  mlweb: {
    title: 'Portal Prediksi Kesehatan & Klasifikasi Buah',
    sub: 'Deployment Model Machine Learning & CNN ke Aplikasi Web Flask',
    meta: ['Python', 'Flask', 'Scikit-learn', 'TensorFlow / Keras', 'NumPy', 'Pickle / Joblib'],
    links: [],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Serangkaian aplikasi web berbasis Python Flask (April–Juni 2026) untuk menghadirkan model Machine Learning dan Deep Learning ke antarmuka browser yang mudah dipakai.'
      ]},
      { h: 'Cakupan Proyek', wide: true, list: [
        'Portal Gabungan Prediksi Kesehatan: form input parameter klinis untuk memprediksi risiko Anemia (model pickle) dan Stunting balita (model KNN + StandardScaler)',
        'Klasifikasi Citra Buah CNN: unggah foto buah lewat browser untuk diproses ulang (150×150, normalisasi piksel) dan diprediksi oleh model Keras (model_buah.h5)'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Menjembatani model terlatih (.pkl, .h5) dengan aplikasi web Flask: prapemrosesan input pengguna, normalisasi skala fitur, dan menangani unggahan gambar untuk inferensi model.'
      ]}
    ],
    galleries: [
      { title: 'Screenshot Aplikasi', layout: 'wide', shots: [
        { src: 'assets/img/mlweb/portal.png', cap: 'portal prediksi anemia & stunting', alt: 'Portal Prediksi Kesehatan — halaman analisis anemia dan stunting' }
      ]}
    ]
  },

  /* ───────────────────────── 03 · Furnex ───────────────────────── */
  furnex: {
    title: 'Furnex',
    sub: 'Desain Website E-Commerce Furniture',
    meta: ['Figma', 'Adobe Illustrator', 'Wireframe', 'Prototype', 'User Flow'],
    links: [
      { label: 'Figma', href: 'https://www.figma.com/design/7g86BTNZCf5io0eNnS8djk/Untitled?node-id=0-1', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Furnex adalah konsep website e-commerce furniture yang saya rancang di Figma — mulai dari beranda, katalog produk, halaman detail, sampai checkout.'
      ]},
      { h: 'Masalah', p: [
        'Toko furniture online sering menampilkan terlalu banyak hal sekaligus: promo, kategori, dan filter berebut perhatian di layar yang sama. Padahal orang membeli furniture dengan lambat — mereka ingin melihat produknya dengan tenang.'
      ]},
      { h: 'Solusi', p: [
        'Saya beri ruang kosong yang lega dan palet hangat yang menyerupai material kayu dan kain. Katalog disusun sebagai grid yang tenang, halaman produk memuat detail ukuran dan bahan, dan alur checkout dipangkas seminimal mungkin.'
      ]},
      { h: 'Peran Saya', p: [
        'UI/UX Designer — riset alur, wireframe, desain visual, dan prototipe.'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Menyusun hierarki visual sehingga produk selalu menjadi elemen paling menonjol, serta menjaga konsistensi spacing dan tipografi antar halaman supaya seluruh situs terasa berasal dari satu tangan.'
      ]}
    ],
    galleries: [
      { title: 'Desain', layout: 'wide', shots: [
        { src: 'assets/img/furnex/home.jpg', cap: 'beranda', alt: 'Furnex — desain beranda' },
        { src: 'assets/img/furnex/shop.jpg', cap: 'katalog', alt: 'Furnex — desain katalog produk' },
        { src: 'assets/img/furnex/produk.jpg', cap: 'detail produk', alt: 'Furnex — desain halaman detail produk' }
      ]}
    ]
  },

  /* ─────────────────────── 04 · Cloud Bank ─────────────────────── */
  cloudbank: {
    title: 'Cloud Bank',
    sub: 'Desain Aplikasi Perbankan Digital',
    meta: ['Figma', 'Adobe Illustrator', 'Design System', 'User Flow'],
    links: [
      { label: 'Figma', href: 'https://www.figma.com/design/7g86BTNZCf5io0eNnS8djk/Untitled?node-id=0-1', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Cloud Bank adalah desain aplikasi perbankan digital berbasis web yang saya kerjakan sewaktu kelas X. Selain layar aplikasinya, saya juga merancang identitas produknya — tingkatan kartu dan materi promosi.'
      ]},
      { h: 'Masalah', p: [
        'Aplikasi keuangan harus terasa dua hal sekaligus: aman dan mudah. Kalau tampilannya terlalu ramai, pengguna jadi ragu saat memindahkan uang. Kalau terlalu polos, produknya terasa tidak terpercaya.'
      ]},
      { h: 'Solusi', p: [
        'Saya pakai dasar gelap dengan satu warna aksen terang khusus untuk aksi utama, sidebar navigasi yang selalu terlihat, dan ringkasan saldo di posisi paling atas. Sistem kartu dibuat berjenjang — Black, Gold, Premium, dan Silver — agar tingkatan layanan terbaca langsung dari warnanya.'
      ]},
      { h: 'Peran Saya', p: [
        'UI/UX Designer sekaligus desainer identitas visual — dashboard, alur transaksi, halaman pengaturan, desain kartu, dan materi promosi.'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Bahwa desain produk bukan kumpulan layar, melainkan satu sistem yang harus konsisten dari dashboard sampai materi promosi. Satu keputusan warna di halaman utama akan menuntut konsekuensi di semua tempat lain.'
      ]}
    ],
    galleries: [
      { title: 'Desain', layout: 'wide', shots: [
        { src: 'assets/img/cloudbank/dashboard.jpg', cap: 'dashboard', alt: 'Cloud Bank — dashboard mode gelap' },
        { src: 'assets/img/cloudbank/settings.jpg', cap: 'pengaturan akun', alt: 'Cloud Bank — halaman pengaturan' },
        { src: 'assets/img/cloudbank/cards.jpg', cap: 'tingkatan kartu', alt: 'Cloud Bank — desain empat tingkatan kartu' },
        { src: 'assets/img/cloudbank/promo.jpg', cap: 'materi promosi', alt: 'Cloud Bank — materi promosi coming soon' }
      ]}
    ]
  },

  /* ─────────────────────── 05 · Flappy Bird ─────────────────────── */
  flappy: {
    title: 'Flappy Bird 2D',
    sub: 'Gim Arcade dengan Unity',
    meta: ['Unity', 'C#', '2D Physics', 'Sprite Animation', 'Scene Management'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AUDRA1212/Game-Flappy-Bird', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Membangun ulang Flappy Bird dari nol menggunakan Unity dan C#, lengkap dengan menu utama, permainan, dan halaman pengaturan.'
      ]},
      { h: 'Kenapa Project Ini', p: [
        'Saya sudah terbiasa membuat aplikasi yang diam menunggu input pengguna. Gim bekerja terbalik — semuanya berjalan terus, puluhan kali per detik, dan kode saya harus mengikuti ritme itu. Saya ingin merasakan sendiri perbedaannya.'
      ]},
      { h: 'Prosesnya', p: [
        'Karakter digerakkan dengan physics 2D: gravitasi menariknya turun, dan setiap sentuhan layar memberi impuls ke atas. Rintangan digenerasi berulang dengan jarak acak yang tetap terkendali, tabrakan dideteksi lewat collider, dan skor bertambah tiap kali karakter berhasil melewati celah. Menu, permainan, dan pengaturan dipisah sebagai scene tersendiri.'
      ]},
      { h: 'Yang Saya Pelajari', wide: true, list: [
        'Perbedaan mendasar antara aplikasi berbasis event dan gim berbasis frame',
        'Cara kerja Rigidbody2D dan Collider2D di Unity',
        'Memisahkan logika permainan dari tampilan agar keduanya bisa diubah tanpa saling merusak',
        'Mengatur perpindahan scene dan menyimpan state antar sesi permainan'
      ]}
    ],
    galleries: [
      { title: 'Screenshot', layout: 'wide', shots: [
        { src: 'assets/img/game/flappy-menu.jpg', cap: 'menu utama', alt: 'Flappy Bird 2D — menu utama gim' }
      ]}
    ]
  },

  /* ────────────────────────── 06 · Kasir ────────────────────────── */
  kasir: {
    title: 'Aplikasi Kasir',
    sub: 'Point of Sale Desktop dengan C# WinForms',
    meta: ['C#', '.NET WinForms', 'Event-Driven UI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AUDRA1212/Kasir-WinFormsApp', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Aplikasi kasir desktop yang saya buat dengan C# dan .NET WinForms — project pertama saya yang benar-benar menangani transaksi dan perhitungan uang.'
      ]},
      { h: 'Masalah', p: [
        'Pencatatan penjualan secara manual mudah salah hitung, terutama ketika kasir harus menghitung kembalian dengan cepat sambil melayani antrean, lalu menuliskan struk untuk pelanggan.'
      ]},
      { h: 'Solusi', p: [
        'Satu aplikasi yang menutup seluruh alur: login pengguna, pemilihan menu beserta jumlah, keranjang yang langsung menghitung subtotal dan total, perhitungan kembalian otomatis, dan pencetakan struk di akhir transaksi.'
      ]},
      { h: 'Fitur', wide: true, list: [
        'Login pengguna',
        'Pemilihan menu beserta jumlah pesanan',
        'Perhitungan subtotal, total, dan kembalian secara otomatis',
        'Pencetakan struk transaksi'
      ]},
      { h: 'Yang Saya Pelajari', p: [
        'Menangani nilai uang dengan tipe data yang tepat supaya pembulatan tidak diam-diam merusak laporan, serta menyusun antarmuka berbasis event di WinForms agar setiap aksi pengguna punya satu jalur yang jelas.'
      ]}
    ],
    galleries: []
  }
};
