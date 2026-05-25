import Fastify from "fastify";
import dotenv from "dotenv";

import { healthRoutes } from "./routes/health";
import { orderRoutes } from "./routes/orderRoutes";
import { confirmOrderRoutes } from "./routes/confirmOrder";
import { cancelOrderRoutes } from "./routes/cancelOrder";

import { connectProducer } from "./kafka/producer";

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(healthRoutes);
app.register(orderRoutes);
app.register(confirmOrderRoutes);
app.register(cancelOrderRoutes);

const start = async () => {
  try {
    await connectProducer();

    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("Order service running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();