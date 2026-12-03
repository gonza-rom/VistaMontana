"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { guardarTemporada } from "../actions";
import { BotonGuardar, Mensaje } from "./form-bits";
import { Campo, inputCls, btnSecundario } from "./ui";

export default function TemporadaForm({ temporada, alojamientos }) {
  const [estado, accion] = useFormState(guardarTemporada, null);
  return (
    <form action={accion} className="space-y-6">
      {temporada && <input type="hidden" name="id" value={temporada.id} />}
      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Nombre" className="sm:col-span-2">
          <input name="nombre" required defaultValue={temporada?.nombre} placeholder="Ej: Verano, Festival, Semana Santa" className={inputCls} />
        </Campo>
        <Campo label="Primera noche">
          <input type="date" name="fecha_desde" required defaultValue={temporada?.fecha_desde} className={inputCls} />
        </Campo>
        <Campo label="Última noche" ayuda="Incluida. Ej: para el fin de semana del 9 al 11, la última noche es el 10.">
          <input type="date" name="fecha_hasta" required defaultValue={temporada?.fecha_hasta} className={inputCls} />
        </Campo>
      </div>

      <div>
        <h3 className="text-[14px] font-semibold text-on-surface mb-1">Precios de la temporada</h3>
        <p className="text-[12px] text-on-surface-variant mb-3">
          Si dejás un precio vacío, ese alojamiento usa su precio base en estas fechas.
        </p>
        <div className="divide-y divide-outline-variant/60 rounded-lg border border-outline-variant/60">
          {alojamientos.map((a) => (
            <div key={a.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <div className="flex-1 min-w-[180px]">
                <p className="text-[14px] font-semibold">{a.nombre}</p>
                <p className="text-[12px] text-on-surface-variant">
                  Base: ${Number(a.precio_por_noche).toLocaleString("es-AR")} {a.tipo === "habitacion" ? "por persona / noche" : "por noche"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">$</span>
                <input
                  name={`precio_${a.id}`}
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={temporada?.precios?.[a.id] ?? ""}
                  placeholder={Number(a.precio_por_noche).toString()}
                  className={`${inputCls} w-36`}
                  aria-label={`Precio de ${a.nombre}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Mensaje estado={estado} />
      <div className="flex gap-3">
        <BotonGuardar>{temporada ? "Guardar cambios" : "Crear temporada"}</BotonGuardar>
        <Link href="/admin/temporadas" className={btnSecundario}>Volver</Link>
      </div>
    </form>
  );
}
