import { notFound } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import LugarForm from "../../../_components/LugarForm";
import { BotonConfirmar } from "../../../_components/form-bits";
import { Titulo, Tarjeta, btnPeligro } from "../../../_components/ui";
import { imagenesPublicas } from "@/lib/admin/imagenes";
import { eliminarLugar } from "../../../actions";

export const metadata = { title: "Editar lugar" };

export default async function EditarLugar({ params }) {
  const { data: lugar } = await supabaseAdmin().from("lugares_turisticos").select("*").eq("id", params.id).maybeSingle();
  if (!lugar) notFound();
  return (
    <div className="max-w-[760px]">
      <Titulo>{lugar.nombre}</Titulo>
      <Tarjeta className="p-6 mb-6">
        <LugarForm lugar={lugar} imagenes={imagenesPublicas()} />
      </Tarjeta>
      <form action={eliminarLugar} className="flex justify-end">
        <input type="hidden" name="id" value={lugar.id} />
        <BotonConfirmar mensaje="¿Eliminar este lugar? Si solo querés ocultarlo, destildá “Visible en la web”." className={btnPeligro}>
          Eliminar lugar
        </BotonConfirmar>
      </form>
    </div>
  );
}
