"use client";

import Link from "next/link";
import { RoleShell } from "@/components/RoleShell";
import { ServicePill } from "@/components/ServiceCards";
import { formatCOP } from "@/utils/format";
import { useActiveProvider, useStore } from "@/store/demo-store";

export default function ProviderHomePage() {
  const store = useStore();
  const provider = useActiveProvider();
  const active = store.serviceRequests.filter((request) => request.providerId === provider.id && !["COMPLETED", "CANCELLED", "REJECTED"].includes(request.status));
  const capabilities = [
    provider.capabilities.canDeliverFood && "Domicilios",
    provider.capabilities.canCarryPackages && "Paquetes/carga",
    provider.capabilities.canDoErrands && "Mandados",
    provider.capabilities.canTransportPassengers && "Transporte"
  ].filter(Boolean);

  return (
    <RoleShell title="Panel proveedor" subtitle="Perfil demo para motocargueros, conductores y proveedores locales.">
      <div className="grid gap-4 md:grid-cols-4">
        <Card label="Estado" value={provider.status === "available" ? "Disponible" : provider.status === "busy" ? "Ocupado" : "Desconectado"} />
        <Card label="Ganancias hoy" value={formatCOP(provider.todayEarningsCents / 100)} />
        <Card label="Calificacion" value={`${provider.rating}/5`} />
        <Card label="Servicios activos" value={String(active.length)} />
      </div>
      <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <h2 className="text-xl font-black">{provider.name}</h2>
        <p className="mt-1 text-zinc-600">{provider.vehicleType}</p>
        <div className="mt-4 flex flex-wrap gap-2">{capabilities.map((item) => <ServicePill key={String(item)}>{item}</ServicePill>)}</div>
      </section>
      <div className="grid gap-3 md:grid-cols-3">
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/proveedor/solicitudes">Ver solicitudes</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/proveedor/servicio-activo">Servicio activo</Link>
        <Link className="rounded border border-zinc-200 bg-white p-4 font-black shadow-soft" href="/servicios">Crear solicitud demo</Link>
      </div>
    </RoleShell>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return <div className="rounded border border-zinc-200 bg-white p-5 shadow-soft"><p className="text-sm text-zinc-500">{label}</p><b className="text-2xl">{value}</b></div>;
}
