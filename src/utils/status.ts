import type { OrderStatus } from "@/types";

export const statusLabels: Record<OrderStatus, string> = {
  PENDING_MERCHANT: "Esperando confirmacion del comercio",
  ACCEPTED_BY_MERCHANT: "Comercio preparando pedido",
  SEARCHING_COURIER: "Buscando domiciliario",
  COURIER_ASSIGNED: "Domiciliario asignado",
  COURIER_AT_MERCHANT: "Domiciliario llego al comercio",
  PICKED_UP: "Pedido recogido",
  ON_THE_WAY: "En camino al cliente",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado"
};

export const statusTone: Record<OrderStatus, string> = {
  PENDING_MERCHANT: "bg-amber-100 text-amber-800",
  ACCEPTED_BY_MERCHANT: "bg-blue-100 text-blue-800",
  SEARCHING_COURIER: "bg-purple-100 text-purple-800",
  COURIER_ASSIGNED: "bg-indigo-100 text-indigo-800",
  COURIER_AT_MERCHANT: "bg-cyan-100 text-cyan-800",
  PICKED_UP: "bg-sky-100 text-sky-800",
  ON_THE_WAY: "bg-orange-100 text-orange-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-zinc-200 text-zinc-700"
};

export const courierSteps: OrderStatus[] = ["COURIER_AT_MERCHANT", "PICKED_UP", "ON_THE_WAY", "DELIVERED"];

