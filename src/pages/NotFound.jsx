import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="py-20 text-center">
      <h1 className="text-6xl font-bold text-blue-700">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Halaman tidak ditemukan
      </h2>
      <p className="mt-2 text-gray-500">
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        Kembali ke Dashboard
      </Link>
    </section>
  );
}

export default NotFound;
