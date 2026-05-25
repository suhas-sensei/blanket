import { prisma } from "../lib/prisma";

export async function createCategory(name: string) {
  return prisma.category.create({
    data: {
      name
    }
  });
}