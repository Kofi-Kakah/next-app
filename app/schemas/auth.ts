import { z } from "zod";

export const SignUpSchema = z.object({
    email: z.email(),
    password: z.string().min(6).max(30),
    name: z.string().min(3).max(30)
});

export const SignInSchema = z.object({
    email: z.email(),
    password: z.string().min(6).max(30)
});