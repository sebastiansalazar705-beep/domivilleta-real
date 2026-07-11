import { calculateOrderTotals, createOrderEvent, findAvailableCourier } from "@/domain/orders";
import { getDemoState, saveDemoState, updateDemoState } from "./demo-repository";
import type { CreateOrderInput, Order, OrderStatus } from "@/types";

export const ordersService = {
  createOrder(data: CreateOrderInput) {
    const state = getDemoState();
    const merchantId = state.cart[0]?.merchantId;
    const merchant = state.merchants.find((item) => item.id === merchantId);
    if (!merchant) return null;

    const items = state.cart.flatMap((cartItem) => {
      const product = merchant.products.find((item) => item.id === cartItem.productId);
      return product ? [{ productId: product.id, name: product.name, quantity: cartItem.quantity, unitPrice: product.price }] : [];
    });
    const totals = calculateOrderTotals(items);
    const order: Order = {
      id: "demo-order",
      publicCode: "DV-1002",
      customer: data.customer,
      merchantId: merchant.id,
      merchantName: merchant.name,
      items,
      ...totals,
      status: "PENDING_MERCHANT",
      address: data.address,
      notes: data.notes,
      history: [createOrderEvent("PENDING_MERCHANT")]
    };

    saveDemoState({
      ...state,
      cart: [],
      requests: state.requests.filter((request) => request.orderId !== order.id),
      orders: [order, ...state.orders.filter((item) => item.id !== order.id)]
    });
    return order;
  },

  getCustomerOrders(customerId: string) {
    const orders = getDemoState().orders;
    return customerId === "user-client-demo" ? orders : orders.filter((order) => order.customer === customerId);
  },

  getMerchantOrders(merchantId: string) {
    return getDemoState().orders.filter((order) => order.merchantId === merchantId);
  },

  acceptOrder(orderId: string) {
    return updateDemoState((state) => {
      const courier = findAvailableCourier(state.couriers);
      const request = courier ? { id: "demo-request", orderId, courierId: courier.id, status: "pending" as const } : null;
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === orderId
            ? { ...order, status: "SEARCHING_COURIER", history: [...order.history, createOrderEvent("ACCEPTED_BY_MERCHANT"), createOrderEvent("SEARCHING_COURIER")] }
            : order
        ),
        requests: request ? [request, ...state.requests.filter((item) => item.orderId !== orderId)] : state.requests
      };
    });
  },

  rejectOrder(orderId: string) {
    return updateDemoState((state) => ({
      ...state,
      orders: state.orders.map((order) => (order.id === orderId ? { ...order, status: "CANCELLED", history: [...order.history, createOrderEvent("CANCELLED")] } : order))
    }));
  },

  assignCourier(orderId: string, courierId: string) {
    return updateDemoState((state) => {
      const courier = state.couriers.find((item) => item.id === courierId);
      if (!courier) return state;
      return {
        ...state,
        couriers: state.couriers.map((item) => (item.id === courier.id ? { ...item, availability: "busy" } : item)),
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, status: "COURIER_ASSIGNED", courierId: courier.id, courierName: courier.name, history: [...order.history, createOrderEvent("COURIER_ASSIGNED")] } : order
        )
      };
    });
  },

  updateDeliveryStatus(orderId: string, status: OrderStatus) {
    return updateDemoState((state) => ({
      ...state,
      orders: state.orders.map((order) => (order.id === orderId ? { ...order, status, history: [...order.history, createOrderEvent(status)] } : order)),
      couriers:
        status === "DELIVERED"
          ? state.couriers.map((courier) => {
              const order = state.orders.find((item) => item.id === orderId);
              return courier.id === order?.courierId ? { ...courier, availability: "available", earningsToday: courier.earningsToday + order.deliveryFee } : courier;
            })
          : state.couriers
    }));
  },

  rateOrder(orderId: string, rating: number) {
    return updateDemoState((state) => ({ ...state, orders: state.orders.map((order) => (order.id === orderId ? { ...order, rating } : order)) }));
  }
};
