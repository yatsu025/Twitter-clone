/** HTTP auth request/response shapes (not Kafka events). */
import { z } from 'zod';

export const loginRequestSchema = z.object({
    email : z.string().min(1),
    password : z.string().min(1),
});

export const loginResponseSchema = z.object({
    accessToken : z.string(),
    refreshToken : z.string(),
    expiresIn : z.number(),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
