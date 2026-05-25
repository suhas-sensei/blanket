export interface OrderCancelledEvent {
  event: "ORDER_CANCELLED";

  orderId: string;

  userId: string;

  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];

  cancelledAt: string;
}

export interface OrderCreatedEvent {
  event: "ORDER_CREATED";

  orderId: string;

  userId: string;

  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];

  createdAt: string;
}