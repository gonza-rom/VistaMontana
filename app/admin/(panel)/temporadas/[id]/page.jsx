import { notFound } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { cargarTemporadas } from "@/lib/precios";
import TemporadaForm from "../../../_components/TemporadaForm";
import { BotonConfirmar } from "../../../_components/form-bits";
import { Titulo, Tarjeta, btnPeligro } from "../../../_components/ui";
import { eliminarTemporada } from "../../../actions";

export const metadata = { title: "Editar temporada" };

export default async function EditarTemporada({ params }) {
  const db = supabaseAdmin();
  const [{ data }, temporadas] = await Promise.all([
    db.from("alojamientos").select("id, nombre, tipo, precio_por_noche").order("id"),
    cargarTemporadas(db),
  ]);
  const temporada = temporadas.find((t) => String(t.id) === params.id);
  if (!temporada) notFound();
  const alojamientos = [...(data || [])].sort((a, b) => (a.tipo === "casa" ? -1 : b.tipo === "casa" ? 1 : a.id - b.id));
  return (
    <div className="max-w-[760px]">
      <Titulo>{temporada.nombre}</Titulo>
      <Tarjeta className="p-6 mb-6">
        <TemporadaForm temporada={temporada} alojamientos={alojamientos} />
      </Tarjeta>
      <form action={eliminarTemporada} className="flex justify-end">
        <input type="hidden" name="id" value={temporada.id} />
        <BotonConfirmar mensaje="¿Eliminar esta temporada? En esas fechas se volverá a cobrar el precio base." className={btnPeligro}>
          Eliminar temporada
        </BotonConfirmar>
      </form>
    </div>
  );
}
