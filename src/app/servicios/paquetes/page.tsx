import { RoleShell } from "@/components/RoleShell";
import { ServiceForm } from "@/components/ServiceForm";

export default function PackagesPage() {
  return (
    <RoleShell title="Enviar paquete" subtitle="Crea una solicitud logistica punto a punto con tarifa y ruta simulada.">
      <ServiceForm variant="package" />
    </RoleShell>
  );
}

