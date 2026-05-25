import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";
import { updateStockSchema } from "../schemas/stockSchemas";

export async function updateStockRoutes(
  app: FastifyInstance
) {
  app.patch(
    "/products/:id/stock",
    async (request, reply) => {
      try {
        const params = request.params as {
          id: string;
        };

        const body = updateStockSchema.parse(
          request.body
        );

        const product = await prisma.product.update({
          where: {
            id: params.id
          },
          data: {
            stock: body.stock
          }
        });

        return reply.send({
          success: true,
          product
        });
      } catch (error: any) {
        return reply.status(400).send({
          success: false,
          message:
            error.issues?.[0]?.message ||
            error.message
        });
      }
    }
  );
}