import { z } from "zod";

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name Must Be At Least 2 Characters")
        .max(100),
    email: z.email("Enter a Valid Email Address"),
    password: z
        .string()
        .min(8, "Password Must Be At Least 8 Characters")
        .max(128),
});

export const loginSchema = z.object({
    email: z.email("Enter a Valid Email Address"),
    password: z.string().min(1, "Password Is Required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
