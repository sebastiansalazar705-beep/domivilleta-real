"use client";

import Link from "next/link";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function AdminDashboardPage() {
  const store = useStore();
  const activeOrders = store.orders.filter((order) => !["DELIVERED", "CANCELLED"].includes(order.status)).length;
  const activeServices = store.serviceRequests.filter((request) => !["COMPLETED", "CANCELLED", "REJECTED"].includes(request.status)).length;
  const pendingServices = store.serviceRequests.filter((request) => request.status === "SEARCHING_PROVIDER").length;
  const connectedProviders = store.providers.filter((provider) => provider.status !== "offline").length;
  const revenue = store.orders.reduce((sum, order) => sum + order.deliveryFee, 0);
  const serviceRevenue = store.serviceRequests.reduce((sum, request) => sum + request.estimatedPriceCents / 100, 0);

  return (
    <RoleShell title="Panel administrador" subtitle="Control demo para aprobar, monitorear y configurar la operacion.">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Comercios</p><b className="text-3xl">{store.merchants.length}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Domiciliarios</p><b className="text-3xl">{store.couriers.length}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Pedidos activos</p><b className="text-3xl">{activeOrders}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Comisiones demo</p><b className="text-2xl">{formatCOP(revenue)}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Servicios activos</p><b className="text-3xl">{activeServices}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Solicitudes pendientes</p><b className="text-3xl">{pendingServices}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Proveedores conectados</p><b className="text-3xl">{connectedProviders}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Ingresos servicios</p><b className="text-2xl">{formatCOP(serviceRevenue)}</b></div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/aprobaciones/comercios">Aprobar comercios</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/aprobaciones/domiciliarios">Aprobar domiciliarios</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/pedidos-activos">Pedidos activos</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/servicios-activos">Servicios activos</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/proveedores">Proveedores</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/admin/tarifas-servicios">Tarifas servicios</Link>
      </div>
      <button onClick={store.resetDemo} className="w-fit rounded border border-zinc-300 bg-white px-4 py-3 font-black">Reiniciar demo</button>
    </RoleShell>
  );
}
