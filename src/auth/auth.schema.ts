import { z } from 'zod';

export const registerSchema = z.strictObject({
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
    password: z.string().min(3).max(12),
});

export type RegisterInput = z.infer<typeof registerSchema>