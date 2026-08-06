import { LoginLayout } from "@/components/auth/LoginLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function CustomerRegisterPage() {
  return (
    <LoginLayout title="Registro de cliente" text="Crea un perfil demo para explorar servicios locales sin datos reales.">
      <RegisterForm type="customer" role="CUSTOMER" />
    </LoginLayout>
  );
}

