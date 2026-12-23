import { prisma } from '../lib/prisma.js';

// Borrow a book
export const borrowBook = async (bookId, memberId) => {
  return await prisma.$transaction(async (tx) => {

    // 1. Check whether the book exists
    const book = await tx.book.findUnique({
      where: { id: bookId }
    });

    if (!book) {
      const error = new Error('Book not found');
      error.statusCode = 404;
      throw error;
    }

    // 2. Check whether the book is in stock
    if (book.stock < 1) {
      const error = new Error('Book is out of stock');
      error.statusCode = 409;
      throw error;
    }

    // 3. Check the member's active loans
    const activeLoans = await tx.loan.count({
      where: {
        memberId,
        returnedAt: null
      }
    });

    if (activeLoans >= 3) {
      const error = new Error('Maximum of 3 active loans allowed');
      error.statusCode = 409;
      throw error;
    }

    // 4. Create the loan record
    const loan = await tx.loan.create({
      data: {
        bookId,
        memberId
      }
    });

    // 5. Reduce the book stock
    await tx.book.update({
      where: { id: bookId },
      data: {
        stock: {
          decrement: 1
        }
      }
    });

    return loan;
  });
};

// Return a borrowed book
export const returnBook = async (bookId, loanId, user) => {
  return await prisma.$transaction(async (tx) => {

    // 1. Find the loan
    const loan = await tx.loan.findUnique({
      where: { id: loanId }
    });

    if (!loan || loan.bookId !== bookId) {
      const error = new Error('Loan not found');
      error.statusCode = 404;
      throw error;
    }

    // 2. Check whether the book has already been returned
    if (loan.returnedAt !== null) {
      const error = new Error('This book has already been returned');
      error.statusCode = 409;
      throw error;
    }

    // 3. Check permission
    const isBorrower = loan.memberId === user.id;
    const isLibrarian = user.role === 'LIBRARIAN';

    if (!isBorrower && !isLibrarian) {
      const error = new Error('You are not allowed to return this book');
      error.statusCode = 403;
      throw error;
    }

    // 4. Update the loan's return date
    const updatedLoan = await tx.loan.update({
      where: { id: loanId },
      data: {
        returnedAt: new Date()
      }
    });

    // 5. Increase the book stock
    await tx.book.update({
      where: { id: bookId },
      data: {
        stock: {
          increment: 1
        }
      }
    });

    return updatedLoan;
  });
};
