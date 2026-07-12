import Link from "next/link";
import { DemoNotice } from "@/components/DemoNotice";

export function LoginLayout({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[1fr_460px]">
      <section className="hero-surface rounded border border-zinc-200 p-6 text-white shadow-soft">
        <Link href="/" className="inline-flex h-12 w-12 items-center justify-center rounded bg-white font-black text-brand-600">
          DV
        </Link>
        <h1 className="mt-8 text-4xl font-black md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
      </section>
      <section className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
        <DemoNotice />
        <div className="mt-5">{children}</div>
      </section>
    </div>
  );
}

