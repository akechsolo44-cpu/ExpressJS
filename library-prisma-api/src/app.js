
import express from 'express';
import bookRoutes from './routes/books.js';
import authorRoutes from './routes/authors.js';
import categoryRoutes from './routes/categories.js';
import { errorHandler } from './middleware.js';

const app = express();

app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Library Management API is running!'
  });
});

// Resource routes
app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/categories', categoryRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Central error handler
app.use(errorHandler);

export default app;
