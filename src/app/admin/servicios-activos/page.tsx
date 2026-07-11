"use client";

import { RoleShell } from "@/components/RoleShell";
import { ServiceRequestCard } from "@/components/ServiceCards";
import { useStore } from "@/store/demo-store";

export default function ActiveServicesAdminPage() {
  const requests = useStore().serviceRequests.filter((request) => !["COMPLETED", "CANCELLED", "REJECTED"].includes(request.status));
  return (
    <RoleShell title="Servicios activos" subtitle="Carga, paquetes, mandados y transporte en operacion demo.">
      <div className="grid gap-3">
        {requests.map((request) => <ServiceRequestCard key={request.id} request={request} href={`/servicios/solicitud/${request.id}`} />)}
      </div>
    </RoleShell>
  );
}

