
import express from 'express';
import { validateBook, validateBookId } from '../middleware.js';

import {
  getBooks,
  getBook,
  addBook,
  editBook,
  removeBook
} from '../controllers/bookController.js';

const router = express.Router();

// GET all books
router.get('/', getBooks);

// GET a single book by ID
router.get('/:id', validateBookId, getBook);

// POST a new book
router.post('/', validateBook, addBook);

// PUT - Update a book
router.put('/:id', validateBookId, validateBook, editBook);

// DELETE - Delete a book
router.delete('/:id', validateBookId, removeBook);

export default router;
