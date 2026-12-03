"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "../actions";

const LINKS = [
  { href: "/admin", label: "Resumen", icono: "dashboard" },
  { href: "/admin/reservas", label: "Reservas", icono: "calendar_month" },
  { href: "/admin/alojamientos", label: "Alojamientos", icono: "bed" },
  { href: "/admin/temporadas", label: "Temporadas", icono: "sell" },
  { href: "/admin/turismo", label: "Lugares turísticos", icono: "landscape" },
];

export default function Sidebar({ email }) {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const activo = (href) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <>
      {/* Barra superior en celular */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between bg-deep-forest px-4 h-14 text-pure-white">
        <span className="font-display text-[18px]">Panel Vista Montaña</span>
        <button onClick={() => setAbierto(!abierto)} aria-label="Menú" aria-expanded={abierto}>
          <span className="material-symbols-outlined">{abierto ? "close" : "menu"}</span>
        </button>
      </div>

      <aside
        className={`${abierto ? "block" : "hidden"} md:flex md:flex-col fixed md:sticky top-14 md:top-0 inset-x-0 md:inset-x-auto z-20 md:h-screen md:w-64 bg-deep-forest text-warm-beige`}
      >
        <div className="hidden md:flex items-center gap-3 px-6 py-6">
          <Image src="/logo-vistamontana.png" alt="" width={40} height={40} className="rounded-full" />
          <span className="font-display text-[18px] text-pure-white leading-tight">Panel Vista Montaña</span>
        </div>
        <nav className="flex flex-col gap-1 px-3 py-3 md:flex-1">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setAbierto(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                activo(l.href) ? "bg-pure-white/15 text-pure-white font-semibold" : "hover:bg-pure-white/10"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{l.icono}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-pure-white/10 px-6 py-4 text-[13px]">
          <p className="truncate text-warm-beige/70 mb-2" title={email}>{email}</p>
          <div className="flex items-center justify-between">
            <Link href="/" className="hover:text-pure-white" target="_blank">Ver sitio ↗</Link>
            <form action={logout}>
              <button className="hover:text-pure-white">Cerrar sesión</button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}
