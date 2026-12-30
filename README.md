# Portfolio — Vaulens Audra Pulyara

### → **[audra1212.github.io](https://audra1212.github.io/)**

Frontend developer. Next.js, React, dan TypeScript di depan — Laravel dan MySQL
di belakang. Kelas XII PPLG, SMK Telkom Purwokerto.

📄 [CV](assets/docs/CV-Vaulens-Audra-Pulyara.pdf) ·
[Portofolio PDF](assets/docs/Portofolio-Vaulens-Audra-Pulyara.pdf) ·
[LinkedIn](https://www.linkedin.com/in/vaulens-audra-pulyara-a97299346/) ·
✉️ audravaullens@gmail.com

---

Website portfolio pribadi. Statis murni: HTML + CSS + JavaScript, tanpa build step
dan tanpa dependency runtime. Cukup buka `index.html` atau taruh di hosting statis
mana pun.

Konsep desainnya: **set gambar teknik enam lembar**. Setiap angka di halaman ini
menunjuk ke artefak yang bisa dibuka — repo, screenshot, atau dokumen. Kalau ada
angka yang tidak nyata, seluruh idenya runtuh. Itu disiplinnya.

## Struktur

```
index.html            → seluruh halaman + sprite icon (di-inline)
css/style.css         → design system, layout, responsive
js/data.js            → isi lembar detail tiap project (edit di sini)
js/main.js            → gerak, indeks lembar, modal
assets/fonts/         → Archivo + Chivo Mono (woff2, di-host sendiri)
assets/img/           → screenshot project & foto
assets/docs/          → CV, portofolio, sertifikat (PDF)
tools/set-photo.sh    → pengganti foto profil
tools/make-og-cover.sh → bikin ulang kartu preview link (1200×630)
robots.txt            → izin crawler + penunjuk sitemap
sitemap.xml           → daftar URL untuk Google Search Console
```

`PRODUCT.md`, `DESIGN.md`, dan `.impeccable/` sengaja tidak ikut ke repo publik —
isinya catatan kerja internal, bukan bacaan pengunjung. Lihat `.gitignore`.

## Enam lembar

| Lembar | Isi |
|---|---|
| 01 Subjek | Nama, foto, empat angka ukur, kotak judul |
| 02 Sistem | Daftar bagian — teknologi sebagai komponen terurai |
| 03 Qursiku | Rakitan utama, empat layar aplikasi asli |
| 04 Rakitan | Lima project lain + bagian lepas |
| 05 Riwayat | Pendidikan, project, sertifikasi sebagai tabel revisi |
| 06 Kontak | Kontak dan dokumen |

## Menjalankan lokal

```bash
npx serve .
```

## Cara update konten

**Mengganti foto profil**

```bash
bash tools/set-photo.sh "C:/Users/acer/Downloads/foto-saya.jpg"
```

Otomatis dipotong 4:5, diperkecil, disimpan sebagai `assets/img/profile.jpg`.

Lalu **wajib** bikin ulang kartu preview-nya, karena kartu itu memuat salinan
fotonya sendiri:

```bash
bash tools/make-og-cover.sh
```

**Kartu preview link** (`assets/img/og-cover.jpg`, 1200×630) adalah yang muncul
saat alamat situs dikirim lewat WhatsApp, LinkedIn, atau Telegram. Ukuran itu
standar ketiganya. Tanpa kartu khusus, tiap aplikasi memotong foto potret dengan
aturannya masing-masing dan hasilnya tidak bisa diprediksi.

Skripnya mengubah `assets/fonts/*.woff2` jadi TTF sementara supaya kartunya
memakai Archivo dan Chivo Mono yang sama persis dengan halamannya. Butuh
ImageMagick dan `python -m pip install fonttools brotli`.

Setelah push, segarkan cache-nya di `linkedin.com/post-inspector` — kalau tidak,
LinkedIn masih menampilkan gambar lama sampai berhari-hari.

**Mengubah isi lembar detail** (yang muncul saat tombol "Detail" diklik)
Edit `js/data.js`:

```js
namaProject: {
  title, sub,
  meta:   ['Teknologi', ...],
  links:  [{ label, href, solid }],
  blocks: [{ h: 'Judul', p: ['paragraf'] },
           { h: 'Judul', list: ['poin'], wide: true }],
  galleries: [{ title, layout: 'phone' | 'wide', shots: [{ src, cap, alt }] }]
}
```

Bagian tanpa data cukup dihapus — modal hanya merender apa yang ada.

**Mengganti CV**
Timpa `assets/docs/CV-Vaulens-Audra-Pulyara.pdf` dengan nama file yang sama.

**Mengganti warna**
Ubah `--film`, `--desk`, `--ink`, dan `--mark` di `:root` pada `css/style.css`.
`--mark` (ultramarine) sengaja dipakai sangat hemat: hanya untuk yang sedang
diukur atau aktif. Menyebarkannya ke mana-mana akan merusak sistemnya.

**Menambah icon teknologi**
Icon berasal dari [simple-icons](https://simpleicons.org), di-inline sebagai SVG
sprite di bagian atas `index.html`. Tambahkan `<symbol id="i-nama">`, lalu
`.pt--nama{--brand:#RRGGBB}` di CSS, lalu pakai di markup.

## Catatan teknis

- **Font di-host sendiri** di `assets/fonts/`. Halaman ini sering dibuka dari
  tautan WhatsApp dengan koneksi buruk, dan harus tetap benar dari `file://`.
- **Gerak berasal dari satu penggerak.** Baris pada Daftar Bagian dan Riwayat
  Revisi digambar langsung oleh posisi scroll lewat variabel `--rp`, bukan oleh
  transisi masing-masing. Garis ukur di lembar 01 menggambar dirinya sendiri dan
  angkanya berhitung naik.
- **Halaman tidak pernah kosong.** Animasi masuk di-scope ke class `.js` pada
  `<html>` dan ada watchdog 1,6 detik di `main.js`. Kalau JavaScript gagal atau
  `IntersectionObserver` tidak jalan, konten tetap tampil penuh.
- `prefers-reduced-motion` dihormati; `--rp` langsung dikunci ke 1.
- Modal punya focus trap, tutup dengan `Esc`, dan mengunci scroll body.
- Tidak ada horizontal scroll di 390px maupun 1440px.
- Kontras teks minimal AA; warna logo yang terlalu terang di atas film sengaja
  digelapkan sampai lolos 3:1.

## Deploy

Statis, jadi semua ini jalan tanpa konfigurasi:

- **GitHub Pages** — push, aktifkan Pages dari branch `main`
- **Vercel / Netlify** — drag & drop folder ini, atau connect repo

### Alamat resmi situs

Seluruh metadata sudah dikunci ke **`https://audra1212.github.io/`** — repo root
GitHub Pages (`AUDRA1212/AUDRA1212.github.io`). Alamat itu muncul di enam tempat:

| Berkas | Isi |
|---|---|
| `index.html` | `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` + `image` |
| `robots.txt` | baris `Sitemap:` |
| `sitemap.xml` | `<loc>` |

**Kalau alamatnya berubah, ganti keenamnya.** Path relatif pada `og:image` akan
membuat preview link di WhatsApp dan LinkedIn keluar tanpa gambar — harus absolut.

`.nojekyll` ada supaya GitHub Pages menyajikan folder apa adanya tanpa diproses Jekyll.
