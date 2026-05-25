import { FastifyInstance } from "fastify";

import { createProductSchema } from "../schemas/productSchemas";
import { createProduct } from "../services/productService";

export async function productRoutes(app: FastifyInstance) {
  app.post("/products", async (request, reply) => {
    try {
      const body = createProductSchema.parse(request.body);

      const product = await createProduct(body);

      return reply.send({
        success: true,
        product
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