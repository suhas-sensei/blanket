import { prisma } from "../lib/prisma";

interface OrderItemInput {
  productId: string;
  quantity: number;
  price: number;
}

interface CreateOrderInput {
  userId: string;
  items: OrderItemInput[];
}

export async function createOrder(
  data: CreateOrderInput
) {
  let totalAmount = 0;

  for (const item of data.items) {
    totalAmount +=
      item.price * item.quantity;
  }

  const order = await prisma.order.create({
    data: {
      userId: data.userId,
      totalAmount,

      items: {
        create: data.items
      }
    },

    include: {
      items: true
    }
  });

  return order;
}