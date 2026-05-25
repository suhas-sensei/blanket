import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function getProductsRoutes(
  app: FastifyInstance
) {
  app.get("/products", async (request, reply) => {
    const products = await prisma.product.findMany({
      include: {
        category: true
      }
    });

    return reply.send({
      success: true,
      products
    });
  });
}