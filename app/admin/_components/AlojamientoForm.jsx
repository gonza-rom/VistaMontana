"use client";

import { useFormState } from "react-dom";
import { guardarAlojamiento } from "../actions";
import { BotonGuardar, Mensaje } from "./form-bits";
import { Campo, inputCls } from "./ui";

export default function AlojamientoForm({ a }) {
  const [estado, accion] = useFormState(guardarAlojamiento, null);
  return (
    <form action={accion} className="space-y-4">
      <input type="hidden" name="id" value={a.id} />
      <div className="grid sm:grid-cols-4 gap-4">
        <Campo label="Nombre" className="sm:col-span-2">
          <input name="nombre" required defaultValue={a.nombre} className={inputCls} />
        </Campo>
        <Campo label="Capacidad (personas)">
          <input name="capacidad" type="number" min="1" required defaultValue={a.capacidad} className={inputCls} />
        </Campo>
        <Campo label={a.tipo === "habitacion" ? "Precio base por persona / noche ($)" : "Precio base por noche ($)"} ayuda="Se usa cuando no hay una temporada cargada">
          <input name="precio_por_noche" type="number" min="0" step="1" required defaultValue={Number(a.precio_por_noche)} className={inputCls} />
        </Campo>
        <Campo label="Descripción" className="sm:col-span-4">
          <textarea name="descripcion" rows={3} defaultValue={a.descripcion || ""} className={inputCls} />
        </Campo>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-2 text-[14px]">
          <input type="checkbox" name="activo" defaultChecked={a.activo} className="h-4 w-4 accent-deep-forest" />
          Visible en la web
        </label>
        <BotonGuardar />
      </div>
      <Mensaje estado={estado} />
    </form>
  );
}
