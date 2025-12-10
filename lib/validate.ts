// lib/validate.ts
import { z } from "zod";

// user registration schema
export const RegisterSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// login schema
export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

// task schema
export const TaskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  description: z.string().optional(),
  status: z.enum(["pending", "in-progress", "completed"]).default("pending"),
});
