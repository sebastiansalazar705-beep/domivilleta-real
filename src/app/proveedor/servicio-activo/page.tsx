"use client";

import { MapPreview } from "@/components/MapPreview";
import { RoleShell } from "@/components/RoleShell";
import { ServiceRequestCard } from "@/components/ServiceCards";
import { providerFlowSteps } from "@/utils/service-status";
import { useActiveProvider, useStore } from "@/store/demo-store";

export default function ActiveServicePage() {
  const store = useStore();
  const provider = useActiveProvider();
  const request = store.serviceRequests.find((item) => item.providerId === provider.id && !["COMPLETED", "CANCELLED", "REJECTED"].includes(item.status));

  return (
    <RoleShell title="Servicio activo" subtitle="Avanza el estado para que el cliente vea el tracking actualizado.">
      {!request ? (
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">No tienes servicio activo.</div>
      ) : (
        <div className="grid gap-5">
          <ServiceRequestCard request={request} />
          <MapPreview origin={request.origin} destination={request.destination} provider={provider} request={request} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {providerFlowSteps.map((step) => (
              <button key={step} onClick={() => store.advanceServiceRequest(request.id, step)} className="rounded border border-zinc-300 px-4 py-3 text-left font-black hover:bg-brand-600 hover:text-white">
                {step.replaceAll("_", " ")}
              </button>
            ))}
          </div>
        </div>
      )}
    </RoleShell>
  );
}
