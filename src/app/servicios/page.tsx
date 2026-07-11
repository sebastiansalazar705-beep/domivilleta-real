import Link from "next/link";
import { RoleShell } from "@/components/RoleShell";

const services = [
  { title: "Domicilios", text: "Comida, tiendas, droguerias y mercado con el flujo actual.", href: "/restaurantes", icon: "DV" },
  { title: "Motocargueros", text: "Carga liviana, compras, objetos pequenos o medianos.", href: "/servicios/motocarguero", icon: "MT" },
  { title: "Mandados", text: "Recoger documentos, comprar algo o hacer encargos simples.", href: "/servicios/mandados", icon: "MD" },
  { title: "Transporte local", text: "Viajes demo dentro de Villeta, veredas y zonas cercanas.", href: "/servicios/transporte", icon: "TR" },
  { title: "Enviar paquete", text: "Servicio logistico punto a punto con tracking simulado.", href: "/servicios/paquetes", icon: "PK" }
];

export default function ServicesPage() {
  return (
    <RoleShell title="Servicios disponibles en Villeta" subtitle="Elige que necesitas y crea una solicitud demo en pocos pasos.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Link key={service.href} href={service.href} className="rounded border border-zinc-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded bg-brand-600 font-black text-white">{service.icon}</span>
            <h2 className="mt-4 text-2xl font-black">{service.title}</h2>
            <p className="mt-2 text-zinc-600">{service.text}</p>
          </Link>
        ))}
      </div>
    </RoleShell>
  );
}

