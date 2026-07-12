"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { adminService, authService, couriersService, localServicesService, merchantsService, ordersService } from "@/services";
import { defaultDemoState, getDemoState, resetDemoState, saveDemoState } from "@/services/demo-repository";
import type { CreateOrderInput, CreateServiceRequestInput, Order, OrderStatus, PersistedState, Product, Role, ServiceRequest, ServiceRequestStatus } from "@/types";

type Store = PersistedState & {
  setRole: (role: Role) => void;
  addToCart: (product: Product) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  createOrder: (payload: CreateOrderInput) => Order | null;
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
  approveRegistration: (registrationId: string) => void;
  rejectRegistration: (registrationId: string) => void;
  createServiceRequest: (payload: CreateServiceRequestInput) => ServiceRequest;
  acceptServiceRequest: (requestId: string, providerId: string) => void;
  rejectServiceRequest: (requestId: string) => void;
  advanceServiceRequest: (requestId: string, status: ServiceRequestStatus) => void;
  rateServiceRequest: (requestId: string, rating: number) => void;
  logout: () => void;
  resetDemo: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultDemoState);
  const [hydrated, setHydrated] = useState(false);

  const refresh = () => setState(getDemoState());

  useEffect(() => {
    refresh();
    setHydrated(true);
  }, []);

  const store = useMemo<Store>(() => {
    const setRole = (role: Role) => {
      authService.loginDemo(role);
      refresh();
    };

    const addToCart = (product: Product) => {
      const current = getDemoState();
      const cleanCart = current.cart.some((item) => item.merchantId !== product.merchantId) ? [] : current.cart;
      const existing = cleanCart.find((item) => item.productId === product.id);
      saveDemoState({
        ...current,
        cart: existing
          ? cleanCart.map((item) => (item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item))
          : [...cleanCart, { productId: product.id, merchantId: product.merchantId, quantity: 1 }]
      });
      refresh();
    };

    const updateCartQty = (productId: string, quantity: number) => {
      const current = getDemoState();
      saveDemoState({
        ...current,
        cart: quantity <= 0 ? current.cart.filter((item) => item.productId !== productId) : current.cart.map((item) => (item.productId === productId ? { ...item, quantity } : item))
      });
      refresh();
    };

    const createOrder = (payload: CreateOrderInput) => {
      const order = ordersService.createOrder(payload);
      refresh();
      return order;
    };

    const acceptMerchantOrder = (orderId: string) => {
      ordersService.acceptOrder(orderId);
      refresh();
    };

    const rejectMerchantOrder = (orderId: string) => {
      ordersService.rejectOrder(orderId);
      refresh();
    };

    const acceptDeliveryRequest = (requestId: string) => {
      couriersService.acceptRequest(requestId);
      refresh();
    };

    const rejectDeliveryRequest = (requestId: string) => {
      couriersService.rejectRequest(requestId);
      refresh();
    };

    const advanceCourierOrder = (orderId: string, status: OrderStatus) => {
      ordersService.updateDeliveryStatus(orderId, status);
      refresh();
    };

    const rateOrder = (orderId: string, rating: number) => {
      ordersService.rateOrder(orderId, rating);
      refresh();
    };

    const toggleMerchantOpen = (merchantId: string) => {
      const merchant = getDemoState().merchants.find((item) => item.id === merchantId);
      if (merchant) merchantsService.updateMerchantAvailability(merchantId, !merchant.open);
      refresh();
    };

    const toggleProductAvailability = (productId: string) => {
      const product = getDemoState().merchants.flatMap((merchant) => merchant.products).find((item) => item.id === productId);
      if (product) merchantsService.updateProductAvailability(productId, !product.available);
      refresh();
    };

    const approveMerchant = (merchantId: string) => {
      adminService.approveMerchant(merchantId);
      refresh();
    };

    const approveCourier = (courierId: string) => {
      adminService.approveCourier(courierId);
      refresh();
    };

    const approveRegistration = (registrationId: string) => {
      const current = getDemoState();
      saveDemoState({
        ...current,
        pendingRegistrations: current.pendingRegistrations.map((registration) => (registration.id === registrationId ? { ...registration, status: "approved" } : registration))
      });
      refresh();
    };

    const rejectRegistration = (registrationId: string) => {
      const current = getDemoState();
      saveDemoState({
        ...current,
        pendingRegistrations: current.pendingRegistrations.map((registration) => (registration.id === registrationId ? { ...registration, status: "rejected" } : registration))
      });
      refresh();
    };

    const createServiceRequest = (payload: CreateServiceRequestInput) => {
      const request = localServicesService.createRequest(payload);
      refresh();
      return request;
    };

    const acceptServiceRequest = (requestId: string, providerId: string) => {
      localServicesService.acceptRequest(requestId, providerId);
      refresh();
    };

    const rejectServiceRequest = (requestId: string) => {
      localServicesService.rejectRequest(requestId);
      refresh();
    };

    const advanceServiceRequest = (requestId: string, status: ServiceRequestStatus) => {
      localServicesService.updateStatus(requestId, status);
      refresh();
    };

    const rateServiceRequest = (requestId: string, rating: number) => {
      localServicesService.rateRequest(requestId, rating);
      refresh();
    };

    const resetDemo = () => {
      setState(resetDemoState());
    };

    const logout = () => {
      authService.logout();
      refresh();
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
      approveRegistration,
      rejectRegistration,
      createServiceRequest,
      acceptServiceRequest,
      rejectServiceRequest,
      advanceServiceRequest,
      rateServiceRequest,
      logout,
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

export function useActiveProvider() {
  const store = useStore();
  const providerId = store.role === "conductor" ? "sp5" : store.role === "motocarguero" || store.role === "proveedor" ? "sp1" : "sp1";
  return store.providers.find((provider) => provider.id === providerId) ?? store.providers[0];
}
