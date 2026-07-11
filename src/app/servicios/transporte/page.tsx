import { RoleShell } from "@/components/RoleShell";
import { ServiceForm } from "@/components/ServiceForm";

export default function TransportPage() {
  return (
    <RoleShell title="Solicitar transporte local" subtitle="Simula un viaje local dentro de Villeta o hacia zonas cercanas.">
      <ServiceForm variant="transport" />
    </RoleShell>
  );
}

