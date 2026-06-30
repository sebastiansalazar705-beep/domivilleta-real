"use client";

import { RoleShell } from "@/components/RoleShell";

export default function RatesAdminPage() {
  return (
    <RoleShell title="Configuracion de tarifas" subtitle="Valores demo listos para futura pasarela de pago.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Tarifa base</p><b className="text-2xl">$5.000</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Comision futura</p><b className="text-2xl">8%</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Radio inicial</p><b className="text-2xl">Villeta</b></div>
      </div>
    </RoleShell>
  );
}
