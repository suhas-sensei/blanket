import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function reserveInventoryRoutes(
  app: FastifyInstance
) {
  app.post(
    "/inventory/:productId/reserve",
    async (request, reply) => {
      try {
        const params = request.params as {
          productId: string;
        };

        const body = request.body as {
          quantity: number;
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

        if (
          inventoryItem.stock < body.quantity
        ) {
          return reply.status(400).send({
            success: false,
            message: "Insufficient stock"
          });
        }

        const updatedInventory =
          await prisma.inventoryItem.update({
            where: {
              productId: params.productId
            },
            data: {
              stock:
                inventoryItem.stock -
                body.quantity
            }
          });

        return reply.send({
          success: true,
          updatedInventory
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