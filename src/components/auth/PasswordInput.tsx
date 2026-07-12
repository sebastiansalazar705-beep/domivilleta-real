"use client";

import { useState } from "react";

export function PasswordInput({ value, onChange, placeholder = "Contrasena" }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex overflow-hidden rounded border border-zinc-300 bg-white">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        className="min-w-0 flex-1 px-3 py-3 outline-none"
      />
      <button type="button" onClick={() => setVisible((current) => !current)} className="border-l border-zinc-200 px-3 text-sm font-black text-zinc-600">
        {visible ? "Ocultar" : "Ver"}
      </button>
    </div>
  );
}

