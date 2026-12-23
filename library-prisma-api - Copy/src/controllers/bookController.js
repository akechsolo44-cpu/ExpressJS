
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from '../services/bookService.js';

// GET all books
export const getBooks = async (req, res, next) => {
  try {
    const books = await getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

// GET a single book
export const getBook = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const book = await getBookById(id);

    if (!book) {
      return res.status(404).json({
        message: 'Book not found'
      });
    }

    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

// POST a new book
export const addBook = async (req, res, next) => {
  try {
    const book = await createBook(req.body);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

// PUT - Update a book
export const editBook = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const book = await updateBook(id, req.body);

    res.status(200).json({
      message: 'Book updated successfully',
      book
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        message: 'Book not found'
      });
    }

    next(error);
  }
};

// DELETE - Delete a book
export const removeBook = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const book = await deleteBook(id);

    res.status(200).json({
      message: 'Book deleted successfully',
      book
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        message: 'Book not found'
      });
    }

    next(error);
  }
};
