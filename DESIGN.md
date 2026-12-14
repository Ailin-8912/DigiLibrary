
# DESIGN — DigiLibrary

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan:
  Pengguna kesulitan mengelola koleksi buku pribadi, mencari buku tertentu, mencatat buku yang sudah dibaca, dan memantau aktivitas membaca.
- Pengguna utama:
  Pelajar, mahasiswa, dan pembaca yang ingin mengelola koleksi buku secara digital.
- Aksi utama pengguna:
  Melihat koleksi buku, mencari dan memfilter buku, menambahkan buku baru, melihat detail, mengedit, menghapus, serta menandai buku sebagai favorit atau sudah dibaca.

## Fitur
- Fitur wajib yang akan saya buat:
  - Dashboard berisi ringkasan koleksi dan grafik membaca.
  - Daftar buku dengan pencarian dan filter kategori serta status.
  - Halaman detail buku.
  - CRUD buku (Create, Read, Update, Delete).
  - Penyimpanan data menggunakan LocalStorage.
  - Pengambilan data API menggunakan fetch() dan useEffect.
  - Navigasi antarhalaman menggunakan React Router DOM.
  - Tampilan responsif untuk desktop dan mobile.
  - Validasi input pada formulir.
  - Loading, error, dan tombol coba lagi untuk API.
  - Halaman About dan Not Found.
- Fitur unik pilihan saya:
  - Menandai buku sebagai favorit.
  - Mengubah status buku menjadi sudah atau belum dibaca.
  - Statistik dan progres membaca yang diperbarui secara otomatis.
- Tambahan jika semua fitur wajib sudah lolos uji:
  - Penyempurnaan desain antarmuka.
  - Animasi dan transisi sederhana.
  - Peningkatan pengalaman pengguna pada perangkat mobile.

## Halaman dan alur pengguna

| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | Dashboard, statistik, grafik, progres membaca, rekomendasi buku | Memantau koleksi dan progres membaca |
| /explore | Daftar buku, pencarian, filter kategori dan status | Mencari dan memilih buku |
| /explore/:id | Detail buku, informasi, status baca, favorit | Melihat detail dan mengubah status buku |
| /manage | Form tambah/edit dan daftar koleksi buku | Menambah, mengedit, dan menghapus buku |
| /about | Informasi DigiLibrary dan teknologi yang digunakan | Melihat informasi aplikasi |
| * | Halaman tidak ditemukan | Kembali ke halaman utama |

Alur utama:
Buka Dashboard → masuk Explore → cari buku → buka detail → tandai sebagai favorit atau sudah dibaca → kelola buku melalui Manage → refresh halaman untuk memastikan data tersimpan.

## Sketsa tampilan
- Desktop:
  Navbar berada di bagian atas. Dashboard menampilkan kartu statistik, grafik membaca, progres membaca, dan rekomendasi buku. Explore menggunakan grid kartu buku. Manage menampilkan formulir dan daftar koleksi.
- Mobile:
  Navbar menggunakan tombol menu. Kartu buku disusun satu kolom. Form menggunakan satu kolom dan tombol dibuat mudah dijangkau.
- Gaya:
  Menggunakan desain modern dan minimalis dengan warna utama biru, latar belakang putih atau abu-abu muda, tipografi yang mudah dibaca, serta komponen berbentuk rounded.
- Referensi desain:
  Atlassian Design System.
- Kondisi UI:
  - Daftar kosong: menampilkan pesan bahwa belum ada buku.
  - Input invalid: menampilkan validasi ketika data wajib tidak diisi atau tahun tidak valid.
  - API loading: menampilkan pesan sedang mengambil data.
  - API error: menampilkan pesan kesalahan dan tombol coba lagi.
  - Rute tidak valid: menampilkan halaman Not Found.

## Model data
- Nama entitas utama:
  Book.
- Field dan tipe data:
  - id: string
  - title: string
  - author: string
  - category: string
  - description: string
  - publishedYear: number
  - isFavorite: boolean
  - isRead: boolean
- Contoh satu item:

  ```json
  {
    "id": "book-1",
    "title": "Laskar Pelangi",
    "author": "Andrea Hirata",
    "category": "Novel",
    "description": "Kisah perjuangan anak-anak Belitung dalam meraih pendidikan.",
    "publishedYear": 2005,
    "isFavorite": true,
    "isRead": true
  }
  ```

- Sumber data awal:
  File `src/data/initialBooks.js`.
- Key localStorage:
  `digilibrary_books`.
- API baca-saja dan lokasi tampilannya:
  Open Library Search API:
  `https://openlibrary.org/search.json?q=fantasy&limit=5`
  
  Data API ditampilkan pada bagian Rekomendasi Buku di Dashboard dan tidak digabungkan dengan koleksi pribadi pengguna.

## Komponen dan aliran data

| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| Navbar | Navigasi antarhalaman dan menu mobile | NavLink |
| Dashboard | Menampilkan statistik, grafik, dan rekomendasi | books |
| Explore | Menampilkan daftar, pencarian, dan filter buku | books, toggleFavorite, toggleRead |
| BookDetail | Menampilkan detail buku dan mengubah status | books, toggleFavorite, toggleRead |
| Manage | Form CRUD dan daftar koleksi | books, addBook, updateBook, deleteBook |
| ReadingChart | Menampilkan grafik status membaca | readBooks, unreadBooks |
| RecommendedBooks | Mengambil dan menampilkan rekomendasi API | State internal |
| useBooks | Mengelola koleksi dan fungsi CRUD serta status buku | books, addBook, updateBook, deleteBook, toggleFavorite, toggleRead |
| useLocalStorage | Mengelola state yang tersimpan di LocalStorage | key, initialValue |

- Pemilik state daftar:
  Komponen App melalui custom hook `useBooks`.
- Setelah form disimpan:
  Data buku ditambahkan atau diperbarui melalui callback, lalu disimpan ke LocalStorage. Halaman lain menerima data terbaru melalui props.
- Hook yang dipakai:
  `useState`, `useEffect`, `useMemo`, `useRef`, `useParams`, `useLocalStorage`, dan `useBooks`.
- Angka ringkasan dan grafik dihitung dari:
  Data koleksi buku yang dikelola oleh `useBooks`, termasuk jumlah buku, favorit, sudah dibaca, dan belum dibaca.

## Kriteria selesai
- [x] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [x] Perubahan tetap ada setelah refresh.
- [x] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [x] Loading/error API, input invalid, dan rute tidak valid dapat ditampilkan.
- [x] Tampilan desktop dan mobile sudah dibuat responsif.
