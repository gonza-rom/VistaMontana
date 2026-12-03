import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { cargarTemporadas } from "@/lib/precios";
import { hoyAR, fechaCorta, pesos, noches } from "@/lib/admin/fechas";
import { Titulo, Tarjeta, Icono, btnPrimario } from "../../_components/ui";

export const metadata = { title: "Temporadas" };

export default async function Temporadas() {
  const db = supabaseAdmin();
  const hoy = hoyAR();
  const [{ data: alojamientos }, temporadas, prueba] = await Promise.all([
    db.from("alojamientos").select("id, nombre, tipo, precio_por_noche").order("id"),
    cargarTemporadas(db),
    db.from("temporadas").select("id", { head: true, count: "exact" }),
  ]);
  const faltanTablas = !!prueba.error;
  const lista = [...(alojamientos || [])].sort((a, b) => (a.tipo === "casa" ? -1 : b.tipo === "casa" ? 1 : a.id - b.id));
  const vigentes = temporadas.filter((t) => t.fecha_hasta >= hoy);
  const pasadas = temporadas.filter((t) => t.fecha_hasta < hoy).reverse();

  const Fila = ({ t }) => {
    const enCurso = t.fecha_desde <= hoy && t.fecha_hasta >= hoy;
    return (
      <li>
        <Link href={`/admin/temporadas/${t.id}`} className="block p-4 hover:bg-surface-container-low">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="font-semibold">{t.nombre}</p>
            {enCurso && <span className="rounded-full bg-deep-forest px-2 py-0.5 text-[11px] font-semibold text-pure-white">En curso</span>}
            <span className="text-[13px] text-on-surface-variant">
              {fechaCorta(t.fecha_desde)} al {fechaCorta(t.fecha_hasta)} · {noches(t.fecha_desde, t.fecha_hasta) + 1} noches
            </span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
            {lista.map((a) => (
              <span key={a.id} className={t.precios[a.id] == null ? "text-on-surface-variant/60" : ""}>
                {a.nombre}: {t.precios[a.id] == null ? "precio base" : <strong>{pesos(t.precios[a.id])}</strong>}
              </span>
            ))}
          </div>
        </Link>
      </li>
    );
  };

  return (
    <div className="max-w-[900px]">
      <Titulo accion={!faltanTablas && <Link href="/admin/temporadas/nueva" className={btnPrimario}><Icono>add</Icono>Nueva temporada</Link>}>
        Temporadas y precios
      </Titulo>

      {faltanTablas ? (
        <Tarjeta className="p-6 text-[14px] space-y-2">
          <p className="font-semibold text-error">Falta un paso para usar las temporadas.</p>
          <p>
            Abrí Supabase → <strong>SQL Editor</strong> → New query, pegá el contenido del archivo{" "}
            <code className="bg-surface-container px-1 rounded">supabase/migrations/20261202_temporadas.sql</code> y tocá Run. Después recargá esta página.
          </p>
        </Tarjeta>
      ) : (
        <>
          <p className="text-[14px] text-on-surface-variant mb-6">
            En las fechas de una temporada se cobra su precio en vez del precio base. Si dos temporadas se superponen
            (por ejemplo un festival dentro de enero), vale la más corta. Las habitaciones se cobran por persona.
          </p>
          <Tarjeta className="mb-8">
            <ul className="divide-y divide-outline-variant/60">
              {vigentes.map((t) => <Fila key={t.id} t={t} />)}
              {vigentes.length === 0 && (
                <li className="p-6 text-[14px] text-on-surface-variant">No hay temporadas cargadas: se usa el precio base de cada alojamiento.</li>
              )}
            </ul>
          </Tarjeta>
          {pasadas.length > 0 && (
            <details>
              <summary className="cursor-pointer text-[14px] font-semibold text-on-surface-variant mb-3">Temporadas pasadas ({pasadas.length})</summary>
              <Tarjeta className="opacity-80">
                <ul className="divide-y divide-outline-variant/60">{pasadas.map((t) => <Fila key={t.id} t={t} />)}</ul>
              </Tarjeta>
            </details>
          )}
        </>
      )}
    </div>
  );
}
