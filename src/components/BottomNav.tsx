"use client";

import Link from "next/link";
import { useStore } from "@/store/demo-store";

export function BottomNav() {
  const { role } = useStore();
  const links =
    role === "domiciliario"
      ? [
          ["/domiciliario/home", "Inicio"],
          ["/domiciliario/solicitudes", "Solicitudes"],
          ["/domiciliario/ganancias", "Ganancias"]
        ]
      : ["proveedor", "motocarguero", "conductor"].includes(role)
        ? [
            ["/proveedor/home", "Inicio"],
            ["/proveedor/solicitudes", "Solicitudes"],
            ["/proveedor/servicio-activo", "Activo"]
          ]
      : [
          ["/", "Inicio"],
          ["/servicios", "Servicios"],
          ["/pedidos", "Pedidos"]
        ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-zinc-200 bg-white p-2 lg:hidden">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="rounded py-2 text-center text-xs font-black text-zinc-600">
          {label}
        </Link>
      ))}
    </nav>
  );
}
