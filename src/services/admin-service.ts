import { isActiveOrder } from "@/domain/orders";
import { getDemoState, updateDemoState } from "./demo-repository";

export const adminService = {
  getDashboard() {
    const state = getDemoState();
    return {
      merchants: state.merchants.length,
      couriers: state.couriers.length,
      activeOrders: state.orders.filter((order) => isActiveOrder(order.status)).length,
      deliveredOrders: state.orders.filter((order) => order.status === "DELIVERED").length,
      deliveryFeesTotal: state.orders.reduce((sum, order) => sum + order.deliveryFee, 0)
    };
  },

  getPendingMerchants() {
    return getDemoState().merchants.filter((merchant) => merchant.status === "pending");
  },

  approveMerchant(merchantId: string) {
    return updateDemoState((state) => ({ ...state, merchants: state.merchants.map((merchant) => (merchant.id === merchantId ? { ...merchant, status: "approved" } : merchant)) }));
  },

  rejectMerchant(merchantId: string) {
    return updateDemoState((state) => ({ ...state, merchants: state.merchants.map((merchant) => (merchant.id === merchantId ? { ...merchant, status: "rejected" } : merchant)) }));
  },

  getPendingCouriers() {
    return getDemoState().couriers.filter((courier) => courier.status === "pending");
  },

  approveCourier(courierId: string) {
    return updateDemoState((state) => ({ ...state, couriers: state.couriers.map((courier) => (courier.id === courierId ? { ...courier, status: "approved" } : courier)) }));
  },

  rejectCourier(courierId: string) {
    return updateDemoState((state) => ({ ...state, couriers: state.couriers.map((courier) => (courier.id === courierId ? { ...courier, status: "rejected" } : courier)) }));
  }
};
