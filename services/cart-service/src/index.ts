import Fastify from "fastify";
import dotenv from "dotenv";

import { healthRoutes } from "./routes/health";
import { cartRoutes } from "./routes/cartRoutes";
import { getCartRoutes } from "./routes/getCart";
import { cartSummaryRoutes } from "./routes/cartSummary";
import { reserveCartRoutes } from "./routes/reserveCart";

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(healthRoutes);
app.register(cartRoutes);
app.register(getCartRoutes);
app.register(cartSummaryRoutes);
app.register(reserveCartRoutes);

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("Cart service running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();