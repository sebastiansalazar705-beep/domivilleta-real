import Link from "next/link";

export function RoleAccessCard({ title, text, href, button }: { title: string; text: string; href: string; button: string }) {
  return (
    <article className="rounded border border-zinc-200 bg-white p-5 shadow-soft">
      <h2 className="text-xl font-black">{title}</h2>
      <p className="mt-2 min-h-16 text-sm text-zinc-600">{text}</p>
      <Link href={href} className="mt-4 block rounded bg-brand-600 px-4 py-3 text-center font-black text-white">
        {button}
      </Link>
    </article>
  );
}

