"use client";

import Link from "next/link";
import { ProductCard } from "@/components/Cards";
import { RoleShell } from "@/components/RoleShell";
import { useCartDetails, useStore } from "@/store/demo-store";

export function MerchantDetailClient({ slug }: { slug: string }) {
  const store = useStore();
  const cart = useCartDetails();
  const merchant = store.merchants.find((item) => item.slug === slug);

  if (!merchant) {
    return (
      <RoleShell title="Comercio no encontrado" subtitle="Esta ruta es parte de la demo estatica.">
        <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/restaurantes">
          Volver a restaurantes
        </Link>
      </RoleShell>
    );
  }

  return (
    <RoleShell title={merchant.name} subtitle={`${merchant.address} - ${merchant.eta}`}>
      <section className="hero-surface rounded border border-zinc-200 p-6 text-white">
        <p className="text-sm font-black uppercase">{merchant.type}</p>
        <h2 className="mt-2 text-3xl font-black">{merchant.open ? "Abierto para pedidos" : "Pausado temporalmente"}</h2>
        <p className="mt-2 max-w-2xl text-white/85">Catalogo demo con carrito persistente en LocalStorage y flujo completo hacia comercio y domiciliario.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {merchant.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {cart.items.length > 0 && (
        <div className="fixed inset-x-4 bottom-20 z-20 mx-auto max-w-4xl rounded border border-zinc-200 bg-white p-4 shadow-soft md:bottom-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black">{cart.items.length} productos en carrito</p>
              <p className="text-xs text-zinc-500">El carrito se conserva aunque cambies de pantalla.</p>
            </div>
            <Link className="rounded bg-brand-600 px-4 py-3 font-black text-white" href="/carrito">
              Ver carrito
            </Link>
          </div>
        </div>
      )}
    </RoleShell>
  );
}
