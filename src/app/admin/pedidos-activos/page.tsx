"use client";

import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function ActiveOrdersAdminPage() {
  const store = useStore();
  const active = store.orders.filter((order) => !["DELIVERED", "CANCELLED"].includes(order.status));

  return (
    <RoleShell title="Pedidos activos" subtitle="Monitoreo operativo para soporte y despacho.">
      <div className="grid gap-3">
        {active.map((order) => <OrderCard key={order.id} order={order} href={`/pedidos/${order.id}`} />)}
      </div>
    </RoleShell>
  );
}
