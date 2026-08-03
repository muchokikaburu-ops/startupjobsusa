import { z } from "zod";

export const RegisterSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters."),

    email: z
        .email("Please enter a valid email address.")
        .trim()
        .toLowerCase(),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters."),

    confirmPassword: z.string(),

    role: z.enum(["JOB_SEEKER", "EMPLOYER"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export type RegisterInput = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z
  .email("Please enter a valid email address.")
  .trim()
  .toLowerCase(),

  password: z
    .string()
    .min(1, "Password is required."),
});

export type LoginInput = z.infer<typeof LoginSchema>;