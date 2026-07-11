"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { Timeline } from "@/components/Timeline";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export function MerchantOrderClient({ id }: { id: string }) {
  const store = useStore();
  const order = store.orders.find((item) => item.id === id);

  if (!order) {
    return (
      <RoleShell title="Pedido no encontrado" subtitle="Vuelve al listado de pedidos del comercio.">
        <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/comercio/pedidos">Ver pedidos</Link>
      </RoleShell>
    );
  }

  return (
    <RoleShell title={`Gestionar ${order.publicCode}`} subtitle={`${order.customer} - ${order.address}`}>
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">{order.merchantName}</h2>
              <p className="text-zinc-500">{order.notes || "Sin notas"}</p>
            </div>
            <StatusBadge status={order.status} />
          </div>
          <div className="mt-5 grid gap-3">
            {order.items.map((item) => (
              <div key={item.productId} className="flex justify-between rounded bg-zinc-50 p-3">
                <span>{item.quantity}x {item.name}</span>
                <b>{formatCOP(item.unitPrice * item.quantity)}</b>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button disabled={order.status !== "PENDING_MERCHANT"} onClick={() => store.acceptMerchantOrder(order.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">
              Aceptar y buscar domiciliario
            </button>
            <button disabled={order.status !== "PENDING_MERCHANT"} onClick={() => store.rejectMerchantOrder(order.id)} className="rounded border border-zinc-300 px-4 py-3 font-black disabled:text-zinc-400">
              Rechazar
            </button>
          </div>
        </section>
        <Timeline events={order.history} />
      </div>
    </RoleShell>
  );
}
