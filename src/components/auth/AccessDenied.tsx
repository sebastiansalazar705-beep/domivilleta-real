"use client";

import Link from "next/link";
import { getDefaultRouteByRole } from "@/services/auth-service";
import type { DemoSession } from "@/types";

export function AccessDenied({ session }: { session?: DemoSession }) {
  const href = session ? getDefaultRouteByRole(session.role) : "/acceder";
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <section className="rounded border border-zinc-200 bg-white p-6 text-center shadow-soft">
        <p className="text-sm font-black uppercase text-brand-600">Acceso no permitido</p>
        <h1 className="mt-2 text-3xl font-black">Este panel no corresponde a tu rol actual</h1>
        <p className="mt-3 text-zinc-600">Esta proteccion es visual para la demo publica. Cambia de rol desde /demo o vuelve a tu panel.</p>
        <Link href={href} className="mt-5 inline-flex rounded bg-brand-600 px-5 py-3 font-black text-white">
          Ir a mi panel
        </Link>
      </section>
    </div>
  );
}

