import type { Courier } from "@/types";

export function getApprovedCouriers(couriers: Courier[]) {
  return couriers.filter((courier) => courier.status === "approved");
}

export function getPendingCouriers(couriers: Courier[]) {
  return couriers.filter((courier) => courier.status === "pending");
}
