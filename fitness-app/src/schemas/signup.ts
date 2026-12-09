import { z } from "zod";

export const signUpSchema = z
  .object({
    firstName: z.string().trim().min(1, "Please enter your first name.").max(45, "First name must be 45 characters or less."),
    lastName: z.string().trim().min(1, "Please enter your last name.").max(45, "Last name must be 45 characters or less."),
    email: z.email("Please enter a valid email").trim(),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;