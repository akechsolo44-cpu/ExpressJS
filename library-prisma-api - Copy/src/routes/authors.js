
import express from 'express';

import {
  getAllAuthors,
  getSingleAuthor,
  createAuthor,
  updateAuthor
} from '../controllers/authorController.js';

import {
  validateAuthor,
  validateAuthorId
} from '../middleware.js';

const router = express.Router();

// GET all authors
router.get('/', getAllAuthors);

// GET one author
router.get('/:id', validateAuthorId, getSingleAuthor);

// POST a new author
router.post('/', validateAuthor, createAuthor);

// PUT an existing author
router.put('/:id', validateAuthorId, validateAuthor, updateAuthor);

export default router;
