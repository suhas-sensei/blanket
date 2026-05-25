import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

import {
  producer,
  connectProducer
} from "../lib/kafka";

import { OrderCancelledEvent } from "../../../../packages/event-contracts/orderEvents";

export async function cancelOrderRoutes(
  app: FastifyInstance
) {
  app.patch(
    "/orders/:orderId/cancel",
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

        const updatedOrder =
          await prisma.order.update({
            where: {
              id: params.orderId
            },
            data: {
              status: "CANCELLED"
            }
          });

        const event: OrderCancelledEvent = {
          event: "ORDER_CANCELLED",
          orderId: order.id,
          userId: order.userId,
          items: order.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          })),
          cancelledAt:
            new Date().toISOString()
        };

        await connectProducer();

        await producer.send({
          topic: "order-cancelled",
          messages: [
            {
              value: JSON.stringify(event)
            }
          ]
        });

        console.log(
          `[KAFKA] Published order-cancelled event for ${order.id}`
        );

        return reply.send({
          success: true,
          order: updatedOrder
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