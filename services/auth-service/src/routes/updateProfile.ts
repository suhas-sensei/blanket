import { FastifyInstance } from "fastify";

import { authenticate } from "../plugins/auth";
import { prisma } from "../lib/prisma";

export async function updateProfileRoutes(
  app: FastifyInstance
) {
  app.patch(
    "/auth/profile",
    {
      preHandler: authenticate
    },
    async (request, reply) => {
      const userData = request.user as {
        userId: string;
      };

      const body = request.body as {
        name: string;
      };

      const updatedUser = await prisma.user.update({
        where: {
          id: userData.userId
        },
        data: {
          name: body.name
        }
      });

      return reply.send({
        success: true,
        user: updatedUser
      });
    }
  );
}