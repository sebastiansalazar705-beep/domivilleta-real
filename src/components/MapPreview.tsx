"use client";

import { serviceStatusLabels } from "@/utils/service-status";
import type { LocationPoint, Provider, ServiceRequest } from "@/types";

type Props = {
  origin: LocationPoint;
  destination: LocationPoint;
  provider?: Provider;
  request?: ServiceRequest;
  merchantLabel?: string;
};

export function MapPreview({ origin, destination, provider, request, merchantLabel }: Props) {
  const progress = request ? progressByStatus(request.status) : 35;

  return (
    <section className="overflow-hidden rounded border border-zinc-200 bg-white shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4">
        <div>
          <p className="text-xs font-black uppercase text-brand-600">Mapa demo</p>
          <h2 className="text-xl font-black">Ruta simulada en Villeta</h2>
        </div>
        {request && <span className="rounded bg-zinc-100 px-3 py-1 text-xs font-black">{serviceStatusLabels[request.status]}</span>}
      </div>
      <div className="relative h-72 bg-[#f4f7f3]">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute left-0 top-14 h-2 w-full bg-white" />
          <div className="absolute left-0 top-40 h-2 w-full rotate-[-8deg] bg-white" />
          <div className="absolute left-16 top-0 h-full w-2 rotate-[10deg] bg-white" />
          <div className="absolute right-20 top-0 h-full w-2 rotate-[-14deg] bg-white" />
          <div className="absolute left-1/2 top-0 h-full w-2 bg-white" />
        </div>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18 72 C 30 30, 55 35, 82 22" fill="none" stroke="#18181b" strokeDasharray="3 3" strokeWidth="1.6" />
          <circle cx="18" cy="72" r="2.8" fill="#dc2626" />
          <circle cx="82" cy="22" r="2.8" fill="#16a34a" />
          <circle cx={18 + (64 * progress) / 100} cy={72 - (50 * progress) / 100} r="3" fill="#111827" />
        </svg>
        <Marker className="left-[10%] top-[62%]" tone="bg-brand-600 text-white" label="Origen" value={origin.label} />
        <Marker className="right-[8%] top-[12%]" tone="bg-emerald-600 text-white" label="Destino" value={destination.label} />
        {provider && <Marker className="left-[43%] top-[35%]" tone="bg-zinc-950 text-white" label="Proveedor" value={provider.name} />}
        {merchantLabel && <Marker className="left-[25%] top-[18%]" tone="bg-white text-zinc-900" label="Comercio" value={merchantLabel} />}
      </div>
      {request && (
        <div className="grid gap-3 border-t border-zinc-200 p-4 text-sm sm:grid-cols-3">
          <Metric label="Distancia" value={`${request.distanceKm} km`} />
          <Metric label="Tiempo estimado" value={`${request.estimatedMinutes} min`} />
          <Metric label="Pago" value={request.paymentMethod} />
        </div>
      )}
    </section>
  );
}

function progressByStatus(status: ServiceRequest["status"]) {
  const map: Record<ServiceRequest["status"], number> = {
    CREATED: 5,
    SEARCHING_PROVIDER: 15,
    PROVIDER_ASSIGNED: 25,
    PROVIDER_ON_THE_WAY_TO_PICKUP: 38,
    PROVIDER_AT_PICKUP: 50,
    PICKED_UP_OR_STARTED: 62,
    ON_THE_WAY_TO_DESTINATION: 78,
    COMPLETED: 100,
    CANCELLED: 0,
    REJECTED: 0
  };
  return map[status];
}

function Marker({ className, tone, label, value }: { className: string; tone: string; label: string; value: string }) {
  return (
    <div className={`absolute max-w-36 rounded border border-black/10 px-3 py-2 text-xs shadow-soft ${tone} ${className}`}>
      <p className="font-black uppercase">{label}</p>
      <p className="mt-0.5 leading-tight">{value}</p>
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

