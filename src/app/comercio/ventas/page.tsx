"use client";

import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function SalesPage() {
  const store = useStore();
  const delivered = store.orders.filter((order) => order.status === "DELIVERED");
  const total = delivered.reduce((sum, order) => sum + order.total, 0);

  return (
    <RoleShell title="Historial de ventas" subtitle={`Ventas demo entregadas: ${formatCOP(total)}`}>
      <div className="grid gap-3">
        {delivered.length ? delivered.map((order) => <OrderCard key={order.id} order={order} />) : <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">Aun no hay ventas entregadas.</div>}
      </div>
    </RoleShell>
  );
}
