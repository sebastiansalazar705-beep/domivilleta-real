"use client";

import { MerchantCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function RestaurantsPage() {
  const store = useStore();
  const restaurants = store.merchants.filter((merchant) => merchant.status === "approved" && merchant.type === "restaurant");

  return (
    <RoleShell title="Restaurantes en Villeta" subtitle="Comida lista para pedir, con comercios demo aprobados.">
      <div className="grid gap-4 md:grid-cols-3">
        {restaurants.map((merchant) => (
          <MerchantCard key={merchant.id} merchant={merchant} />
        ))}
      </div>
    </RoleShell>
  );
}
