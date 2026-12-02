# 21 Computer — Landing Page

Landing page pemasaran untuk **21 Computer**, toko komputer di Madiun yang menjual part PC,
menerima jasa rakit PC sesuai budget, dan jasa perbaikan PC.

Halaman ini dibuat sebagai tugas mata kuliah **Digital Entrepreneurship** (Semester 5),
sekaligus dipakai sebagai halaman pemasaran nyata. Tujuan utamanya satu: mengarahkan
pengunjung ke WhatsApp pemilik toko untuk konsultasi.

## Isi Halaman

- **Hero** — identitas toko dan tombol konsultasi WhatsApp
- **Kenapa Kami** — garansi part, konsultasi gratis, garansi rakit
- **Katalog Part** — 8 kategori (CPU, motherboard, RAM, SSD, cooler, PSU, casing, GPU)
- **Rakit PC** — 4 paket budget dengan daftar komponen
- **Servis** — 5 layanan + form pengajuan yang diteruskan ke WhatsApp
- **Kontak** — alamat, jam buka, nomor WhatsApp, tautan Google Maps

## Teknologi

HTML, CSS, dan JavaScript murni. Tanpa build, tanpa dependency, tanpa backend.
Bisa dibuka langsung di browser atau di-deploy sebagai situs statis (mis. GitHub Pages).

## Mengubah Data Toko

Semua konten terpusat di `data.js`:

| Data | Lokasi |
|------|--------|
| Nama toko, nomor WA, alamat, jam buka | objek `STORE` |
| Katalog part (kategori, item, harga) | array `CATALOG` |
| Paket rakit PC | array `TIERS` |
| Layanan servis | array `SERVICES` |
| Keunggulan toko | array `WHY` |

Nomor WhatsApp ditulis apa adanya dengan awalan `0` (contoh `0896...`).
Script otomatis mengubahnya ke format internasional `62...` untuk tautan `wa.me`.

## Catatan

Harga part, paket, dan servis di repositori ini adalah **angka ilustratif**.
Perbarui dengan harga resmi toko sebelum halaman dipublikasikan.

Foto hero diambil dari Unsplash (`images.unsplash.com`, kredit bebas pakai). Butuh koneksi
internet untuk memuatnya. Ganti URL di `.hero::before` pada `style.css` bila mau foto toko sendiri.

## Struktur

```
index.html   struktur halaman + meta
style.css    seluruh tampilan
data.js      data toko dan katalog
script.js    render komponen, tautan WhatsApp, form, navigasi mobile
```
