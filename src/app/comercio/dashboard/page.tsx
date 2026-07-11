"use client";

import Link from "next/link";
import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function MerchantDashboardPage() {
  const store = useStore();
  const merchant = store.merchants[0];
  const orders = store.orders.filter((order) => order.merchantId === merchant.id);
  const active = orders.filter((order) => !["DELIVERED", "CANCELLED"].includes(order.status)).length;
  const sales = orders.filter((order) => order.status === "DELIVERED").reduce((sum, order) => sum + order.total, 0);

  return (
    <RoleShell title="Panel del comercio" subtitle="Operaciones demo para recibir, aceptar y preparar pedidos.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Pedidos activos</p><b className="text-3xl">{active}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Ventas entregadas</p><b className="text-3xl">{formatCOP(sales)}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Disponibilidad</p><b className={merchant.open ? "text-emerald-700" : "text-zinc-500"}>{merchant.open ? "Activo" : "Pausado"}</b></div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/comercio/pedidos">Ver pedidos</Link>
        <Link className="rounded border border-zinc-300 px-4 py-3 font-black" href="/comercio/catalogo">Editar catalogo</Link>
      </div>
      <div className="grid gap-3">
        {orders.slice(0, 3).map((order) => <OrderCard key={order.id} order={order} href={`/comercio/pedidos/${order.id}`} />)}
      </div>
    </RoleShell>
  );
}
