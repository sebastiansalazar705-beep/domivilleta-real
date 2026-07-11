"use client";

import { MerchantCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function StoresPage() {
  const store = useStore();
  const stores = store.merchants.filter((merchant) => merchant.status === "approved" && merchant.type !== "restaurant");

  return (
    <RoleShell title="Tiendas y comercios" subtitle="Mercado, farmacia y compras rapidas para el MVP publico.">
      <div className="grid gap-4 md:grid-cols-3">
        {stores.map((merchant) => (
          <MerchantCard key={merchant.id} merchant={merchant} />
        ))}
      </div>
    </RoleShell>
  );
}
