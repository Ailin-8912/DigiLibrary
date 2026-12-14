import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Explore from "./pages/Explore.jsx";
import Manage from "./pages/Manage.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import useBooks from "./hooks/useBooks.js";

function App() {
  const { books, addBook, updateBook, deleteBook, toggleFavorite, toggleRead } =
    useBooks();

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("digilibrary_theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("digilibrary_theme", theme);
    } catch (error) {
      console.error("Gagal menyimpan tema:", error);
    }
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <BrowserRouter>
      <div className={`app-shell min-h-screen ${isDark ? "dark" : "light"}`}>
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        />

        <main className="app-main mx-auto max-w-7xl px-6 py-10">
          <Routes>
            <Route path="/" element={<Dashboard books={books} isDark={isDark} />} />
            <Route
              path="/explore"
              element={<Explore books={books} toggleFavorite={toggleFavorite} toggleRead={toggleRead} />}
            />
            <Route
              path="/explore/:id"
              element={<BookDetail books={books} toggleFavorite={toggleFavorite} toggleRead={toggleRead} />}
            />
            <Route
              path="/manage"
              element={<Manage books={books} addBook={addBook} updateBook={updateBook} deleteBook={deleteBook} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>© {new Date().getFullYear()} DigiLibrary · Your personal reading space</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
