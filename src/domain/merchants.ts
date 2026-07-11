import type { Merchant } from "@/types";

export function getApprovedMerchants(merchants: Merchant[]) {
  return merchants.filter((merchant) => merchant.status === "approved");
}

export function getPendingMerchants(merchants: Merchant[]) {
  return merchants.filter((merchant) => merchant.status === "pending");
}
