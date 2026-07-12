"use client";

import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function MerchantApprovalsPage() {
  const store = useStore();

  return (
    <RoleShell title="Aprobacion de comercios" subtitle="Validacion demo antes de publicar negocios.">
      <div className="grid gap-3">
        {store.pendingRegistrations.filter((registration) => registration.type === "merchant").map((registration) => (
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
        {store.merchants.map((merchant) => (
          <article key={merchant.id} className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black">{merchant.name}</h2>
                <p className="text-sm text-zinc-500">{merchant.address} - {merchant.status}</p>
              </div>
              <button disabled={merchant.status === "approved"} onClick={() => store.approveMerchant(merchant.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">
                Aprobar
              </button>
            </div>
          </article>
        ))}
      </div>
    </RoleShell>
  );
}
