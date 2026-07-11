"use client";

import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function ReportsAdminPage() {
  const store = useStore();
  const total = store.orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <RoleShell title="Reportes" subtitle="Indicadores basicos para validar la demo publica.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Pedidos creados</p><b className="text-3xl">{store.orders.length}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">GMV demo</p><b className="text-2xl">{formatCOP(total)}</b></div>
        <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">Rating promedio</p><b className="text-3xl">4.8</b></div>
      </div>
    </RoleShell>
  );
}
