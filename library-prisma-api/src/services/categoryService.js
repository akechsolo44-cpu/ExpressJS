
import { prisma } from '../lib/prisma.js';

export const getCategories = async () => {
  return await prisma.category.findMany();
};

export const getCategoryById = async (id) => {
  return await prisma.category.findUnique({
    where: { id }
  });
};

export const addCategory = async (data) => {
  return await prisma.category.create({
    data
  });
};

export const editCategory = async (id, data) => {
  return await prisma.category.update({
    where: { id },
    data
  });
};
