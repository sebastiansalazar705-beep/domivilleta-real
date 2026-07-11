import { getDemoState, updateDemoState } from "./demo-repository";
import { ordersService } from "./orders-service";

export const couriersService = {
  getAvailableCouriers() {
    return getDemoState().couriers.filter((courier) => courier.status === "approved" && courier.availability === "available");
  },

  getCourierRequests(courierId: string) {
    return getDemoState().requests.filter((request) => request.courierId === courierId);
  },

  acceptRequest(requestId: string) {
    const state = getDemoState();
    const request = state.requests.find((item) => item.id === requestId);
    if (!request) return state;
    updateDemoState((current) => ({
      ...current,
      requests: current.requests.map((item) => (item.id === requestId ? { ...item, status: "accepted" } : item))
    }));
    return ordersService.assignCourier(request.orderId, request.courierId);
  },

  rejectRequest(requestId: string) {
    return updateDemoState((state) => ({
      ...state,
      requests: state.requests.map((request) => (request.id === requestId ? { ...request, status: "rejected" } : request))
    }));
  }
};
