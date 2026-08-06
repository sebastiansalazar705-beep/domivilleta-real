"use client";

import { useRouter } from "next/navigation";
import { authService, getDefaultRouteByRole } from "@/services/auth-service";
import { useStore } from "@/store/demo-store";
import type { AuthRole, Role } from "@/types";

const items: Array<{ label: string; role: AuthRole; storeRole: Role }> = [
  { label: "Cliente", role: "CUSTOMER", storeRole: "cliente" },
  { label: "Comercio", role: "MERCHANT", storeRole: "comercio" },
  { label: "Domiciliario", role: "COURIER", storeRole: "domiciliario" },
  { label: "Motocarguero", role: "CARGO_PROVIDER", storeRole: "motocarguero" },
  { label: "Conductor", role: "DRIVER", storeRole: "conductor" },
  { label: "Admin", role: "ADMIN", storeRole: "admin" }
];

export function RoleSwitcherDemo() {
  const store = useStore();
  const router = useRouter();
  return (
    <div className="grid gap-2 rounded border border-zinc-200 bg-white p-3 shadow-soft">
      <p className="text-xs font-black uppercase text-zinc-500">Cambiar rol demo</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.role}
            onClick={() => {
              authService.loginByAuthRole(item.role);
              store.setRole(item.storeRole);
              router.push(getDefaultRouteByRole(item.role));
            }}
            className="rounded border border-zinc-300 px-3 py-2 text-xs font-black"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

