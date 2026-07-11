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
            <p className="mt-4 text-2xl font-bold">Domicilios locales en Villeta</p>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Conectamos comercios, clientes y domiciliarios disponibles para reducir costos a los negocios y generar mas oportunidades para domiciliarios.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/demo" className="rounded bg-white px-5 py-3 font-black text-brand-600">Ver demo</Link>
              <Link href="/restaurantes" onClick={() => store.setRole("cliente")} className="rounded border border-white/40 px-5 py-3 font-black">Entrar como cliente</Link>
              <Link href="/comercio/dashboard" onClick={() => store.setRole("comercio")} className="rounded border border-white/40 px-5 py-3 font-black">Entrar como comercio</Link>
              <Link href="/domiciliario/home" onClick={() => store.setRole("domiciliario")} className="rounded border border-white/40 px-5 py-3 font-black">Entrar como domiciliario</Link>
            </div>
          </div>
          <div className="rounded border border-white/20 bg-white/10 p-5 backdrop-blur">
            <DemoNotice />
            <div className="mt-5 grid gap-3">
              {["Cliente crea pedido", "Comercio acepta", "Domiciliario entrega", "Cliente califica"].map((item, index) => (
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
          <h2 className="text-3xl font-black">Beneficios</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <Info title="Comercios" text="Menos costo fijo, pedidos organizados y disponibilidad configurable." />
            <Info title="Domiciliarios" text="Mas oportunidades, solicitudes claras y ganancias visibles." />
            <Info title="Clientes" text="Compra facil, tracking del pedido y calificacion del servicio." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded border border-zinc-200 bg-white p-6 shadow-soft md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">Lista para compartir</h2>
            <p className="mt-1 text-zinc-600">Demo estatica preparada para Render Static Site.</p>
          </div>
          <Link href="/demo" className="mt-4 inline-flex rounded bg-brand-600 px-5 py-3 font-black text-white md:mt-0">Abrir selector demo</Link>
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

