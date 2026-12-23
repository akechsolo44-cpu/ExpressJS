
import jwt from 'jsonwebtoken';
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


// Authenticate requests using JWT
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : null;

  if (!token) {
    return res.status(401).json({
      message: 'Authentication required'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
};

// Authorize users based on their role
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'You do not have permission to perform this action'
      });
    }

    next();
  };
};


/**
 * Maintenance mode middleware factory
  */
  export const maintenanceMode = ({
  enabled = false,
  retryAfter = 300
} = {}) => {
  return (req, res, next) => {

    // Allow health checks even during maintenance
    if (req.method === 'GET' && req.path === '/health') {
      return next();
    }

    // Continue normally when maintenance mode is disabled
    if (!enabled) {
      return next();
    }

    // Tell clients when to retry
    res.set('Retry-After', String(retryAfter));

    return res.status(503).json({
      message: 'Service temporarily unavailable due to maintenance'
    });
  };
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    message: statusCode === 500
      ? 'Internal server error'
      : err.message
  });
};
