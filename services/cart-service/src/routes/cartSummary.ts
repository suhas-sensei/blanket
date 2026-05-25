import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

const PRODUCT_PRICES: Record<string, number> = {
  "cmp83d3ua0005962exnimehvl": 120
};

export async function cartSummaryRoutes(
  app: FastifyInstance
) {
  app.get(
    "/cart/:userId/summary",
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

        let totalItems = 0;
        let subtotal = 0;

        for (const item of cartItems) {
          totalItems += item.quantity;

          const productPrice =
            PRODUCT_PRICES[item.productId] || 0;

          subtotal +=
            productPrice * item.quantity;
        }

        return reply.send({
          success: true,
          totalItems,
          subtotal,
          cartItems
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