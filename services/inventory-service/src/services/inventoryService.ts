import { prisma } from "../lib/prisma";

interface CreateInventoryInput {
  productId: string;
  stock: number;
}

export async function createInventoryItem(
  data: CreateInventoryInput
) {
  return prisma.inventoryItem.create({
    data
  });
}