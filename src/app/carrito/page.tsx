"use client";

import Link from "next/link";
import { CartSummary } from "@/components/CartSummary";
import { RoleShell } from "@/components/RoleShell";
import { formatCOP } from "@/utils/format";
import { useCartDetails, useStore } from "@/store/demo-store";

export default function CartPage() {
  const store = useStore();
  const cart = useCartDetails();

  return (
    <RoleShell title="Carrito" subtitle="Productos guardados localmente para probar el flujo completo.">
      {cart.items.length === 0 ? (
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-black">Tu carrito esta vacio</h2>
          <Link className="mt-4 inline-flex rounded bg-brand-600 px-4 py-3 font-black text-white" href="/restaurantes">
            Buscar restaurantes
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {cart.items.map(({ product, quantity }) => (
              <article key={product.id} className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black">{product.name}</h3>
                    <p className="text-sm text-zinc-500">{formatCOP(product.price)} c/u</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="h-10 w-10 rounded border font-black" onClick={() => store.updateCartQty(product.id, quantity - 1)}>
                      -
                    </button>
                    <span className="w-8 text-center font-black">{quantity}</span>
                    <button className="h-10 w-10 rounded border font-black" onClick={() => store.updateCartQty(product.id, quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <CartSummary />
        </div>
      )}
    </RoleShell>
  );
}
