"use client";

import { useFormStatus } from "react-dom";
import { btnPrimario } from "./ui";

export function BotonGuardar({ children = "Guardar", className = "" }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${btnPrimario} ${className}`}>
      {pending ? "Guardando..." : children}
    </button>
  );
}

export function Mensaje({ estado }) {
  if (!estado) return null;
  if (estado.error)
    return (
      <p role="alert" className="rounded-lg bg-error-container text-error px-4 py-3 text-[14px]">
        {estado.error}
      </p>
    );
  if (estado.ok)
    return <p className="rounded-lg bg-deep-forest/10 text-deep-forest px-4 py-3 text-[14px]">{estado.ok}</p>;
  return null;
}

// Botón que pide confirmación antes de enviar su formulario (para borrar)
export function BotonConfirmar({ children, mensaje, className }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!confirm(mensaje)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
