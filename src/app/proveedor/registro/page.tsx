import { LoginLayout } from "@/components/auth/LoginLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function ProviderRegisterPage() {
  return (
    <LoginLayout title="Registro de proveedor" text="Formulario visual para motocargueros, mandados y carga local.">
      <RegisterForm type="provider" role="CARGO_PROVIDER" extraFields={["Tipo de vehiculo: Moto con parrilla", "Servicios: Paquetes, mandados y carga", "Zona de operacion: Villeta y sectores cercanos"]} />
    </LoginLayout>
  );
}

