
import { prisma } from '../lib/prisma.js';

// Retrieve all books
export const getAllBooks = async () => {
  return await prisma.book.findMany();
};

// Retrieve one book by ID
export const getBookById = async (id) => {
  return await prisma.book.findUnique({
    where: { id }
  });
};

// Create a book
export const createBook = async (data) => {
  return await prisma.book.create({
    data
  });
};

// Update a book
export const updateBook = async (id, data) => {
  return await prisma.book.update({
    where: { id },
    data
  });
};

// Delete a book
export const deleteBook = async (id) => {
  return await prisma.book.delete({
    where: { id }
  });
};
