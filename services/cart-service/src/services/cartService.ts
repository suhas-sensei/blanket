import { prisma } from "../lib/prisma";

interface AddToCartInput {
  userId: string;
  productId: string;
  quantity: number;
}

const PRODUCT_STOCK: Record<string, number> = {
  "cmp83d3ua0005962exnimehvl": 50
};

export async function addToCart(
  data: AddToCartInput
) {
  const availableStock =
    PRODUCT_STOCK[data.productId] || 0;

  const existingCartItem =
    await prisma.cartItem.findFirst({
      where: {
        userId: data.userId,
        productId: data.productId
      }
    });

  const currentQuantity =
    existingCartItem?.quantity || 0;

  const requestedQuantity =
    currentQuantity + data.quantity;

  if (requestedQuantity > availableStock) {
    throw new Error(
      "Requested quantity exceeds available stock"
    );
  }

  if (existingCartItem) {
    return prisma.cartItem.update({
      where: {
        id: existingCartItem.id
      },
      data: {
        quantity: requestedQuantity
      }
    });
  }

  return prisma.cartItem.create({
    data
  });
}