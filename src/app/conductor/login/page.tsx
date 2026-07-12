import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function DriverLoginPage() {
  return (
    <LoginLayout title="Acceso para conductores" text="Recibe solicitudes de transporte local y servicios programados.">
      <LoginCard role="DRIVER" submitLabel="Entrar como conductor" demoLabel="Entrar como conductor demo" registerHref="/conductor/registro" />
    </LoginLayout>
  );
}

