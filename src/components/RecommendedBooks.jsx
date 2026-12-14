import { useEffect, useState } from "react";

function RecommendedBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://openlibrary.org/search.json?q=fantasy&limit=5",
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil data buku.");
      }

      const data = await response.json();
      setBooks(data.docs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">Rekomendasi Buku</h2>

      <p className="mt-2 text-gray-500">
        Temukan buku menarik dari Open Library.
      </p>

      {loading && (
        <p className="mt-5 text-gray-500">Sedang mengambil data buku...</p>
      )}

      {error && (
        <div className="mt-5">
          <p className="text-red-600">{error}</p>

          <button
            onClick={fetchBooks}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="mt-5 space-y-3">
          {books.map((book) => (
            <div key={book.key} className="rounded-lg border p-4">
              <h3 className="font-semibold text-gray-800">
                {book.title || "Judul tidak tersedia"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Penulis: {book.author_name?.join(", ") || "Tidak diketahui"}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Tahun terbit: {book.first_publish_year || "Tidak diketahui"}
              </p>
            </div>
          ))}

          {books.length === 0 && (
            <p className="text-gray-500">Belum ada rekomendasi buku.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default RecommendedBooks;
