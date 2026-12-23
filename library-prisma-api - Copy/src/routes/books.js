
import express from 'express';

import {
  validateBook,
  validateBookId,
  authenticateToken,
  authorizeRoles
} from '../middleware.js';

import {
  getBooks,
  getBook,
  addBook,
  editBook,
  removeBook
} from '../controllers/bookController.js';

import {
  borrow,
  returnBookController
} from '../controllers/loanController.js';

const router = express.Router();

// GET all books
router.get('/', getBooks);

// GET a single book by ID
router.get('/:id', validateBookId, getBook);

// POST a new book
router.post('/', validateBook, addBook);

// POST - Borrow a book
router.post('/:id/borrow', authenticateToken, authorizeRoles('MEMBER'), validateBookId, borrow);

// POST - Return a borrowed book
router.post('/:id/return', authenticateToken, authorizeRoles('MEMBER'), validateBookId, returnBookController);

// PUT - Update a book
router.put('/:id', validateBookId, validateBook, editBook);

// DELETE - Delete a book
router.delete('/:id', validateBookId, removeBook);

export default router;
