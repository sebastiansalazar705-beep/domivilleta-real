"use client";

import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function OrdersPage() {
  const store = useStore();

  return (
    <RoleShell title="Mis pedidos" subtitle="Historial demo del cliente con estados persistidos en LocalStorage.">
      <div className="grid gap-3">
        {store.orders.map((order) => (
          <OrderCard key={order.id} order={order} href={`/pedidos/${order.id}`} />
        ))}
      </div>
    </RoleShell>
  );
}
