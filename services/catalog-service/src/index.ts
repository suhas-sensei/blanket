import Fastify from "fastify";
import dotenv from "dotenv";

import { healthRoutes } from "./routes/health";
import { categoryRoutes } from "./routes/categoryRoutes";
import { productRoutes } from "./routes/productRoutes";
import { getProductsRoutes } from "./routes/getProducts";
import { updateStockRoutes } from "./routes/updateStock";

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(healthRoutes);
app.register(categoryRoutes);
app.register(productRoutes);
app.register(getProductsRoutes);
app.register(updateStockRoutes);

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("Catalog service running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();