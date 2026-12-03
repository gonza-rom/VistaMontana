"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { guardarReserva } from "../actions";
import { BotonGuardar, Mensaje } from "./form-bits";
import { Campo, inputCls, btnSecundario } from "./ui";
import Link from "next/link";
import { calcularEstadia, cobraPorPersona } from "@/lib/precios";

export default function ReservaForm({ alojamientos, reserva, temporadas = [] }) {
  const [estado, accion] = useFormState(guardarReserva, null);
  const [alojId, setAlojId] = useState(reserva?.alojamiento_id?.toString() || "");
  const [entrada, setEntrada] = useState(reserva?.fecha_entrada || "");
  const [salida, setSalida] = useState(reserva?.fecha_salida || "");
  const [total, setTotal] = useState(reserva ? String(Number(reserva.total)) : "");
  const [totalManual, setTotalManual] = useState(!!reserva);
  const [personas, setPersonas] = useState(String(reserva?.cantidad_personas || 2));

  const aloj = alojamientos.find((a) => String(a.id) === alojId);
  const estadia = calcularEstadia(aloj, entrada, salida, personas, temporadas);
  const n = estadia.noches;
  const sugerido = aloj && n > 0 ? estadia.total : null;
  const totalMostrado = totalManual ? total : sugerido ?? "";

  return (
    <form action={accion} className="space-y-6">
      {reserva && <input type="hidden" name="id" value={reserva.id} />}

      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Alojamiento" className="sm:col-span-2">
          <select name="alojamiento_id" required value={alojId} onChange={(e) => setAlojId(e.target.value)} className={inputCls}>
            <option value="">Elegí uno…</option>
            {alojamientos.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nombre} — hasta {a.capacidad} pers.
                {!a.activo ? " (oculto en la web)" : ""}
              </option>
            ))}
          </select>
        </Campo>
        <Campo label="Entrada">
          <input type="date" name="fecha_entrada" required value={entrada} onChange={(e) => setEntrada(e.target.value)} className={inputCls} />
        </Campo>
        <Campo label="Salida" ayuda={n > 0 ? `${n} noche${n > 1 ? "s" : ""}` : undefined}>
          <input type="date" name="fecha_salida" required min={entrada || undefined} value={salida} onChange={(e) => setSalida(e.target.value)} className={inputCls} />
        </Campo>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Nombre del huésped" className="sm:col-span-2">
          <input name="nombre_cliente" required defaultValue={reserva?.nombre_cliente} className={inputCls} />
        </Campo>
        <Campo label="Teléfono / WhatsApp">
          <input name="telefono_cliente" type="tel" defaultValue={reserva?.telefono_cliente || ""} className={inputCls} />
        </Campo>
        <Campo label="Email (opcional)">
          <input name="email_cliente" type="email" defaultValue={reserva?.email_cliente || ""} className={inputCls} />
        </Campo>
        <Campo label="Cantidad de personas" ayuda={aloj ? `Máximo ${aloj.capacidad}` : undefined}>
          <input name="cantidad_personas" type="number" min="1" max={aloj?.capacidad} required value={personas} onChange={(e) => setPersonas(e.target.value)} className={inputCls} />
        </Campo>
        <Campo
          label="Total ($)"
          ayuda={
            totalManual && sugerido != null && Number(total) !== sugerido ? (
              <button type="button" className="underline" onClick={() => setTotalManual(false)}>
                Usar precio de lista: ${sugerido.toLocaleString("es-AR")}
              </button>
            ) : sugerido != null ? "Calculado con los precios de temporada; podés cambiarlo" : undefined
          }
        >
          <input
            name="total"
            type="number"
            min="0"
            step="1"
            required
            value={totalMostrado}
            onChange={(e) => {
              setTotal(e.target.value);
              setTotalManual(true);
            }}
            className={inputCls}
          />
        </Campo>
        <Campo label="Estado">
          <select name="estado" defaultValue={reserva?.estado || "confirmada"} className={inputCls}>
            <option value="pendiente">Pendiente</option>
            <option value="confirmada">Confirmada</option>
            <option value="cancelada">Cancelada</option>
          </select>
        </Campo>
        <label className="flex items-center gap-2 self-end pb-2 text-[14px]">
          <input type="checkbox" name="comprobante_verificado" defaultChecked={reserva?.comprobante_verificado} className="h-4 w-4 accent-deep-forest" />
          Seña / pago recibido
        </label>
        <Campo label="Notas" className="sm:col-span-2" ayuda="Ej: monto de la seña, hora de llegada, pedidos especiales">
          <textarea name="notas" rows={3} defaultValue={reserva?.notas || ""} className={inputCls} />
        </Campo>
      </div>

      {sugerido != null && (
        <div className="rounded-lg bg-surface-container-low border border-outline-variant/60 px-4 py-3 text-[13px] text-on-surface-variant">
          <p className="font-semibold text-on-surface mb-1">Precio de lista</p>
          {estadia.tramos.map((t, i) => (
            <p key={i}>
              {t.noches} noche{t.noches > 1 ? "s" : ""} × ${t.precio.toLocaleString("es-AR")}
              {cobraPorPersona(aloj) && ` × ${estadia.personas} pers.`} ({t.nombre})
            </p>
          ))}
          <p className="font-semibold text-on-surface mt-1">Total: ${sugerido.toLocaleString("es-AR")}</p>
        </div>
      )}

      <Mensaje estado={estado} />
      <div className="flex gap-3">
        <BotonGuardar>{reserva ? "Guardar cambios" : "Crear reserva"}</BotonGuardar>
        <Link href="/admin/reservas" className={btnSecundario}>Volver</Link>
      </div>
    </form>
  );
}
