import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function CourierLoginPage() {
  return (
    <LoginLayout title="Acceso para domiciliarios" text="Conectate, recibe solicitudes de domicilio y genera ingresos entregando pedidos.">
      <LoginCard role="COURIER" submitLabel="Entrar como domiciliario" demoLabel="Entrar como domiciliario demo" registerHref="/domiciliario/registro" />
    </LoginLayout>
  );
}

