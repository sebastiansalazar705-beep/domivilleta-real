import { LoginLayout } from "@/components/auth/LoginLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function CourierRegisterPage() {
  return (
    <LoginLayout title="Registro de domiciliario" text="Formulario visual para revisar vehiculo, zona y documentos en modo demo.">
      <RegisterForm type="courier" role="COURIER" extraFields={["Tipo de vehiculo: Motocicleta", "Servicios: Domicilios", "Zona de operacion: Villeta urbana"]} />
    </LoginLayout>
  );
}

