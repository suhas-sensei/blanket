import { FastifyInstance } from "fastify";

import { verifyOtp } from "../services/authService";
import { verifyOtpSchema } from "../schemas/authSchemas";

export async function verifyOtpRoutes(
  app: FastifyInstance
) {
  app.post(
    "/auth/verify-otp",
    async (request, reply) => {
      const body = verifyOtpSchema.parse(
        request.body
      );

      const result = await verifyOtp(
        body.phone,
        body.otp
      );

      return reply.send({
        success: true,
        ...result
      });
    }
  );
}