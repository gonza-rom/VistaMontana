"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/alquileres", label: "Alojamientos" },
  { href: "/galeria", label: "Galería" },
  { href: "/turismo", label: "Turismo" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-warm-beige/90 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center px-6 md:px-10 max-w-[1200px] mx-auto h-20">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/logo-vistamontana.png"
            alt="Hospedaje Vista Montaña"
            width={56}
            height={56}
            className="h-14 w-14 object-cover rounded-full"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[14px] font-semibold tracking-[0.1em] uppercase transition-colors pb-1 ${
                isActive(link.href)
                  ? "text-earth-gold border-b-2 border-earth-gold"
                  : "text-on-surface-variant hover:text-deep-forest"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="bg-deep-forest text-pure-white px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
          >
            Reservar
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-deep-forest"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-6 py-6 bg-warm-beige border-t border-outline-variant/30 animate-slide-down">
          <div className="flex flex-col space-y-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3 px-4 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  isActive(link.href)
                    ? "bg-deep-forest/10 text-earth-gold"
                    : "text-on-surface-variant hover:bg-deep-forest/5"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              className="mt-2 text-center bg-deep-forest text-pure-white px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.1em] uppercase"
              onClick={() => setIsOpen(false)}
            >
              Reservar
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
