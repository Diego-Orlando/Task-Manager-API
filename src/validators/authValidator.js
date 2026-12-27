import z from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(3, "username must be at least 3 characters long")
    .max(50, "username must be at most 50 characters long"),
  password: z
    .string()
    .min(5, "password must be at least 5 characters long")
    .max(100, "password must be at most 100 characters long"),
  email: z.email("invalid email adress"),
});
export const updateSchema = z.object({
  name: z
    .string()
    .min(3, "username must be at least 3 characters long")
    .max(50, "username must be at most 50 characters long")
    .optional(),
  password: z
    .string("password is required")
    .min(5, "password must be at least 5 characters long")
    .max(100, "password must be at most 100 characters long"),
  email: z.email("invalid email adress").optional(),
  newPassword: z
    .string()
    .min(5, "password must be at least 5 characters long")
    .max(100, "password must be at most 100 characters long")
    .optional(),
});
