import type { ServiceRequestStatus, ServiceType } from "@/types";

export const serviceTypeLabels: Record<ServiceType, string> = {
  FOOD_DELIVERY: "Domicilio de comida",
  STORE_DELIVERY: "Domicilio de tienda",
  PHARMACY_DELIVERY: "Domicilio de drogueria",
  MARKET_DELIVERY: "Domicilio de mercado",
  PACKAGE_DELIVERY: "Envio de paquete",
  MOTO_CARGO: "Motocarguero",
  ERRAND: "Mandado",
  PASSENGER_TRANSPORT: "Transporte local"
};

export const serviceStatusLabels: Record<ServiceRequestStatus, string> = {
  CREATED: "Solicitud creada",
  SEARCHING_PROVIDER: "Buscando proveedor",
  PROVIDER_ASSIGNED: "Proveedor asignado",
  PROVIDER_ON_THE_WAY_TO_PICKUP: "Proveedor va al origen",
  PROVIDER_AT_PICKUP: "Proveedor en origen",
  PICKED_UP_OR_STARTED: "Servicio iniciado",
  ON_THE_WAY_TO_DESTINATION: "En camino al destino",
  COMPLETED: "Completado",
  CANCELLED: "Cancelado",
  REJECTED: "Rechazado"
};

export const serviceStatusTone: Record<ServiceRequestStatus, string> = {
  CREATED: "bg-zinc-100 text-zinc-700",
  SEARCHING_PROVIDER: "bg-purple-100 text-purple-800",
  PROVIDER_ASSIGNED: "bg-indigo-100 text-indigo-800",
  PROVIDER_ON_THE_WAY_TO_PICKUP: "bg-blue-100 text-blue-800",
  PROVIDER_AT_PICKUP: "bg-cyan-100 text-cyan-800",
  PICKED_UP_OR_STARTED: "bg-sky-100 text-sky-800",
  ON_THE_WAY_TO_DESTINATION: "bg-orange-100 text-orange-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-zinc-200 text-zinc-700",
  REJECTED: "bg-red-100 text-red-700"
};

export const providerFlowSteps: ServiceRequestStatus[] = [
  "PROVIDER_ON_THE_WAY_TO_PICKUP",
  "PROVIDER_AT_PICKUP",
  "PICKED_UP_OR_STARTED",
  "ON_THE_WAY_TO_DESTINATION",
  "COMPLETED"
];

