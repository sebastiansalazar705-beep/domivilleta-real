"use client";

import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function EarningsPage() {
  const store = useStore();
  const courier = store.couriers[0];
  const delivered = store.orders.filter((order) => order.courierId === courier.id && order.status === "DELIVERED");

  return (
    <RoleShell title="Ganancias diarias" subtitle="Resumen demo de ingresos por domicilios entregados.">
      <section className="rounded border border-zinc-200 bg-white p-6 shadow-soft">
        <p className="text-sm text-zinc-500">Total del dia</p>
        <b className="text-4xl">{formatCOP(courier.earningsToday)}</b>
        <p className="mt-2 text-sm text-zinc-500">{delivered.length} entregas finalizadas</p>
      </section>
    </RoleShell>
  );
}
