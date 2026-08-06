"use client";

import type { DemoSession } from "@/types";

const labels: Record<DemoSession["role"], string> = {
  CUSTOMER: "Cliente",
  MERCHANT: "Comercio",
  COURIER: "Domiciliario",
  SERVICE_PROVIDER: "Proveedor",
  CARGO_PROVIDER: "Motocarguero",
  DRIVER: "Conductor",
  ADMIN: "Admin"
};

export function SessionBadge({ session }: { session?: DemoSession }) {
  if (!session) return null;
  return (
    <div className="hidden rounded border border-zinc-200 px-3 py-1 text-xs font-bold text-zinc-700 sm:block">
      {session.name} · {labels[session.role]}
    </div>
  );
}

