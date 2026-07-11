"use client";

import { RoleShell } from "@/components/RoleShell";
import { ServicePill } from "@/components/ServiceCards";
import { formatCOP } from "@/utils/format";
import { useStore } from "@/store/demo-store";

export default function ProvidersAdminPage() {
  const providers = useStore().providers;
  return (
    <RoleShell title="Proveedores locales" subtitle="Motocargueros, mandaderos y conductores demo.">
      <div className="grid gap-3">
        {providers.map((provider) => (
          <article key={provider.id} className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">{provider.name}</h2>
                <p className="text-sm text-zinc-500">{provider.vehicleType} - {provider.currentLocation.label}</p>
              </div>
              <span className="rounded bg-zinc-100 px-3 py-1 text-xs font-black">{provider.status}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {provider.capabilities.canCarryPackages && <ServicePill>Carga/paquetes</ServicePill>}
              {provider.capabilities.canDoErrands && <ServicePill>Mandados</ServicePill>}
              {provider.capabilities.canTransportPassengers && <ServicePill>Transporte</ServicePill>}
            </div>
            <p className="mt-3 text-sm font-bold">Ganancias hoy: {formatCOP(provider.todayEarningsCents / 100)} - Rating {provider.rating}/5</p>
          </article>
        ))}
      </div>
    </RoleShell>
  );
}

