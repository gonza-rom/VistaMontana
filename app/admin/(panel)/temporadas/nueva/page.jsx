import { supabaseAdmin } from "@/lib/supabase";
import TemporadaForm from "../../../_components/TemporadaForm";
import { Titulo, Tarjeta } from "../../../_components/ui";

export const metadata = { title: "Nueva temporada" };

export default async function NuevaTemporada() {
  const { data } = await supabaseAdmin().from("alojamientos").select("id, nombre, tipo, precio_por_noche").order("id");
  const alojamientos = [...(data || [])].sort((a, b) => (a.tipo === "casa" ? -1 : b.tipo === "casa" ? 1 : a.id - b.id));
  return (
    <div className="max-w-[760px]">
      <Titulo>Nueva temporada</Titulo>
      <Tarjeta className="p-6">
        <TemporadaForm alojamientos={alojamientos} />
      </Tarjeta>
    </div>
  );
}
