import { supabaseAdmin } from "@/lib/supabase";
import { cargarTemporadas } from "@/lib/precios";
import ReservaForm from "../../../_components/ReservaForm";
import { Titulo, Tarjeta } from "../../../_components/ui";

export const metadata = { title: "Nueva reserva" };

export default async function NuevaReserva() {
  const { data: alojamientos } = await supabaseAdmin()
    .from("alojamientos")
    .select("id, nombre, tipo, capacidad, precio_por_noche, activo")
    .order("id");
  return (
    <div className="max-w-[760px]">
      <Titulo>Nueva reserva</Titulo>
      <Tarjeta className="p-6">
        <ReservaForm temporadas={await cargarTemporadas(supabaseAdmin())} alojamientos={alojamientos || []} />
      </Tarjeta>
    </div>
  );
}
