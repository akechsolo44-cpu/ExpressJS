
import { z } from 'zod';

export const authorSchema = z.object({
  name: z.string().trim().min(1, 'Author name is required'),

  biography: z.string().trim().min(1, 'Biography is required'),

  country: z.string().trim().min(1, 'Country is required')
});
