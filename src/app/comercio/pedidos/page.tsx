"use client";

import { OrderCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function MerchantOrdersPage() {
  const store = useStore();

  return (
    <RoleShell title="Pedidos del comercio" subtitle="Los pedidos creados por clientes aparecen aqui en tiempo real demo.">
      <div className="grid gap-3">
        {store.orders.map((order) => (
          <OrderCard key={order.id} order={order} href={`/comercio/pedidos/${order.id}`} />
        ))}
      </div>
    </RoleShell>
  );
}
