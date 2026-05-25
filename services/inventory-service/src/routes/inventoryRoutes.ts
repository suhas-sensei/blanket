import { FastifyInstance } from "fastify";

import { createInventorySchema } from "../schemas/inventorySchemas";
import { createInventoryItem } from "../services/inventoryService";

export async function inventoryRoutes(
  app: FastifyInstance
) {
  app.post("/inventory", async (request, reply) => {
    try {
      const body = createInventorySchema.parse(
        request.body
      );

      const inventoryItem =
        await createInventoryItem(body);

      return reply.send({
        success: true,
        inventoryItem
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