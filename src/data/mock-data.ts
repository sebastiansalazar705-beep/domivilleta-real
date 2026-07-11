import type { Courier, LocationPoint, Merchant, Order, Provider, ServiceRequest } from "@/types";

function product(id: string, merchantId: string, name: string, description: string, category: string, price: number, available = true) {
  return { id, merchantId, name, description, category, price, available };
}

export const merchants: Merchant[] = [
  {
    id: "m1",
    slug: "empanadas-luna",
    name: "Empanadas Luna",
    type: "restaurant",
    address: "Zona centro, Villeta",
    rating: 4.8,
    eta: "15-25 min",
    open: true,
    status: "approved",
    products: [
      product("p1", "m1", "Empanada de carne", "Empanada crocante con aji de la casa.", "Antojos", 3500),
      product("p2", "m1", "Combo empanadas x6", "Seis empanadas mixtas con bebida.", "Combos", 24000),
      product("p3", "m1", "Arepa de queso", "Arepa asada con queso fundido.", "Antojos", 7000)
    ]
  },
  {
    id: "m2",
    slug: "restaurante-el-parque",
    name: "Restaurante El Parque",
    type: "restaurant",
    address: "Cerca al parque principal",
    rating: 4.7,
    eta: "25-35 min",
    open: true,
    status: "approved",
    products: [
      product("p4", "m2", "Bandeja villetana", "Arroz, carne, patacon, ensalada y sopa del dia.", "Almuerzos", 26000),
      product("p5", "m2", "Sancocho de gallina", "Sopa tradicional con arroz, aguacate y limon.", "Sopas", 28000),
      product("p6", "m2", "Limonada natural", "Limonada fria preparada al momento.", "Bebidas", 6000)
    ]
  },
  {
    id: "m3",
    slug: "asadero-villeta",
    name: "Asadero Villeta",
    type: "restaurant",
    address: "Zona comercial de Villeta",
    rating: 4.6,
    eta: "30-45 min",
    open: true,
    status: "approved",
    products: [
      product("p7", "m3", "Pollo asado entero", "Pollo entero con papa, yuca y arepa.", "Asados", 42000),
      product("p8", "m3", "Medio pollo", "Medio pollo asado con guarnicion.", "Asados", 24000),
      product("p9", "m3", "Costillas BBQ", "Costillas con salsa de la casa.", "Parrilla", 36000, false)
    ]
  },
  {
    id: "m4",
    slug: "drogueria-central",
    name: "Drogueria Central",
    type: "pharmacy",
    address: "Zona centro, Villeta",
    rating: 4.5,
    eta: "20-30 min",
    open: true,
    status: "approved",
    products: [
      product("p10", "m4", "Kit gripa basico", "Panaluelos, hidratante y analgesico generico.", "Salud", 18000),
      product("p11", "m4", "Bloqueador solar", "Proteccion para clima calido.", "Cuidado", 32000),
      product("p12", "m4", "Alcohol antiseptico", "Botella 700 ml.", "Botiquin", 12000)
    ]
  },
  {
    id: "m5",
    slug: "mercado-express",
    name: "Mercado Express",
    type: "market",
    address: "Zona residencial demo",
    rating: 4.4,
    eta: "25-40 min",
    open: false,
    status: "approved",
    products: [
      product("p13", "m5", "Canasta desayuno", "Huevos, pan, leche y cafe.", "Mercado", 28000),
      product("p14", "m5", "Frutas surtidas", "Seleccion fresca de temporada.", "Frutas", 22000),
      product("p15", "m5", "Agua x6", "Paquete de seis botellas.", "Bebidas", 16000)
    ]
  },
  {
    id: "m6",
    slug: "panaderia-demo",
    name: "Panaderia Demo",
    type: "store",
    address: "Pendiente de aprobacion",
    rating: 4.2,
    eta: "20-30 min",
    open: true,
    status: "pending",
    products: []
  }
];

