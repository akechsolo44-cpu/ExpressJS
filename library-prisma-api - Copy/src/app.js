
import express from 'express';
import bookRoutes from './routes/books.js';
import authorRoutes from './routes/authors.js';
import categoryRoutes from './routes/categories.js';
import authRoutes from './routes/auth.js';
import {
  errorHandler,
  maintenanceMode
} from './middleware.js';

const app = express();

app.use(express.json());

// Maintenance mode configuration
app.use(maintenanceMode({
  enabled: false,
  retryAfter: 300
}));

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Library Management API is running!'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK'
  });
});

// Resource routes
app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Central error handler
app.use(errorHandler);

export default app;
