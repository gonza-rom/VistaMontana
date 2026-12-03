import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { ESTADOS } from "@/lib/admin/reservas";
import { mesValido, moverMes, rangoMes, nombreMes, sumarDias, hoyAR, fechaCorta, noches, pesos, aDate } from "@/lib/admin/fechas";
import { Titulo, Tarjeta, EstadoBadge, Icono, btnPrimario, btnSecundario } from "../../_components/ui";
import { cambiarEstadoReserva } from "../../actions";

export const metadata = { title: "Reservas" };

const DIAS_SEMANA = ["D", "L", "M", "M", "J", "V", "S"];

export default async function Reservas({ searchParams }) {
  const mes = mesValido(searchParams?.mes);
  const filtro = searchParams?.estado in ESTADOS ? searchParams.estado : "";
  const { inicio, fin, dias } = rangoMes(mes);
  const hoy = hoyAR();
  const db = supabaseAdmin();

  const [{ data: alojamientos }, { data: reservas }] = await Promise.all([
    db.from("alojamientos").select("id, nombre, tipo, padre_id").order("id"),
    db
      .from("reservas")
      .select("*")
      .lt("fecha_entrada", fin)
      .gt("fecha_salida", inicio)
      .order("fecha_entrada"),
  ]);
  // Casa completa primero y abajo sus habitaciones
  const filas = [...(alojamientos || [])].sort((a, b) => (a.tipo === "casa" ? -1 : b.tipo === "casa" ? 1 : a.id - b.id));
  const nombreAloj = Object.fromEntries(filas.map((a) => [a.id, a.nombre]));
  const todas = reservas || [];
  const listado = filtro ? todas.filter((r) => r.estado === filtro) : todas;
  const enCalendario = todas.filter((r) => r.estado !== "cancelada");

  const diasMes = Array.from({ length: dias }, (_, i) => sumarDias(inicio, i));
  const link = (params) => {
    const p = new URLSearchParams({ mes, ...(filtro && { estado: filtro }), ...params });
    for (const [k, v] of [...p]) if (!v) p.delete(k);
    return `/admin/reservas?${p}`;
  };

  return (
    <div className="max-w-[1200px]">
      <Titulo accion={<Link href="/admin/reservas/nueva" className={btnPrimario}><Icono>add</Icono>Nueva reserva</Link>}>
        Reservas
      </Titulo>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-1">
          <Link href={link({ mes: moverMes(mes, -1) })} className={`${btnSecundario} px-2.5`} aria-label="Mes anterior"><Icono>chevron_left</Icono></Link>
          <span className="min-w-[150px] text-center font-semibold capitalize text-deep-forest">{nombreMes(mes)}</span>
          <Link href={link({ mes: moverMes(mes, 1) })} className={`${btnSecundario} px-2.5`} aria-label="Mes siguiente"><Icono>chevron_right</Icono></Link>
        </div>
        {mes !== hoy.slice(0, 7) && (
          <Link href={link({ mes: hoy.slice(0, 7) })} className="text-[13px] font-semibold text-deep-forest hover:underline">Hoy</Link>
        )}
        <div className="flex items-center gap-4 ml-auto text-[12px] text-on-surface-variant">
          {["pendiente", "confirmada"].map((e) => (
            <span key={e} className="flex items-center gap-1.5">
              <span className={`inline-block w-3 h-3 rounded-sm ${ESTADOS[e].barra}`} />{ESTADOS[e].label}
            </span>
          ))}
        </div>
      </div>

      {/* Calendario de ocupación: una fila por alojamiento, una columna por día */}
      <Tarjeta className="p-4 mb-8 overflow-x-auto">
        <div
          className="grid min-w-[900px]"
          style={{ gridTemplateColumns: `170px repeat(${dias}, minmax(24px, 1fr))`, gridTemplateRows: `auto repeat(${filas.length}, 44px)` }}
        >
          <div />
          {diasMes.map((d, i) => {
            const dow = aDate(d).getUTCDay();
            return (
              <div
                key={d}
                style={{ gridColumn: i + 2, gridRow: 1 }}
                className={`text-center text-[11px] pb-1 ${d === hoy ? "text-pure-white bg-deep-forest rounded-t-md font-bold" : dow === 0 || dow === 6 ? "text-tierra font-semibold" : "text-on-surface-variant"}`}
              >
                <div>{DIAS_SEMANA[dow]}</div>
                <div>{Number(d.slice(8))}</div>
              </div>
            );
          })}

          {filas.map((a, fi) => (
            <div key={a.id} style={{ gridColumn: 1, gridRow: fi + 2 }} className={`flex items-center pr-2 text-[13px] border-t border-outline-variant/60 ${a.tipo === "casa" ? "font-semibold" : "pl-3"}`}>
              <span className="truncate" title={a.nombre}>{a.nombre}</span>
            </div>
          ))}
          {filas.map((a, fi) =>
            diasMes.map((d, i) => (
              <div
                key={`${a.id}-${d}`}
                style={{ gridColumn: i + 2, gridRow: fi + 2 }}
                className={`border-t border-l border-outline-variant/40 ${d === hoy ? "bg-deep-forest/5" : ""}`}
              />
            ))
          )}

          {enCalendario.map((r) => {
            const fi = filas.findIndex((a) => a.id === r.alojamiento_id);
            if (fi < 0) return null;
            const desde = r.fecha_entrada > inicio ? r.fecha_entrada : inicio;
            const hasta = r.fecha_salida < fin ? r.fecha_salida : fin;
            const colIni = noches(inicio, desde) + 2;
            const colFin = noches(inicio, hasta) + 2;
            return (
              <Link
                key={r.id}
                href={`/admin/reservas/${r.id}`}
                title={`${r.nombre_cliente} · ${fechaCorta(r.fecha_entrada)} al ${fechaCorta(r.fecha_salida)} · ${ESTADOS[r.estado]?.label}`}
                style={{ gridColumn: `${colIni} / ${colFin}`, gridRow: fi + 2 }}
                className={`z-10 my-1.5 mx-px flex items-center overflow-hidden rounded-md px-2 text-[12px] font-semibold text-pure-white hover:brightness-110 ${ESTADOS[r.estado]?.barra} ${r.fecha_entrada < inicio ? "rounded-l-none" : ""} ${r.fecha_salida > fin ? "rounded-r-none" : ""}`}
              >
                <span className="truncate">{r.nombre_cliente}</span>
              </Link>
            );
          })}
        </div>
        <p className="text-[12px] text-on-surface-variant mt-3">
          Cada barra va del día de entrada hasta la noche anterior a la salida. Hacé clic en una reserva para editarla.
        </p>
      </Tarjeta>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h2 className="font-semibold text-on-surface">Reservas de {nombreMes(mes)}</h2>
        <div className="flex gap-1 text-[13px]">
          {[["", "Todas"], ...Object.entries(ESTADOS).map(([k, v]) => [k, v.label])].map(([k, label]) => (
            <Link
              key={k || "todas"}
              href={link({ estado: k })}
              className={`rounded-full px-3 py-1 border ${filtro === k ? "bg-deep-forest text-pure-white border-deep-forest" : "border-outline-variant bg-pure-white hover:bg-surface-container"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <Tarjeta className="overflow-x-auto">
        {listado.length === 0 ? (
          <p className="p-6 text-[14px] text-on-surface-variant">No hay reservas{filtro && ` ${ESTADOS[filtro].label.toLowerCase()}s`} en este mes.</p>
        ) : (
          <table className="w-full text-[14px]">
            <thead>
              <tr className="text-left text-[12px] uppercase tracking-wide text-on-surface-variant border-b border-outline-variant">
                <th className="px-4 py-3 font-semibold">Huésped</th>
                <th className="px-4 py-3 font-semibold">Alojamiento</th>
                <th className="px-4 py-3 font-semibold">Fechas</th>
                <th className="px-4 py-3 font-semibold text-right">Total</th>
                <th className="px-4 py-3 font-semibold">Estado</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60">
              {listado.map((r) => (
                <tr key={r.id} className="hover:bg-surface-container-low">
                  <td className="px-4 py-3">
                    <p className="font-semibold">{r.nombre_cliente}</p>
                    <p className="text-[12px] text-on-surface-variant">
                      {r.cantidad_personas} pers.{r.telefono_cliente && ` · ${r.telefono_cliente}`}
                    </p>
                  </td>
                  <td className="px-4 py-3">{nombreAloj[r.alojamiento_id] || "—"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {fechaCorta(r.fecha_entrada)} → {fechaCorta(r.fecha_salida)}
                    <span className="block text-[12px] text-on-surface-variant">{noches(r.fecha_entrada, r.fecha_salida)} noches</span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {pesos(r.total)}
                    {r.comprobante_verificado && <span className="block text-[12px] text-deep-forest">Pago recibido</span>}
                  </td>
                  <td className="px-4 py-3"><EstadoBadge estado={r.estado} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {r.estado === "pendiente" && (
                        <form action={cambiarEstadoReserva}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="estado" value="confirmada" />
                          <button className="text-[13px] font-semibold text-deep-forest hover:underline">Confirmar</button>
                        </form>
                      )}
                      <Link href={`/admin/reservas/${r.id}`} className="text-[13px] font-semibold text-on-surface-variant hover:underline">Editar</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Tarjeta>
    </div>
  );
}
