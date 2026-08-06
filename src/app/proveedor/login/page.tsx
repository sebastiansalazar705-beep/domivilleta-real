import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function ProviderLoginPage() {
  return (
    <LoginLayout title="Acceso para motocargueros y proveedores" text="Recibe solicitudes de paquetes, mandados y servicios de carga local.">
      <LoginCard role="CARGO_PROVIDER" submitLabel="Entrar como proveedor" demoLabel="Entrar como proveedor demo" registerHref="/proveedor/registro" />
    </LoginLayout>
  );
}

