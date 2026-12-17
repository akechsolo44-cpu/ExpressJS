
import { bookSchema } from './validation/bookSchema.js';
import { authorSchema } from './validation/authorSchema.js';
import { categorySchema } from './validation/categorySchema.js';

const validateData = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message
      }))
    });
  }

  req.body = result.data;

  next();
};

export const validateBook = validateData(bookSchema);
export const validateAuthor = validateData(authorSchema);
export const validateCategory = validateData(categorySchema);

const validateId = (req, res, next, resource) => {
  const rawId = req.params.id;
  const id = Number(rawId);

  if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({
      message: `${resource} ID must be a positive integer`
    });
  }

  next();
};

export const validateBookId = (req, res, next) =>
  validateId(req, res, next, 'Book');

export const validateAuthorId = (req, res, next) =>
  validateId(req, res, next, 'Author');

export const validateCategoryId = (req, res, next) =>
  validateId(req, res, next, 'Category');

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    message: 'Internal server error'
  });
};
