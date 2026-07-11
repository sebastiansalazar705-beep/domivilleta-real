"use client";

import Link from "next/link";
import { formatCOP } from "@/utils/format";
import { statusLabels, statusTone } from "@/utils/status";
import { useStore } from "@/store/demo-store";
import type { Merchant, Order, Product } from "@/types";

export function StatusBadge({ status }: { status: Order["status"] }) {
  return <span className={`inline-flex rounded px-2.5 py-1 text-xs font-black ${statusTone[status]}`}>{statusLabels[status]}</span>;
}

export function MerchantCard({ merchant }: { merchant: Merchant }) {
  return (
    <Link href={`/comercios/${merchant.slug}`} className="overflow-hidden rounded border border-zinc-200 bg-white shadow-soft transition hover:-translate-y-0.5">
      <div className="hero-surface flex h-32 items-end p-4 text-white">
        <span className="rounded bg-black/40 px-3 py-1 text-sm font-black">{merchant.type}</span>
      </div>
      <div className="p-4">
        <div className="flex justify-between gap-3">
          <div>
            <h3 className="text-lg font-black">{merchant.name}</h3>
            <p className="text-sm text-zinc-500">{merchant.address}</p>
          </div>
          <span className={`h-fit rounded px-2 py-1 text-xs font-black ${merchant.open ? "bg-emerald-100 text-emerald-700" : "bg-zinc-200 text-zinc-600"}`}>
            {merchant.open ? "Abierto" : "Cerrado"}
          </span>
        </div>
        <p className="mt-3 text-sm font-bold text-zinc-600">{merchant.rating} estrellas - {merchant.eta}</p>
      </div>
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const store = useStore();
  return (
    <article className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
      <div className="flex justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-brand-600">{product.category}</p>
          <h3 className="mt-1 text-lg font-black">{product.name}</h3>
          <p className="mt-1 text-sm text-zinc-500">{product.description}</p>
        </div>
        <b>{formatCOP(product.price)}</b>
      </div>
      <button
        disabled={!product.available}
        onClick={() => store.addToCart(product)}
        className="mt-4 w-full rounded bg-brand-600 px-4 py-3 font-black text-white disabled:bg-zinc-300"
      >
        {product.available ? "Agregar al carrito" : "No disponible"}
      </button>
    </article>
  );
}

export function OrderCard({ order, href }: { order: Order; href?: string }) {
  const body = (
    <article className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-zinc-500">{order.publicCode}</p>
          <h3 className="text-lg font-black">{order.merchantName}</h3>
          <p className="text-sm text-zinc-500">{order.customer} - {order.address}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <p className="mt-3 text-sm text-zinc-600">{order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
      <p className="mt-2 font-black">{formatCOP(order.total)}</p>
    </article>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}
