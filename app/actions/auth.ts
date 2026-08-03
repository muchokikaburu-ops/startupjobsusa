"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import {
  RegisterSchema,
  type RegisterInput,
} from "@/lib/validations/auth";

export async function registerUser(data: RegisterInput) {
  // Validate submitted data
  const validatedFields = RegisterSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid registration data.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password, role } = validatedFields.data;

  try {
    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return {
        success: false,
        error: "An account with this email already exists.",
      };
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
      },
    });

    return {
      success: true,
      message: "Account created successfully.",
      userId: user.id,
    };
  } catch (error) {
    console.error("Registration error:", error);

    return {
      success: false,
      error:
        "Something went wrong while creating your account. Please try again.",
    };
  }
}