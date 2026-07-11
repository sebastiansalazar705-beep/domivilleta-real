"use client";

import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function CourierHistoryPage() {
  const store = useStore();
  const courier = store.couriers[0];
  const orders = store.orders.filter((order) => order.courierId === courier.id);

  return (
    <RoleShell title="Historial de entregas" subtitle="Pedidos asignados al domiciliario demo.">
      <div className="grid gap-3">
        {orders.map((order) => <OrderCard key={order.id} order={order} />)}
      </div>
    </RoleShell>
  );
}
