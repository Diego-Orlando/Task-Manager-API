import z from "zod";
import { statusEnum } from "../entities/Tasks.js";
export const taskSchema = z.object({
  title: z.string().max(120, "title can not exceed 120 characters long"),
  description: z.string().optional(),
  status: z.enum(statusEnum).optional(),
  id: z.coerce.number().int().positive().optional(),
});
export const updateSchema = z.object({
  title: z
    .string()
    .max(120, "title can not exceed 120 characters long")
    .optional(),
  description: z.string().optional(),
  status: z.enum(statusEnum).optional(),
  id: z.coerce.number().int().positive(),
});