export const couriers: Courier[] = [
  { id: "c1", name: "Carlos Ramirez", vehicle: "Motocicleta", status: "approved", availability: "available", rating: 4.9, location: "Zona centro", earningsToday: 38000 },
  { id: "c2", name: "Laura Mendez", vehicle: "Bicicleta", status: "approved", availability: "busy", rating: 4.8, location: "Zona norte", earningsToday: 27000 },
  { id: "c3", name: "Andres Torres", vehicle: "Motocicleta", status: "approved", availability: "available", rating: 4.7, location: "Zona sur", earningsToday: 42000 },
  { id: "c4", name: "Paola Garcia", vehicle: "Motocicleta", status: "pending", availability: "offline", rating: 4.6, location: "Zona rural cercana", earningsToday: 0 }
];

export const villetaZones: LocationPoint[] = [
  { label: "Centro de Villeta", addressText: "Zona centro demo, Villeta", lat: 5.0087, lng: -74.4721 },
  { label: "Barrio San Cayetano", addressText: "Sector San Cayetano demo", lat: 5.0132, lng: -74.4704 },
  { label: "Terminal de transporte", addressText: "Terminal demo de Villeta", lat: 5.0063, lng: -74.4682 },
  { label: "Plaza de mercado", addressText: "Plaza de mercado demo", lat: 5.0101, lng: -74.4745 },
  { label: "Alto de Pajas", addressText: "Ruta demo hacia Alto de Pajas", lat: 5.0304, lng: -74.4891 },
  { label: "Bagazal", addressText: "Sector Bagazal demo", lat: 4.9979, lng: -74.4568 },
  { label: "Vereda cercana", addressText: "Vereda cercana demo", lat: 5.0431, lng: -74.5012 },
  { label: "Hospital", addressText: "Hospital demo de Villeta", lat: 5.0116, lng: -74.4667 },
  { label: "Parque principal", addressText: "Parque principal demo", lat: 5.0094, lng: -74.4715 }
];

export const providers: Provider[] = [
  {
    id: "sp1",
    name: "Jhon Motocarga",
    role: "CARGO_PROVIDER",
    vehicleType: "Motocicleta con parrilla",
    capabilities: { canDeliverFood: false, canCarryPackages: true, canDoErrands: true, canTransportPassengers: false },
    status: "available",
    currentLocation: villetaZones[0],
    rating: 4.9,
    totalServices: 128,
    todayEarningsCents: 4200000
  },
  {
    id: "sp2",
    name: "Carlos Express",
    role: "CARGO_PROVIDER",
    vehicleType: "Moto con caja",
    capabilities: { canDeliverFood: true, canCarryPackages: true, canDoErrands: true, canTransportPassengers: false },
    status: "available",
    currentLocation: villetaZones[3],
    rating: 4.8,
    totalServices: 97,
    todayEarningsCents: 3600000
  },
  {
    id: "sp3",
    name: "Andres Carga Rapida",
    role: "CARGO_PROVIDER",
    vehicleType: "Motocarro",
    capabilities: { canDeliverFood: false, canCarryPackages: true, canDoErrands: false, canTransportPassengers: false },
    status: "busy",
    currentLocation: villetaZones[5],
    rating: 4.7,
    totalServices: 154,
    todayEarningsCents: 5100000
  },
  {
    id: "sp4",
    name: "Paola Mandados",
    role: "SERVICE_PROVIDER",
    vehicleType: "Moto",
    capabilities: { canDeliverFood: true, canCarryPackages: true, canDoErrands: true, canTransportPassengers: false },
    status: "available",
    currentLocation: villetaZones[1],
    rating: 4.9,
    totalServices: 82,
    todayEarningsCents: 2800000
  },
  {
    id: "sp5",
    name: "Luis Transporte Local",
    role: "DRIVER",
    vehicleType: "Carro",
    capabilities: { canDeliverFood: false, canCarryPackages: false, canDoErrands: false, canTransportPassengers: true },
    status: "available",
    currentLocation: villetaZones[2],
    rating: 4.8,
    totalServices: 211,
    todayEarningsCents: 6800000
  },
  {
    id: "sp6",
    name: "Diana Rutas Villeta",
    role: "DRIVER",
    vehicleType: "Carro",
    capabilities: { canDeliverFood: false, canCarryPackages: false, canDoErrands: false, canTransportPassengers: true },
    status: "available",
    currentLocation: villetaZones[7],
    rating: 4.9,
    totalServices: 176,
    todayEarningsCents: 5900000
  },
  {
    id: "sp7",
    name: "Miguel Veredas",
    role: "DRIVER",
    vehicleType: "Camioneta",
    capabilities: { canDeliverFood: false, canCarryPackages: true, canDoErrands: false, canTransportPassengers: true },
    status: "available",
    currentLocation: villetaZones[4],
    rating: 4.7,
    totalServices: 143,
    todayEarningsCents: 7300000
  },
  {
    id: "sp8",
    name: "Sandra Movilidad",
    role: "DRIVER",
    vehicleType: "Moto",
    capabilities: { canDeliverFood: true, canCarryPackages: false, canDoErrands: true, canTransportPassengers: true },
    status: "offline",
    currentLocation: villetaZones[8],
    rating: 4.6,
    totalServices: 69,
    todayEarningsCents: 1900000
  }
];

