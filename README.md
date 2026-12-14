# 📚 DigiLibrary

DigiLibrary adalah aplikasi perpustakaan digital berbasis web yang dibuat menggunakan React. Aplikasi ini membantu pengguna mengelola koleksi buku, mencari buku, menyimpan favorit, dan memantau progres membaca.

## ✨ Fitur Utama
- Mode gelap dan terang dengan preferensi tema tersimpan di browser.

- Dashboard dengan statistik koleksi buku.
- Grafik buku yang sudah dan belum dibaca.
- Menampilkan rekomendasi buku dari Open Library API.
- Melihat daftar dan detail buku.
- Mencari buku berdasarkan judul atau penulis.
- Filter buku berdasarkan kategori dan status.
- Menambahkan, mengedit, dan menghapus buku (CRUD).
- Menandai buku sebagai favorit.
- Mengubah status membaca.
- Menyimpan data menggunakan LocalStorage.
- Tampilan responsif untuk desktop dan mobile.

## 🛠️ Teknologi

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Chart.js
- Open Library API
- LocalStorage

## 🚀 Cara Menjalankan Proyek

1. Clone repository:

   ```bash
   git clone URL_REPOSITORY_KAMU
   ```

2. Masuk ke folder proyek:

   ```bash
   cd digilibrary
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

5. Buka alamat lokal yang ditampilkan oleh Vite di terminal.

## 📁 Struktur Folder

```text
src/
├── components/
├── data/
├── hooks/
├── pages/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 💾 Penyimpanan Data

Data koleksi buku disimpan secara lokal menggunakan LocalStorage browser.

## 🌐 API

DigiLibrary menggunakan Open Library API untuk mengambil rekomendasi buku.

API:
https://openlibrary.org/search.json?q=fantasy&limit=5

## 👨‍💻 Pengembang

Dibuat sebagai proyek pembelajaran React.

---

© 2026 DigiLibrary
