"use client";

import { useRouter } from "next/navigation";
import { DemoNotice } from "@/components/DemoNotice";
import { authService, getDefaultRouteByRole } from "@/services/auth-service";
import { useStore } from "@/store/demo-store";
import type { AuthRole, Role } from "@/types";

const roles: Array<{ role: Role; authRole: AuthRole; title: string; text: string; button: string }> = [
  { role: "cliente", authRole: "CUSTOMER", title: "Cliente demo", text: "Crea domicilios, paquetes, mandados o transporte.", button: "Entrar como cliente" },
  { role: "comercio", authRole: "MERCHANT", title: "Comercio demo", text: "Acepta pedidos y administra catalogo.", button: "Entrar como comercio" },
  { role: "domiciliario", authRole: "COURIER", title: "Domiciliario demo", text: "Acepta solicitudes y entrega pedidos.", button: "Entrar como domiciliario" },
  { role: "motocarguero", authRole: "CARGO_PROVIDER", title: "Motocarguero demo", text: "Acepta carga, paquetes y mandados.", button: "Entrar como motocarguero" },
  { role: "conductor", authRole: "DRIVER", title: "Conductor demo", text: "Acepta transporte local de personas.", button: "Entrar como conductor" },
  { role: "admin", authRole: "ADMIN", title: "Administrador demo", text: "Revisa operacion, aprobaciones y reportes.", button: "Entrar como administrador" }
];

export default function DemoPage() {
  const store = useStore();
  const router = useRouter();
  const enterDemo = (role: Role, authRole: AuthRole) => {
    authService.loginByAuthRole(authRole);
    store.setRole(role);
    router.push(getDefaultRouteByRole(authRole));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <DemoNotice />
      <section className="mt-5 rounded border border-zinc-200 bg-white p-6 shadow-soft">
        <p className="text-sm font-black uppercase text-brand-600">Modo demo publico</p>
        <h1 className="mt-2 text-4xl font-black">Elige un rol para probar DomiVilleta</h1>
        <p className="mt-3 max-w-3xl text-zinc-600">No necesitas cuenta real. Cambia entre roles para recorrer el flujo completo.</p>
      </section>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {roles.map((item) => (
          <article key={item.role} className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <h2 className="text-xl font-black">{item.title}</h2>
            <p className="mt-2 min-h-16 text-sm text-zinc-600">{item.text}</p>
            <button onClick={() => enterDemo(item.role, item.authRole)} className="mt-4 block w-full rounded bg-brand-600 px-4 py-3 text-center font-black text-white">
              {item.button}
            </button>
          </article>
        ))}
      </div>
      <button onClick={store.resetDemo} className="mt-6 rounded border border-zinc-300 bg-white px-4 py-3 font-black">Reiniciar demo local</button>
    </div>
  );
}
