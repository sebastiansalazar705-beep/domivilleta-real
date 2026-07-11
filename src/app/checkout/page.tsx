"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CartSummary } from "@/components/CartSummary";
import { RoleShell } from "@/components/RoleShell";
import { useCartDetails, useStore } from "@/store/demo-store";

export default function CheckoutPage() {
  const router = useRouter();
  const store = useStore();
  const cart = useCartDetails();
  const [customer, setCustomer] = useState("Cliente Demo");
  const [address, setAddress] = useState("Barrio Centro, Villeta");
  const [notes, setNotes] = useState("Llamar al llegar");

  return (
    <RoleShell title="Finalizar pedido" subtitle="Crea un pedido demo que aparecera inmediatamente en el panel del comercio.">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <form
          className="rounded border border-zinc-200 bg-white p-5 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            const order = store.createOrder({ customer, address, notes });
            if (order) router.push(`/pedidos/${order.id}`);
          }}
        >
          <label className="block text-sm font-black">Nombre</label>
          <input className="mt-2 w-full rounded border border-zinc-300 px-4 py-3" value={customer} onChange={(event) => setCustomer(event.target.value)} />
          <label className="mt-4 block text-sm font-black">Direccion</label>
          <input className="mt-2 w-full rounded border border-zinc-300 px-4 py-3" value={address} onChange={(event) => setAddress(event.target.value)} />
          <label className="mt-4 block text-sm font-black">Notas</label>
          <textarea className="mt-2 w-full rounded border border-zinc-300 px-4 py-3" value={notes} onChange={(event) => setNotes(event.target.value)} />
          <button disabled={cart.items.length === 0} className="mt-5 w-full rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300">
            Crear pedido
          </button>
        </form>
        <CartSummary />
      </div>
    </RoleShell>
  );
}
