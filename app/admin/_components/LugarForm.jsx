"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { guardarLugar } from "../actions";
import { BotonGuardar, Mensaje } from "./form-bits";
import { Campo, inputCls, btnSecundario } from "./ui";
import { TIPOS, DIFICULTADES } from "@/lib/admin/constantes";


export default function LugarForm({ lugar, imagenes }) {
  const [estado, accion] = useFormState(guardarLugar, null);
  return (
    <form action={accion} className="space-y-6">
      {lugar && <input type="hidden" name="id" value={lugar.id} />}
      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Nombre" className="sm:col-span-2">
          <input name="nombre" required defaultValue={lugar?.nombre} className={inputCls} />
        </Campo>
        <Campo label="Descripción" className="sm:col-span-2">
          <textarea name="descripcion" rows={3} defaultValue={lugar?.descripcion || ""} className={inputCls} />
        </Campo>
        <Campo label="Tipo">
          <select name="tipo" defaultValue={lugar?.tipo || "cascada"} className={inputCls}>
            {Object.entries(TIPOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Campo>
        <Campo label="Dificultad">
          <select name="dificultad" defaultValue={lugar?.dificultad || "moderado"} className={inputCls}>
            {Object.entries(DIFICULTADES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Campo>
        <Campo label="Distancia (km)">
          <input name="distancia_km" type="number" min="0" step="0.1" defaultValue={lugar?.distancia_km ?? ""} className={inputCls} />
        </Campo>
        <Campo label="Duración de la visita" ayuda="Ej: 2-3 horas">
          <input name="duracion_visita" defaultValue={lugar?.duracion_visita || ""} className={inputCls} />
        </Campo>
        <Campo label="Latitud" ayuda="En Google Maps: clic derecho sobre el lugar y copiá las coordenadas">
          <input name="latitud" required defaultValue={lugar?.latitud || ""} placeholder="-27.86" className={inputCls} />
        </Campo>
        <Campo label="Longitud">
          <input name="longitud" required defaultValue={lugar?.longitud || ""} placeholder="-65.72" className={inputCls} />
        </Campo>
        <Campo label="Foto" className="sm:col-span-2" ayuda="Fotos disponibles en la carpeta public del sitio">
          <select name="imagen" defaultValue={lugar?.imagen || ""} className={inputCls}>
            <option value="">Sin foto</option>
            {imagenes.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </Campo>
      </div>
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" name="activo" defaultChecked={lugar ? lugar.activo : true} className="h-4 w-4 accent-deep-forest" />
        Visible en la web
      </label>
      <Mensaje estado={estado} />
      <div className="flex gap-3">
        <BotonGuardar>{lugar ? "Guardar cambios" : "Agregar lugar"}</BotonGuardar>
        <Link href="/admin/turismo" className={btnSecundario}>Volver</Link>
      </div>
    </form>
  );
}
