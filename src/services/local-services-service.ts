import { villetaZones } from "@/data/mock-data";
import { serviceStatusLabels } from "@/utils/service-status";
import { getDemoState, saveDemoState, updateDemoState } from "./demo-repository";
import { pricingService } from "./pricing-service";
import type { CreateServiceRequestInput, Provider, ServiceRequest, ServiceRequestStatus, ServiceType } from "@/types";

function createEvent(status: ServiceRequestStatus) {
  return { status, label: serviceStatusLabels[status], at: new Date().toISOString() };
}

function zoneByLabel(label: string) {
  return villetaZones.find((zone) => zone.label === label) ?? villetaZones[0];
}

function distanceFor(originLabel: string, destinationLabel: string) {
  const originIndex = Math.max(0, villetaZones.findIndex((zone) => zone.label === originLabel));
  const destinationIndex = Math.max(0, villetaZones.findIndex((zone) => zone.label === destinationLabel));
  return Number((1.4 + Math.abs(originIndex - destinationIndex) * 0.65).toFixed(1));
}

function providerMatches(provider: Provider, serviceType: ServiceType) {
  if (["MOTO_CARGO", "PACKAGE_DELIVERY"].includes(serviceType)) return provider.capabilities.canCarryPackages;
  if (serviceType === "ERRAND") return provider.capabilities.canDoErrands;
  if (serviceType === "PASSENGER_TRANSPORT") return provider.capabilities.canTransportPassengers;
  return provider.capabilities.canDeliverFood;
}

function priceFor(input: CreateServiceRequestInput, distanceKm: number) {
  if (["MOTO_CARGO", "PACKAGE_DELIVERY"].includes(input.serviceType)) return pricingService.calculateCargoFee(distanceKm, input.cargoDetails);
  if (input.serviceType === "ERRAND") return pricingService.calculateErrandFee(distanceKm);
  if (input.serviceType === "PASSENGER_TRANSPORT") return pricingService.calculatePassengerTransportFee(distanceKm, input.passengerDetails);
  return pricingService.calculateDeliveryFee(distanceKm);
}

export const localServicesService = {
  createRequest(input: CreateServiceRequestInput) {
    const state = getDemoState();
    const distanceKm = distanceFor(input.originLabel, input.destinationLabel);
    const now = new Date().toISOString();
    const request: ServiceRequest = {
      id: "demo-service",
      publicCode: `SV-${2000 + state.serviceRequests.length + 1}`,
      serviceType: input.serviceType,
      customerId: "user-client-demo",
      status: "SEARCHING_PROVIDER",
      origin: zoneByLabel(input.originLabel),
      destination: zoneByLabel(input.destinationLabel),
      distanceKm,
      estimatedMinutes: Math.round(8 + distanceKm * 5),
      estimatedPriceCents: priceFor(input, distanceKm),
      paymentMethod: "Efectivo demo",
      notes: input.notes,
      cargoDetails: input.cargoDetails,
      passengerDetails: input.passengerDetails,
      errandDetails: input.errandDetails,
      statusEvents: [createEvent("CREATED"), createEvent("SEARCHING_PROVIDER")],
      createdAt: now,
      updatedAt: now
    };

    saveDemoState({ ...state, activeServiceId: request.id, serviceRequests: [request, ...state.serviceRequests.filter((item) => item.id !== request.id)] });
    return request;
  },

  getProviderRequests(providerId: string) {
    const state = getDemoState();
    const provider = state.providers.find((item) => item.id === providerId);
    if (!provider) return [];
    return state.serviceRequests.filter((request) => request.status === "SEARCHING_PROVIDER" && providerMatches(provider, request.serviceType));
  },

  acceptRequest(requestId: string, providerId: string) {
    return updateDemoState((state) => {
      const provider = state.providers.find((item) => item.id === providerId);
      if (!provider) return state;
      return {
        ...state,
        activeServiceId: requestId,
        providers: state.providers.map((item) => (item.id === providerId ? { ...item, status: "busy" } : item)),
        serviceRequests: state.serviceRequests.map((request) =>
          request.id === requestId
            ? {
                ...request,
                providerId,
                providerName: provider.name,
                status: "PROVIDER_ASSIGNED",
                statusEvents: [...request.statusEvents, createEvent("PROVIDER_ASSIGNED")],
                updatedAt: new Date().toISOString()
              }
            : request
        )
      };
    });
  },

  rejectRequest(requestId: string) {
    return updateDemoState((state) => ({
      ...state,
      serviceRequests: state.serviceRequests.map((request) =>
        request.id === requestId ? { ...request, status: "REJECTED", statusEvents: [...request.statusEvents, createEvent("REJECTED")], updatedAt: new Date().toISOString() } : request
      )
    }));
  },

  updateStatus(requestId: string, status: ServiceRequestStatus) {
    return updateDemoState((state) => {
      const request = state.serviceRequests.find((item) => item.id === requestId);
      return {
        ...state,
        providers:
          status === "COMPLETED"
            ? state.providers.map((provider) =>
                provider.id === request?.providerId
                  ? { ...provider, status: "available", totalServices: provider.totalServices + 1, todayEarningsCents: provider.todayEarningsCents + request.estimatedPriceCents }
                  : provider
              )
            : state.providers,
        serviceRequests: state.serviceRequests.map((item) =>
          item.id === requestId ? { ...item, status, statusEvents: [...item.statusEvents, createEvent(status)], updatedAt: new Date().toISOString() } : item
        )
      };
    });
  },

  rateRequest(requestId: string, rating: number) {
    return updateDemoState((state) => ({
      ...state,
      serviceRequests: state.serviceRequests.map((request) => (request.id === requestId ? { ...request, rating, updatedAt: new Date().toISOString() } : request))
    }));
  }
};
