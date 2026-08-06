export type Role = "cliente" | "comercio" | "domiciliario" | "proveedor" | "motocarguero" | "conductor" | "admin";

export type AuthRole = "CUSTOMER" | "MERCHANT" | "COURIER" | "SERVICE_PROVIDER" | "CARGO_PROVIDER" | "DRIVER" | "ADMIN";

export type DemoSession = {
  userId: string;
  name: string;
  role: AuthRole;
  capabilities: ProviderCapabilities;
  createdAt: string;
};

export type PendingRegistration = {
  id: string;
  type: "customer" | "merchant" | "courier" | "provider";
  name: string;
  detail: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export type ServiceType =
  | "FOOD_DELIVERY"
  | "STORE_DELIVERY"
  | "PHARMACY_DELIVERY"
  | "MARKET_DELIVERY"
  | "PACKAGE_DELIVERY"
  | "MOTO_CARGO"
  | "ERRAND"
  | "PASSENGER_TRANSPORT";

export type ServiceRequestStatus =
  | "CREATED"
  | "SEARCHING_PROVIDER"
  | "PROVIDER_ASSIGNED"
  | "PROVIDER_ON_THE_WAY_TO_PICKUP"
  | "PROVIDER_AT_PICKUP"
  | "PICKED_UP_OR_STARTED"
  | "ON_THE_WAY_TO_DESTINATION"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";

export type ProviderRole = "CARGO_PROVIDER" | "DRIVER" | "SERVICE_PROVIDER";

export type LocationPoint = {
  label: string;
  addressText: string;
  lat: number;
  lng: number;
};

export type ProviderCapabilities = {
  canDeliverFood: boolean;
  canCarryPackages: boolean;
  canDoErrands: boolean;
  canTransportPassengers: boolean;
};

export type Provider = {
  id: string;
  name: string;
  role: ProviderRole;
  vehicleType: string;
  capabilities: ProviderCapabilities;
  status: "offline" | "available" | "busy";
  currentLocation: LocationPoint;
  rating: number;
  totalServices: number;
  todayEarningsCents: number;
};

export type CargoDetails = {
  cargoType: string;
  description: string;
  size: "Pequeno" | "Mediano" | "Grande";
  approximateWeight: string;
  requiresBox: boolean;
  fragile: boolean;
};

export type PassengerDetails = {
  passengers: number;
  vehiclePreference: "Moto" | "Carro" | "Camioneta";
  scheduledAt: "Ahora" | "Programar";
};

export type ErrandDetails = {
  taskDescription: string;
  budgetCents: number;
};

export type ServiceStatusEvent = {
  status: ServiceRequestStatus;
  label: string;
  at: string;
};

export type ServiceRequest = {
  id: string;
  publicCode: string;
  serviceType: ServiceType;
  customerId: string;
  providerId?: string;
  providerName?: string;
  status: ServiceRequestStatus;
  origin: LocationPoint;
  destination: LocationPoint;
  distanceKm: number;
  estimatedMinutes: number;
  estimatedPriceCents: number;
  paymentMethod: "Efectivo demo";
  notes?: string;
  cargoDetails?: CargoDetails;
  passengerDetails?: PassengerDetails;
  errandDetails?: ErrandDetails;
  statusEvents: ServiceStatusEvent[];
  rating?: number;
  createdAt: string;
  updatedAt: string;
};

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
  demoSession?: DemoSession;
  pendingRegistrations: PendingRegistration[];
  merchants: Merchant[];
  couriers: Courier[];
  providers: Provider[];
  cart: CartItem[];
  orders: Order[];
  requests: DeliveryRequest[];
  serviceRequests: ServiceRequest[];
  activeServiceId?: string;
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

export type CreateServiceRequestInput = {
  serviceType: ServiceType;
  originLabel: string;
  destinationLabel: string;
  notes?: string;
  cargoDetails?: CargoDetails;
  passengerDetails?: PassengerDetails;
  errandDetails?: ErrandDetails;
};

export type AdminDashboard = {
  merchants: number;
  couriers: number;
  activeOrders: number;
  deliveredOrders: number;
  deliveryFeesTotal: number;
};