export const initialOrders: Order[] = [
  {
    id: "sample-order",
    publicCode: "DV-1001",
    customer: "Cliente Villeta",
    merchantId: "m1",
    merchantName: "Empanadas Luna",
    items: [{ productId: "p2", name: "Combo empanadas x6", quantity: 1, unitPrice: 24000 }],
    subtotal: 24000,
    deliveryFee: 5000,
    total: 29000,
    status: "ON_THE_WAY",
    courierId: "c2",
    courierName: "Laura Mendez",
    address: "Direccion demo en Villeta",
    history: [
      { status: "PENDING_MERCHANT", label: "Esperando confirmacion del comercio", at: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
      { status: "ACCEPTED_BY_MERCHANT", label: "Comercio preparando pedido", at: new Date(Date.now() - 1000 * 60 * 22).toISOString() },
      { status: "COURIER_ASSIGNED", label: "Domiciliario asignado", at: new Date(Date.now() - 1000 * 60 * 18).toISOString() },
      { status: "ON_THE_WAY", label: "En camino al cliente", at: new Date(Date.now() - 1000 * 60 * 5).toISOString() }
    ]
  }
];

export const initialServiceRequests: ServiceRequest[] = [
  {
    id: "sample-service",
    publicCode: "SV-2001",
    serviceType: "MOTO_CARGO",
    customerId: "user-client-demo",
    providerId: "sp2",
    providerName: "Carlos Express",
    status: "ON_THE_WAY_TO_DESTINATION",
    origin: villetaZones[3],
    destination: villetaZones[0],
    distanceKm: 2.1,
    estimatedMinutes: 14,
    estimatedPriceCents: 815000,
    paymentMethod: "Efectivo demo",
    notes: "Servicio demo de carga liviana.",
    cargoDetails: {
      cargoType: "Compras",
      description: "Bolsa de mercado demo",
      size: "Mediano",
      approximateWeight: "8 kg",
      requiresBox: true,
      fragile: false
    },
    statusEvents: [
      { status: "CREATED", label: "Solicitud creada", at: new Date(Date.now() - 1000 * 60 * 35).toISOString() },
      { status: "SEARCHING_PROVIDER", label: "Buscando proveedor disponible", at: new Date(Date.now() - 1000 * 60 * 34).toISOString() },
      { status: "PROVIDER_ASSIGNED", label: "Proveedor asignado", at: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
      { status: "ON_THE_WAY_TO_DESTINATION", label: "En camino al destino", at: new Date(Date.now() - 1000 * 60 * 12).toISOString() }
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString()
  }
];
