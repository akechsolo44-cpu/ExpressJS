
import {
  borrowBook,
  returnBook
} from '../services/loanService.js';

// Borrow a book
export const borrow = async (req, res, next) => {
  try {
    const bookId = Number(req.params.id);
    const memberId = req.user.id;

    const loan = await borrowBook(bookId, memberId);

    return res.status(201).json({
      message: 'Book borrowed successfully',
      loan
    });
  } catch (error) {
    next(error);
  }
};

// Return a borrowed book
export const returnBookController = async (req, res, next) => {
  try {
    const bookId = Number(req.params.id);
    const loanId = Number(req.body.loanId);

    const loan = await returnBook(bookId, loanId, req.user);

    return res.status(200).json({
      message: 'Book returned successfully',
      loan
    });
  } catch (error) {
    next(error);
  }
};
