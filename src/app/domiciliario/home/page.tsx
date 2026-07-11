"use client";

import Link from "next/link";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function CourierHomePage() {
  const store = useStore();
  const courier = store.couriers[0];
  const pending = store.requests.filter((request) => request.courierId === courier.id && request.status === "pending").length;
  const active = store.orders.find((order) => order.courierId === courier.id && !["DELIVERED", "CANCELLED"].includes(order.status));

  return (
    <RoleShell title="Portal domiciliario" subtitle="Solicitudes, ruta y ganancias del dia para el conductor demo.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Estado</p><b className="text-2xl">{courier.availability}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Solicitudes</p><b className="text-2xl">{pending}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Ganancias hoy</p><b className="text-2xl">{formatCOP(courier.earningsToday)}</b></div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/domiciliario/solicitudes">Ver solicitudes</Link>
        <Link className="rounded border border-zinc-300 px-4 py-3 font-black" href="/domiciliario/pedido-activo">Pedido activo</Link>
      </div>
      <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <h2 className="text-xl font-black">{active ? `Pedido activo ${active.publicCode}` : "Sin pedido activo"}</h2>
        <p className="mt-1 text-zinc-500">{active ? `${active.merchantName} hacia ${active.address}` : "Acepta una solicitud para iniciar tracking."}</p>
      </section>
    </RoleShell>
  );
}
