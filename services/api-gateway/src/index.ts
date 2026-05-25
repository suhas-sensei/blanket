import Fastify from "fastify";
import dotenv from "dotenv";
import proxy from "@fastify/http-proxy";

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(proxy, {
  upstream: "http://localhost:3000",
  prefix: "/auth"
});

app.register(proxy, {
  upstream: "http://localhost:3001",
  prefix: "/catalog"
});

app.register(proxy, {
  upstream: "http://localhost:3002",
  prefix: "/cart"
});

app.register(proxy, {
  upstream: "http://localhost:3003",
  prefix: "/inventory"
});

app.register(proxy, {
  upstream: "http://localhost:3004",
  prefix: "/orders"
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT),
      host: "0.0.0.0"
    });

    console.log("API Gateway running");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();