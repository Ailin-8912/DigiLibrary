import ReadingChart from "../components/ReadingChart.jsx";
import RecommendedBooks from "../components/RecommendedBooks.jsx";

function Dashboard({ books, isDark = false }) {
  const totalBooks = books.length;
  const favoriteBooks = books.filter((book) => book.isFavorite).length;
  const readBooks = books.filter((book) => book.isRead).length;
  const unreadBooks = totalBooks - readBooks;

  const readingPercentage =
    totalBooks > 0 ? Math.round((readBooks / totalBooks) * 100) : 0;

  const stats = [
    {
      title: "Total Buku",
      value: totalBooks,
      description: "Seluruh koleksi buku",
      icon: "📚",
    },
    {
      title: "Buku Favorit",
      value: favoriteBooks,
      description: "Buku yang kamu sukai",
      icon: "⭐",
    },
    {
      title: "Sudah Dibaca",
      value: readBooks,
      description: "Buku yang selesai dibaca",
      icon: "📖",
    },
  ];

  return (
    <section className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-8 text-white shadow-sm">
        <p className="text-sm font-medium text-blue-100">
          DIGITAL LIBRARY DASHBOARD
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Selamat Datang di DigiLibrary!
        </h1>

        <p className="mt-3 max-w-2xl text-blue-100">
          Kelola koleksi buku, temukan bacaan baru, dan pantau perjalanan
          membacamu dalam satu tempat.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <article
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="font-medium text-gray-500">{stat.title}</p>
              <span className="text-3xl">{stat.icon}</span>
            </div>

            <p className="mt-4 text-4xl font-bold text-gray-800">
              {stat.value}
            </p>

            <p className="mt-2 text-sm text-gray-500">{stat.description}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-800">Statistik Membaca</h2>

          <p className="mt-2 text-sm text-gray-500">
            Perbandingan buku yang sudah dan belum dibaca.
          </p>

          {totalBooks === 0 ? (
            <p className="mt-8 text-center text-gray-500">
              Belum ada buku. Tambahkan koleksi pertamamu melalui menu Manage.
            </p>
          ) : (
            <div className="mt-5">
              <ReadingChart readBooks={readBooks} unreadBooks={unreadBooks} isDark={isDark} />
            </div>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800">Progres Membaca</h2>

          <p className="mt-2 text-sm text-gray-500">
            Persentase buku yang sudah kamu baca.
          </p>

          <div className="mt-8 text-center">
            <p className="text-5xl font-bold text-blue-700">
              {readingPercentage}%
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {readBooks} dari {totalBooks} buku
            </p>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${readingPercentage}%` }}
            />
          </div>

          <p className="mt-4 text-center text-sm text-gray-500">
            {totalBooks === 0
              ? "Mulai tambahkan buku untuk melihat progres."
              : readingPercentage === 100
                ? "Hebat! Semua buku sudah dibaca."
                : "Terus semangat membaca!"}
          </p>
        </div>
      </div>

      <RecommendedBooks />
    </section>
  );
}

export default Dashboard;
