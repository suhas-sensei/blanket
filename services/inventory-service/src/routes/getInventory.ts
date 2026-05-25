import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function getInventoryRoutes(
  app: FastifyInstance
) {
  app.get(
    "/inventory/:productId",
    async (request, reply) => {
      try {
        const params = request.params as {
          productId: string;
        };

        const inventoryItem =
          await prisma.inventoryItem.findUnique({
            where: {
              productId: params.productId
            }
          });

        if (!inventoryItem) {
          return reply.status(404).send({
            success: false,
            message: "Inventory not found"
          });
        }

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