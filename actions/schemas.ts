import { z } from "zod";

export const logInSchema = z.object({
  email: z.email("Please enter a valid email"),
  password: z.string().min(1, "Please enter your password"),
});

export const signUpSchema = z.object({
  email: z.email("Please enter a valid email"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username can be at most 20 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const createPostSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title can be at most 100 characters"),
  content: z.string().min(1, "Please write some content"),
});

export const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Please write a comment")
    .max(1000, "Comments can be at most 1000 characters"),
});
