import { FastifyInstance } from "fastify";

import { sendOtp } from "../services/authService";
import { sendOtpSchema } from "../schemas/authSchemas";

export async function sendOtpRoutes(app: FastifyInstance) {
  app.post("/auth/send-otp", async (request, reply) => {
    try {
      const body = sendOtpSchema.parse(request.body);

      await sendOtp(body.phone);

      return reply.send({
        success: true,
        message: "OTP sent"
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