"use client";

import { MapPreview } from "@/components/MapPreview";
import { ServiceStatusBadge } from "@/components/ServiceCards";
import { Timeline } from "@/components/Timeline";
import { formatCOP } from "@/utils/format";
import { serviceTypeLabels } from "@/utils/service-status";
import { useStore } from "@/store/demo-store";

export function ServiceRequestClient({ id }: { id: string }) {
  const store = useStore();
  const request = store.serviceRequests.find((item) => item.id === id);
  const provider = store.providers.find((item) => item.id === request?.providerId);

  if (!request) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft">
          <h1 className="text-3xl font-black">Solicitud no encontrada</h1>
          <p className="mt-2 text-zinc-600">Crea una solicitud desde servicios para ver el tracking demo.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 pb-24 lg:grid-cols-[1fr_380px]">
      <main className="grid gap-5">
        <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase text-brand-600">{request.publicCode}</p>
              <h1 className="text-3xl font-black">{serviceTypeLabels[request.serviceType]}</h1>
              <p className="mt-1 text-zinc-600">{request.origin.label} a {request.destination.label}</p>
            </div>
            <ServiceStatusBadge status={request.status} />
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
            <Metric label="Proveedor" value={request.providerName ?? "Buscando proveedor"} />
            <Metric label="Distancia" value={`${request.distanceKm} km`} />
            <Metric label="Tiempo" value={`${request.estimatedMinutes} min`} />
            <Metric label="Tarifa" value={formatCOP(request.estimatedPriceCents / 100)} />
          </div>
        </section>

        <MapPreview origin={request.origin} destination={request.destination} provider={provider} request={request} />

        {request.status === "COMPLETED" && (
          <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <h2 className="text-xl font-black">Calificar servicio</h2>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button key={rating} onClick={() => store.rateServiceRequest(request.id, rating)} className="h-10 w-10 rounded bg-zinc-900 font-black text-white">
                  {rating}
                </button>
              ))}
            </div>
            {request.rating && <p className="mt-3 text-sm font-black text-emerald-700">Calificacion guardada: {request.rating}/5</p>}
          </section>
        )}
      </main>

      <Timeline events={request.statusEvents.map((event) => ({ status: "PENDING_MERCHANT", label: event.label, at: event.at }))} />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black uppercase text-zinc-500">{label}</p>
      <p className="font-black">{value}</p>
    </div>
  );
}

