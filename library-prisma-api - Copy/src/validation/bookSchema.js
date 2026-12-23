
import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),

  author: z.string().trim().min(1, 'Author is required'),

  year: z.number()
    .int('Year must be a whole number')
    .min(0, 'Year cannot be negative'),

  category: z.string().trim().min(1, 'Category is required'),

  stock: z.number()
    .int('Stock must be a whole number')
    .min(0, 'Stock cannot be negative')
    .default(1)
});
