import type { CargoDetails, PassengerDetails } from "@/types";

function pesosToCents(value: number) {
  return value * 100;
}

export const pricingService = {
  calculateDeliveryFee(distanceKm: number) {
    return pesosToCents(Math.max(4000, 3000 + distanceKm * 1000));
  },

  calculateCargoFee(distanceKm: number, details?: CargoDetails) {
    const sizeFee = details?.size === "Grande" ? 4000 : details?.size === "Mediano" ? 2000 : 0;
    const fragileFee = details?.fragile ? 3000 : 0;
    return pesosToCents(5000 + distanceKm * 1500 + sizeFee + fragileFee);
  },

  calculateErrandFee(distanceKm: number, demoBlocks = 1) {
    return pesosToCents(6000 + distanceKm * 1000 + demoBlocks * 2000);
  },

  calculatePassengerTransportFee(distanceKm: number, details?: PassengerDetails) {
    const isMoto = details?.vehiclePreference === "Moto";
    const isTruck = details?.vehiclePreference === "Camioneta";
    const base = isMoto ? 4000 : 8000;
    const perKm = isMoto ? 1200 : 2000;
    const truckFee = isTruck ? 5000 : 0;
    return pesosToCents(base + distanceKm * perKm + truckFee);
  }
};

