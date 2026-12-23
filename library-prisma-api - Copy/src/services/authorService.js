
import { prisma } from '../lib/prisma.js';

export const getAuthors = async () => {
  return await prisma.author.findMany();
};

export const getAuthorById = async (id) => {
  return await prisma.author.findUnique({
    where: { id }
  });
};

export const addAuthor = async (data) => {
  return await prisma.author.create({
    data
  });
};

export const editAuthor = async (id, data) => {
  return await prisma.author.update({
    where: { id },
    data
  });
};
