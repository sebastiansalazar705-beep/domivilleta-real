"use client";

import Link from "next/link";
import { formatCOP } from "@/utils/format";
import { serviceStatusLabels, serviceStatusTone, serviceTypeLabels } from "@/utils/service-status";
import type { ServiceRequest } from "@/types";

export function ServiceStatusBadge({ status }: { status: ServiceRequest["status"] }) {
  return <span className={`inline-flex rounded px-2.5 py-1 text-xs font-black ${serviceStatusTone[status]}`}>{serviceStatusLabels[status]}</span>;
}

export function ServiceRequestCard({ request, href }: { request: ServiceRequest; href?: string }) {
  const body = (
    <article className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
      <div className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-zinc-500">{request.publicCode}</p>
          <h3 className="text-lg font-black">{serviceTypeLabels[request.serviceType]}</h3>
          <p className="text-sm text-zinc-500">{request.origin.label} a {request.destination.label}</p>
        </div>
        <ServiceStatusBadge status={request.status} />
      </div>
      <div className="mt-3 grid gap-2 text-sm text-zinc-600 sm:grid-cols-3">
        <span>{request.distanceKm} km</span>
        <span>{request.estimatedMinutes} min</span>
        <b className="text-zinc-950">{formatCOP(request.estimatedPriceCents / 100)}</b>
      </div>
    </article>
  );

  return href ? <Link href={href}>{body}</Link> : body;
}

export function ServicePill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded bg-zinc-100 px-3 py-1 text-xs font-black text-zinc-700">{children}</span>;
}

