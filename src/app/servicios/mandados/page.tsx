import { RoleShell } from "@/components/RoleShell";
import { ServiceForm } from "@/components/ServiceForm";

export default function ErrandsPage() {
  return (
    <RoleShell title="Solicitar mandado" subtitle="Pide compras pequenas, recoger documentos, llevar llaves o encargos simples.">
      <ServiceForm variant="errand" />
    </RoleShell>
  );
}

