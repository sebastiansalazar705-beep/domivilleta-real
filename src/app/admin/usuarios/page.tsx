"use client";

import { RoleShell } from "@/components/RoleShell";
import { useStore } from "@/store/demo-store";

export default function UsersAdminPage() {
  const store = useStore();
  const users = ["Cliente Demo", ...store.merchants.map((item) => item.name), ...store.couriers.map((item) => item.name)];

  return (
    <RoleShell title="Gestion de usuarios" subtitle="Listado demo para suspensiones futuras.">
      <div className="grid gap-3 md:grid-cols-2">
        {users.map((user) => <div key={user} className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft">{user}</div>)}
      </div>
    </RoleShell>
  );
}
