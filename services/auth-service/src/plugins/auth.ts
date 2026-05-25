import { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";

import { redis } from "../lib/redis";

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return reply.status(401).send({
        success: false,
        message: "No token provided"
      });
    }

    const token = authHeader.split(" ")[1];

    const isBlacklisted = await redis.get(
      `blacklist:${token}`
    );

    if (isBlacklisted) {
      return reply.status(401).send({
        success: false,
        message: "Token has been logged out"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );

    request.user = decoded;
  } catch (err) {
    return reply.status(401).send({
      success: false,
      message: "Invalid token"
    });
  }
}