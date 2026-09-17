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

  /* ──────────────────── 02 · Profil SMK Telkom ──────────────────── */
  telkom: {
    title: 'Profil SMK Telkom Purwokerto',
    sub: 'Website Sekolah &amp; PPDB · Jagoan Hosting Infra Competition 2.0',
    meta: ['Next.js 15', 'React 19', 'TypeScript', 'App Router', 'React Server Components', 'CSS Design Tokens', 'lucide-react'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AUDRA1212/Profil-Telkom', solid: true }
    ],
    blocks: [
      { h: 'Overview', wide: true, p: [
        'Website resmi SMK Telkom Purwokerto untuk kebutuhan pemasaran dan PPDB, saya bangun sebagai proyek kompetisi Jagoan Hosting Infra Competition 2.0 pada Juli 2026. Bentuknya satu halaman panjang, dilengkapi panel admin terpisah untuk mengelola konten.'
      ]},
      { h: 'Masalah', p: [
        'Website sekolah biasanya berhenti sebagai profil statis. Padahal calon siswa dan orang tua datang dengan pertanyaan yang sangat spesifik: jurusannya apa saja, lulusannya ke mana, karya siswanya seperti apa, dan bagaimana cara mendaftar.'
      ]},
      { h: 'Solusi', p: [
        'Saya susun satu halaman yang menjawab pertanyaan itu secara berurutan, lalu menambahkan tiga bagian yang jarang ada di website sekolah: galeri karya siswa yang bisa difilter, dashboard tracer study lulusan, dan bursa kerja alumni. Supaya pengunjung berhenti sebentar, saya sisipkan gim edukatif yang bisa dimainkan langsung di browser.'
      ]},
      { h: 'Fitur Utama', wide: true, list: [
        'Landing satu halaman: Beranda, Profil, Jurusan, Karya, dan Berita',
        'Toggle bahasa Indonesia / Inggris',
        'Galeri Karya Siswa dengan filter kategori — Aplikasi, Gim, Jaringan, Desain',
        'Gim edukatif “Fiber Connect” yang bisa dimainkan di browser; papan dijamin selalu punya solusi lewat algoritma spanning tree',
        'Kuis rekomendasi jurusan berisi delapan pertanyaan',
        'BKK — bursa lowongan kerja alumni dengan pencarian dan filter lokasi',
        'Tracer Study — dashboard grafik lulusan (bekerja / kuliah / wirausaha) per tahun',
        'Formulir pendaftaran PPDB online',
        'Panel admin ber-autentikasi untuk kelola berita, lowongan, dan data pendaftar'
      ]},
      { h: 'Peran Saya', p: [
        'Frontend developer sekaligus penyusun struktur halaman dan sistem desainnya. Seluruh tampilan dibangun dengan CSS murni di atas design token, tanpa framework UI, supaya saya paham betul apa yang terjadi di setiap komponen.'
      ]},
      { h: 'Catatan Jujur', p: [
        'Versi ini belum memakai database — seluruh data masih in-memory sebagai data demo. Itu batas yang saya sadari sejak awal dan menjadi pekerjaan rumah berikutnya.'
      ]},
      { h: 'Yang Saya Pelajari', wide: true, list: [
        'Membedakan Server Component dan Client Component di App Router, dan kapan masing-masing benar-benar dibutuhkan',
        'Menyusun design token di CSS murni agar tampilan tetap konsisten tanpa bergantung pada framework UI',
        'Menulis algoritma spanning tree supaya papan gim selalu terjamin memiliki solusi',
        'Menjaga TypeScript mode strict tetap menyala di seluruh project'
      ]}
    ],
    galleries: [
      { title: 'Screenshot', layout: 'wide', shots: [
        { src: 'assets/img/telkom/beranda.jpg', cap: 'beranda & ppdb', alt: 'Beranda website SMK Telkom Purwokerto' },
        { src: 'assets/img/telkom/karya.jpg', cap: 'galeri karya siswa', alt: 'Galeri karya siswa dengan filter kategori' },
        { src: 'assets/img/telkom/gim.jpg', cap: 'gim fiber connect', alt: 'Gim edukatif Fiber Connect' },
        { src: 'assets/img/telkom/tracer.jpg', cap: 'dashboard tracer study', alt: 'Dashboard tracer study lulusan' }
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
