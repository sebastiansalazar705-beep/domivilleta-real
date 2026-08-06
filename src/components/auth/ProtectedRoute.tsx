"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AccessDenied } from "./AccessDenied";
import type { AuthRole, DemoSession } from "@/types";

const publicPrefixes = ["/", "/acceder", "/demo", "/login", "/registro", "/servicios", "/restaurantes", "/tiendas", "/carrito", "/checkout", "/pedidos"];
const authPublicPaths = [
  "/comercio/login",
  "/comercio/registro",
  "/domiciliario/login",
  "/domiciliario/registro",
  "/proveedor/login",
  "/proveedor/registro",
  "/conductor/login",
  "/conductor/registro",
  "/admin/login"
];

function allowedRolesForPath(pathname: string): AuthRole[] | null {
  if (authPublicPaths.includes(pathname)) return null;
  if (pathname.startsWith("/comercio")) return ["MERCHANT", "ADMIN"];
  if (pathname.startsWith("/domiciliario")) return ["COURIER", "ADMIN"];
  if (pathname.startsWith("/proveedor")) return ["SERVICE_PROVIDER", "CARGO_PROVIDER", "DRIVER", "ADMIN"];
  if (pathname.startsWith("/admin")) return ["ADMIN"];
  return null;
}

function isPublicPath(pathname: string) {
  if (pathname === "/") return true;
  if (authPublicPaths.includes(pathname)) return true;
  return publicPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) && !allowedRolesForPath(pathname);
}

export function ProtectedRoute({ children, session }: { children: React.ReactNode; session?: DemoSession }) {
  const pathname = usePathname();
  const router = useRouter();
  const requiredRoles = allowedRolesForPath(pathname);
  const isPublic = isPublicPath(pathname);

  useEffect(() => {
    if (!isPublic && requiredRoles && !session) {
      router.replace("/acceder");
    }
  }, [isPublic, requiredRoles, router, session]);

  if (!isPublic && requiredRoles && !session) return null;
  if (requiredRoles && session && !requiredRoles.includes(session.role)) return <AccessDenied session={session} />;
  return <>{children}</>;
}
