"use client";

import { useRouter } from "next/navigation";
import { RoleShell } from "@/components/RoleShell";
import { ServiceRequestCard } from "@/components/ServiceCards";
import { localServicesService } from "@/services";
import { useActiveProvider, useStore } from "@/store/demo-store";

export default function ProviderRequestsPage() {
  const router = useRouter();
  const store = useStore();
  const provider = useActiveProvider();
  const requests = localServicesService.getProviderRequests(provider.id);

  const accept = (requestId: string) => {
    store.acceptServiceRequest(requestId, provider.id);
    router.push("/proveedor/servicio-activo");
  };

  return (
    <RoleShell title="Solicitudes para proveedor" subtitle="Solicitudes de paquetes, motocarguero, mandados y transporte compatibles con tus capacidades.">
      <div className="grid gap-3">
        {requests.length === 0 && <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">No hay solicitudes pendientes. Crea una desde /servicios para probar.</div>}
        {requests.map((request) => (
          <div key={request.id} className="grid gap-3">
            <ServiceRequestCard request={request} />
            <div className="flex flex-wrap gap-3">
              <button onClick={() => accept(request.id)} className="rounded bg-brand-600 px-4 py-3 font-black text-white">Aceptar</button>
              <button onClick={() => store.rejectServiceRequest(request.id)} className="rounded border border-zinc-300 px-4 py-3 font-black">Rechazar</button>
            </div>
          </div>
        ))}
      </div>
    </RoleShell>
  );
}
