import Fastify from "fastify";
import dotenv from "dotenv";

import { healthRoutes } from "./routes/health";
import { inventoryRoutes } from "./routes/inventoryRoutes";
import { updateInventoryRoutes } from "./routes/updateInventory";
import { reserveInventoryRoutes } from "./routes/reserveInventory";
import { getInventoryRoutes } from "./routes/getInventory";
import { releaseInventoryRoutes } from "./routes/releaseInventory";

import { startConsumer } from "./kafka/consumer";

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(healthRoutes);
app.register(inventoryRoutes);
app.register(updateInventoryRoutes);
app.register(reserveInventoryRoutes);
app.register(getInventoryRoutes);
app.register(releaseInventoryRoutes);

const start = async () => {
  try {
    await startConsumer();

    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("Inventory service running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();