import { notFound } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { cargarTemporadas } from "@/lib/precios";
import ReservaForm from "../../../_components/ReservaForm";
import { BotonConfirmar } from "../../../_components/form-bits";
import { Titulo, Tarjeta, EstadoBadge, btnPeligro } from "../../../_components/ui";
import { eliminarReserva } from "../../../actions";

export const metadata = { title: "Editar reserva" };

export default async function EditarReserva({ params, searchParams }) {
  const db = supabaseAdmin();
  const [{ data: reserva }, { data: alojamientos }] = await Promise.all([
    db.from("reservas").select("*").eq("id", params.id).maybeSingle(),
    db.from("alojamientos").select("id, nombre, tipo, capacidad, precio_por_noche, activo").order("id"),
  ]);
  if (!reserva) notFound();

  const telefono = (reserva.telefono_cliente || "").replace(/\D/g, "");

  return (
    <div className="max-w-[760px]">
      <Titulo accion={<EstadoBadge estado={reserva.estado} />}>Reserva de {reserva.nombre_cliente}</Titulo>
      {searchParams?.error === "superposicion" && (
        <p className="mb-4 rounded-lg bg-error-container text-error px-4 py-3 text-[14px]">
          No se pudo reactivar: esas fechas ya están ocupadas por otra reserva.
        </p>
      )}
      {telefono && (
        <a
          href={`https://wa.me/${telefono}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold text-deep-forest hover:underline"
        >
          <span className="material-symbols-outlined text-[18px]">chat</span>
          Escribirle por WhatsApp
        </a>
      )}
      <Tarjeta className="p-6 mb-6">
        <ReservaForm temporadas={await cargarTemporadas(supabaseAdmin())} alojamientos={alojamientos || []} reserva={reserva} />
      </Tarjeta>
      <form action={eliminarReserva} className="flex justify-end">
        <input type="hidden" name="id" value={reserva.id} />
        <BotonConfirmar mensaje="¿Eliminar esta reserva? No se puede deshacer. Si el huésped canceló, mejor cambiá el estado a Cancelada." className={btnPeligro}>
          Eliminar reserva
        </BotonConfirmar>
      </form>
    </div>
  );
}
