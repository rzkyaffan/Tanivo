# Tanivo

Landing page untuk Tanivo, platform pertanian dengan tips budidaya, ulasan pengguna, dan FAQ. Saya membuatnya dengan HTML, CSS, dan JavaScript murni. Kamu tidak perlu install paket atau menjalankan proses build.

## Fitur

- Slideshow 10 foto di bagian hero, bergeser tiap 4 detik
- Dua bahasa (Inggris dan Indonesia), dengan pilihan yang tersimpan di browser
- Galeri yang berjalan sendiri dan bisa kamu geser dengan mouse, jari, touchpad, atau tombol panah
- Menu "Pelanggan" berisi tautan ke Ulasan dan FAQ
- Menu hamburger untuk layar ponsel
- Skeleton di seluruh halaman selama foto dimuat (paling lama 15 detik)
- Form langganan (demo, belum mengirim data ke server)

## Cara menjalankan

1. Clone atau unduh repositori ini.
2. Buka `index.html` di browser.

Kalau kamu pakai VS Code, ekstensi Live Server akan memuat ulang halaman tiap kali kamu menyimpan file.

## Struktur

```
.
├── index.html   # isi halaman
├── style.css    # tampilan, dibagi per bagian
├── script.js    # interaksi
├── logo.svg
└── img/         # gambar cadangan
```

## Mengubah isi

**Teks.** Teks Inggris ada di dalam elemen, teks Indonesia ada di atribut `data-id`. Ubah keduanya. Teks di bagian "Tentang" ada di objek `texts` dalam `script.js`.

**Foto hero.** Ganti alamat `<img>` di dalam `<div class="reel">` pada `index.html`. Jumlah fotonya bebas, minimal dua.

## Sumber gambar

Halaman ini memuat foto dari [Unsplash](https://unsplash.com) dan [Pexels](https://www.pexels.com), foto profil dari [Random User](https://randomuser.me), serta ikon sosial dari [Flaticon](https://www.flaticon.com). Kamu butuh koneksi internet untuk melihatnya.

Ulasan di halaman ini hanya contoh untuk demo.
