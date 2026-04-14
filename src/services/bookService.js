// Rak penyimpanan buku (private array)
const books = [];

export const getAllBooks = () => books;

export const getBookById = (id) => books.find(book => book.id === id) || null;

export const addBook = (book) => {
  books.push(book);
  return book;
};

export const updateBook = (id, updatedData) => {
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    books[index].update(updatedData);
    return books[index];
  }
  return null;
};

export const deleteBook = (id) => {
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    books.splice(index, 1);
    return true;
  }
  return false;
};

// Opsional: export books hanya untuk debugging (jangan diekspos di production)
export { books };