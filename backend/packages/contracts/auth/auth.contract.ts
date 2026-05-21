import z from "zod";

export const loginEventRequestSchema = z.object({
    email : z.string().nonempty(),
    password : z.string().nonempty()
});

export const loginEventResponseSchema = z.object({
    accessToken : z.string(),
    refreshToken : z.string(),
    expiresIn : z.number()
});

export type LoginRequest = z.infer<typeof loginEventRequestSchema>;
export type LoginResponse = z.infer<typeof loginEventResponseSchema>;