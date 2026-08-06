"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SessionBadge } from "@/components/auth/SessionBadge";
import { useStore } from "@/store/demo-store";
import type { Role } from "@/types";

const links: Array<{ role: Role; label: string; href: string }> = [
  { role: "cliente", label: "Cliente", href: "/restaurantes" },
  { role: "cliente", label: "Servicios", href: "/servicios" },
  { role: "comercio", label: "Comercio", href: "/comercio/dashboard" },
  { role: "domiciliario", label: "Domiciliario", href: "/domiciliario/home" },
  { role: "proveedor", label: "Proveedor", href: "/proveedor/home" },
  { role: "admin", label: "Admin", href: "/admin/dashboard" }
];

export function Header() {
  const store = useStore();
  const router = useRouter();
  const logout = () => {
    store.logout();
    router.push("/");
  };
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded bg-brand-600 font-black text-white">DV</span>
          <span>
            <span className="block text-lg font-black leading-tight">DomiVilleta</span>
            <span className="hidden text-xs text-zinc-500 sm:block">Demo publica</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 lg:flex">
          {!store.demoSession && (
            <>
              <Link href="/acceder" className="rounded px-3 py-2 text-sm font-bold text-zinc-700 hover:bg-zinc-100">Iniciar sesion</Link>
              <Link href="/demo" className="rounded px-3 py-2 text-sm font-bold text-brand-600 hover:bg-brand-50">Ver demo</Link>
            </>
          )}
          {store.demoSession &&
            links.map((item) => (
              <Link
                key={`${item.role}-${item.href}`}
                href={item.href}
                className={`rounded px-3 py-2 text-sm font-bold ${store.role === item.role ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-100"}`}
              >
                {item.label}
              </Link>
            ))}
        </nav>
        <div className="flex items-center gap-2">
          <SessionBadge session={store.demoSession} />
          {store.demoSession ? (
            <button onClick={logout} className="rounded bg-zinc-900 px-3 py-2 text-sm font-black text-white">Cerrar sesion</button>
          ) : (
            <Link href="/acceder" className="rounded bg-brand-600 px-3 py-2 text-sm font-black text-white">Iniciar</Link>
          )}
        </div>
      </div>
    </header>
  );
}
