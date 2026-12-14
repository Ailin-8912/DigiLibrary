import { useState } from "react";

function Manage({ books, addBook, updateBook, deleteBook }) {
  const emptyForm = {
    title: "",
    author: "",
    category: "",
    description: "",
    publishedYear: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.category.trim()
    ) {
      alert("Judul, penulis, dan kategori wajib diisi.");
      return;
    }

    const year = Number(formData.publishedYear);
    const currentYear = new Date().getFullYear();

    if (
      formData.publishedYear &&
      (!Number.isInteger(year) || year < 0 || year > currentYear)
    ) {
      alert(`Masukkan tahun antara 0 dan ${currentYear}.`);
      return;
    }

    const bookData = {
      ...formData,
      title: formData.title.trim(),
      author: formData.author.trim(),
      category: formData.category.trim(),
      description: formData.description.trim(),
      publishedYear: year || 0,
    };

    if (editingId) {
      updateBook(editingId, bookData);
      alert("Buku berhasil diperbarui!");
    } else {
      addBook({
        ...bookData,
        isFavorite: false,
        isRead: false,
      });
      alert("Buku berhasil ditambahkan!");
    }

    resetForm();
  };

  const handleEdit = (book) => {
    setEditingId(book.id);

    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || "",
      publishedYear: book.publishedYear || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (book) => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus buku "${book.title}"?`,
    );

    if (confirmed) {
      deleteBook(book.id);

      if (editingId === book.id) {
        resetForm();
      }

      alert("Buku berhasil dihapus!");
    }
  };

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Kelola Buku</h1>
        <p className="mt-2 text-gray-500">
          Atur koleksi buku DigiLibrary dengan mudah.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {editingId ? "Edit Informasi Buku" : "Tambah Buku Baru"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Lengkapi informasi buku di bawah ini.
            </p>
          </div>

          {editingId && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
              Mode Edit
            </span>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Judul Buku *
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Masukkan judul buku"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="author"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Nama Penulis *
            </label>
            <input
              id="author"
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Masukkan nama penulis"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Kategori *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Pilih kategori</option>
              <option value="Novel">Novel</option>
              <option value="Fantasi">Fantasi</option>
              <option value="Pendidikan">Pendidikan</option>
              <option value="Sejarah">Sejarah</option>
              <option value="Sains">Sains</option>
              <option value="Komik">Komik</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="publishedYear"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Tahun Terbit
            </label>
            <input
              id="publishedYear"
              type="number"
              name="publishedYear"
              min="0"
              max={new Date().getFullYear()}
              value={formData.publishedYear}
              onChange={handleChange}
              placeholder="Contoh: 2020"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Deskripsi Buku
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tuliskan deskripsi singkat buku..."
              rows="4"
              className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            {editingId ? "Simpan Perubahan" : "+ Tambahkan Buku"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Batal Edit
            </button>
          )}
        </div>
      </form>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Koleksi Buku</h2>
            <p className="mt-1 text-sm text-gray-500">
              Semua buku yang tersimpan di DigiLibrary.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {books.length} Buku
          </span>
        </div>

        {books.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-lg font-semibold text-gray-700">
              Belum ada buku
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Tambahkan buku pertamamu melalui formulir di atas.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {books.map((book) => (
              <article
                key={book.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <h3 className="break-words text-lg font-semibold text-gray-800">
                    {book.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {book.author} · {book.category}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Tahun terbit: {book.publishedYear || "Tidak diketahui"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        book.isRead
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {book.isRead ? "Sudah Dibaca" : "Belum Dibaca"}
                    </span>

                    {book.isFavorite && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        ★ Favorit
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(book)}
                    className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(book)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Manage;
