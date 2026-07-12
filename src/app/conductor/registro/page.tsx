import { LoginLayout } from "@/components/auth/LoginLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function DriverRegisterPage() {
  return (
    <LoginLayout title="Registro de conductor" text="Formulario visual para transporte local demo. Requiere validacion legal antes de operar realmente.">
      <RegisterForm type="provider" role="DRIVER" extraFields={["Tipo de vehiculo: Carro", "Servicios: Transporte local", "Zona de operacion: Villeta y veredas cercanas"]} />
    </LoginLayout>
  );
}

