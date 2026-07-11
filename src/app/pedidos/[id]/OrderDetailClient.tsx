"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { Timeline } from "@/components/Timeline";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export function OrderDetailClient({ id }: { id: string }) {
  const store = useStore();
  const order = store.orders.find((item) => item.id === id);

  if (!order) {
    return (
      <RoleShell title="Pedido no encontrado" subtitle="Crea un pedido desde un comercio demo para ver el tracking.">
        <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/restaurantes">
          Crear pedido
        </Link>
      </RoleShell>
    );
  }

  const canRate = order.status === "DELIVERED";

  return (
    <RoleShell title={`Pedido ${order.publicCode}`} subtitle={`${order.merchantName} - ${formatCOP(order.total)}`}>
      <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <section className="space-y-4">
          <article className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-sm font-black uppercase text-zinc-500">Tracking en tiempo real demo</p>
                <h2 className="mt-1 text-2xl font-black">{order.address}</h2>
                <p className="mt-2 text-zinc-600">{order.courierName ? `Domiciliario: ${order.courierName}` : "Aun sin domiciliario asignado"}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            <div className="mt-5 h-64 rounded bg-[linear-gradient(135deg,#fee2e2,#ffffff_48%,#e5e7eb)] p-4">
              <div className="flex h-full flex-col justify-between">
                <span className="w-fit rounded bg-black px-3 py-1 text-xs font-black text-white">Comercio</span>
                <span className="mx-auto w-fit rounded bg-brand-600 px-3 py-1 text-xs font-black text-white">{order.status === "ON_THE_WAY" ? "Moto en ruta" : "Ruta Villeta"}</span>
                <span className="ml-auto w-fit rounded bg-black px-3 py-1 text-xs font-black text-white">Cliente</span>
              </div>
            </div>
          </article>

          {canRate && (
            <article className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
              <h2 className="text-lg font-black">Calificar servicio</h2>
              <div className="mt-3 flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button key={rating} className="h-11 w-11 rounded border font-black hover:bg-brand-600 hover:text-white" onClick={() => store.rateOrder(order.id, rating)}>
                    {rating}
                  </button>
                ))}
              </div>
              {order.rating && <p className="mt-3 text-sm font-bold text-emerald-700">Calificacion guardada: {order.rating}/5</p>}
            </article>
          )}
        </section>
        <Timeline events={order.history} />
      </div>
    </RoleShell>
  );
}
