"use client";

import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function CatalogPage() {
  const store = useStore();
  const merchant = store.merchants[0];

  return (
    <RoleShell title="Catalogo del comercio" subtitle="Activar o pausar productos demo sin backend.">
      <div className="grid gap-3">
        {merchant.products.map((product) => (
          <article key={product.id} className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-brand-600">{product.category}</p>
                <h3 className="text-lg font-black">{product.name}</h3>
                <p className="text-sm text-zinc-500">{formatCOP(product.price)}</p>
              </div>
              <button onClick={() => store.toggleProductAvailability(product.id)} className={`rounded px-4 py-3 font-black ${product.available ? "bg-emerald-100 text-emerald-700" : "bg-zinc-200 text-zinc-600"}`}>
                {product.available ? "Disponible" : "Pausado"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </RoleShell>
  );
}
