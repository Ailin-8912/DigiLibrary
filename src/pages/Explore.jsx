import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function Explore({ books, toggleFavorite, toggleRead }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const categories = [
    "Semua",
    ...new Set(books.map((book) => book.category).filter(Boolean)),
  ];

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        book.title.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText);

      const matchesCategory =
        categoryFilter === "Semua" || book.category === categoryFilter;

      const matchesStatus =
        statusFilter === "Semua" ||
        (statusFilter === "Sudah Dibaca" && book.isRead) ||
        (statusFilter === "Belum Dibaca" && !book.isRead) ||
        (statusFilter === "Favorit" && book.isFavorite);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [books, search, categoryFilter, statusFilter]);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Explore Buku</h1>
        <p className="mt-2 text-gray-500">
          Cari, temukan, dan kelola status buku favoritmu.
        </p>
      </div>

      <div className="grid gap-4 rounded-xl border bg-white p-5 shadow-sm md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari judul atau penulis..."
          className="rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="Semua">Semua Status</option>
          <option value="Sudah Dibaca">Sudah Dibaca</option>
          <option value="Belum Dibaca">Belum Dibaca</option>
          <option value="Favorit">Favorit</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Menampilkan {filteredBooks.length} dari {books.length} buku
        </p>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            Buku tidak ditemukan
          </h2>
          <p className="mt-2 text-gray-500">
            Coba gunakan kata kunci atau filter yang berbeda.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className="flex flex-col rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {book.category}
                </span>

                <span className="text-sm text-gray-500">
                  {book.isRead ? "Sudah Dibaca" : "Belum Dibaca"}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-gray-800">
                {book.title}
              </h2>

              <p className="mt-1 text-sm text-gray-500">Oleh {book.author}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                {book.description || "Belum ada deskripsi buku."}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  onClick={() => toggleFavorite(book.id)}
                  className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
                >
                  {book.isFavorite ? "★ Favorit" : "☆ Favorit"}
                </button>

                <button
                  onClick={() => toggleRead(book.id)}
                  className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
                >
                  {book.isRead ? "Tandai Belum Dibaca" : "Tandai Dibaca"}
                </button>
              </div>

              <Link
                to={`/explore/${book.id}`}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-700"
              >
                Lihat Detail
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Explore;
