import { RoleAccessCard } from "@/components/auth/RoleAccessCard";

const access = [
  { title: "Soy cliente", text: "Pide domicilios, transporte, paquetes y mandados.", href: "/login", button: "Entrar como cliente" },
  { title: "Soy comercio", text: "Administra catalogo y recibe pedidos.", href: "/comercio/login", button: "Entrar como comercio" },
  { title: "Soy domiciliario", text: "Recibe pedidos y genera ingresos entregando.", href: "/domiciliario/login", button: "Entrar como domiciliario" },
  { title: "Soy motocarguero", text: "Toma paquetes, mandados y carga local.", href: "/proveedor/login", button: "Entrar como motocarguero" },
  { title: "Soy conductor", text: "Recibe solicitudes de transporte local.", href: "/conductor/login", button: "Entrar como conductor" },
  { title: "Soy administrador", text: "Gestiona usuarios, servicios y tarifas.", href: "/admin/login", button: "Entrar como administrador" }
];

export default function AccessPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <section className="rounded border border-zinc-200 bg-white p-6 shadow-soft">
        <p className="text-sm font-black uppercase text-brand-600">Acceso DomiVilleta</p>
        <h1 className="mt-2 text-4xl font-black">Elige como quieres entrar</h1>
        <p className="mt-3 max-w-3xl text-zinc-600">Cada perfil tiene su propio acceso demo. No ingreses informacion real.</p>
      </section>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {access.map((item) => <RoleAccessCard key={item.href} {...item} />)}
      </div>
    </div>
  );
}

