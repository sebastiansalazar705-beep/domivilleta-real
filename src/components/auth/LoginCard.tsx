"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authService, getDefaultRouteByRole } from "@/services/auth-service";
import { useStore } from "@/store/demo-store";
import { PasswordInput } from "./PasswordInput";
import type { AuthRole } from "@/types";

export function LoginCard({ role, submitLabel, demoLabel, registerHref }: { role: AuthRole; submitLabel: string; demoLabel: string; registerHref?: string }) {
  const router = useRouter();
  const store = useStore();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    if (!identifier.trim() || !password.trim()) {
      setError("Correo o telefono y contrasena son requeridos.");
      return;
    }
    authService.loginByAuthRole(role);
    store.setRole(roleToStoreRole(role));
    router.push(getDefaultRouteByRole(role));
  };

  const loginDemo = () => {
    authService.loginByAuthRole(role);
    store.setRole(roleToStoreRole(role));
    router.push(getDefaultRouteByRole(role));
  };

  return (
    <div className="grid gap-4">
      <label className="grid gap-1 text-sm font-bold text-zinc-700">
        Correo o telefono
        <input value={identifier} onChange={(event) => setIdentifier(event.target.value)} className="rounded border border-zinc-300 px-3 py-3" placeholder="demo@domivilleta.local" />
      </label>
      <label className="grid gap-1 text-sm font-bold text-zinc-700">
        Contrasena
        <PasswordInput value={password} onChange={setPassword} />
      </label>
      {error && <p className="rounded bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
      <button onClick={login} className="rounded bg-brand-600 px-4 py-3 font-black text-white">{submitLabel}</button>
      <button onClick={loginDemo} className="rounded border border-zinc-300 px-4 py-3 font-black">{demoLabel}</button>
      <div className="flex flex-wrap justify-between gap-3 text-sm font-bold">
        <Link href="/acceder" className="text-zinc-600">Volver a accesos</Link>
        {registerHref && <Link href={registerHref} className="text-brand-600">Crear registro demo</Link>}
      </div>
    </div>
  );
}

function roleToStoreRole(role: AuthRole) {
  const map = {
    CUSTOMER: "cliente",
    MERCHANT: "comercio",
    COURIER: "domiciliario",
    SERVICE_PROVIDER: "proveedor",
    CARGO_PROVIDER: "motocarguero",
    DRIVER: "conductor",
    ADMIN: "admin"
  } as const;
  return map[role];
}

