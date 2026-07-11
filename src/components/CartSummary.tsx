"use client";

import Link from "next/link";
import { formatCOP } from "@/utils/format";
import { useCartDetails, useStore } from "@/store/demo-store";

export function CartSummary({ checkout = false }: { checkout?: boolean }) {
  const store = useStore();
  const cart = useCartDetails();

  if (!cart.items.length) {
    return (
      <div className="rounded border border-dashed border-zinc-300 bg-white p-8 text-center">
        <h2 className="text-xl font-black">Tu carrito esta vacio</h2>
        <Link href="/restaurantes" className="mt-4 inline-flex rounded bg-brand-600 px-4 py-3 font-black text-white">
          Ver restaurantes
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
      <h2 className="text-xl font-black">Resumen</h2>
      <p className="text-sm text-zinc-500">{cart.merchant?.name}</p>
      <div className="mt-4 grid gap-3">
        {cart.items.map((item) => (
          <div key={item.productId} className="flex items-center justify-between gap-3">
            <div>
              <p className="font-bold">{item.product.name}</p>
              <p className="text-sm text-zinc-500">{formatCOP(item.product.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              {!checkout && <button onClick={() => store.updateCartQty(item.productId, item.quantity - 1)} className="rounded border px-2 py-1">-</button>}
              <b>{item.quantity}</b>
              {!checkout && <button onClick={() => store.updateCartQty(item.productId, item.quantity + 1)} className="rounded border px-2 py-1">+</button>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2 border-t pt-4 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><b>{formatCOP(cart.subtotal)}</b></div>
        <div className="flex justify-between"><span>Domicilio</span><b>{formatCOP(cart.deliveryFee)}</b></div>
        <div className="flex justify-between text-lg"><span className="font-black">Total</span><b>{formatCOP(cart.total)}</b></div>
      </div>
      {!checkout && <Link href="/checkout" className="mt-4 block rounded bg-brand-600 px-4 py-3 text-center font-black text-white">Continuar</Link>}
    </div>
  );
}

