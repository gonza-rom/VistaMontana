import Link from "next/link";
import Image from "next/image";
import { supabaseAdmin } from "@/lib/supabase";
import { Titulo, Tarjeta, Icono, btnPrimario } from "../../_components/ui";
import { TIPOS, DIFICULTADES } from "@/lib/admin/constantes";

export const metadata = { title: "Lugares turísticos" };

export default async function Turismo() {
  const { data } = await supabaseAdmin().from("lugares_turisticos").select("*").order("distancia_km");
  const lugares = data || [];
  return (
    <div className="max-w-[900px]">
      <Titulo accion={<Link href="/admin/turismo/nuevo" className={btnPrimario}><Icono>add</Icono>Agregar lugar</Link>}>
        Lugares turísticos
      </Titulo>
      <Tarjeta>
        <ul className="divide-y divide-outline-variant/60">
          {lugares.map((l) => (
            <li key={l.id}>
              <Link href={`/admin/turismo/${l.id}`} className="flex items-center gap-4 p-4 hover:bg-surface-container-low">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-container">
                  {l.imagen && <Image src={`/${l.imagen}`} alt="" fill sizes="80px" className="object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold truncate">{l.nombre}</p>
                  <p className="text-[13px] text-on-surface-variant">
                    {TIPOS[l.tipo] || l.tipo} · {DIFICULTADES[l.dificultad] || l.dificultad}
                    {l.distancia_km != null && ` · ${Number(l.distancia_km)} km`}
                  </p>
                </div>
                {!l.activo && <span className="text-[12px] font-semibold text-error">Oculto</span>}
                <Icono className="text-on-surface-variant">chevron_right</Icono>
              </Link>
            </li>
          ))}
          {lugares.length === 0 && <li className="p-6 text-[14px] text-on-surface-variant">Todavía no hay lugares cargados.</li>}
        </ul>
      </Tarjeta>
    </div>
  );
}
