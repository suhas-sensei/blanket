import { prisma } from "../lib/prisma";

interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: string;
}

export async function createProduct(
  data: CreateProductInput
) {
  return prisma.product.create({
    data
  });
}