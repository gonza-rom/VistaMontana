import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import AlojamientoForm from "../../_components/AlojamientoForm";
import { Titulo, Tarjeta } from "../../_components/ui";

export const metadata = { title: "Alojamientos" };

export default async function Alojamientos() {
  const { data } = await supabaseAdmin().from("alojamientos").select("*").order("id");
  const lista = [...(data || [])].sort((a, b) => (a.tipo === "casa" ? -1 : b.tipo === "casa" ? 1 : a.id - b.id));

  return (
    <div className="max-w-[900px]">
      <Titulo>Alojamientos y precios</Titulo>
      <p className="text-[14px] text-on-surface-variant mb-6">
        Los cambios se ven en la web al guardar. Si destildás “Visible en la web”, el alojamiento deja de aparecer en
        el sitio pero sus reservas siguen en el panel.
      </p>
      <div className="space-y-6">
        {lista.map((a) => (
          <Tarjeta key={a.id} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[12px] uppercase tracking-wide font-semibold text-tierra">
                  {a.tipo === "casa" ? "Casa completa" : "Habitación"}
                </span>
                {!a.activo && <span className="ml-2 text-[12px] font-semibold text-error">· Oculto</span>}
              </div>
              {a.activo && (
                <Link href={`/alquileres/${a.id}`} target="_blank" className="text-[13px] font-semibold text-deep-forest hover:underline">
                  Ver en la web ↗
                </Link>
              )}
            </div>
            <AlojamientoForm a={a} />
          </Tarjeta>
        ))}
      </div>
    </div>
  );
}
