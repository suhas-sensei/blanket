import { FastifyInstance } from "fastify";

import { authenticate } from "../plugins/auth";
import { redis } from "../lib/redis";

export async function logoutRoutes(app: FastifyInstance) {
  app.post(
    "/auth/logout",
    {
      preHandler: authenticate
    },
    async (request, reply) => {
      const authHeader = request.headers.authorization;

      const token = authHeader?.split(" ")[1];

      if (token) {
        await redis.set(
          `blacklist:${token}`,
          "true",
          "EX",
          604800
        );
      }

      return reply.send({
        success: true,
        message: "Logged out successfully"
      });
    }
  );
}