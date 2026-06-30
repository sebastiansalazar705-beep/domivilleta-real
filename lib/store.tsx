"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { couriers as courierSeed, initialOrders, merchants as merchantSeed } from "./mock-data";
import { statusLabels } from "./status";
import type { CartItem, Courier, DeliveryRequest, Merchant, Order, OrderStatus, Product, Role } from "./types";

type PersistedState = {
  role: Role;
  merchants: Merchant[];
  couriers: Courier[];
  cart: CartItem[];
  orders: Order[];
  requests: DeliveryRequest[];
};

type Store = PersistedState & {
  setRole: (role: Role) => void;
  addToCart: (product: Product) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  createOrder: (payload: { customer: string; address: string; notes?: string }) => Order | null;
  acceptMerchantOrder: (orderId: string) => void;
  rejectMerchantOrder: (orderId: string) => void;
  acceptDeliveryRequest: (requestId: string) => void;
  rejectDeliveryRequest: (requestId: string) => void;
  advanceCourierOrder: (orderId: string, status: OrderStatus) => void;
  rateOrder: (orderId: string, rating: number) => void;
  toggleMerchantOpen: (merchantId: string) => void;
  toggleProductAvailability: (productId: string) => void;
  approveMerchant: (merchantId: string) => void;
  approveCourier: (courierId: string) => void;
  resetDemo: () => void;
};

const STORAGE_KEY = "domivilleta-demo-public-v1";

const defaultState: PersistedState = {
  role: "cliente",
  merchants: merchantSeed,
  couriers: courierSeed,
  cart: [],
  orders: initialOrders,
  requests: []
};

const StoreContext = createContext<Store | null>(null);

function event(status: OrderStatus) {
  return { status, label: statusLabels[status], at: new Date().toISOString() };
}

