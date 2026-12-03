import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { Titulo, Tarjeta, EstadoBadge, Icono, btnPrimario } from "../_components/ui";
import { hoyAR, sumarDias, rangoMes, moverMes, noches, nombreMes, fechaCorta, pesos, MESES } from "@/lib/admin/fechas";

export const metadata = { title: "Resumen" };

// Noches de una reserva que caen dentro de [inicio, fin)
function nochesEn(r, inicio, fin) {
  const desde = r.fecha_entrada > inicio ? r.fecha_entrada : inicio;
  const hasta = r.fecha_salida < fin ? r.fecha_salida : fin;
  return Math.max(0, noches(desde, hasta));
}

export default async function Resumen() {
  const db = supabaseAdmin();
  const hoy = hoyAR();
  const mesActual = hoy.slice(0, 7);
  const primerMes = moverMes(mesActual, -5);
  const { inicio: desdeGrafico } = rangoMes(primerMes);
  const { inicio, fin, dias } = rangoMes(mesActual);

  const [{ data: reservas }, { data: alojamientos }] = await Promise.all([
    db
      .from("reservas")
      .select("id, alojamiento_id, nombre_cliente, telefono_cliente, fecha_entrada, fecha_salida, cantidad_personas, total, estado")
      .neq("estado", "cancelada")
      .gte("fecha_salida", desdeGrafico)
      .order("fecha_entrada"),
    db.from("alojamientos").select("id, nombre"),
  ]);
  const lista = reservas || [];
  const nombreAloj = Object.fromEntries((alojamientos || []).map((a) => [a.id, a.nombre]));

  // Días del mes con al menos un huésped
  let diasOcupados = 0;
  for (let i = 0; i < dias; i++) {
    const d = sumarDias(inicio, i);
    if (lista.some((r) => r.fecha_entrada <= d && r.fecha_salida > d)) diasOcupados++;
  }

  // Ingresos por mes: el total de cada reserva se reparte según las noches de cada mes
  const meses = Array.from({ length: 6 }, (_, i) => moverMes(primerMes, i));
  const ingresos = meses.map((m) => {
    const { inicio: mi, fin: mf } = rangoMes(m);
    const monto = lista.reduce((s, r) => {
      const n = noches(r.fecha_entrada, r.fecha_salida);
      return s + (n ? (Number(r.total) * nochesEn(r, mi, mf)) / n : 0);
    }, 0);
    return { mes: m, monto };
  });
  const ingresosMes = ingresos[ingresos.length - 1].monto;
  const maxIngreso = Math.max(...ingresos.map((i) => i.monto), 1);

  const enUnaSemana = sumarDias(hoy, 7);
  const proximas = lista.filter((r) => r.fecha_entrada >= hoy).slice(0, 8);
  const llegadasSemana = lista.filter((r) => r.fecha_entrada >= hoy && r.fecha_entrada < enUnaSemana).length;
  const alojadosHoy = lista.filter((r) => r.fecha_entrada <= hoy && r.fecha_salida > hoy);
  const pendientes = lista.filter((r) => r.estado === "pendiente" && r.fecha_salida > hoy).length;

  const stats = [
    { label: "Huéspedes hoy", valor: alojadosHoy.reduce((s, r) => s + r.cantidad_personas, 0), detalle: `${alojadosHoy.length} reserva(s) en curso`, icono: "group" },
    { label: "Llegadas en 7 días", valor: llegadasSemana, detalle: "check-ins próximos", icono: "login" },
    { label: `Ocupación de ${MESES[Number(mesActual.slice(5)) - 1]}`, valor: `${Math.round((diasOcupados / dias) * 100)}%`, detalle: `${diasOcupados} de ${dias} días con huéspedes`, icono: "event_available" },
    { label: `Ingresos de ${MESES[Number(mesActual.slice(5)) - 1]}`, valor: pesos(ingresosMes), detalle: "reservas no canceladas", icono: "payments" },
  ];

  return (
    <div className="max-w-[1100px]">
      <Titulo accion={<Link href="/admin/reservas/nueva" className={btnPrimario}><Icono>add</Icono>Nueva reserva</Link>}>
        Resumen
      </Titulo>

      {pendientes > 0 && (
        <Link href="/admin/reservas?estado=pendiente" className="mb-6 flex items-center gap-3 rounded-xl border border-earth-gold/50 bg-earth-gold/10 px-4 py-3 text-[14px] text-tierra hover:bg-earth-gold/20">
          <Icono>schedule</Icono>
          Tenés {pendientes} reserva{pendientes > 1 ? "s" : ""} pendiente{pendientes > 1 ? "s" : ""} de confirmar.
        </Link>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Tarjeta key={s.label} className="p-5">
            <div className="flex items-center gap-2 text-on-surface-variant text-[13px] font-semibold mb-2">
              <Icono className="text-[18px]">{s.icono}</Icono>
              {s.label}
            </div>
            <p className="font-display text-[28px] md:text-[32px] text-deep-forest leading-tight">{s.valor}</p>
            <p className="text-[12px] text-on-surface-variant mt-1">{s.detalle}</p>
          </Tarjeta>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <Tarjeta className="p-6 lg:col-span-3">
          <h2 className="font-semibold text-on-surface mb-1">Ingresos por mes</h2>
          <p className="text-[13px] text-on-surface-variant mb-6">Últimos 6 meses, según las noches ocupadas en cada mes</p>
          <div className="flex items-end gap-3 h-48 border-b border-outline-variant" role="img" aria-label="Gráfico de ingresos por mes">
            {ingresos.map((i) => (
              <div key={i.mes} className="group relative flex-1 h-full flex flex-col justify-end items-center">
                <span className="absolute -top-1 -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap rounded-md bg-on-surface px-2 py-1 text-[12px] text-pure-white pointer-events-none z-10">
                  {nombreMes(i.mes)}: {pesos(i.monto)}
                </span>
                <div
                  className={`w-full max-w-[48px] rounded-t ${i.mes === mesActual ? "bg-deep-forest" : "bg-sierra-light"}`}
                  style={{ height: `${Math.max((i.monto / maxIngreso) * 100, i.monto ? 2 : 0)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-2">
            {ingresos.map((i) => (
              <span key={i.mes} className="flex-1 text-center text-[12px] text-on-surface-variant capitalize">
                {MESES[Number(i.mes.slice(5)) - 1].slice(0, 3)}
              </span>
            ))}
          </div>
          <table className="sr-only">
            <caption>Ingresos por mes</caption>
            <tbody>
              {ingresos.map((i) => (
                <tr key={i.mes}><th>{nombreMes(i.mes)}</th><td>{pesos(i.monto)}</td></tr>
              ))}
            </tbody>
          </table>
        </Tarjeta>

        <Tarjeta className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-on-surface">Próximas llegadas</h2>
            <Link href="/admin/reservas" className="text-[13px] text-deep-forest font-semibold hover:underline">Ver todas</Link>
          </div>
          {proximas.length === 0 ? (
            <p className="text-[14px] text-on-surface-variant">No hay llegadas próximas cargadas.</p>
          ) : (
            <ul className="divide-y divide-outline-variant/60">
              {proximas.map((r) => (
                <li key={r.id}>
                  <Link href={`/admin/reservas/${r.id}`} className="flex items-center justify-between gap-3 py-3 hover:bg-surface-container-low -mx-2 px-2 rounded-lg">
                    <div className="min-w-0">
                      <p className="font-semibold text-[14px] truncate">{r.nombre_cliente}</p>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {fechaCorta(r.fecha_entrada)} → {fechaCorta(r.fecha_salida)} · {nombreAloj[r.alojamiento_id]}
                      </p>
                    </div>
                    <EstadoBadge estado={r.estado} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>
      </div>
    </div>
  );
}
