import { Link, useParams } from "react-router-dom";

function BookDetail({ books, toggleFavorite, toggleRead }) {
  const { id } = useParams();
  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <section className="rounded-xl border bg-white p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Buku Tidak Ditemukan
        </h1>

        <Link
          to="/explore"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Kembali ke Explore
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <Link
        to="/explore"
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        ← Kembali ke Explore
      </Link>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {book.category}
        </span>

        <h1 className="mt-5 text-3xl font-bold text-gray-800">{book.title}</h1>

        <p className="mt-2 text-lg text-gray-500">Oleh {book.author}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => toggleFavorite(book.id)}
            className="rounded-lg border px-4 py-2 hover:bg-gray-50"
          >
            {book.isFavorite ? "★ Hapus dari Favorit" : "☆ Tambah ke Favorit"}
          </button>

          <button
            onClick={() => toggleRead(book.id)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            {book.isRead ? "Tandai Belum Dibaca" : "Tandai Sudah Dibaca"}
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Tahun Terbit</p>
            <p className="mt-1 font-semibold">
              {book.publishedYear || "Tidak diketahui"}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Status Membaca</p>
            <p className="mt-1 font-semibold">
              {book.isRead ? "Sudah Dibaca" : "Belum Dibaca"}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t pt-6">
          <h2 className="text-xl font-semibold">Deskripsi Buku</h2>
          <p className="mt-3 leading-relaxed text-gray-600">
            {book.description || "Belum ada deskripsi buku."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookDetail;
