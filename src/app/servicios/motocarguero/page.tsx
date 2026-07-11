import { RoleShell } from "@/components/RoleShell";
import { ServiceForm } from "@/components/ServiceForm";

export default function MotoCargoPage() {
  return (
    <RoleShell title="Solicitar motocarguero" subtitle="Pide una moto con parrilla, caja o carga liviana para mover objetos dentro de Villeta.">
      <ServiceForm variant="cargo" />
    </RoleShell>
  );
}

