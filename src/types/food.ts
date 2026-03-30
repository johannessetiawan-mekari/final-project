import { z } from 'zod';

export const FoodValidationSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().nonnegative("Price must be positive").multipleOf(0.01),
  quantity: z.number().int().nonnegative(),
  ingredients: z.array(z.string()).optional().default([]),
});

export type Food = z.infer<typeof FoodValidationSchema>;

// Helper for Zod Error structures
export type ApiErrorResponse = {
  success: false;
  errors?: Record<string, string[]>;
  message?: string;
};