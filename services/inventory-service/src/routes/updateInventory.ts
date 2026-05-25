import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function updateInventoryRoutes(
  app: FastifyInstance
) {
  app.patch(
    "/inventory/:productId",
    async (request, reply) => {
      try {
        const params = request.params as {
          productId: string;
        };

        const body = request.body as {
          stock: number;
        };

        const inventoryItem =
          await prisma.inventoryItem.update({
            where: {
              productId: params.productId
            },
            data: {
              stock: body.stock
            }
          });

        return reply.send({
          success: true,
          inventoryItem
        });
      } catch (error: any) {
        return reply.status(400).send({
          success: false,
          message: error.message
        });
      }
    }
  );
}