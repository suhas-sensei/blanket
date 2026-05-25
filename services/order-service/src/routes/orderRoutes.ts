import { FastifyInstance } from "fastify";

import { createOrderSchema } from "../schemas/orderSchemas";
import { createOrder } from "../services/orderService";

import {
  producer,
  connectProducer
} from "../lib/kafka";

import { OrderCreatedEvent } from "../../../../packages/event-contracts/orderEvents";

export async function orderRoutes(
  app: FastifyInstance
) {
  app.post("/orders", async (request, reply) => {
    try {
      const body = createOrderSchema.parse(
        request.body
      );

      const order = await createOrder(body);

      const event: OrderCreatedEvent = {
        event: "ORDER_CREATED",
        orderId: order.id,
        userId: order.userId,
        items: order.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        })),
        createdAt:
          new Date().toISOString()
      };

      await connectProducer();

      await producer.send({
        topic: "order-created",
        messages: [
          {
            value: JSON.stringify(event)
          }
        ]
      });

      console.log(
        `[KAFKA] Published ORDER_CREATED for ${order.id}`
      );

      return reply.send({
        success: true,
        order
      });
    } catch (error: any) {
      return reply.status(400).send({
        success: false,
        message:
          error.issues?.[0]?.message ||
          error.message
      });
    }
  });
}