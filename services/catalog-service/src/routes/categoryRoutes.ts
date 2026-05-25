import { FastifyInstance } from "fastify";

import { createCategorySchema } from "../schemas/categorySchemas";
import { createCategory } from "../services/categoryService";

export async function categoryRoutes(app: FastifyInstance) {
  app.post("/categories", async (request, reply) => {
    try {
      const body = createCategorySchema.parse(request.body);

      const category = await createCategory(body.name);

      return reply.send({
        success: true,
        category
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