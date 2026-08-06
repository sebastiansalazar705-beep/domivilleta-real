import { LoginLayout } from "@/components/auth/LoginLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function MerchantRegisterPage() {
  return (
    <LoginLayout title="Registro de comercio" text="Formulario visual para negocios locales. Queda pendiente de aprobacion demo.">
      <RegisterForm type="merchant" role="MERCHANT" extraFields={["Nombre del negocio: Comercio demo", "Tipo de negocio: Restaurante o tienda", "Direccion aproximada: Villeta centro"]} />
    </LoginLayout>
  );
}

