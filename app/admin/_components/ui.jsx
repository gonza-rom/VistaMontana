// Piezas visuales compartidas del panel (server-safe)
import { ESTADOS } from "@/lib/admin/reservas";

export function Titulo({ children, accion }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h1 className="font-display text-[28px] md:text-[32px] text-deep-forest">{children}</h1>
      {accion}
    </div>
  );
}

export function Tarjeta({ children, className = "" }) {
  return (
    <div className={`bg-pure-white rounded-xl border border-outline-variant/60 shadow-sm ${className}`}>{children}</div>
  );
}

export function EstadoBadge({ estado }) {
  const e = ESTADOS[estado] || ESTADOS.pendiente;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold border ${e.clase}`}>
      {e.label}
    </span>
  );
}

export const inputCls =
  "w-full rounded-lg border border-outline-variant bg-pure-white px-3 py-2 text-[15px] text-on-surface focus:outline-none focus:ring-2 focus:ring-deep-forest/40 focus:border-deep-forest";

export function Campo({ label, children, ayuda, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[13px] font-semibold text-on-surface-variant mb-1">{label}</span>
      {children}
      {ayuda && <span className="block text-[12px] text-on-surface-variant/80 mt-1">{ayuda}</span>}
    </label>
  );
}

export const btnPrimario =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-deep-forest px-4 py-2.5 text-[14px] font-semibold text-pure-white hover:bg-deep-forest/90 disabled:opacity-60 transition-colors";
export const btnSecundario =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-pure-white px-4 py-2.5 text-[14px] font-semibold text-deep-forest hover:bg-surface-container transition-colors";
export const btnPeligro =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-error/40 bg-pure-white px-4 py-2.5 text-[14px] font-semibold text-error hover:bg-error-container transition-colors";

export function Icono({ children, className = "" }) {
  return <span className={`material-symbols-outlined text-[20px] leading-none ${className}`}>{children}</span>;
}
