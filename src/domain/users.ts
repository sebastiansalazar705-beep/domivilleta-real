import type { DemoUser, Role } from "@/types";

const demoUsers: Record<Role, DemoUser> = {
  cliente: { id: "user-client-demo", name: "Cliente Demo", role: "cliente" },
  comercio: { id: "user-merchant-demo", name: "Empanadas Luna", role: "comercio" },
  domiciliario: { id: "c1", name: "Carlos Ramirez", role: "domiciliario" },
  proveedor: { id: "sp1", name: "Proveedor Demo", role: "proveedor" },
  motocarguero: { id: "sp1", name: "Jhon Motocarga", role: "motocarguero" },
  conductor: { id: "sp5", name: "Luis Transporte Local", role: "conductor" },
  admin: { id: "user-admin-demo", name: "Admin Demo", role: "admin" }
};

export function getDemoUser(role: Role) {
  return demoUsers[role];
}
