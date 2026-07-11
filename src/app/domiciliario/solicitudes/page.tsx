"use client";

import { useRouter } from "next/navigation";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function CourierRequestsPage() {
  const router = useRouter();
  const store = useStore();
  const courier = store.couriers[0];
  const requests = store.requests.filter((request) => request.courierId === courier.id && request.status === "pending");

  const acceptRequest = (requestId: string) => {
    store.acceptDeliveryRequest(requestId);
    router.push("/domiciliario/pedido-activo");
  };

  return (
    <RoleShell title="Solicitudes de domicilio" subtitle="Cuando el comercio acepta, aparece aqui la solicitud para el domiciliario mas cercano.">
      <div className="grid gap-3">
        {requests.length === 0 && <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">No hay solicitudes pendientes. Crea un pedido y aceptalo desde comercio.</div>}
        {requests.map((request) => {
          const order = store.orders.find((item) => item.id === request.orderId);
          if (!order) return null;
          return (
            <article key={request.id} className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase text-zinc-500">{order.publicCode}</p>
                  <h2 className="text-xl font-black">{order.merchantName}</h2>
                  <p className="text-sm text-zinc-500">{order.address}</p>
                </div>
                <b>{formatCOP(order.deliveryFee)}</b>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button disabled={request.status !== "pending"} onClick={() => acceptRequest(request.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">
                  Aceptar domicilio
                </button>
                <button disabled={request.status !== "pending"} onClick={() => store.rejectDeliveryRequest(request.id)} className="rounded border border-zinc-300 px-4 py-3 font-black disabled:text-zinc-400">
                  Rechazar
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </RoleShell>
  );
}
