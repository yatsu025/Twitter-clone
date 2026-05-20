import { z } from 'zod';

export const paginationQuerySchema = z.object({
  limit: z.string().optional().transform((val : any) => (val ? parseInt(val, 10) : 10)),
  cursor: z.string().optional(),
});