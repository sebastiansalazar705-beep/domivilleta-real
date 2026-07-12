import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function CustomerLoginPage() {
  return (
    <LoginLayout title="Iniciar sesion como cliente" text="Pide domicilios, solicita motocargueros, envia paquetes o pide transporte local en Villeta.">
      <LoginCard role="CUSTOMER" submitLabel="Entrar como cliente" demoLabel="Entrar como cliente demo" registerHref="/registro" />
    </LoginLayout>
  );
}

