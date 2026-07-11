"use client";

import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function MerchantSettingsPage() {
  const store = useStore();
  const merchant = store.merchants[0];

  return (
    <RoleShell title="Configuracion del comercio" subtitle="Control rapido para abrir o pausar el comercio demo.">
      <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <h2 className="text-2xl font-black">{merchant.name}</h2>
        <p className="mt-1 text-zinc-500">{merchant.address}</p>
        <button onClick={() => store.toggleMerchantOpen(merchant.id)} className="mt-5 rounded bg-brand-600 px-4 py-3 font-black text-white">
          {merchant.open ? "Pausar comercio" : "Activar comercio"}
        </button>
      </section>
    </RoleShell>
  );
}
