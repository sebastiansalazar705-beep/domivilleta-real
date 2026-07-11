export type Role = "cliente" | "comercio" | "domiciliario" | "admin";

export type OrderStatus =
  | "PENDING_MERCHANT"
  | "ACCEPTED_BY_MERCHANT"
  | "SEARCHING_COURIER"
  | "COURIER_ASSIGNED"
  | "COURIER_AT_MERCHANT"
  | "PICKED_UP"
  | "ON_THE_WAY"
  | "DELIVERED"
  | "CANCELLED";

export type Product = {
  id: string;
  merchantId: string;
  name: string;
  description: string;
  category: string;
  price: number;
  available: boolean;
};

export type Merchant = {
  id: string;
  slug: string;
  name: string;
  type: "restaurant" | "store" | "pharmacy" | "market";
  address: string;
  rating: number;
  eta: string;
  open: boolean;
  status: "pending" | "approved" | "rejected";
  products: Product[];
};

export type Courier = {
  id: string;
  name: string;
  vehicle: string;
  status: "pending" | "approved" | "rejected";
  availability: "offline" | "available" | "busy";
  rating: number;
  location: string;
  earningsToday: number;
};

export type CartItem = {
  productId: string;
  merchantId: string;
  quantity: number;
};

export type OrderItem = {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

export type OrderEvent = {
  status: OrderStatus;
  label: string;
  at: string;
};

export type Order = {
  id: string;
  publicCode: string;
  customer: string;
  merchantId: string;
  merchantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  courierId?: string;
  courierName?: string;
  address: string;
  notes?: string;
  rating?: number;
  history: OrderEvent[];
};

export type DeliveryRequest = {
  id: string;
  orderId: string;
  courierId: string;
  status: "pending" | "accepted" | "rejected";
};

export type PersistedState = {
  role: Role;
  merchants: Merchant[];
  couriers: Courier[];
  cart: CartItem[];
  orders: Order[];
  requests: DeliveryRequest[];
};

export type DemoUser = {
  id: string;
  name: string;
  role: Role;
};

export type CreateOrderInput = {
  customer: string;
  address: string;
  notes?: string;
};

export type AdminDashboard = {
  merchants: number;
  couriers: number;
  activeOrders: number;
  deliveredOrders: number;
  deliveryFeesTotal: number;
};
