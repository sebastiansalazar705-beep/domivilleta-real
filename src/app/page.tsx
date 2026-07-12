"use client";

import Link from "next/link";
import { DemoNotice } from "@/components/DemoNotice";
import { useStore } from "@/store/demo-store";

export default function LandingPage() {
  const store = useStore();
  return (
    <div className="bg-white">
      <section className="hero-surface text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[1fr_420px]">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-white/80">Villeta, Cundinamarca</p>
            <h1 className="mt-3 text-5xl font-black md:text-6xl">DomiVilleta</h1>
            <p className="mt-4 text-2xl font-bold">Domicilios, carga, mandados y transporte local</p>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Conectamos clientes, comercios, domiciliarios, motocargueros y conductores disponibles para mover lo que Villeta necesita.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/acceder" className="rounded bg-white px-5 py-3 font-black text-brand-600">Iniciar sesion</Link>
              <Link href="/restaurantes" onClick={() => store.setRole("cliente")} className="rounded bg-white px-5 py-3 font-black text-brand-600">Pedir domicilio</Link>
              <Link href="/servicios/motocarguero" onClick={() => store.setRole("cliente")} className="rounded border border-white/40 px-5 py-3 font-black">Solicitar motocarguero</Link>
              <Link href="/servicios/paquetes" onClick={() => store.setRole("cliente")} className="rounded border border-white/40 px-5 py-3 font-black">Enviar paquete</Link>
              <Link href="/servicios/transporte" onClick={() => store.setRole("cliente")} className="rounded border border-white/40 px-5 py-3 font-black">Solicitar transporte</Link>
            </div>
          </div>
          <div className="rounded border border-white/20 bg-white/10 p-5 backdrop-blur">
            <DemoNotice />
            <div className="mt-5 grid gap-3">
              {["Elegir servicio", "Ver tarifa estimada", "Proveedor acepta", "Cliente ve tracking"].map((item, index) => (
                <div key={item} className="rounded bg-white/15 p-4 font-black">{index + 1}. {item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 md:grid-cols-3">
        <Info title="Problema actual" text="Muchos negocios no consiguen domiciliarios cuando los necesitan o pagan un costo fijo aunque tengan pocos pedidos." />
        <Info title="Solucion propuesta" text="Una red local que conecta pedidos, comercios y domiciliarios disponibles con un flujo simple." />
        <Info title="Demo interactiva" text="Prueba todo sin cuentas reales, sin backend y con datos simulados seguros para publicar." />
      </section>

      <section className="bg-zinc-50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black">Servicios disponibles en Villeta</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-4">
            <Info title="Domicilios" text="Comida, mercado, tiendas y droguerias." />
            <Info title="Motocargueros" text="Objetos pequenos o medianos con moto, caja o parrilla." />
            <Info title="Mandados" text="Compras, documentos, llaves y encargos simples." />
            <Info title="Transporte local" text="Viajes demo dentro de Villeta y zonas cercanas." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">Lista para compartir</h2>
            <p className="mt-1 text-zinc-600">Demo estatica preparada para Render Static Site con mapa visual sin llaves privadas.</p>
          </div>
          <Link href="/servicios" className="mt-4 inline-flex rounded bg-brand-600 px-5 py-3 font-black text-white md:mt-0">Ver servicios</Link>
        </div>
      </section>
    </div>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
      <h2 className="text-xl font-black">{title}</h2>
      <p className="mt-2 text-zinc-600">{text}</p>
    </article>
  );
}
