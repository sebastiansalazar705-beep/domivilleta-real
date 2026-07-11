import { RoleShell } from "@/components/RoleShell";

const rows = [
  ["Domicilios", "Base $3.000 + $1.000/km, minimo $4.000"],
  ["Motocarguero", "Base $5.000 + $1.500/km + tamano/cuidado"],
  ["Mandados", "Base $6.000 + $1.000/km + bloques demo"],
  ["Transporte", "Moto desde $4.000, carro desde $8.000, camioneta +$5.000"]
];

export default function ServicePricingAdminPage() {
  return (
    <RoleShell title="Tarifas de servicios" subtitle="Reglas demo preparadas para pasar a configuracion real.">
      <div className="grid gap-3">
        {rows.map(([title, text]) => (
          <article key={title} className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-1 text-zinc-600">{text}</p>
          </article>
        ))}
      </div>
    </RoleShell>
  );
}

