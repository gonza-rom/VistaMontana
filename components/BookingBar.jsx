"use client";

import { useState } from "react";
import { gtmEvent } from "@/lib/gtm";

const WHATSAPP_NUMBER = "5493834946767";

export default function BookingBar() {
  const [entrada, setEntrada] = useState("");
  const [salida, setSalida] = useState("");
  const [personas, setPersonas] = useState("2 Personas");

  const handleSubmit = (e) => {
    e.preventDefault();

    const partes = ["¡Hola! Quiero consultar disponibilidad en Vista Montaña."];
    if (entrada) partes.push(`Entrada: ${entrada}`);
    if (salida) partes.push(`Salida: ${salida}`);
    partes.push(`Personas: ${personas}`);

    const mensaje = encodeURIComponent(partes.join(" "));

    gtmEvent("click_whatsapp", { origen: "booking_bar" });

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div id="reservar" className="relative z-20 -mt-16 max-w-4xl mx-auto px-6 md:px-0 mb-24">
      <form
        onSubmit={handleSubmit}
        className="bg-pure-white rounded-xl ambient-shadow p-6 md:p-8 flex flex-col md:flex-row gap-6 items-end"
      >
        <div className="w-full md:w-1/4">
          <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
            Entrada
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
              calendar_month
            </span>
            <input
              type="date"
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              className="w-full bg-warm-beige border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 rounded-t-md pl-10 pr-4 py-3 text-[14px] text-on-surface"
            />
          </div>
        </div>

        <div className="w-full md:w-1/4">
          <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
            Salida
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
              calendar_month
            </span>
            <input
              type="date"
              value={salida}
              onChange={(e) => setSalida(e.target.value)}
              className="w-full bg-warm-beige border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 rounded-t-md pl-10 pr-4 py-3 text-[14px] text-on-surface"
            />
          </div>
        </div>

        <div className="w-full md:w-1/4">
          <label className="block text-[12px] font-semibold tracking-[0.05em] uppercase text-on-surface-variant mb-2">
            Personas
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
              group
            </span>
            <select
              value={personas}
              onChange={(e) => setPersonas(e.target.value)}
              className="w-full bg-warm-beige border-b border-deep-forest/20 focus:border-earth-gold focus:ring-0 rounded-t-md pl-10 pr-4 py-3 text-[14px] text-on-surface appearance-none"
            >
              <option>1 Persona</option>
              <option>2 Personas</option>
              <option>3 Personas</option>
              <option>4+ Personas</option>
            </select>
          </div>
        </div>

        <div className="w-full md:w-1/4">
          <button
            type="submit"
            className="w-full bg-deep-forest text-pure-white py-3 rounded-lg text-[14px] font-semibold tracking-[0.05em] uppercase hover:opacity-90 transition-opacity h-[48px]"
          >
            Consultar
          </button>
        </div>
      </form>
    </div>
  );
}
