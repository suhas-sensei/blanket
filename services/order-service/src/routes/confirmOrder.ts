import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function confirmOrderRoutes(
  app: FastifyInstance
) {
  app.patch(
    "/orders/:orderId/confirm",
    async (request, reply) => {
      try {
        const params = request.params as {
          orderId: string;
        };

        const order = await prisma.order.update({
          where: {
            id: params.orderId
          },

          data: {
            status: "CONFIRMED"
          }
        });

        return reply.send({
          success: true,
          order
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