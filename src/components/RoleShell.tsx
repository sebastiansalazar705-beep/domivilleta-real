"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DemoNotice } from "./DemoNotice";

const nav = {
  comercio: [
    ["/comercio/dashboard", "Dashboard"],
    ["/comercio/pedidos", "Pedidos"],
    ["/comercio/catalogo", "Catalogo"],
    ["/comercio/ventas", "Ventas"],
    ["/comercio/configuracion", "Configuracion"]
  ],
  domiciliario: [
    ["/domiciliario/home", "Inicio"],
    ["/domiciliario/solicitudes", "Solicitudes"],
    ["/domiciliario/pedido-activo", "Pedido activo"],
    ["/domiciliario/ganancias", "Ganancias"],
    ["/domiciliario/historial", "Historial"]
  ],
  proveedor: [
    ["/proveedor/home", "Inicio"],
    ["/proveedor/solicitudes", "Solicitudes"],
    ["/proveedor/servicio-activo", "Servicio activo"],
    ["/proveedor/ganancias", "Ganancias"],
    ["/proveedor/historial", "Historial"]
  ],
  admin: [
    ["/admin/dashboard", "Dashboard"],
    ["/admin/aprobaciones/comercios", "Comercios"],
    ["/admin/aprobaciones/domiciliarios", "Domiciliarios"],
    ["/admin/pedidos-activos", "Pedidos activos"],
    ["/admin/servicios-activos", "Servicios activos"],
    ["/admin/proveedores", "Proveedores"],
    ["/admin/usuarios", "Usuarios"],
    ["/admin/tarifas", "Tarifas"],
    ["/admin/tarifas-servicios", "Tarifas servicios"],
    ["/admin/reportes", "Reportes"]
  ]
};

type Portal = keyof typeof nav;

function portalFromPath(pathname: string): Portal | null {
  if (pathname.startsWith("/comercio")) return "comercio";
  if (pathname.startsWith("/domiciliario")) return "domiciliario";
  if (pathname.startsWith("/proveedor")) return "proveedor";
  if (pathname.startsWith("/admin")) return "admin";
  return null;
}

export function RoleShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const portal = portalFromPath(pathname);

  return (
    <div className="mx-auto flex max-w-7xl gap-5 px-4 py-8 pb-24 lg:pb-8">
      {portal && (
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-20 rounded border border-zinc-200 bg-white p-3 shadow-soft">
            <p className="px-3 pb-3 text-xs font-black uppercase text-zinc-500">Portal {portal}</p>
            <nav className="grid gap-1">
              {nav[portal].map(([href, label]) => (
                <Link key={href} href={href} className={`rounded px-3 py-2 text-sm font-bold ${pathname === href ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"}`}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
      )}
      <main className="min-w-0 flex-1">
        <div className="mb-5">
          <DemoNotice />
        </div>
        <header className="mb-6">
          <h1 className="text-3xl font-black tracking-normal md:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-3xl text-zinc-600">{subtitle}</p>}
        </header>
        <div className="grid gap-5">{children}</div>
      </main>
    </div>
  );
}
