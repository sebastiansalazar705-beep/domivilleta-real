"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authService, getDefaultRouteByRole } from "@/services/auth-service";
import { getDemoState, saveDemoState } from "@/services/demo-repository";
import { useStore } from "@/store/demo-store";
import { PasswordInput } from "./PasswordInput";
import type { AuthRole, PendingRegistration } from "@/types";

export function RegisterForm({ type, role, extraFields = [] }: { type: PendingRegistration["type"]; role: AuthRole; extraFields?: string[] }) {
  const router = useRouter();
  const store = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const submit = () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !password.trim()) {
      setMessage("Completa nombre, telefono, correo y contrasena.");
      return;
    }
    if (password !== confirm) {
      setMessage("La confirmacion de contrasena debe coincidir.");
      return;
    }
    const state = getDemoState();
    const registration: PendingRegistration = {
      id: `reg-${Date.now()}`,
      type,
      name,
      detail: extraFields.length ? extraFields.join(" / ") : phone,
      status: type === "customer" ? "approved" : "pending",
      createdAt: new Date().toISOString()
    };
    saveDemoState({ ...state, pendingRegistrations: [registration, ...state.pendingRegistrations] });
    authService.loginByAuthRole(role);
    store.setRole(roleToStoreRole(role));
    setMessage(type === "customer" ? "Registro simulado creado." : "Registro simulado creado. Queda pendiente de aprobacion demo.");
    setTimeout(() => router.push(getDefaultRouteByRole(role)), 500);
  };

  return (
    <div className="grid gap-4">
      <label className="grid gap-1 text-sm font-bold text-zinc-700">Nombre<input value={name} onChange={(event) => setName(event.target.value)} className="rounded border border-zinc-300 px-3 py-3" /></label>
      <label className="grid gap-1 text-sm font-bold text-zinc-700">Telefono<input value={phone} onChange={(event) => setPhone(event.target.value)} className="rounded border border-zinc-300 px-3 py-3" /></label>
      <label className="grid gap-1 text-sm font-bold text-zinc-700">Correo<input value={email} onChange={(event) => setEmail(event.target.value)} className="rounded border border-zinc-300 px-3 py-3" /></label>
      {extraFields.map((field) => <div key={field} className="rounded border border-zinc-200 bg-zinc-50 p-3 text-sm font-bold text-zinc-700">{field}</div>)}
      <PasswordInput value={password} onChange={setPassword} />
      <PasswordInput value={confirm} onChange={setConfirm} placeholder="Confirmar contrasena" />
      {message && <p className="rounded bg-emerald-50 p-3 text-sm font-bold text-emerald-800">{message}</p>}
      <button onClick={submit} className="rounded bg-brand-600 px-4 py-3 font-black text-white">Crear registro demo</button>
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
