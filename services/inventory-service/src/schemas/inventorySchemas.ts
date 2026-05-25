import { z } from "zod";

export const createInventorySchema = z.object({
  productId: z.string(),
  stock: z.number().int().nonnegative()
});