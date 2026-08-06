import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function MerchantLoginPage() {
  return (
    <LoginLayout title="Acceso para comercios" text="Recibe pedidos, administra tu catalogo y conecta con domiciliarios disponibles.">
      <LoginCard role="MERCHANT" submitLabel="Entrar como comercio" demoLabel="Entrar como comercio demo" registerHref="/comercio/registro" />
    </LoginLayout>
  );
}

