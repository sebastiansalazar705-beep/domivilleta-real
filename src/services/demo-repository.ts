import { couriers, initialOrders, initialServiceRequests, merchants, providers } from "@/data/mock-data";
import type { PersistedState } from "@/types";

export const DEMO_STORAGE_KEY = "domivilleta-demo-public-v1";

export const defaultDemoState: PersistedState = {
  role: "cliente",
  pendingRegistrations: [],
  merchants,
  couriers,
  providers,
  cart: [],
  orders: initialOrders,
  requests: [],
  serviceRequests: initialServiceRequests
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function getDemoState(): PersistedState {
  if (!isBrowser()) return defaultDemoState;
  const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
  if (!raw) return defaultDemoState;
  try {
    return { ...defaultDemoState, ...JSON.parse(raw) };
  } catch {
    return defaultDemoState;
  }
}

export function saveDemoState(state: PersistedState) {
  if (isBrowser()) {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  }
  return state;
}

export function updateDemoState(updater: (state: PersistedState) => PersistedState) {
  return saveDemoState(updater(getDemoState()));
}

export function resetDemoState() {
  if (isBrowser()) {
    window.localStorage.removeItem(DEMO_STORAGE_KEY);
  }
  return defaultDemoState;
}
