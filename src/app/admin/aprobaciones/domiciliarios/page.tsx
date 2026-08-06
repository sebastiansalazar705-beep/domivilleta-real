"use client";

import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function CourierApprovalsPage() {
  const store = useStore();

  return (
    <RoleShell title="Aprobacion de domiciliarios" subtitle="Revision demo de documentos e identidad.">
      <div className="grid gap-3">
        {store.pendingRegistrations.filter((registration) => registration.type === "courier").map((registration) => (
          <article key={registration.id} className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black">{registration.name}</h2>
                <p className="text-sm text-zinc-500">{registration.detail} - {registration.status}</p>
              </div>
              <div className="flex gap-2">
                <button disabled={registration.status === "approved"} onClick={() => store.approveRegistration(registration.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">Aprobar</button>
                <button disabled={registration.status === "rejected"} onClick={() => store.rejectRegistration(registration.id)} className="rounded border border-zinc-300 px-4 py-3 font-black disabled:text-zinc-400">Rechazar</button>
              </div>
            </div>
          </article>
        ))}
        {store.couriers.map((courier) => (
          <article key={courier.id} className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black">{courier.name}</h2>
                <p className="text-sm text-zinc-500">{courier.vehicle} - {courier.location} - {courier.status}</p>
              </div>
              <button disabled={courier.status === "approved"} onClick={() => store.approveCourier(courier.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">
                Aprobar
              </button>
            </div>
          </article>
        ))}
      </div>
    </RoleShell>
  );
}
