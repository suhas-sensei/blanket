import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function reserveCartRoutes(
  app: FastifyInstance
) {
  app.post(
    "/cart/:userId/reserve",
    async (request, reply) => {
      try {
        const params = request.params as {
          userId: string;
        };

        const cartItems =
          await prisma.cartItem.findMany({
            where: {
              userId: params.userId
            }
          });

        return reply.send({
          success: true,
          message:
            "Inventory reserved successfully",
          reservedItems: cartItems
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