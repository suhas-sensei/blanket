import Fastify from "fastify";
import dotenv from "dotenv";
import rateLimit from "@fastify/rate-limit";

import { errorHandlerPlugin } from "./plugins/errorHandler";

import { healthRoutes } from "./routes/health";
import { sendOtpRoutes } from "./routes/sendOtp";
import { verifyOtpRoutes } from "./routes/verifyOtp";
import { meRoutes } from "./routes/me";
import { updateProfileRoutes } from "./routes/updateProfile";
import { logoutRoutes } from "./routes/logout";

dotenv.config();

const app = Fastify({
  logger: true
});

declare module "fastify" {
  interface FastifyRequest {
    user?: any;
  }
}

app.register(rateLimit, {
  max: 5,
  timeWindow: "1 minute"
});

app.register(errorHandlerPlugin);

app.register(healthRoutes);
app.register(sendOtpRoutes);
app.register(verifyOtpRoutes);
app.register(meRoutes);
app.register(updateProfileRoutes);
app.register(logoutRoutes);

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("Auth service running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();