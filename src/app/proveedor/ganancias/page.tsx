"use client";

import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useActiveProvider } from "@/store/demo-store";

export default function ProviderEarningsPage() {
  const provider = useActiveProvider();
  return (
    <RoleShell title="Ganancias proveedor" subtitle="Resumen demo de ingresos diarios por servicios locales.">
      <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">
        <p className="text-sm text-zinc-500">Ganancias de hoy</p>
        <b className="text-4xl">{formatCOP(provider.todayEarningsCents / 100)}</b>
      </div>
    </RoleShell>
  );
}
