import { LoginCard } from "@/components/auth/LoginCard";
import { LoginLayout } from "@/components/auth/LoginLayout";

export default function AdminLoginPage() {
  return (
    <LoginLayout title="Panel administrativo" text="Gestiona usuarios, comercios, proveedores, pedidos, servicios y tarifas.">
      <LoginCard role="ADMIN" submitLabel="Entrar como administrador" demoLabel="Entrar como admin demo" />
    </LoginLayout>
  );
}

