import { z } from "zod";

export const signInSchema = z.object({
    email: z.email("Please enter a valid email!").trim(),
    password: z.string().min(1, "Please enter your password!"),
});

export type SignInInput = z.infer<typeof signInSchema>;