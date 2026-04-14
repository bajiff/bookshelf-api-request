import { Book } from '../models/Books.js';
import * as bookService from '../services/bookService.js';
import generateId from '../utils/idGenerator.js';

// Skill: Tambah Buku
export const addBookHandler = (req, res) => {
  try {
    const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

    if (!name) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal menambahkan buku. Mohon isi nama buku'
      });
    }

    if (readPage > pageCount) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
      });
    }

    const newBook = new Book({
      name, year, author, summary, publisher, pageCount, readPage, reading
    });
    newBook.id = generateId();

    bookService.addBook(newBook);

    return res.status(201).json({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: { bookId: newBook.id }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// Skill: Lihat Semua Buku (dengan filter opsional)
export const getAllBooksHandler = (req, res) => {
  try {
    let books = bookService.getAllBooks();
    const { name, reading, finished } = req.query;

    if (name) {
      books = books.filter(book => book.name.toLowerCase().includes(name.toLowerCase()));
    }
    if (reading !== undefined) {
      const isReading = reading === '1';
      books = books.filter(book => book.reading === isReading);
    }
    if (finished !== undefined) {
      const isFinished = finished === '1';
      books = books.filter(book => book.finished === isFinished);
    }

    const formattedBooks = books.map(book => ({
      id: book.id,
      name: book.name,
      publisher: book.publisher
    }));

    return res.status(200).json({
      status: 'success',
      data: { books: formattedBooks }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// Skill: Lihat Detail Buku
export const getBookByIdHandler = (req, res) => {
  try {
    const { bookId } = req.params;
    const book = bookService.getBookById(bookId);

    if (!book) {
      return res.status(404).json({
        status: 'fail',
        message: 'Buku tidak ditemukan'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: { book }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// Skill: Perbarui Buku
export const updateBookHandler = (req, res) => {
  try {
    const { bookId } = req.params;
    const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

    const book = bookService.getBookById(bookId);
    if (!book) {
      return res.status(404).json({
        status: 'fail',
        message: 'Gagal memperbarui buku. Id tidak ditemukan'
      });
    }

    if (!name) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal memperbarui buku. Mohon isi nama buku'
      });
    }

    if (readPage > pageCount) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
      });
    }

    const updatedData = { name, year, author, summary, publisher, pageCount, readPage, reading };
    bookService.updateBook(bookId, updatedData);

    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil diperbarui'
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};

// Skill: Hapus Buku
export const deleteBookHandler = (req, res) => {
  try {
    const { bookId } = req.params;
    const isDeleted = bookService.deleteBook(bookId);

    if (!isDeleted) {
      return res.status(404).json({
        status: 'fail',
        message: 'Buku gagal dihapus. Id tidak ditemukan'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil dihapus'
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
};