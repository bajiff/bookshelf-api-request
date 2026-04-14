import express from 'express';
import * as bookController from '../controllers/bookController.js';

const router = express.Router();

router.post('/books', bookController.addBookHandler);
router.get('/books', bookController.getAllBooksHandler);
router.get('/books/:bookId', bookController.getBookByIdHandler);
router.put('/books/:bookId', bookController.updateBookHandler);
router.delete('/books/:bookId', bookController.deleteBookHandler);

export default router;