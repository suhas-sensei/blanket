import { FastifyInstance } from "fastify";

export async function errorHandlerPlugin(
  app: FastifyInstance
) {
  app.setErrorHandler((error: any, request, reply) => {
    console.error(error);

    if (error.issues) {
      return reply.status(400).send({
        success: false,
        message: error.issues[0]?.message
      });
    }

    return reply.status(500).send({
      success: false,
      message:
        error.message || "Internal Server Error"
    });
  });
}