import type { OrderEvent } from "@/lib/types";

export function Timeline({ events }: { events: OrderEvent[] }) {
  return (
    <div className="rounded border border-zinc-200 bg-white p-4 shadow-soft">
      <h2 className="text-lg font-black">Progreso del pedido</h2>
      <div className="mt-4 grid gap-3">
        {events.map((event, index) => (
          <div key={`${event.status}-${index}`} className="flex gap-3">
            <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-brand-600" />
            <div>
              <p className="font-bold">{event.label}</p>
              <p className="text-xs text-zinc-500">{new Date(event.at).toLocaleString("es-CO")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

