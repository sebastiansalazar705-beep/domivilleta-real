import { statusLabels } from "@/utils/status";
import type { Courier, Order, OrderStatus } from "@/types";

export function createOrderEvent(status: OrderStatus) {
  return { status, label: statusLabels[status], at: new Date().toISOString() };
}

export function isActiveOrder(status: OrderStatus) {
  return status !== "DELIVERED" && status !== "CANCELLED";
}

export function findAvailableCourier(couriers: Courier[]) {
  return couriers.find((courier) => courier.status === "approved" && courier.availability === "available");
}

export function calculateOrderTotals(items: Order["items"], deliveryFee = 5000) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}
