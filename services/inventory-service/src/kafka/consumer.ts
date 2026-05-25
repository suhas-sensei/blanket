import { Kafka } from "kafkajs";

import { prisma } from "../lib/prisma";

import {
  OrderCancelledEvent,
  OrderCreatedEvent
} from "../../../../packages/event-contracts/orderEvents";

const kafka = new Kafka({
  clientId: "inventory-service",
  brokers: ["kafka:9092"]
});

const consumer = kafka.consumer({
  groupId: "inventory-group"
});

export async function startConsumer() {
  await consumer.connect();

  await consumer.subscribe({
    topic: "order-cancelled",
    fromBeginning: true
  });

  await consumer.subscribe({
    topic: "order-created",
    fromBeginning: true
  });

  console.log("Kafka Consumer Connected");

  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;

      const parsedEvent = JSON.parse(
        message.value.toString()
      );

      if (
        parsedEvent.event ===
        "ORDER_CANCELLED"
      ) {
        const event: OrderCancelledEvent =
          parsedEvent;

        console.log(
          `[KAFKA] Received ORDER_CANCELLED for ${event.orderId}`
        );

        for (const item of event.items) {
          const inventoryItem =
            await prisma.inventoryItem.findUnique({
              where: {
                productId: item.productId
              }
            });

          if (!inventoryItem) continue;

          await prisma.inventoryItem.update({
            where: {
              productId: item.productId
            },
            data: {
              stock:
                inventoryItem.stock +
                item.quantity
            }
          });

          console.log(
            `[INVENTORY] Restored ${item.quantity} stock for ${item.productId}`
          );
        }
      }

      if (
        parsedEvent.event ===
        "ORDER_CREATED"
      ) {
        const event: OrderCreatedEvent =
          parsedEvent;

        console.log(
          `[KAFKA] Received ORDER_CREATED for ${event.orderId}`
        );

        for (const item of event.items) {
          const inventoryItem =
            await prisma.inventoryItem.findUnique({
              where: {
                productId: item.productId
              }
            });

          if (!inventoryItem) continue;

          await prisma.inventoryItem.update({
            where: {
              productId: item.productId
            },
            data: {
              stock:
                inventoryItem.stock -
                item.quantity
            }
          });

          console.log(
            `[INVENTORY] Reserved ${item.quantity} stock for ${item.productId}`
          );
        }
      }
    }
  });
}