import LugarForm from "../../../_components/LugarForm";
import { Titulo, Tarjeta } from "../../../_components/ui";
import { imagenesPublicas } from "@/lib/admin/imagenes";

export const metadata = { title: "Nuevo lugar" };

export default function NuevoLugar() {
  return (
    <div className="max-w-[760px]">
      <Titulo>Nuevo lugar turístico</Titulo>
      <Tarjeta className="p-6">
        <LugarForm imagenes={imagenesPublicas()} />
      </Tarjeta>
    </div>
  );
}
