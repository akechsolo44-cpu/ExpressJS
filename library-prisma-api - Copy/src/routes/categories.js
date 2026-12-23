
import express from 'express';

import {
  getAllCategories,
  getSingleCategory,
  createCategory,
  updateCategory
} from '../controllers/categoryController.js';

import {
  validateCategory,
  validateCategoryId
} from '../middleware.js';

const router = express.Router();

// GET all categories
router.get('/', getAllCategories);

// GET one category
router.get('/:id', validateCategoryId, getSingleCategory);

// POST a new category
router.post('/', validateCategory, createCategory);

// PUT an existing category
router.put('/:id', validateCategoryId, validateCategory, updateCategory);

export default router;
