import { FastifyInstance } from "fastify";

import { addToCartSchema } from "../schemas/cartSchemas";
import { addToCart } from "../services/cartService";

export async function cartRoutes(
  app: FastifyInstance
) {
  app.post("/cart", async (request, reply) => {
    try {
      const body = addToCartSchema.parse(
        request.body
      );

      const cartItem = await addToCart(body);

      return reply.send({
        success: true,
        cartItem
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