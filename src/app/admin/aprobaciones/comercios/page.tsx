"use client";

import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function MerchantApprovalsPage() {
  const store = useStore();

  return (
    <RoleShell title="Aprobacion de comercios" subtitle="Validacion demo antes de publicar negocios.">
      <div className="grid gap-3">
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
