"use client";

import { StatusBadge } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { Timeline } from "@/components/Timeline";
import { courierSteps } from "@/utils/status";
import { useStore } from "@/store/demo-store";

export default function ActiveDeliveryPage() {
  const store = useStore();
  const courier = store.couriers[0];
  const order = store.orders.find((item) => item.courierId === courier.id && !["DELIVERED", "CANCELLED"].includes(item.status));

  return (
    <RoleShell title="Pedido activo" subtitle="Avanza la ruta para que el cliente vea el tracking actualizado.">
      {!order ? (
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">No tienes pedido activo.</div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black">{order.publicCode}</h2>
                <p className="text-zinc-500">{order.merchantName} hacia {order.address}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {courierSteps.map((step) => (
                <button key={step} onClick={() => store.advanceCourierOrder(order.id, step)} className="rounded border border-zinc-300 px-4 py-3 text-left font-black hover:bg-brand-600 hover:text-white">
                  {step.replaceAll("_", " ")}
                </button>
              ))}
            </div>
          </section>
          <Timeline events={order.history} />
        </div>
      )}
    </RoleShell>
  );
}
