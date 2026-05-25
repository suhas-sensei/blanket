import { FastifyInstance } from "fastify";

import { prisma } from "../lib/prisma";

export async function getOrderRoutes(
  app: FastifyInstance
) {
  app.get(
    "/orders/:orderId",
    async (request, reply) => {
      try {
        const params = request.params as {
          orderId: string;
        };

        const order = await prisma.order.findUnique({
          where: {
            id: params.orderId
          },

          include: {
            items: true
          }
        });

        if (!order) {
          return reply.status(404).send({
            success: false,
            message: "Order not found"
          });
        }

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