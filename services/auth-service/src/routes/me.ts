import { FastifyInstance } from "fastify";

import { authenticate } from "../plugins/auth";
import { prisma } from "../lib/prisma";

export async function meRoutes(app: FastifyInstance) {
  app.get(
    "/auth/me",
    {
      preHandler: authenticate
    },
    async (request, reply) => {
      const userData = request.user as {
        userId: string;
      };

      const user = await prisma.user.findUnique({
        where: {
          id: userData.userId
        }
      });

      if (!user) {
        return reply.status(404).send({
          success: false,
          message: "User not found"
        });
      }

      return reply.send({
        success: true,
        user
      });
    }
  );
}