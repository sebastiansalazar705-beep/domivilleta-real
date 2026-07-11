"use client";

import { RoleShell } from "@/components/RoleShell";
import { ServiceRequestCard } from "@/components/ServiceCards";
import { useActiveProvider, useStore } from "@/store/demo-store";

export default function ProviderHistoryPage() {
  const store = useStore();
  const provider = useActiveProvider();
  const history = store.serviceRequests.filter((request) => request.providerId === provider.id);
  return (
    <RoleShell title="Historial proveedor" subtitle="Servicios tomados por este proveedor demo.">
      <div className="grid gap-3">
        {history.map((request) => <ServiceRequestCard key={request.id} request={request} href={`/servicios/solicitud/${request.id}`} />)}
      </div>
    </RoleShell>
  );
}
