import * as z from "zod"

export const signInSchema = z.object({
  id: z.string().length(10),
  password: z.string().length(6, "Password must be exactly 6 characters"),
});