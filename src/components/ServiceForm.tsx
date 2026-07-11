"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { villetaZones } from "@/data/mock-data";
import { pricingService } from "@/services";
import { formatCOP } from "@/utils/format";
import { serviceTypeLabels } from "@/utils/service-status";
import { useStore } from "@/store/demo-store";
import type { CargoDetails, ErrandDetails, PassengerDetails, ServiceType } from "@/types";

type Variant = "cargo" | "package" | "errand" | "transport";

const serviceTypeByVariant: Record<Variant, ServiceType> = {
  cargo: "MOTO_CARGO",
  package: "PACKAGE_DELIVERY",
  errand: "ERRAND",
  transport: "PASSENGER_TRANSPORT"
};

export function ServiceForm({ variant }: { variant: Variant }) {
  const router = useRouter();
  const store = useStore();
  const [originLabel, setOriginLabel] = useState(villetaZones[0].label);
  const [destinationLabel, setDestinationLabel] = useState(villetaZones[3].label);
  const [size, setSize] = useState<CargoDetails["size"]>("Mediano");
  const [fragile, setFragile] = useState(false);
  const [requiresBox, setRequiresBox] = useState(true);
  const [vehiclePreference, setVehiclePreference] = useState<PassengerDetails["vehiclePreference"]>("Carro");
  const [passengers, setPassengers] = useState(1);
  const [scheduledAt, setScheduledAt] = useState<PassengerDetails["scheduledAt"]>("Ahora");
  const [description, setDescription] = useState(defaultDescription(variant));
  const [notes, setNotes] = useState("");
  const serviceType = serviceTypeByVariant[variant];

  const distanceKm = useMemo(() => {
    const originIndex = Math.max(0, villetaZones.findIndex((zone) => zone.label === originLabel));
    const destinationIndex = Math.max(0, villetaZones.findIndex((zone) => zone.label === destinationLabel));
    return Number((1.4 + Math.abs(originIndex - destinationIndex) * 0.65).toFixed(1));
  }, [originLabel, destinationLabel]);

  const cargoDetails: CargoDetails | undefined =
    variant === "cargo" || variant === "package"
      ? {
          cargoType: variant === "package" ? "Paquete" : "Carga liviana",
          description,
          size,
          approximateWeight: size === "Grande" ? "15 kg demo" : size === "Mediano" ? "8 kg demo" : "2 kg demo",
          requiresBox,
          fragile
        }
      : undefined;

  const passengerDetails: PassengerDetails | undefined =
    variant === "transport" ? { passengers, vehiclePreference, scheduledAt } : undefined;

  const errandDetails: ErrandDetails | undefined = variant === "errand" ? { taskDescription: description, budgetCents: 2500000 } : undefined;

  const estimatedPriceCents =
    variant === "transport"
      ? pricingService.calculatePassengerTransportFee(distanceKm, passengerDetails)
      : variant === "errand"
        ? pricingService.calculateErrandFee(distanceKm)
        : pricingService.calculateCargoFee(distanceKm, cargoDetails);

  const submit = () => {
    const request = store.createServiceRequest({
      serviceType,
      originLabel,
      destinationLabel,
      notes,
      cargoDetails,
      passengerDetails,
      errandDetails
    });
    router.push(`/servicios/solicitud/${request.id}`);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <p className="text-sm font-black uppercase text-brand-600">{serviceTypeLabels[serviceType]}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Punto de recogida">
            <Select value={originLabel} onChange={setOriginLabel} />
          </Field>
          <Field label="Punto de destino">
            <Select value={destinationLabel} onChange={setDestinationLabel} />
          </Field>
        </div>

        <div className="mt-4 grid gap-4">
          <Field label={labelForDescription(variant)}>
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} className="min-h-24 w-full rounded border border-zinc-300 px-3 py-2" />
          </Field>

          {(variant === "cargo" || variant === "package") && (
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Tamano">
                <select value={size} onChange={(event) => setSize(event.target.value as CargoDetails["size"])} className="w-full rounded border border-zinc-300 px-3 py-2">
                  <option>Pequeno</option>
                  <option>Mediano</option>
                  <option>Grande</option>
                </select>
              </Field>
              <Toggle label="Requiere caja" value={requiresBox} onChange={setRequiresBox} />
              <Toggle label="Cuidado especial" value={fragile} onChange={setFragile} />
            </div>
          )}

          {variant === "transport" && (
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Pasajeros">
                <input value={passengers} onChange={(event) => setPassengers(Number(event.target.value))} min={1} max={4} type="number" className="w-full rounded border border-zinc-300 px-3 py-2" />
              </Field>
              <Field label="Vehiculo">
                <select value={vehiclePreference} onChange={(event) => setVehiclePreference(event.target.value as PassengerDetails["vehiclePreference"])} className="w-full rounded border border-zinc-300 px-3 py-2">
                  <option>Moto</option>
                  <option>Carro</option>
                  <option>Camioneta</option>
                </select>
              </Field>
              <Field label="Hora">
                <select value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value as PassengerDetails["scheduledAt"])} className="w-full rounded border border-zinc-300 px-3 py-2">
                  <option>Ahora</option>
                  <option>Programar</option>
                </select>
              </Field>
            </div>
          )}

          <Field label="Notas">
            <input value={notes} onChange={(event) => setNotes(event.target.value)} className="w-full rounded border border-zinc-300 px-3 py-2" placeholder="Notas demo, sin datos reales" />
          </Field>
        </div>
      </section>

      <aside className="h-fit rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <h2 className="text-xl font-black">Resumen</h2>
        <dl className="mt-4 grid gap-3 text-sm">
          <Row label="Distancia" value={`${distanceKm} km`} />
          <Row label="Tiempo estimado" value={`${Math.round(8 + distanceKm * 5)} min`} />
          <Row label="Tarifa estimada" value={formatCOP(estimatedPriceCents / 100)} />
          <Row label="Pago" value="Efectivo demo" />
        </dl>
        {variant === "transport" && (
          <p className="mt-4 rounded bg-amber-50 p-3 text-xs font-bold text-amber-900">
            Esta funcion es una simulacion. Para operar transporte real de personas se deben validar requisitos legales, permisos, seguros y normas aplicables.
          </p>
        )}
        <button onClick={submit} className="mt-5 w-full rounded bg-brand-600 px-4 py-3 font-black text-white">
          {buttonLabel(variant)}
        </button>
      </aside>
    </div>
  );
}

function Select({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded border border-zinc-300 px-3 py-2">
      {villetaZones.map((zone) => (
        <option key={zone.label}>{zone.label}</option>
      ))}
    </select>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-sm font-bold text-zinc-700">
      {label}
      {children}
    </label>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex items-center justify-between rounded border border-zinc-300 px-3 py-2 text-sm font-bold">
      {label}
      <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="font-black">{value}</dd>
    </div>
  );
}

function defaultDescription(variant: Variant) {
  if (variant === "package") return "Paquete demo para entregar";
  if (variant === "errand") return "Comprar algo en una tienda y entregarlo";
  if (variant === "transport") return "Viaje local demo dentro de Villeta";
  return "Objeto mediano para transportar";
}

function labelForDescription(variant: Variant) {
  if (variant === "package") return "Que se envia";
  if (variant === "errand") return "Que necesitas que hagan";
  if (variant === "transport") return "Notas del viaje";
  return "Descripcion del objeto";
}

function buttonLabel(variant: Variant) {
  if (variant === "package") return "Enviar paquete";
  if (variant === "errand") return "Solicitar mandado";
  if (variant === "transport") return "Solicitar transporte";
  return "Solicitar motocarguero";
}