function availableCourier(couriers: Courier[]) {
  return couriers.find((courier) => courier.status === "approved" && courier.availability === "available");
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setState({ ...defaultState, ...JSON.parse(raw) });
      } catch {
        setState(defaultState);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [hydrated, state]);

  const store = useMemo<Store>(() => {
    const commit = (updater: (current: PersistedState) => PersistedState) => {
      const next = updater(state);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setState(next);
    };

    const setRole = (role: Role) => commit((current) => ({ ...current, role }));

    const addToCart = (product: Product) =>
      commit((current) => {
        const cleanCart = current.cart.some((item) => item.merchantId !== product.merchantId) ? [] : current.cart;
        const existing = cleanCart.find((item) => item.productId === product.id);
        return {
          ...current,
          cart: existing
            ? cleanCart.map((item) => (item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item))
            : [...cleanCart, { productId: product.id, merchantId: product.merchantId, quantity: 1 }]
        };
      });

    const updateCartQty = (productId: string, quantity: number) =>
      commit((current) => ({
        ...current,
        cart: quantity <= 0 ? current.cart.filter((item) => item.productId !== productId) : current.cart.map((item) => (item.productId === productId ? { ...item, quantity } : item))
      }));

    const createOrder: Store["createOrder"] = ({ customer, address, notes }) => {
      const merchantId = state.cart[0]?.merchantId;
      const merchant = state.merchants.find((item) => item.id === merchantId);
      if (!merchant) return null;
      const items = state.cart.flatMap((cartItem) => {
        const product = merchant.products.find((item) => item.id === cartItem.productId);
        return product ? [{ productId: product.id, name: product.name, quantity: cartItem.quantity, unitPrice: product.price }] : [];
      });
      const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
      const order: Order = {
        id: "demo-order",
        publicCode: "DV-1002",
        customer,
        merchantId: merchant.id,
        merchantName: merchant.name,
        items,
        subtotal,
        deliveryFee: 5000,
        total: subtotal + 5000,
        status: "PENDING_MERCHANT",
        address,
        notes,
        history: [event("PENDING_MERCHANT")]
      };
      commit((current) => ({
        ...current,
        cart: [],
        requests: current.requests.filter((request) => request.orderId !== order.id),
        orders: [order, ...current.orders.filter((item) => item.id !== order.id)]
      }));
      return order;
    };

    const acceptMerchantOrder = (orderId: string) =>
      commit((current) => {
        const courier = availableCourier(current.couriers);
        const request = courier ? { id: "demo-request", orderId, courierId: courier.id, status: "pending" as const } : null;
        return {
          ...current,
          orders: current.orders.map((order) =>
            order.id === orderId
              ? { ...order, status: "SEARCHING_COURIER", history: [...order.history, event("ACCEPTED_BY_MERCHANT"), event("SEARCHING_COURIER")] }
              : order
          ),
          requests: request ? [request, ...current.requests.filter((item) => item.orderId !== orderId)] : current.requests
        };
      });

    const rejectMerchantOrder = (orderId: string) =>
      commit((current) => ({
        ...current,
        orders: current.orders.map((order) => (order.id === orderId ? { ...order, status: "CANCELLED", history: [...order.history, event("CANCELLED")] } : order))
      }));

    const acceptDeliveryRequest = (requestId: string) =>
      commit((current) => {
        const request = current.requests.find((item) => item.id === requestId);
        const courier = current.couriers.find((item) => item.id === request?.courierId);
        if (!request || !courier) return current;
        return {
          ...current,
          requests: current.requests.map((item) => (item.id === requestId ? { ...item, status: "accepted" } : item)),
          couriers: current.couriers.map((item) => (item.id === courier.id ? { ...item, availability: "busy" } : item)),
          orders: current.orders.map((order) =>
            order.id === request.orderId
              ? { ...order, status: "COURIER_ASSIGNED", courierId: courier.id, courierName: courier.name, history: [...order.history, event("COURIER_ASSIGNED")] }
              : order
          )
        };
      });

    const rejectDeliveryRequest = (requestId: string) =>
      commit((current) => ({ ...current, requests: current.requests.map((request) => (request.id === requestId ? { ...request, status: "rejected" } : request)) }));

    const advanceCourierOrder = (orderId: string, status: OrderStatus) =>
      commit((current) => ({
        ...current,
        orders: current.orders.map((order) => (order.id === orderId ? { ...order, status, history: [...order.history, event(status)] } : order)),
        couriers:
          status === "DELIVERED"
            ? current.couriers.map((courier) => {
                const order = current.orders.find((item) => item.id === orderId);
                return courier.id === order?.courierId ? { ...courier, availability: "available", earningsToday: courier.earningsToday + order.deliveryFee } : courier;
              })
            : current.couriers
      }));

    const rateOrder = (orderId: string, rating: number) =>
      commit((current) => ({ ...current, orders: current.orders.map((order) => (order.id === orderId ? { ...order, rating } : order)) }));

    const toggleMerchantOpen = (merchantId: string) =>
      commit((current) => ({ ...current, merchants: current.merchants.map((merchant) => (merchant.id === merchantId ? { ...merchant, open: !merchant.open } : merchant)) }));

    const toggleProductAvailability = (productId: string) =>
      commit((current) => ({
        ...current,
        merchants: current.merchants.map((merchant) => ({
          ...merchant,
          products: merchant.products.map((product) => (product.id === productId ? { ...product, available: !product.available } : product))
        }))
      }));

    const approveMerchant = (merchantId: string) =>
      commit((current) => ({ ...current, merchants: current.merchants.map((merchant) => (merchant.id === merchantId ? { ...merchant, status: "approved" } : merchant)) }));

    const approveCourier = (courierId: string) =>
      commit((current) => ({ ...current, couriers: current.couriers.map((courier) => (courier.id === courierId ? { ...courier, status: "approved" } : courier)) }));

    const resetDemo = () => {
      window.localStorage.removeItem(STORAGE_KEY);
      setState(defaultState);
    };

    return {
      ...state,
      setRole,
      addToCart,
      updateCartQty,
      createOrder,
      acceptMerchantOrder,
      rejectMerchantOrder,
      acceptDeliveryRequest,
      rejectDeliveryRequest,
      advanceCourierOrder,
      rateOrder,
      toggleMerchantOpen,
      toggleProductAvailability,
      approveMerchant,
      approveCourier,
      resetDemo
    };
  }, [state]);

  if (!hydrated) return null;

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}

export function useCartDetails() {
  const store = useStore();
  const merchant = store.merchants.find((item) => item.id === store.cart[0]?.merchantId);
  const items = store.cart.flatMap((cartItem) => {
    const product = merchant?.products.find((item) => item.id === cartItem.productId);
    return product ? [{ ...cartItem, product }] : [];
  });
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = items.length ? 5000 : 0;
  return { merchant, items, subtotal, deliveryFee, total: subtotal + deliveryFee };
}
