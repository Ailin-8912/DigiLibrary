import useLocalStorage from "./useLocalStorage.js";
import initialBooks from "../data/initialBooks.js";

function useBooks() {
  const [books, setBooks] = useLocalStorage("digilibrary_books", initialBooks);

  const addBook = (book) => {
    setBooks((currentBooks) => [
      ...currentBooks,
      { ...book, id: crypto.randomUUID() },
    ]);
  };

  const updateBook = (id, updatedBook) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, ...updatedBook } : book,
      ),
    );
  };

  const deleteBook = (id) => {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id));
  };

  const toggleFavorite = (id) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, isFavorite: !book.isFavorite } : book,
      ),
    );
  };

  const toggleRead = (id) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book,
      ),
    );
  };

  return {
    books,
    addBook,
    updateBook,
    deleteBook,
    toggleFavorite,
    toggleRead,
  };
}

export default useBooks;
